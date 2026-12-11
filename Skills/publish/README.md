# Publish the Markdown edition and field guide

`main` holds the Obsidian source. After each push to `main` or manual dispatch, the workflow exports Markdown to `published` and HTML to `mdbook`. It builds both editions from the same checkout, checks them and pushes both refs atomically. A failed build leaves the previous editions in place. A separate job deploys the verified HTML artifact to GitHub Pages.

## Field guide

Under **Settings → Pages → Build and deployment**, select **GitHub Actions** once. Run the publication workflow again after enabling Pages. Until then the workflow publishes both branches and warns that hosting was skipped. To preview the HTML offline, extract the `mdbook` branch archive and open `index.html`.

The book builder reads exported files listed in the Markdown cache. It replaces the repository README with the guide introduction and omits AGENTS.md. The reading order lives in `book/structure.yml`. Each chapter can gather children from a folder, optionally filtered by collection, with preferred titles first and other filenames sorted alphabetically. Every eligible page must have exactly one place. The main syntheses retain heading links and mdBook supplies section navigation. Book paths use typographic apostrophes because mdBook 0.5.4 embeds paths in JavaScript. Source names are unchanged.

The book keeps metadata in expandable sections and identifies evidence from frontmatter. Search includes source notes and PDF text indices. Generated Base tables are omitted from search to reduce duplicate results. The HTML checker validates local links, heading IDs and files. PDF page fragments are preserved. External URL availability and PDF page contents require separate review.

`book/paths.md` gives new FDEs, experienced practitioners and Staff engineers suggested routes through the guide. The source browser groups articles by collection. It displays the full list without JavaScript and adds client-side search and filters when scripts are enabled. Expand **Referenced by** on a chapter to see notes that link to it from their body or metadata. Repeated links, self-links and generated inventories do not add entries.

## Portable editions

The build renders the Mermaid files in `book/` to PNG with Chromium. A SHA-256 check pins the Mermaid bundle fetched from jsDelivr. To reuse a downloaded copy, put `mermaid.min.js` beside the fresh working directory. The diagrams work offline in all three guide formats.

`editions.py` assembles the rendered chapters in summary order. Chromium prints a linked PDF with bookmarks and Pandoc builds an EPUB 3 file with one entry per chapter. The portable editions include source notes and link online for interactive catalogues, detailed metadata, backlinks, comparison tables, PDF indices and attachments. The builder checks the PDF edition marker, EPUB navigation, local links and embedded assets before publishing the files with the HTML site on `mdbook`.

The exporter converts wikilinks and heading references to relative Markdown links, turns PDF embeds into attachment links, and renders frontmatter as a metadata table. Base embeds become links to generated pages containing all their views. Links to tracked workflow files excluded from the edition point back to `main`. Code examples and fenced PDF search text remain literal.

## Incremental cache

The published branch retains `.publish-cache.json`, including the last exported source commit, parsed metadata, headings, output hashes and link/Base dependencies. Each run uses `git diff` from that source commit to the requested commit. It reads committed Git blobs, so uncommitted source edits cannot enter an export.

- Unchanged notes reuse cached metadata and rendered files.
- A body-only edit renders that note.
- Changed metadata can update a Base. Base signatures reflect the selected rows, columns and grouping, so unrelated tables and pages linking to them stay cached.
- Renames and deletions remove stale outputs; incoming links must still resolve.
- Missing or modified output files are restored. Exporter code changes rebuild the cache.

All new page content is rendered and links are resolved before output updates begin. A rendering error leaves the preceding publication intact. `PUBLICATION.md` records the source commit for the whole edition, avoiding a new commit stamp on every page.

The cache is stored with the generated output rather than in an expiring Actions cache. Source history must include the recorded commit. The workflow fetches full history and serializes publishing jobs; each job checks out the latest `main`, and publication uses a normal push.

## Local verification

Use Python 3.12+ from the repository root. The Markdown export needs only PyYAML. The test suite and book use the pinned publication dependencies.

```sh
uv run --with-requirements Skills/publish/requirements.txt python -m unittest discover -s Skills/tests -v
uv run --with pyyaml python Skills/publish/export.py \
  --output /tmp/fde-published \
  --repository https://github.com/alexbevi/forward-deployed-engineering
```

Run the export again with the same output directory to verify cache reuse. `--commit <revision>` selects another committed snapshot. Keep the output outside the source checkout. The JSON report names rendered, written, copied and removed files; rendering a page does not rewrite identical output.

With [mdBook 0.5.4](https://github.com/rust-lang/mdBook/releases/tag/v0.5.4) and Node.js available, build in a fresh directory after the export above. Supply `--mdbook PATH` if the executable is outside PATH. On Windows use `python -X utf8` for these commands and substitute local temporary paths.

```sh
uv run --with-requirements Skills/publish/requirements.txt python -m playwright install --only-shell chromium
uv run --with-requirements Skills/publish/requirements.txt python Skills/publish/book.py --published /tmp/fde-published --work /tmp/fde-guide
node --check Skills/publish/book/catalogue.js
node --check /tmp/fde-guide/book/toc-*.js
node --check /tmp/fde-guide/book/searchindex-*.js
python -m http.server 8000 --bind 127.0.0.1 --directory /tmp/fde-guide/book
```

On a fresh Linux system add `--with-deps` to the Playwright install command. Inspect the reading paths, catalogue filters, backlinks, diagrams and downloads. Check the PDF page breaks and run EPUBCheck on `book/field-guide.epub` after changing the layout. When updating mdBook, update its release URL and checksum in the workflow and verify navigation in a browser.

## Supported Base syntax

The evaluator supports this vault's table views, column order, scalar grouping in `ASC` or `DESC` order, and nested `and`, `or`, `not` filters. Comparisons support `==` and `!=` with JSON scalar literals, note properties, `file.name`, `file.ext` and string/list `.length`. Default row order is the source path. It does not execute expressions.

Unsupported expressions, view settings, embeds, ambiguous links and missing headings fail explicitly. Extend the evaluator and tests when introducing new Base features. Live Base editing and interactive filtering remain part of the Obsidian source, while the published edition is a static snapshot.
