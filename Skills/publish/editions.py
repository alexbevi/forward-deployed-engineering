"""Render Mermaid figures and portable editions from the verified mdBook chapters."""

import hashlib
import posixpath
import re
import subprocess
import zipfile
from html import escape
from urllib.parse import quote, unquote, urlsplit
from urllib.request import urlopen
from xml.etree import ElementTree

import pypandoc
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
from pypdf import PdfReader

PUBLIC = "https://alexbevi.github.io/forward-deployed-engineering/"
TITLE = "Forward Deployed Engineering"
MERMAID = "https://cdn.jsdelivr.net/npm/mermaid@11.12.2/dist/mermaid.min.js"
MERMAID_SHA = "d0830a6c05546e9edb8fe20a8f545f3e0dc7c4c3134d584bad9c13a99d7a71e0"


def diagrams(browser, config, site):
    # A local copy can be supplied beside the build directory for offline rebuilds.
    bundle = site.parent.parent / "mermaid.min.js"
    if bundle.exists():
        data = bundle.read_bytes()
    else:
        with urlopen(MERMAID, timeout=45) as response:
            data = response.read()
    if hashlib.sha256(data).hexdigest() != MERMAID_SHA:
        raise ValueError("Unexpected Mermaid bundle checksum")
    page = browser.new_page(
        viewport={"width": 1200, "height": 1100}, device_scale_factor=2
    )
    page.set_content(
        "<style>body{margin:0}figure{display:inline-block;padding:12px;margin:0}svg{display:block}</style><figure></figure>"
    )
    page.add_script_tag(content=data.decode())
    page.evaluate("""() => mermaid.initialize({
        startOnLoad: false, securityLevel: 'strict', theme: 'base',
        themeVariables: {fontFamily: 'Arial, sans-serif', fontSize: '17px',
            primaryColor: '#edf4f6', primaryTextColor: '#193740', primaryBorderColor: '#44727a',
            lineColor: '#365959', edgeLabelBackground: '#ffffff', secondaryColor: '#fbf3db'},
        flowchart: {htmlLabels: false, useMaxWidth: false, rankSpacing: 36}
    })""")
    target = site / "diagrams"
    target.mkdir()
    for source in sorted(config.glob("*.mmd")):
        page.evaluate(
            """async source => {
            const result = await mermaid.render('chart', source);
            document.querySelector('figure').innerHTML = result.svg;
            await document.fonts.ready;
        }""",
            source.read_text(encoding="utf8"),
        )
        page.locator("figure").screenshot(path=target / (source.stem + ".png"))
    page.close()


def reading_order(toc):
    part = "Introduction"
    for line in toc.splitlines():
        if line.startswith("# ") and line != "# Summary":
            part = line[2:]
        match = re.search(r"\[(.+?)\]\(<?(.+?\.md)>?\)$", line)
        if match:
            title, path = match.groups()
            if path.startswith(("Bases/", "Attachments/")) or path in {
                "sources.md",
                "inventories.md",
            }:
                continue
            yield part, title, path[:-3] + ".html"


def chapter_html(site, path, ids, part):
    soup = BeautifulSoup((site / path).read_text(encoding="utf8"), "html.parser")
    main = soup.main
    for item in main.select(
        "details, .blockquote-tag-title, .guide-links, .cover-label, .web-only, .img-wrapper, .checkbox-img"
    ):
        item.decompose()
    for item in main.select("a.header, label.checkbox-label"):
        item.unwrap()
    for item in main.select("[id]"):
        item["id"] = ids[path] + "-" + item["id"]
    # Resolve chapter and section links before combining the entire book into one document.
    for a in main.select("a[href]"):
        url = urlsplit(a["href"])
        if url.scheme or url.netloc:
            continue
        target = (
            posixpath.normpath(
                posixpath.join(posixpath.dirname(path), unquote(url.path))
            )
            if url.path
            else path
        )
        if target in ids:
            a["href"] = (
                "#"
                + ids[target]
                + ("-" + unquote(url.fragment) if url.fragment else "")
            )
        else:
            a["href"] = (
                PUBLIC + quote(target) + ("#" + url.fragment if url.fragment else "")
            )
    if len(main.select("h1")) != 1:
        raise ValueError(f"Expected one chapter heading in {path}")
    h = main.h1
    # Keep both page and explicit first-heading references valid.
    old_id = h.get("id")
    h["id"] = ids[path]
    details = PUBLIC + quote(path)
    return old_id, (
        f'<section class="chapter"><div class="part">{escape(part)}</div>'
        + main.decode_contents()
        + f'<p class="online"><a href="{details}">View this chapter online</a></p></section>'
    )


