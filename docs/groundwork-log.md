# How the Syria ground work was done: a log and a playbook for the next country

Kept by Claude Code (Opus 5.5) for the founder, from 26 December 2026. It follows Iraq's playbook
(`docs/kickoff/iraq-lessons/groundwork-log-iraq.md`, itself built on Turkey's) and records every step in order: what
was run, which prompts went to Gemini and ChatGPT, what went wrong and how it was fixed.

**Syria started on 26 December 2026, as soon as the Iraq ground work was ready for Fable** (amado2k5/iraq-museum PR 1
merged, main 94996a7), as the founder asked: "once you are completely done with iraq ground work, start on syria
ground work". The founder had answered Syria's questions ahead the same day (`docs/kickoff/founder-decisions.md`).

**Before Fable runs** for any country, the founder sets up its AuraDB account and its nine secrets (founder, 26
December 2026: "let us setup these accounts and secrets before we run fable, just remind me").

## The path, step by step

| # | Step | What was done | Output |
|---:|---|---|---|
| 1 | Founder questions first | Asked ahead, during Iraq: place and time, contested history (Hama 1982, the war since 2011), language, accounts | `docs/kickoff/founder-decisions.md` |
| 2 | Working tree | `/Volumes/LaCie/syria-museum-raw`, the working tree of the new public repository `amado2k5/syria-museum` (created 26 December 2026); Iraq's `.gitignore`, licence and check workflows (secret names changed to Syria's) | |
| 3 | Reuse Iraq's harvesters | Iraq's `scripts/` copied without Iraq's country files; Levantine Arabic, Kabardian and Adyghe labels added to the compact file; a comment misplaced in `common.py` during Iraq's freeze corrected in both folders | `scripts/` |
| 4 | Country settings | Wikidata Q858 with the Syria region, Bilad al-Sham, the Umayyad Caliphate, Roman Syria, Ottoman Syria and Aram-Damascus; the North and East Syria administration as an extra area; president, prime minister, Umayyad caliph and wali of Damascus as positions; Alawites, Druze, Ismailis, Kurds, the Syriac Orthodox Church, Armenians, Circassians, Turkmen and Arameans as subjects; a `land` block from the start (40 core states, 30 empires and shared states centred elsewhere, seven neighbours inside the box); every id checked with the Wikidata API | `scripts/countries/syria.json` |
| 5 | Files | Places, periods, geoBoundaries ADM0–3 (ADM0 is ODbL, ADM1–3 CC BY 3.0 IGO), World Bank, the 2012 constitution (read only), Unicode charts and Noto fonts for Syriac, Palmyrene, Nabataean, Ugaritic, Phoenician, Imperial Aramaic, cuneiform, Anatolian hieroglyphs, Armenian, Greek and Arabic | `scripts/countries/syria-files.json` |
| 6 | Wikidata | The backbone union: 33,524 items (Iraq's was 41,442, Turkey's 300,963), then compact, must-not-miss, the wider pass, compact and must-not-miss again | `logs/run-wikidata-chain.sh` |
| 7 | Gazetteer | Wikidata settlements of Syria, queued behind the Wikidata chain (one SPARQL job at a time) | `logs/run-gazetteer-after-wikidata.sh`, `index/gazetteer/` |
| 8 | islam.museum's own records | 11,586 records on origin/main (c497f919d7e) that touch Syria, 5,905 about Syria in their label or summary, read from git objects only; the script is kept this time | `scripts/existing_museum.py`, `existing-museum/syria-records.jsonl` |
| 9 | Helpers in parallel, on different hosts | Four from the start, all briefed by one file that now carries Iraq's lessons (the ClaudeBot rule, one download per host machine-wide, reuse of the material already in Iraq's and Turkey's folders): books, ACO and corpora; museums, coins and Commons; data, maps and modern Syria; the survey of Syria's digital museums. archive.org and Commons runs queue behind Iraq's waiters | `docs/helper-brief.md`, `sources-raw/syria-*-report.md` |
| 10 | Source research | ChatGPT (web search, the prompt pasted as an attachment, asked from the start to print every line in the chat) and Gemini, in parallel | `chatgpt-sources-prompt.md`, `gemini-sources-prompt.md` |

| 11 | Concepts | ChatGPT asked for six bold concepts, a comparison and twelve hard questions; its pick is "The Guest Entrance"; copied with its copy button, screened for blocked names (0) | `docs/kickoff/concepts-chatgpt/concepts.md` |
| 12 | Catalogue and resolution | 278 sources (ChatGPT 176, Gemini 102) merged; a fresh helper resolved each one: harvest 68, already covered 66, link-only 59, read-and-cite 54, rejected 31; 76 rows marked `next_harvest` | `catalogue/web-sources.jsonl`, `sources-raw/syria-sources-resolution.jsonl` |
| 13 | First commit | 231 files pushed to `amado2k5/syria-museum` main (a537ac7). The binary guard stopped the first try: two read-only article PDFs in `sources-raw/read-only/`; `.gitignore` now refuses PDFs and that folder's originals | |
| 14 | OCR queue | Syria's two Vision workers wait for Iraq's waiter (pid 70872), then for every worker to end | `logs/run-ocr-after-iraq.sh` |
| 15 | Helpers back | Data and maps (gazetteer join, HDX, PCL, land, constitutions, the copyright law, UN links); books and corpora (ACO with a 50 GB stop, 260 IA items, CDLI and Oracc subsets, Wikisource, Sefaria, OpenArabicPE, Syriaca.org); museums (Syria test, seeds from the drive, 219 Commons sets); the survey (60 projects) | `sources-raw/syria-*-report.md` |

## What went wrong, and how it was fixed

- **A full `find` or `grep` over the folder takes minutes** while a dozen jobs write to the drive: run them in the
  background, or name the folders.
- **`git add` on exFAT took over 20 minutes** for 231 files with the drive busy: commit from a background script and
  wait on its pid.
- **A helper saved two read-only PDFs under `sources-raw/`**, which the allow-list admits: the binary guard in the
  commit script caught them. Keep that guard, and keep binary patterns in `.gitignore`.
- **Most harvests queue behind the earlier countries' jobs** (archive.org, Commons, OCR, GitHub): the freeze lists
  them as queued, and every one is resumable.
- **The ANS** disallows ClaudeBot site-wide: refused for Syria, and Iraq's 1,728 ANS records were withdrawn the same
  day (Iraq PR 2).

**27 December 2026: fuller ruler lists, and no states among the events.** Wikidata often ties a ruler to a state only in words
("third sultan of ..."), not by a formal link. `scripts/must_not_miss.py` now reads those words and follows crowned fathers and sons. Such
rows carry `linked_by`: they are leads, to be checked against a source before a page calls the person a ruler. A name that a state shares
with a region stands under `region:<id>`. Former states no longer stand in the list of events. Work orders written before this day quote the older counts.
