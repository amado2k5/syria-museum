# S-09 · Flags, gaps, and the sharing out of the accounts

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-03; S-04; S-05; S-06; S-07; S-08 |
| May run beside | S-09a, which touches no record; no other, because it reads every record |
| Model | Sonnet; the second reader Opus |
| Size | every record of `data/`, counted with `wc -l data/*/*.jsonl`; estimated 14,000 to 20,000 after S-08, from the numbers of S-02 to S-08. The slice has 43 records in ten classes |
| Second reader | yes: every record that is flagged never shown, human remains, modern dead or contested, and a sample of 200 without a flag |

## Goal

Every record carries the flags that protect it, before anybody writes about it. The museum knows what it lacks, and each later order knows exactly which records are its own to tell.

## Read

- The engine's `docs/engineering/03-data-and-ingest.md`, sections 6 and 7; `docs/engineering/08-editorial-method.md`, sections 6, 7 and 11.
- `docs/engineering/05-editorial-frames.md`, sections 2, 3 and 6.
- “The look at a picture” and “How the accounts are shared out” of this folder's README.

## Inputs

- `data/`, `ingest/reports/`, `schema/flags.lock.json`, `contested` of `ingest/places.json` and `ingest/wikidata.json`, `schema/living.json`, and the six lists of `index/must-not-miss/`.
- Files to write: `docs/work-orders/accounts.md`, `ingest/reports/missing.json`, `docs/work-orders/missing.md`, `schema/gaps.json` (its lists `subjects` and `left` are empty in the slice), `schema/admin.json`.
- Example of a record that carries a frame: `topic/the-finds-of-dura-europos` in `ingest/selected/palmyra.json` (`"x":{"frame":"dura-europos-finds"}`), with its frame in `schema/perspectives.json`.

## Steps

1. Run the whole import once more with every step, and `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
2. List every flag with its number, and every flagged record by class. The second reader reads each of these records against its sources.
3. For each of the fifteen rows of the frames, section 2, find the records that it covers, and look that each has `contested` or its frame: persons, events, places, monuments, groups. What is missing goes into `contested` of `ingest/places.json` (a place) or of `ingest/wikidata.json` (a person, an event, a state, a work, a group), or as `"flags":["contested"]` into the list of a record by hand; then the import runs again. `schema/caution.json` is not touched.
4. **The years since 2011.** Read every record of a person, an event, a monument or a group with a date of 2011 or later, whatever its flags: no name of a blocked organisation in a label, a description, a relation or an alias; no word of section 2 that is left to those who use it; no private person who died in the war and is known only by that. A record that fails is repaired in the settings. When a person must go, nothing about it is written into the repository, not into `leave_out` and not into a report: the id goes to the lead in your closing message, and the pull request gives a number.
5. Read 200 records that have no flag, chosen as every n-th over all classes, and look for a prophet, a Companion, remains, the modern dead, and a living private person.
6. Every picture that waits gets its look, and the import and the packing run again.
7. Look that each of the fourteen rows of `units` in `schema/admin.json` has its `record`, and that the place is there.
8. Write `docs/work-orders/accounts.md` as “How the accounts are shared out” says: one table with the columns record (the id between backticks), label, class, age, land, importance, order. The order is the last column, and nothing else stands in it: the proof of each later order reads it. One order for each record. A record of two ages goes to the age of its beginning, a record of two lands to the first in the fixed order.
9. Write `docs/work-orders/missing.md` from `ingest/reports/missing.json`: for each class, how many records have no date, place, picture, licence or second source; for each age and each land, how many records there are; which states, places, buildings and works of `index/must-not-miss/` have no record, and why; for persons and events together one number, without a reason and without a list. Fill `subjects` of `schema/gaps.json` with the subjects of the frames and the alphabets of S-31, and `left` with the subjects that the museum leaves out on purpose, each with its reason, and never a person. Send `missing.md` to `ground-work` as one request, with those rows of the README's list “What the orders need and the harvest lacks” that have not come.
10. Second reader, repair in the settings, import again, check, build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No flag of `schema/flags.lock.json` is removed, `contested` included. A flag that seems wrong is a row of `docs/work-orders/QUESTIONS.md` with the id of the record.
- The reports name no private person, no id of a private list, and no blocked organisation: the number of the entry that the check prints is enough.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a record carries a flag that no rule explains;
- an age or a land has fewer than 20 record pages (`floors.chapter_pages` asks for them at the opening): name the class that is missing and the source that could fill it.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-09-reader.md 200` | one row for each flagged record and for 200 others, by id; 0 open |
| `python3 -I docs/work-orders/proof.py accounts all` | no record twice, no order that this folder lacks, the number for each order; the records of importance 1 without a row are ages, lands, sources and records under a frame: name any other |
| `python3 -I docs/work-orders/proof.py since 2011` | 0 events without the flag `contested` |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |
| `node .engine/bin/museum.ts private:check --on <today>` and `check safety` | 0; passes |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of flags; the table of records by age and land; the table of accounts by order: it is the size of each order of group B.