def manuscript(site, toc):
    order = list(reading_order(toc))
    ids = {path: f"chapter-{i}" for i, (_, _, path) in enumerate(order, 1)}
    contents, chapters, aliases = [], [], {}
    last = None
    for part, title, path in order:
        if part != last:
            contents.append(f"<h2>{escape(part)}</h2>")
            last = part
        contents.append(f'<p><a href="#{ids[path]}">{escape(title)}</a></p>')
        old_id, chapter = chapter_html(site, path, ids, part)
        if old_id:
            aliases["#" + old_id] = "#" + ids[path]
        chapters.append(chapter)
    doc = BeautifulSoup("\n".join(chapters), "html.parser")
    for a in doc.select('a[href^="#"]'):
        a["href"] = aliases.get(a["href"], a["href"])
    body = str(doc)
    targets = {tag["id"] for tag in doc.select("[id]")}
    missing = {
        tag["href"]
        for tag in doc.select('a[href^="#"]')
        if tag["href"][1:] not in targets
    }
    if missing:
        raise ValueError(f"Unresolved edition links: {missing}")
    # Pandoc splits at top-level headings. The wrappers control PDF pagination only.
    for item in doc.select(".part"):
        item.decompose()
    for item in doc.select("section.chapter"):
        item.unwrap()
    return "".join(contents), body, doc.encode(), len(order)


def check_epub(path, chapter_count):
    with zipfile.ZipFile(path) as archive:
        if archive.read("mimetype") != b"application/epub+zip" or archive.testzip():
            raise ValueError("Invalid EPUB archive")
        pages = {
            n: ElementTree.fromstring(archive.read(n))
            for n in archive.namelist()
            if n.endswith(".xhtml")
        }
        ids = {n: {el.get("id") for el in doc.iter()} for n, doc in pages.items()}
        nav = pages["EPUB/nav.xhtml"]
        links = nav.findall(".//{*}nav[@id='toc']//{*}a")
        if len({a.get("href", "").split("#")[0] for a in links}) != chapter_count:
            raise ValueError(f"Expected {chapter_count} chapters in EPUB navigation")
        for name, doc in pages.items():
            for element in doc.iter():
                url = urlsplit(element.get("href") or element.get("src") or "")
                if url.scheme or url.netloc:
                    continue
                target = (
                    posixpath.normpath(
                        posixpath.join(posixpath.dirname(name), unquote(url.path))
                    )
                    if url.path
                    else name
                )
                if target not in archive.namelist() or (
                    url.fragment and unquote(url.fragment) not in ids.get(target, set())
                ):
                    raise ValueError(f"{name}: broken EPUB link {url.geturl()}")


def render_editions(site, toc, config, commit):
    with sync_playwright() as runtime:
        browser = runtime.chromium.launch()
        diagrams(browser, config, site)
        contents, body, ebook, chapter_count = manuscript(site, toc)
        css = (config / "print.css").read_text(encoding="utf8")
        book = site / "edition.html"
        cover = f"""<section class="cover"><div class="part">A field guide</div>
        <h1>Forward<br>Deployed<br>Engineering</h1>
        <p>Field practice, technical judgment<br>and customer ownership</p>
        <div class="edition">Edition {commit[:12]}</div></section>"""
        book.write_text(
            f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{TITLE}</title>'
            f"<style>{css}</style></head><body>{cover}<nav><h1>Contents</h1>{contents}</nav>{body}</body></html>",
            encoding="utf8",
        )
        # Use the same relative image paths for the print document and Pandoc.
        page = browser.new_page(java_script_enabled=False)
        page.route(
            "**/*",
            lambda route: (
                route.continue_()
                if route.request.url.startswith("file:")
                else route.abort()
            ),
        )
        page.goto(book.as_uri())
        pdf = site / "field-guide.pdf"
        page.pdf(
            path=pdf,
            format="A4",
            print_background=True,
            outline=True,
            tagged=True,
            display_header_footer=True,
            header_template="<div></div>",
            footer_template='<div style="width:100%;margin:0 18mm;font:9px sans-serif;color:#426060">FORWARD DEPLOYED ENGINEERING <span style="float:right" class="pageNumber"></span></div>',
        )
        browser.close()
        book.unlink()
    reader = PdfReader(pdf)
    if len(reader.pages) < 2 or commit[:12] not in reader.pages[-1].extract_text():
        raise ValueError("Missing PDF content or edition marker")
    epub = site / "field-guide.epub"
    subprocess.run(
        [
            pypandoc.get_pandoc_path(),
            "--from=html",
            "--to=epub3",
            "--toc",
            "--toc-depth=1",
            "--split-level=1",
            "--metadata=title:" + TITLE,
            "--metadata=lang:en",
            "--metadata=subtitle:A field guide",
            "--resource-path=" + str(site),
            "--output=" + str(epub),
        ],
        input=ebook,
        check=True,
        cwd=site,
    )
    check_epub(epub, chapter_count)
    print(
        f"Verified {len(reader.pages)} PDF pages and {chapter_count} EPUB chapters and links"
    )
