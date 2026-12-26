# How the Iraq ground work was done: a log and a playbook for the next country

Kept by Claude Code (Opus 5.5) for the founder, from 26 December 2026. It follows Turkey's playbook (the section "For
the next country" of `docs/kickoff/turkey-lessons/groundwork-log-turkey.md`) and records every step in order: what was
run, which prompts went to Gemini and ChatGPT, what went wrong and how it was fixed.

**Syria comes after Iraq (founder, 26 December 2026), and it does not start until the Iraq ground work is completely
ready for Fable.** The founder answered Syria's questions ahead, on 26 December 2026: today's Syria in every era;
labelled perspectives (Sunni, Alawite, Druze, Christian, Kurdish, Ismaili and academic), with Hama 1982 and the war
since 2011 told from UN and academic sources under the hard block; English only; a new AuraDB Free account under
syria@islam.museum and a public repository `amado2k5/syria-museum`; no recording.

**Before Fable runs** for any country, the founder sets up its AuraDB account and its nine secrets (founder, 26
December 2026: "let us setup these accounts and secrets before we run fable, just remind me").

## The path, step by step

| # | Step | What was done | Output |
|---:|---|---|---|
| 1 | Founder questions first | One card: place and time, contested history including 2014–2017, language, accounts | `docs/kickoff/founder-decisions.md` |
| 2 | Working tree | `/Volumes/LaCie/iraq-museum-raw`, the working tree of the new public repository `amado2k5/iraq-museum`; Turkey's `.gitignore`, licence and check workflows (secret names changed to Iraq's) | |
| 3 | Reuse Turkey's harvesters | Turkey's `scripts/` copied (they take the country everywhere and carry the land filter, the wider pass without wars and periods, per-helper manifests, the errno 70 retry); Turkey's one-off `ocr_needed_append_r2.py` left out; Sorani and Egyptian Arabic wikis and Assyrian Neo-Aramaic, Aramaic, Egyptian Arabic and Southern Kurdish labels added to the compact file | `scripts/` |
| 4 | Country settings | Wikidata Q796 with Mesopotamia, Sumer, Babylonia, Assyria, the Akkadian Empire and the Abbasid Caliphate; the Kurdistan Region as an extra area; king, prime minister, president, Abbasid caliph and the Mongol wali of Baghdad as positions; the Yazidis, Mandaeans, Assyrians, Marsh Arabs, Iraqi Turkmen and Shi'i Islam in Iraq as subjects; a `land` block from the start (37 core states, 19 empires centred elsewhere, six neighbours inside the box); every id checked with the Wikidata API | `scripts/countries/iraq.json` |
| 5 | Files | Places, periods, geoBoundaries ADM1–3, World Bank, the 2005 constitution (read only), Unicode charts and Noto fonts for cuneiform, Syriac, Mandaic, Imperial Aramaic, Hatran, Old Persian, Parthian and Pahlavi | `scripts/countries/iraq-files.json` |
| 6 | Wikidata | The backbone query started: 41,442 items in the first union (Turkey's was 300,963: Iraq has far fewer Wikidata items), then compact, must-not-miss, the wider pass, compact and must-not-miss again | `logs/run-wikidata-chain.sh` |
| 7 | Gazetteer | Wikidata settlements of Iraq, type by type | `index/gazetteer/` |
| 8 | Helpers in parallel, on different hosts | Four from the start, all briefed by one file: books, ACO and cuneiform corpora; museums, coins and Commons; data, maps and modern Iraq; the survey of Iraq's digital museums. Hosts still busy with Turkey's runs (archive.org, Commons) wait on Turkey's pids | `docs/helper-brief.md`, `sources-raw/iraq-*-report.md` |
| 9 | islam.museum's own records | 15,732 records on origin/main (c497f919d7e) that touch Iraq, 9,159 about Iraq in their label or summary, read from git objects only | `existing-museum/iraq-records.jsonl` |
| 10 | Must-not-miss lists | After the wider pass (3,049 more items, 44,490 in all): 93 states and dynasties, rulers for 41 (1,687 rows), the top 1,490 people, 1,000 places, 784 sites, 654 events and 84 works of the land; 28 rows left out by the hard block | `index/must-not-miss/` |
| 11 | Source research, ChatGPT | The sources prompt rewritten for Iraq, pasted as an attached text in one chat with web search | `chatgpt-sources-prompt.md` |
| 12 | Source research, Gemini | Three batches, each in a new chat with Google Search: 34, 24 and 29 rows. Answers came as Python lists again; read as data with `ast`, never run | `sources-raw/gemini-*-iraq.*` |
| 13 | Digital museums survey | 46 projects; Iraq's official web presence is thin, Islamic Iraq is the least served, the cuneiform corpora are the strongest open sources | `docs/kickoff/digital-iraq-museums-survey.md` |
| 14 | Books and corpora (helper) | 536 IA items chosen by hand, 400 ACO volumes ranked out of 3,335, Oracc (197 zips), CDLI (read only), eBL, Sefaria, Wikisource; the IA download queued behind Turkey's | `sources-raw/iraq-books-report.md` |
| 15 | Museums and pictures (helper) | About 52,400 records and 3,401 open images at the freeze; 6,800 false matches withdrawn; prophet and Companion images withheld; Commons queued behind Turkey's | `sources-raw/iraq-open-museums-report.md` |
| 16 | Data, maps, modern Iraq (helper) | 22 manifests, 2,127 files, 5.7 GB; 2,687 village points joined from OCHA and OSM; the copyright law read | `sources-raw/iraq-data-maps-report.md` |
| 17 | Source resolution (helper) | 253 rows: harvested 131, covered 44, read-and-cite 26, link-only 21, rejected 32; six wrong Gemini identifiers replaced | `sources-raw/iraq-sources-resolution.md` |
| 18 | Concepts (ChatGPT) | Six concepts and twelve decisions; ChatGPT's pick "The Catchline" | `docs/kickoff/concepts-chatgpt/concepts.md` |
| 19 | Freeze | Manifests classified (17,390 lines), summary written, START-HERE, GROUNDWORK and the kickoff prompt | `START-HERE.md`, `docs/kickoff/fable-kickoff-prompt.md` |

## What went wrong, and how it was fixed

- **Iraq's Wikidata is small.** The backbone union was 41,442 items (Turkey's: 300,963), and 7,136 of the 7,950
  Wikidata settlements have no coordinates at all (checked on Wikidata: no P625). Coordinates must come from another
  open source (OCHA and HOT exports on HDX), joined by P-code or by name inside the admin unit, never by name alone.
