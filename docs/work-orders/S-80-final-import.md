# S-80 · The final import

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-65; `HARVEST-STATUS.md` gives Syria as FINAL. Its last step, `check:launch`, needs the orders that fill the floors: S-02, S-06, S-10 to S-19f, S-20 to S-24, S-30a to S-30c, S-31, S-32, S-40 to S-40c, S-50a to S-55, S-61 to S-63 |
| May run beside | S-70 to S-72 wait for it when it starts first; else nothing |
| Model | Sonnet; Opus for the looks and the reader |
| Size | the difference between the count of that day and the counts in the pull requests of S-02 to S-08. On 27 December 2026, 00:23 UTC, the state was GROWING, with 18,572 paths in 55 manifest files |
| Second reader | yes: the report of removed records, and every new picture that waited and that a look let pass |

## Goal

The museum holds what the ground work has gathered in the end, and nothing that a source has withdrawn.

## Read

- “Read the state first”, “Run an import” and “The look at a picture” of this folder's README.
- The orders S-02 to S-09: this order runs them again and changes none of their rules.

## Inputs

- `/Volumes/LaCie/country-museums/HARVEST-STATUS.md`; every manifest; the ledgers in `ingest/ledger/`; the settings files of S-02 to S-08.
- Sources that had no line on 26 December 2026: Wikimedia Commons, and the 260 books of `scripts/countries/syria-books.json`.
- **Example:** the pull requests of S-02 to S-08: the plan, the numbers and the reports stand there in the form that is wanted here.
- Record classes: all of them.

## Steps

1. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. Count the harvest, and put the table beside that of this folder's README: new sources, new paths, withdrawn paths.
3. For each source that is new, look into the order that names it (S-05 holders, S-06 sets, S-07 roads that waited for a book, S-08 books) and switch it on in its settings file as that order says. A holder that S-01 left out gets its row first, with the id of `contracts/objects.md`, section 5: `holder/penn-museum` with `source/penn-museum`.
4. Plan the whole import. Read the list of records that would be removed. A record that has an account, a stop in a gate, a line in `ingest/unit-lines.json` or a framed page is not removed in silence: find why its source went, then repair or take the text out with it. A person who is removed is named in no report of this repository: the pull request gives a number, and the id goes to the lead in your closing message.
5. Import. Picture looks as in S-06, flags and gaps as in S-09, with `flags:lock`. Renew `docs/work-orders/pictures-to-delete.md`, `docs/work-orders/missing.md` and `docs/work-orders/accounts.md`.
6. The accounts that are new in `docs/work-orders/accounts.md`: list them by order. If there are more than 30, the session that leads this folder writes follow-up orders; else write them here.
7. The pages that say “The museum has found no published text of …” or “This museum has read no source of its own for …”, the pages that wait (their rows in `docs/work-orders/QUESTIONS.md`), the three scripts without a typeface (S-31), and the communities of `/person/` with “Its page is not written yet.”: look whether the source is there now. Do the same for the papers of the United Nations that the founder saved since (`SAVE-BY-HAND.md`, the section on Syria): each page of S-30c and of S-50b to S-52 that names a missing paper in its closing part. If it is, the page's order is opened again, with two fresh readers.
8. **The lines of the governorates:** `node .engine/bin/museum.ts unit-lines`. For each governorate and age that has its first record now, write the line as S-65 says; for each that has lost its last one, take the line out; then `node .engine/bin/museum.ts unit-lines --fill`.
9. Second reader, checks, build, `addresses:lock`. An address that was public and is gone gets its row in `former` or `gone` of `schema/former.json`, after the import: the import, or `node .engine/tools/ingest/former.ts`, writes those whose heir it finds, and only the rest is written by hand.
10. **`check:launch` runs only when all the orders are merged that fill the floors:** S-10 to S-19f, S-20 to S-24, S-30a to S-30c, S-31, S-32, S-40 to S-40c, S-50a to S-55, S-61 to S-63, and S-65. If one of them is open, run `node .engine/bin/museum.ts check:launch --list` instead, copy its points into the pull request, and compare: none may come from this import. S-71 then runs `check:launch` itself.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The report gives one number for all private lists.
- A picture that must go is named for the founder by file, and deleted by the founder.
- What the ground work withdrew stays out: the two files of its decision 21 among them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 2% of the records would be removed;
- a withdrawn source is the only one under a framed page.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-80-reader.md` | one row for each removed place, state, object, work or monument and each new picture that waited, and last the answer; removed persons and events are one number under the table; 0 open |
| `python3 -I docs/work-orders/proof.py base` | 0 faults |
| `python3 -I docs/work-orders/proof.py pictures` and `python3 -I docs/work-orders/proof.py accounts all` | 0 waiting without a row in `docs/work-orders/QUESTIONS.md`; no record twice |
| `python3 -I docs/work-orders/proof.py since 2011` | 0 events without the flag or a frame |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |
| `python3 -I docs/work-orders/proof.py lines` | 0 faults |
| `node .engine/bin/museum.ts check:launch`, when every order of step 10 is merged; else `check:launch --list` | passes; else the list stands in the pull request, and no point of it comes from this import |

## Hand back

“Hand back, in every order” of this folder's README. Also: the two tables of counts; records added, changed and removed by class.
