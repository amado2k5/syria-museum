# syria.islam.museum: start here

**Purpose (founder, 26 December 2026).** Everything in this folder is ground work for Claude Fable 5.2, which designs,
builds and prepares the deploy of syria.islam.museum from it. The kickoff prompt is
`docs/kickoff/fable-kickoff-prompt.md`.

**Where things live.** This folder (`/Volumes/LaCie/syria-museum-raw`) is the working ground and the working tree of the
public repository `amado2k5/syria-museum`. Git holds the scripts, source lists, decision records, the catalogue, the
summaries and these notes. The downloaded books, images, data and indexes stay out of git (`.gitignore` admits only
listed paths and refuses PDFs). The Morocco, Turkey and Iraq folders (`/Volumes/LaCie/morocco-museum-raw`,
`/Volumes/LaCie/turkey-museum-raw`, `/Volumes/LaCie/iraq-museum-raw`) are on the same drive: read them, never write to
them, and always set `MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw` when you run a script here.

## Read in this order

1. `docs/kickoff/founder-decisions.md`: what the founder has decided (scope, contested history, Hama 1982 and the war
   since 2011, language, graph database, no recording, the door on islam.museum, the subdomain, the R2 folder) and what
   is still open.
2. `GROUNDWORK.md`: the scope, and every folder with its source, script, licence and use.
3. `groundwork-summary.json`: the counts measured on the disk and in the manifests (run
   `MUSEUM_RAW=$PWD python3 scripts/groundwork_summary.py` again for fresh numbers).
4. `sources-raw/decisions.md`: the judgements made while gathering: which sources to trust, licences, refusals, the
   hard block.
5. The helpers' reports: `sources-raw/syria-books-report.md`, `syria-open-museums-report.md`,
   `syria-data-maps-report.md` and `syria-sources-resolution.md`.
6. `docs/kickoff/egypt-lessons/`, `morocco-lessons/`, `turkey-lessons/` and `iraq-lessons/`: two audits of
   egypt.islam.museum, its engineering lessons and hosting document, and the earlier groundwork.
7. `docs/kickoff/digital-syria-museums-survey.md`, `docs/kickoff/concepts-chatgpt/concepts.md`,
   `docs/kickoff/islam-museum-survey.md`.
8. `docs/groundwork-log.md`: how this ground work was done, step by step, with what went wrong.

## State at the freeze, 26 December 2026, about 11:40 UTC

- Manifests: 5,745 lines in `manifests/harvest_manifest-*.jsonl`; the classified copy
  `manifests/harvest_manifest.classified.jsonl` gives every line a licence class (pd 2,279; cc0 1,644; cc-by 868;
  cc-by-sa 536; us-gov 302; copernicus 34; ofl 18; unicode 17; official 17; read-only 15; odbl 14; nc-nd 1). About
  39.5 GB on disk; counts of files per folder are in `groundwork-summary.json`.
- Books: 194 of the ACO volumes (about 31 GB, still downloading, stops at 50 GB in rank order); the 260 Internet
  Archive items queued behind Iraq's book download, so none had arrived. OCR had not started (it waits behind
  Morocco's, Turkey's and Iraq's).
- Ancient texts: CDLI's Syria subset (read only), 11 Oracc zips, the Ugarit Texts Database, the Palmyra inscriptions,
  the Hebrew Bible of the Aleppo Codex tradition (Sefaria), 342 Wikisource texts, Syriaca.org (running).
- Objects and images: the Met (186, running), Penn (1,941 rows), the Smithsonian (2,513 records), Princeton (240,
  running), AIC (183), Cleveland (63), the Walters (45), the Gertrude Bell Archive (65 photographs); the rest of chain B
  and Wikimedia Commons (219 sets) queued; the ANS refused (decision 10).
- Wikidata: 36,888 items in `index/wikidata/compact.jsonl.gz`; must-not-miss lists in `index/must-not-miss/` (70
  states and dynasties, 1,110 ruler rows, and the top people, places, sites, events and works of the land).
