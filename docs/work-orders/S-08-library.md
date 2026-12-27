# S-08 · The library: books, articles, inscriptions

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-02, which makes the outline; E-10; E-11 |
| May run beside | S-03 to S-07; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026: 400 Arabic volumes (`aco`, 1,189 paths), 7,538 paths of `openarabicpe`, 1,020 of `wikisource`, 147 of `zenodo`, 75 of `pmc` (25 articles), 776 of `frus`; 11 archives of Oracc with 3,739 texts; 294 inscriptions of Heidelberg, 229 of them inside Syria; 1,135 rows of the table of Palmyra. 260 books are chosen and queued (`scripts/countries/syria-books.json`) |
| Second reader | no |

## Goal

Every book, article and inscription that a page cites has its own page: title, author, year, licence, and what rests on it. A visitor can go to the printed page or to the stone.

## Read

- The engine's `contracts/library.md` and `contracts/inscriptions.md`: the rows for Syria and the settings.
- `docs/engineering/03-information-architecture.md`, sections 2.10, 2.15 and 2.17.
- `/Volumes/LaCie/syria-museum-raw/sources-raw/decisions.md`, numbers 15, 19 and 22, and `syria-books-curation-notes.md`: what each book gives.

## Inputs

- Manifest sources of the size row; `edh` (`cc-by-sa`), `oracc` (`cc0`), `zenodo` 18934260 (Palmyra) and 12820382 (the tablets of Ugarit), `plos`, `mdpi`, `figshare`, `opencontext`, `constituteproject`, `un-digital-library`.
- Record classes: `source`, `work`, `object`. Example of a source, `schema/sources.json`: `source/baird-ruination-2020`. The slice has no example of `work`: see the engine's `fixture/data/work/test-00.jsonl`. An inscription: `object/column-inscription-for-zenobia-pat-293` of the slice.
- Not to be touched: the sources of S-01; the ids of the slice's articles.

## Steps

1. Read the state. Count the lines of `archive-org`: on 26 December 2026 there was none.
2. Write `ingest/library.json`: `v` 1; `off` []; `datasets`: the `source_id` prefixes of the Zenodo and Figshare items that are articles or tables of finds; `works`: {}. Write `ingest/article-titles.jsonl` with one row for each article whose file has no title: title, authors, journal, year, address, licence, each read on the article's own page.
3. **`schema/official-law.json`:** Syria's Legislative Decree 62 of 2013, article 4 (a) 3, leaves official texts free; the text stands in `modern/law/copyright/wipolex-sy015-ar.html`. Copy the article's number and its words from there. By it the constitutions of 1920, 1930, 1950, 1953, 1962, 1969, 1973, 2012 and 2025 may be quoted. English translations of them belong to their translators: read and cite.
4. Of the 400 Arabic volumes 180 were printed in 1931 or later: they get a record and a citation, and no page of them is copied. Their class in the settings is the one that the contract gives.
5. Write `ingest/inscriptions.json` with the defaults and `sites` {"zenodo:18934260":{"place":"place/palmyra","pleiades":"668331"}}. `edh` stands under a share-alike licence: its records go into data files of their own, `data/*-by-sa.jsonl.gz`, with the licence at their head. The step reads the outline of the country, `schema/geo/units-1.json`, which S-02 made.
6. Add the steps `library` and `inscriptions` after the routes. Plan, import. The slice's column of Zenobia is number 293 of the edition that the table of Palmyra names: one stone, one record. Look which id the importer gives it, and let the slice's record win by its `ext`. If the import gave the stone another id all the same, the row of `schema/former.json` is written after the import.
7. For each book that a content order names, look whether its title page and its page index are there. What is missing goes into one request to `ground-work`: the item, and the pages that are cited.
8. Write `docs/work-orders/books-by-order.md`: a part `## S-…` for each order from S-10 to S-55 with the sources of the harvest that serve it, by `source/…` id: the volumes on Damascus (224 of the 400), Aleppo (38), Homs and Hama; the articles by their place; the archives of Oracc by their city. The content orders read this list first.
9. **The communities' own books,** in the same file under `## S-30a`, `## S-30b` and `## S-30c`: the volumes whose author or publisher belongs to the community. For every volume the file says **yes** or **no**, with the page on which the author says so; a book about a community by somebody else is a no. The list to begin with, by the folder below `books-public-domain/aco/`, stands in S-30a and S-30b with its first answers, which come from the catalogue: read each title page and preface, and write down who the author says to be. An answer that the book changes goes to these orders in the pull request.
10. Import again, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A source whose title or address the hard block catches has no record and is not cited.
- Read and cite only, no copy of text or picture: every licence with NC or ND; an Arabic book of 1931 or later; the files of class `read-only`; “CC BY-IGO” without a version is a link only.
- A transcription by a third party is a citation only. The text of the Qur'an is never typed.
- No quotation over 40 words from any book, and none from a book that is not free beyond 25.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a book has no title page in the harvest and another edition would fit;
- two editions of one inscription read it differently and a page wants to print it.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py count ingest/base source least=43` | 43 or more: the sources of S-01, and those that another order has added since |
| `python3 -I docs/work-orders/proof.py count ingest/library source least=1` | one record for each distinct work of the inputs; the plan's number and this one are the same |
| `grep -c '^## S-' docs/work-orders/books-by-order.md` | 39: one part for each order from S-10 to S-55; a part without a source names the request |
| `grep -c PAT docs/work-orders/proof/S-08-palmyra.md` | 1 or more: the table of ten inscriptions of Palmyra that were compared with the data file, one of them the column of Zenobia |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-08-palmyra.md 10` | 10 rows, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: sources by licence class; the request to `ground-work`; inscriptions by script, for S-31.
