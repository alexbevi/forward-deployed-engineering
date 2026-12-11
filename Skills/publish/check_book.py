"""Check rendered chapter coverage, internal links, assets and fragment targets."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(path.read_text(encoding="utf8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag == "base":
            return  # The 404 page declares the deployment prefix here.
        for key, value in attrs:
            if key == "id":
                self.ids.add(value)
            if key in {"href", "src"} and value:
                self.links.append(value)


def check_site(site, chapters):
    site = site.resolve()
    pages = {p: Page(p) for p in site.rglob("*.html")}
    expected = {site / Path(ch).with_suffix(".html") for ch in chapters}
    expected.add(site / "index.html")
    errors = [f"Missing chapter: {p}" for p in sorted(expected - pages.keys())]
    for path, page in pages.items():
        for href in page.links:
            link = urlsplit(href)
            if link.scheme or link.netloc:
                continue
            # The generated error page has a project-relative HTML base.
            root = site if path == site / "404.html" else path.parent
            target = (root / unquote(link.path)).resolve() if link.path else path
            if target.is_dir():
                target = target / "index.html"
            if not target.is_relative_to(site) or not target.is_file():
                errors.append(f"{path.name}: missing target {href}")
            elif (
                target in pages
                and link.fragment
                and unquote(link.fragment) not in pages[target].ids
            ):
                errors.append(f"{path.name}: missing heading {href}")
    if errors:
        raise ValueError("\n".join(errors[:25]) + f"\n{len(errors)} book errors")