- Gazetteer: 5,554 places in `index/gazetteer/`, 4,781 with a point after the OCHA and OpenStreetMap join.
- Modern: 31 FRUS volumes, the constitutions, the copyright law, UN links, the 2023 earthquake.
- Catalogue: 278 web sources in `catalogue/web-sources.jsonl`, each resolved in
  `sources-raw/syria-sources-resolution.jsonl`.
- Graph database: not created yet (founder's list, item 1). Secrets of `amado2k5/syria-museum`: none set yet (item 2).

## Jobs still running or queued at the freeze

Every one is resumable: run the same command again and it skips what its manifest records. Run each from this folder
with `export MUSEUM_RAW=$PWD`. Check whether each is still alive (`ps -p <pid>`) before you start it again.

| Job | Pid at the freeze | Log | Resume |
|---|---|---|---|
| The Met, by place (chain A), then the image check | 4353 (met.py 24904) | `logs/met.log` | `nohup scripts/run/syria-open-museums-A.sh > /dev/null 2>&1 &` |
| Chain B: Princeton (running), then Mia, the Rijksmuseum, NGA, Wellcome, ikmk, Cleveland, the image check | 4358 | `logs/princeton.log` and the others named in `sources-raw/syria-open-museums-report.md` | `nohup scripts/run/syria-open-museums-B.sh > /dev/null 2>&1 &` |
| Wikimedia Commons, 219 sets | waiter 4367 (behind Iraq's Commons run and chain A) | `logs/commons.log` | `HARVEST_MANIFEST=commons python3 -u scripts/commons.py syria`, only once no other Commons job runs |
| ACO volumes, up to 50 GB | 6552 | `logs/aco.log` | the command in `sources-raw/syria-books-report.md` (`ACO_MAX_GB=50`, `ACO_COPY_FROM`, `ACO_KARMS`) |
| Internet Archive books (260), then the book index | waiter 6422 (behind Iraq's book downloads, pids 74215 and 85274) | `logs/books-waiter.log`, `logs/books.log`, `logs/index-ia-books.log` | `HARVEST_MANIFEST=books python3 -u scripts/books.py syria`, then `python3 -u scripts/index_ia_books.py syria` |
| The 1923 Mandate reports (archive.org) | 4426 | `logs/syria-data-queue-ia.log` | `nohup logs/run-syria-data-queue-ia.sh > logs/syria-data-queue-ia.log 2>&1 &` |
| Syriaca.org subset (places done; persons and works next) | 4372 | `logs/syriaca.log` | `HARVEST_MANIFEST=syriaca python3 -u scripts/syriaca_subset.py syria` |
| OpenArabicPE (*al-Muqtabas*, *al-Haqa'iq*) | waiter 6882 (behind Iraq's GitHub job) | `logs/texts-git.log` | `scripts/run/texts_git_after_iraq_git.sh` |
| Sbath's manuscript catalogue (ULB Bonn, IIIF, one page every 10 s) | 16119 | `logs/res-bonn.log` | `nohup logs/run-res-bonn.sh > logs/res-bonn.log 2>&1 &` |
| Source-resolution queue: GitHub, then archive.org, then Wikimedia uploads | 16120 | `logs/res-queued.log` | `nohup logs/run-res-queued.sh > logs/res-queued.log 2>&1 &` |
| Apple Vision OCR | waiter 11258 (starts two workers when Iraq's have ended; Iraq's start after Turkey's, Turkey's after Morocco's) | `logs/ocr-after-iraq.log`, then `logs/ocr-worker-1.log`, `-2.log` | `for i in 1 2; do COUNTRY=syria nohup scripts/ocr_queue2.sh $i >/dev/null 2>&1 & done`, only while no other OCR worker runs on the Mac |

After the harvests stop: rerun `scripts/screen_texts.py` over the Wikisource texts, run
`HARVEST_MANIFEST=recheck python3 scripts/recheck_matches.py syria smithsonian`, run `scripts/classify_manifest.py` and
`scripts/groundwork_summary.py` again, run `scripts/check_images.py commons gertrude-bell`, and delete the `._*` files
that macOS wrote in this folder's harvest folders (never inside another museum's folder).
