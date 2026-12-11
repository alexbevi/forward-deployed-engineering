"""Regression checks for book navigation, evidence and rendered links."""

import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "publish"))
from book import book_path, chapter, label, summary
from check_book import check_site
from editions import PUBLIC, manuscript
from reading import backlinks, catalogue, incoming_links


class GuideTests(unittest.TestCase):
    def test_backlinks_deduplicate_and_exclude_inventories_and_self_links(self):
        source, target = "Themes/One.md", "Articles/Two words.md"
        records = {p: {"meta": {"collection": "fde"}} for p in (source, target)}
        outputs = {
            source: {
                "dependencies": {
                    "Two words": [target, ""],
                    "markdown:../Articles/Two%20words.md": "../Articles/Two%20words.md#one",
                    "One": [source, ""],
                }
            },
            target: {"dependencies": {"markdown:../Themes/One.md": "../Themes/One.md"}},
            "Bases/All.md": {"dependencies": {"Two words": [target, ""]}},
        }
        links = incoming_links(outputs, records)
        self.assertEqual(links, {target: {source}, source: {target}})
        rendered = backlinks(source, links[source], records, label)
        self.assertIn("Referenced by (1)", rendered)
        self.assertIn("[Two words](../Articles/Two%20words.md)", rendered)
        self.assertEqual(backlinks(source, set(), records, label), "")

    def test_catalogue_escapes_content_and_preserves_collection_and_basis(self):
        article = {
            "type": "article",
            "collection": "agentic-development",
            "title": "Cost & <quality>",
            "author": ["A", "B"],
            "source_kind": "research-paper",
            "status": "partial",
            "evidence_basis": ["case-study", "experiment"],
            "contribution": "Tests <one> condition.",
        }
        text = catalogue({"Articles/O'Neil.md": {"meta": article}}, book_path)
        self.assertEqual(text.count("<article "), 1)
        self.assertLess(
            text.index('data-collection="Agentic development"'), text.index("<article ")
        )
        self.assertIn('data-evidence="case study|experiment"', text)
        self.assertIn('data-status="partial"', text)
        self.assertIn("O%E2%80%99Neil.md", text)
        self.assertIn("Cost &amp; &lt;quality&gt;", text)
        self.assertIn("A, B", text)
        self.assertIn("Tests &lt;one&gt; condition.", text)

    def test_downloads_resolve_links_and_use_one_image_per_figure(self):
        toc = "# Summary\n[Start](intro.md)\n# Part\n- [Article](<Articles/One.md>)\n- [Table](<Bases/All.md>)"
        with tempfile.TemporaryDirectory() as temp:
            site = Path(temp)
            (site / "Articles").mkdir()
            (site / "intro.html").write_text(
                '<main><h1 id="start">Start</h1><a href="Articles/One.html#work">Work</a>'
                '<a href="Articles/One.html#review">Review</a><label class="checkbox-label">'
                '<img src="one.png"><span class="img-wrapper"><img src="one.png"></span></label></main>'
            )
            (site / "Articles/One.html").write_text(
                '<main><h1 id="work">Work</h1><h2 id="review">Review</h2>'
                '<a href="../Bases/All.html#sources">Table</a><details>Details</details></main>'
            )
            contents, body, ebook, count = manuscript(site, toc)
            self.assertEqual(count, 2)
            self.assertIn("Part", contents)
            self.assertIn('href="#chapter-2"', body)
            self.assertIn('href="#chapter-2-review"', body)
            self.assertIn(PUBLIC + "Bases/All.html#sources", body)
            self.assertNotIn("Details", body)
            self.assertEqual(ebook.count(b"one.png"), 1)
            self.assertNotIn(b"<section", ebook)
            self.assertEqual(ebook.count(b"<h1 "), 2)

    def test_new_sources_are_sorted_under_their_collection(self):
        parts = [
            {
                "part": "Sources",
                "chapters": [
                    {"page": "Role.md", "folder": "Articles", "collection": "fde"},
                    {
                        "page": "Domain.md",
                        "folder": "Articles",
                        "collection": "agentic-development",
                    },
                ],
            }
        ]
        records = {
            "Articles/2026 - Zee.md": {"meta": {"collection": "fde"}},
            "Articles/2026 - A.md": {"meta": {"collection": "fde"}},
            "Articles/2026 - O'Meara.md": {
                "meta": {"collection": "agentic-development"}
            },
        }
        pages = {"Role.md", "Domain.md", "intro.md", "evidence.md", *records}
        toc = summary(parts, pages, records)
        self.assertLess(toc.index("[A]"), toc.index("[Zee]"))
        self.assertLess(toc.index("[Zee]"), toc.index("[Domain]"))
        self.assertIn("[O'Meara](<Articles/2026 - O’Meara.md>)", toc)
        with self.assertRaisesRegex(ValueError, "Unassigned"):
            summary(parts, pages | {"Lost.md"}, records)
        with self.assertRaisesRegex(ValueError, "duplicate"):
            summary(parts + parts, pages, records)

    def test_evidence_and_links_preserve_external_and_literal_content(self):
        body = """# A practice

[O'Meara](Articles/O%27Meara.md#results)
[External](https://example.org/O%27Meara)
~~~text
[Example](O%27Meara.md)
~~~

## Record metadata

| Property | Value |
| --- | --- |
| status | draft |
"""
        rendered = chapter(body, {"practice_status": "proposed"})
        self.assertIn("Proposed practice", rendered)
        self.assertIn("<summary>Record details</summary>", rendered)
        self.assertIn("[O'Meara](Articles/O%E2%80%99Meara.md#results)", rendered)
        self.assertIn("https://example.org/O%27Meara", rendered)
        self.assertIn("[Example](O%27Meara.md)", rendered)
        self.assertIn("Partial access", chapter(body, {"status": "partial"}))
        self.assertNotIn(
            "Proposed practice", chapter(body, {"practice_status": "locally-tried"})
        )

    def test_rendered_fragments_assets_and_project_base(self):
        with tempfile.TemporaryDirectory() as temp:
            site = Path(temp)
            (site / "404.html").write_text(
                '<base href="/project/"><a href="index.html">Home</a>'
            )
            (site / "index.html").write_text(
                '<a href="My%20page.html#the-heading">Go</a>'
            )
            (site / "doc.pdf").write_bytes(b"%PDF")
            page = site / "My page.html"
            page.write_text(
                '<h1 id="the-heading">Title</h1><a href="doc.pdf#page=5">PDF</a>'
            )
            check_site(site, {"My page.md"})
            page.write_text('<img src="missing.png">')
            with self.assertRaisesRegex(ValueError, "missing heading") as error:
                check_site(site, {"My page.md", "Other.md"})
            self.assertIn("missing.png", str(error.exception))
            self.assertIn("Missing chapter", str(error.exception))
