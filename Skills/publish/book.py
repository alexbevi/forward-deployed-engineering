"""Build a reader edition from the Markdown export and its inventory."""

import argparse
import html
import json
import re
import shutil
import subprocess
from pathlib import Path, PurePosixPath
from urllib.parse import quote, urlsplit

import yaml
from check_book import check_site
from editions import render_editions
from export import CACHE, destination
from markdown import MARKDOWN_LINK, map_prose
from reading import backlinks, catalogue, incoming_links

CONFIG = Path(__file__).with_name("book")
EXCLUDED = {
    "AGENTS.md",
    "README.md",
}  # Maintainer instructions and repository landing page.


def book_path(path):
    # mdBook 0.5.4 embeds unescaped chapter paths in a single-quoted JS string.
    return path.replace("'", "’")


def local_link(match):
    label, href = match.groups()
    url = urlsplit(href)
    if url.scheme or url.netloc or not url.path:
        return match[0]
    path = url.path.replace("%27", "%E2%80%99").replace("'", "%E2%80%99")
    return f"[{label}]({url._replace(path=path).geturl()})"


def evidence(meta):
    """Show recorded status without inferring verification from catalogue review."""
    if meta.get("status") == "partial":
        return (
            "WARNING",
            "Partial access",
            "Check the source note for gaps in the review.",
        )
    practice = meta.get("practice_status") or meta.get("application_status")
    if practice == "proposed":
        return (
            "IMPORTANT",
            "Proposed practice",
            "This application awaits a local trial.",
        )
    if practice == "locally-tried":
        return (
            "NOTE",
            "Locally tried",
            "See the observations for context and limitations.",
        )
    if meta.get("evidence_status") == "independently-reproduced":
        return (
            "NOTE",
            "Independently reproduced",
            "Check the conditions of the reproduction.",
        )
    if (
        meta.get("evidence_status") == "source-reported"
        or practice == "source-reported"
    ):
        return "NOTE", "Source-reported", "The description reflects the cited account."
    if meta.get("type") == "article" and meta.get("evidence_basis"):
        kinds = ", ".join(str(k).replace("-", " ") for k in meta["evidence_basis"])
        return "NOTE", "Evidence", html.escape(kinds.capitalize()) + "."


def chapter(text, meta):
    if meta:
        body, marker, table = text.rpartition("\n## Record metadata\n\n")
        if not marker:
            raise ValueError("Missing exported metadata table")
        text = body.rstrip() + "\n\n<details>\n<summary>Record details</summary>\n\n"
        text += table.strip() + "\n\n</details>\n"
    notice = evidence(meta)
    if notice:
        kind, label, detail = notice
        block = f"> [!{kind}]\n> **{label}.** {detail}\n\n"
        heading = re.match(r"^# .+\n+", text)
        start = heading.end() if heading else 0
        text = text[:start] + block + text[start:]
    return map_prose(text, lambda part: MARKDOWN_LINK.sub(local_link, part))


def label(path, records):
    stem = PurePosixPath(path).stem
    if path.startswith("Articles/"):
        return stem.split(" - ", 1)[-1]
    return next(iter(records.get(path, {}).get("headings", {})), stem)


def summary(parts, pages, records):
    lines = [
        "# Summary",
        "",
        "[Start here](intro.md)",
        "",
        "[Reading paths](paths.md)",
        "",
        "[Reading the evidence](evidence.md)",
    ]
    seen = {"intro.md", "paths.md", "evidence.md"}

    def entry(path, title, depth):
        if path not in pages or path in seen:
            raise ValueError(f"Missing or duplicate chapter: {path}")
        seen.add(path)
        title = title.replace("[", "(").replace("]", ")")
        lines.append("    " * depth + f"- [{title}](<{book_path(path)}>)")

    for part in parts:
        lines.extend(["", "# " + part["part"], ""])
        for spec in part["chapters"]:
            path = spec["page"]
            entry(path, spec.get("title") or label(path, records), 0)
            if "folder" not in spec:
                continue
            folder = spec["folder"] + "/"
            children = [
                p
                for p in pages
                if p.startswith(folder)
                and PurePosixPath(p).stem not in spec.get("except", [])
                and (
                    "collection" not in spec
                    or records[p]["meta"].get("collection") == spec["collection"]
                )
            ]
            order = [folder + item + ".md" for item in spec.get("order", [])]
            if set(order) - set(children):
                raise ValueError(
                    f"Unknown ordered chapters: {sorted(set(order) - set(children))}"
                )
            for child in order + sorted(set(children) - set(order), key=str.casefold):
                entry(child, label(child, records), 1)
    if pages - seen:
        raise ValueError(f"Unassigned chapters: {sorted(pages - seen)}")
    return "\n".join(lines) + "\n"


