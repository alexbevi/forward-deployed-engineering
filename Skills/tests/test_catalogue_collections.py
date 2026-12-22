"""Check collection isolation in inventories, themes and source identities."""
from contextlib import redirect_stdout
import importlib.util
import io
from pathlib import Path
import tempfile
import unittest

import yaml


SCRIPT = Path(__file__).resolve().parents[1] / "fde-catalogue/scripts/validate_vault.py"
SPEC = importlib.util.spec_from_file_location("validate_vault", SCRIPT)
VALIDATOR = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(VALIDATOR)


class CollectionTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        (self.root / "Bases").mkdir()

    def base(self, name, collection):
        config = {
            "filters": {"and": ['file.ext == "md"', f'note.collection == "{collection}"', 'note.type == "article"']},
            "views": [{"type": "table", "name": "Sources", "order": ["file.name"]}],
        }
        (self.root / "Bases" / name).write_text(yaml.safe_dump(config))

    def test_base_counts_do_not_combine_collections(self):
        self.base("Sources.base", "fde")
        self.base("Agentic sources.base", "agentic-development")
        records = {
            "first": ({"collection": "fde", "type": "article"}, ""),
            "second": ({"collection": "fde", "type": "article"}, ""),
            "third": ({"collection": "agentic-development", "type": "article"}, ""),
            "tool": ({"collection": "agentic-development", "type": "resource"}, ""),
        }
        errors = []
        output = io.StringIO()
        with redirect_stdout(output):
            VALIDATOR.validate_bases(self.root, records, errors)
        self.assertEqual(errors, [])
        self.assertIn("Sources.base: 2 records selected", output.getvalue())
        self.assertIn("Agentic sources.base: 1 records selected", output.getvalue())

    def test_unknown_collection_is_rejected(self):
        self.base("Unknown.base", "agentic-typo")
        errors = []
        with redirect_stdout(io.StringIO()):
            VALIDATOR.validate_bases(self.root, {}, errors)
        self.assertIn("Unknown.base: unscoped Base", errors)

    def article(self, collection, theme, url):
        name = f"Articles/{collection}"
        meta = {
            "collection": collection, "type": "article", "title": name, "author": ["Author"],
            "site": "Example", "url": url, "canonical_url": None,
            "publication_date": None, "publication_date_basis": "Unknown", "accessed": "2026-10-21",
            "created": "2026-10-21", "updated": "2026-10-21", "status": "reviewed", "tags": [],
            "source_kind": "practitioner-argument", "evidence_family": collection,
            "evidence_basis": ["practitioner-argument"], "contribution": "Example", "themes": [f"[[Themes/{theme}]]"],
        }
        path = self.root / f"{name}.md"
        path.parent.mkdir(exist_ok=True)
        path.write_text("---\n" + yaml.safe_dump(meta) + "---\n# Example\n")
        return name

    def theme(self, name, collection, articles):
        meta = {"type": "theme", "collection": collection, "created": "2026-10-21", "updated": "2026-10-21", "status": "evolving", "tags": []}
        path = self.root / "Themes" / f"{name}.md"
        path.parent.mkdir(exist_ok=True)
        path.write_text("---\n" + yaml.safe_dump(meta) + "---\n" + "\n".join(f"[[{article}]]" for article in articles))

    def test_a_role_theme_alone_does_not_classify_an_agentic_source(self):
        article = self.article("agentic-development", "Role", "https://example.com/agentic")
        self.theme("Role", "fde", [article])
        output = io.StringIO()
        with redirect_stdout(output):
            VALIDATOR.validate(self.root)
        self.assertIn("Articles/agentic-development: needs a theme in its own collection", output.getvalue())

    def test_the_same_source_cannot_be_duplicated_across_collections(self):
        first = self.article("fde", "Role", "https://example.com/shared")
        second = self.article("agentic-development", "Domain", "https://example.com/shared")
        self.theme("Role", "fde", [first])
        self.theme("Domain", "agentic-development", [second])
        output = io.StringIO()
        with redirect_stdout(output):
            VALIDATOR.validate(self.root)
        self.assertIn("Duplicate source identity:", output.getvalue())

    def concept(self, name, status="watching", last="2026-12-22", decision=None, ledger=None):
        (self.root / "Resources").mkdir(exist_ok=True)
        (self.root / "Resources" / "Vendor.md").write_text("---\n" + yaml.safe_dump({
            "type": "resource", "collection": "agentic-memory", "status": "reviewed", "created": "2026-12-22",
            "updated": "2026-12-22", "tags": [], "resource_kind": "memory-product", "purpose": "x",
            "url": "https://example.com", "sources": [], "last_verified": "2026-12-22"}) + "---\n")
        meta = {
            "type": "concept", "collection": "agentic-memory", "slug": name.lower(), "status": status,
            "mongodb_position": "gap", "mongodb_position_source": "https://example.com", "evidence_strength": "weak",
            "independent_sources": 3, "content_types": ["paper", "vendor"], "product_action": "Do a thing.",
            "first_seen": last, "last_evidence": last, "last_reviewed": last, "owner_decision": decision,
            "created": last, "updated": last, "tags": [], "resources": ["[[Resources/Vendor]]"], "sources": [],
        }
        body = ledger if ledger is not None else f"- {last}, measured: [[Resources/Vendor]] result.\n"
        path = self.root / "Concepts" / f"{name}.md"
        path.parent.mkdir(exist_ok=True)
        path.write_text("---\n" + yaml.safe_dump(meta) + "---\n# C\n\n## Evidence ledger\n\n" + body + "\n## MongoDB position\n")

    def run_validator(self, today="2026-12-22"):
        output = io.StringIO()
        with redirect_stdout(output):
            VALIDATOR.validate(self.root, VALIDATOR.date.fromisoformat(today))
        return output.getvalue()

    def test_active_concepts_above_the_cap_fail(self):
        for n in range(11):
            self.concept(f"C{n}")
        self.concept("Parked", status="parked")
        self.assertIn("11 active concepts exceed the cap of 10", self.run_validator())

    def test_ten_active_concepts_and_parked_ones_pass_the_cap(self):
        for n in range(10):
            self.concept(f"C{n}")
        self.concept("Parked", status="parked")
        output = self.run_validator()
        self.assertIn("Concepts: 10 active of a cap of 10", output)
        self.assertNotIn("exceed the cap", output)

    def test_stale_concept_warns_unless_decided_or_parked(self):
        self.concept("Old", last="2026-09-01")
        self.concept("Decided", last="2026-09-01", decision={"decision": "Keep watching", "date": "2026-12-01"})
        self.concept("Shelved", status="parked", last="2026-09-01")
        output = self.run_validator()
        self.assertIn("Concepts/Old: stale: propose parking", output)
        self.assertNotIn("Concepts/Decided: stale", output)
        self.assertNotIn("Concepts/Shelved: stale", output)

    def test_ledger_must_match_last_evidence_and_carry_labels(self):
        self.concept("Mismatch", last="2026-12-22", ledger="- 2026-12-20, measured: [[Resources/Vendor]] x.\n")
        self.concept("Unlabelled", ledger="- 2026-12-22, rumour: [[Resources/Vendor]] x.\n")
        output = self.run_validator()
        self.assertIn("Concepts/Mismatch: last_evidence must equal the newest ledger date", output)
        self.assertIn("Concepts/Unlabelled: ledger entry needs", output)


if __name__ == "__main__":
    unittest.main()
