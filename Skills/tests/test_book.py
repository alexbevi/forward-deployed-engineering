"""Regression checks for book navigation, evidence and rendered links."""

import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "publish"))
from book import chapter, summary
from check_book import check_site


class GuideTests(unittest.TestCase):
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