def directory(title, items):
    links = [
        f"- [{caption}]({quote(book_path(path))})" for path, caption in sorted(items)
    ]
    return f"# {title}\n\n" + ("\n".join(links) or "No entries yet.") + "\n"


def build(published, work, mdbook):
    published, work = published.resolve(), work.resolve()
    if work.exists():
        raise ValueError(f"Use a fresh build directory: {work}")
    cache = json.loads((published / CACHE).read_text(encoding="utf8"))
    records = cache["records"]
    src = work / "src"
    src.mkdir(parents=True)
    for name in ("book.toml", "field-guide.css", "tables.js", "catalogue.js"):
        shutil.copyfile(CONFIG / name, work / name)
    for name in ("intro.md", "evidence.md", "paths.md"):
        shutil.copyfile(CONFIG / name, src / name)
    pages = {
        "intro.md",
        "paths.md",
        "sources.md",
        "evidence.md",
        "PUBLICATION.md",
        "inventories.md",
        "documents.md",
    }
    shutil.copyfile(published / "PUBLICATION.md", src / "PUBLICATION.md")
    (src / "sources.md").write_text(catalogue(records, book_path), encoding="utf8")
    incoming = incoming_links(cache["outputs"], records)
    diagrams = {
        "Operating models.md": (
            "models",
            "A field outcome can lead to product maintenance, customer operation, or both. Agree who accepts each responsibility.",
        ),
        "Playbooks.md": (
            "delivery",
            "A proposed delivery sequence. Revisit scope after failed acceptance checks and repeat the handover when the receiving team encounters a gap.",
        ),
    }
    documents, tables = [], []
    for path in sorted(cache["outputs"]):
        if path in EXCLUDED:
            continue
        if path in pages or path == "SUMMARY.md":
            raise ValueError(f"Reserved book path: {path}")
        source = destination(published, path)
        target = destination(src, book_path(path))
        if target.exists():
            raise ValueError(f"Duplicate book path: {path}")
        target.parent.mkdir(parents=True, exist_ok=True)
        if path.endswith(".pdf"):
            shutil.copyfile(source, target)
            documents.append((path, PurePosixPath(path).name))
            continue
        pages.add(path)
        if path.startswith("Bases/"):
            tables.append((path, label(path, records)))
        if path.startswith("Attachments/"):
            documents.append((path, label(path, records)))
        body = source.read_text(encoding="utf8")
        if path in diagrams:
            key, description = diagrams[path]
            lead, rest = body.split("\n\n", 1)
            body = f"{lead}\n\n![{description}](diagrams/{key}.png)\n\n*{description}*\n\n{rest}"
        if path == "Catalogue.md":
            body = body.replace(
                "# Catalogue\n",
                "# Catalogue\n\n[Explore and filter all sources](sources.md)\n",
                1,
            )
        body = chapter(body, records.get(path, {}).get("meta", {}))
        related = backlinks(path, incoming[path], records, label)
        body += map_prose(related, lambda part: MARKDOWN_LINK.sub(local_link, part))
        target.write_text(body, encoding="utf8")
    (src / "inventories.md").write_text(
        directory("Comparison tables", tables), encoding="utf8"
    )
    (src / "documents.md").write_text(
        directory("Primary documents", documents), encoding="utf8"
    )
    parts = yaml.safe_load((CONFIG / "structure.yml").read_text(encoding="utf8"))
    toc = summary(parts, pages, records)
    (src / "SUMMARY.md").write_text(toc, encoding="utf8")
    subprocess.run([mdbook, "build", str(work)], check=True)
    site = work / "book"
    render_editions(site, toc, CONFIG, cache["source_commit"])
    check_site(site, {book_path(path) for path in pages})
    (site / ".nojekyll").touch()
    print(f"Verified {len(pages)} chapters from {cache['source_commit']} in {site}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--published", type=Path, required=True)
    parser.add_argument("--work", type=Path, required=True)
    parser.add_argument("--mdbook", default="mdbook")
    args = parser.parse_args()
    build(args.published, args.work, args.mdbook)