- **Wars and periods in the state list again.** World War I and II and a "prelude to the 2026 Iran war" came in
  through state-like types. Fixed in `must_not_miss.py` too (it had only been fixed in `wikidata_extra.py`).
- **A lower-case mention slipped the hard-block screen.** An event whose description named a blocked group in lower
  case passed the case-sensitive pattern. Fixed with contextual patterns (the name after a preposition), keeping the
  generic phrase for a state governed by Islam (a Hamdanid description) as a non-match. Arabic labels were checked by
  hand: the only hits were the Talabani family name, a non-match.
- **"Ur" matched the Urdu key.** The first search of islam.museum's records for the city of Ur matched `ur:` in every
  label block (92,435 of 96,213 records). Fixed with a case-sensitive pattern that excludes the key.
- **Chatbots hide their full answer in a file.** ChatGPT printed 105 of 166 sources and kept the rest in its own
  workspace; its concepts came as a summary with the brief in a file. Asking it to print the rest inline, as one code
  block, avoided any download.
- **Sites that name ClaudeBot.** vHMML, the Iraqi Jewish Archive, the Rijksmuseum's and the ANS's images, the British
  Museum and the Louvre disallow ClaudeBot by name. A helper had saved vHMML's metadata through a path open to all
  agents; it was deleted. Brief helpers on this from the start.
- **Two downloads on one host.** Two helpers queued archive.org downloads that would have started at the same moment;
  the second now waits for the first.
- **Licence classes were missing** for the Copernicus elevation tiles and the UK Open Government and Open Parliament
  Licences; added to `common.py` (`copernicus`, `ogl`). A treaty whose text is public domain was classed
  non-commercial because the host's own notes are; corrected by hand.
- **For Syria:** start from Iraq's scripts (both fixes above), expect the same small Wikidata and coordinate gap, and
  screen in Arabic from the first day: the war since 2011 involves many groups on the blocked list. Put the
  ClaudeBot rule and the one-download-per-host rule in the helper brief. Expect Syria's material to overlap Iraq's
  (the Jazira, Syriac Christianity, the Abbasid and Ottoman provinces, Mari and Ebla in the cuneiform corpora): read
  Iraq's folder rather than download again.
