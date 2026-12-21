"""Generate navigational material from the same snapshot as the Markdown edition."""

import posixpath
from collections import defaultdict
from html import escape
from urllib.parse import quote, unquote, urlsplit


def incoming_links(outputs, records):
    """Reverse authored body and metadata links, excluding synthetic inventories."""
    incoming = defaultdict(set)
    for source, item in outputs.items():
        if source not in records or not records[source]["meta"].get("collection"):
            continue
        for key, value in item["dependencies"].items():
            if key.startswith("markdown:"):
                link = urlsplit(value)
                if link.scheme or link.netloc or not link.path:
                    continue
                target = posixpath.normpath(
                    posixpath.join(posixpath.dirname(source), unquote(link.path))
                )
            elif key.startswith("base:"):
                continue
            else:
                target = value[0]
            if target in records and target != source:
                incoming[target].add(source)
    return incoming


def backlinks(path, sources, records, label):
    if not sources:
        return ""
    items = []
    for source in sorted(sources, key=str.casefold):
        href = quote(posixpath.relpath(source, posixpath.dirname(path) or "."))
        title = label(source, records).replace("[", "(").replace("]", ")")
        items.append(f"- [{title}]({href})")
    return (
        '\n\n<details class="backlinks">\n<summary>Referenced by ('
        + str(len(items))
        + ")</summary>\n\n"
        + "\n".join(items)
        + "\n\n</details>\n"
    )


def catalogue(records, book_path):
    groups = {
        "fde": "FDE and Staff engineering",
        "agentic-development": "Agentic development",
        "agentic-memory": "Agentic memory",
    }
    lines = [
        "# Explore the sources",
        "",
        "Search titles, authors, publishers and contributions. Follow a title to read the source note and check its evidence.",
        "",
        '<div id="source-browser">',
    ]
    for collection, title in groups.items():
        articles = [
            (p, r["meta"])
            for p, r in records.items()
            if r["meta"].get("type") == "article"
            and r["meta"]["collection"] == collection
        ]
        articles.sort(
            key=lambda pair: (pair[1].get("publication_date") or "", pair[0]),
            reverse=True,
        )
        lines.append(
            f'<section data-collection="{escape(title)}"><h2>{escape(title)}</h2>'
        )
        for path, meta in articles:
            author = ", ".join(meta.get("author") or []) or "Unknown author"
            date = (
                meta.get("publication_date")
                or meta.get("publication_month")
                or "Undated"
            )
            basis = [x.replace("-", " ") for x in meta.get("evidence_basis", [])]
            kind = meta["source_kind"].replace("-", " ")
            href = quote(book_path(path))
            lines.extend(
                [
                    f'<article data-kind="{escape(kind)}" data-status="{escape(meta["status"])}" data-evidence="{escape("|".join(basis))}">',
                    f'<h3><a href="{href}">{escape(meta["title"])}</a></h3>',
                    f'<p class="byline">{escape(author)} · {escape(meta.get("site") or "Unknown publisher")} · {escape(str(date))}</p>',
                    f"<p>{escape(meta.get('contribution') or '')}</p>",
                    f"<small>{escape(kind)} · {escape(', '.join(basis))} · {escape(meta['status'])}</small>",
                    "</article>",
                ]
            )
        lines.append("</section>")
    lines.append("</div>")
    return "\n".join(lines) + "\n"
