# S-71 · Ready to open

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-70, which needs all of group B: S-10 to S-19f fill the floors of the ages; these, S-20 to S-24, S-30a to S-30c, S-31, S-32, S-53 and S-50a to S-55 the accounts and the read pages; S-40 to S-40c the gates; S-61 the guides, the people and the typed queries; S-65 the lines of the governorates |
| May run beside | nothing |
| Model | Sonnet; the reader Opus |
| Size | 8 journeys, 7 workflows, one list of launch checks |
| Second reader | yes: a fresh reader who has seen nothing of this folder walks the eight journeys of `docs/engineering/02-journeys.md` and reports where it got lost |

## Goal

The founder gets one message with everything that is needed to open the museum: what is ready, what to start in which order, with which fields, and what to look at afterwards.

## Read

- The engine's `docs/runbook.md`, from “Before anything” to “Roll back”; `docs/engineering/02-journeys.md`, section 2: eight journeys.
- `docs/engineering/06-registry.md` of the engine: the head of the page and the registry.

## Inputs

- `museum.json` with its floors; `docs/work-orders/pictures-to-delete.md`; `docs/work-orders/QUESTIONS.md`; `.github/workflows/` of the museum.
- The clean-up script of islam.museum, `scripts/r2-cleanup.mjs` in `amado2k5/islam-museum`: read on GitHub, never edited.
- **Example** of the table of the fields: the engine's `docs/runbook.md`, “The fields of each workflow”, for the names of the fields: this order writes the row of Syria into `docs/work-orders/launch.md`.
- Record classes: all, counted. Files that this order writes: `museum.json`, `docs/work-orders/launch.md`.

## Steps

1. Branch `wo/S-71-ready-to-open` from `main`. **The floors of `museum.json` are those of the slice and far too low.** Set them for the opening:

   | Floor | Slice | At the opening |
   |---|---|---|
   | `chapter_words` | 60 | 300 |
   | `chapter_citations` | 1 | 5 |
   | `chapter_pages` | 3 | nine tenths of the pages of the **thinnest** age, as `derived/coverage.json` counts them after `check:launch`, rounded down; never below 20 |
   | `cornerstone_accounts` | 0.1 | 1 |
   | `major_accounts` | 0 | 0.5 |
   | `stories` | 1 | 20 |
   | `guides` | 1 | 50 |
   | `start_people` | 1 | 40 |
   | `typed_queries` | 1 | 12 |
   | `min_nodes` | 12 | the proposal of S-62, compared with a new `graph:plan` |
   | `min_pages` | 30 | nine tenths of the pages that the build has, rounded down to a hundred |

   `connections` and `same_point` stay. **These numbers are decided. Whoever builds never lowers one:** a floor that the museum does not reach goes to “Stop and ask”, with the count, the age or the page that is thin, and the order that owes it.
2. **`max_writes` is a ceiling and no floor:** above it a deploy stops. It is 2000 today, for the slice. Take the number of files of the build, `find dist -type f -not -path 'dist/_meta/*' | wc -l`, and set `max_writes` to it, rounded up to the next thousand: a first deploy writes every file once. The pictures and the tiles have their own runs, whose number the founder reads from the plan and types into the field. Compare the sum of all (the pages twice, for UAT and production) with “R2 writes are shared” of the runbook.
3. `node .engine/bin/museum.ts unit-lines` once more: where a governorate has a record of an age now and its entry still says `{"none":true}`, write the line as S-65 says. The other orders of group B made records after S-65.
4. `node .engine/bin/museum.ts check:launch`. Repair each finding, or name the order that owes it and stop. What its checks read, and which order writes it:

   | Check | Asks for | Written by |
   |---|---|---|
   | `coverage` | words, citations and record pages of each age; accounts of the records of importance 1 and 2 | S-10 to S-19f; every order that `docs/work-orders/accounts.md` names |
   | `places-complete` | the fourteen governorates: page, name in Arabic, position, a line for each of the sixteen ages | S-02, S-65 |
   | `ready` | stories; guides, people to start with, typed queries; `derived/media/packs.json`; nodes of the graph; the card of the home page | S-40 to S-40c; S-61; S-06; S-62; S-63 |
   | `second-reader` | the line of each framed page and each card | S-17, S-30a to S-30c, S-31, S-50a to S-55, S-53 |
   | `verified`, `own-voice` | no open note of a writer, no word of judgment | the order of the text |
   | the flags and the registry | the lock of the flags; the entry of this museum | S-09; the lead |
5. The fresh reader walks the eight journeys on the built site, one by one, as the person that each describes, and writes where it was lost, what it did not understand and what it missed. Repair, and let the reader walk the failed ones again.
6. Look that the folder `syria` is on the protected list (`SEPARATE`) of islam.museum's clean-up script: `gh api repos/amado2k5/islam-museum/contents/scripts/r2-cleanup.mjs -H 'Accept: application/vnd.github.raw' | grep -n syria`. `check:launch` asks the same. If it is not there, write the line for the founder; do not edit.
7. Write `docs/work-orders/launch.md`: the steps of the runbook with their order for this museum; the table of “The fields of each workflow” with every field that is known, and **“the founder reads it from the plan-only run”** where the runbook asks for one, because plan-only runs are the founder's too; the pictures to delete; the estimate of writes (new files of pages, pictures and tiles, counted from the build) against the budget that the museums share; the secrets **by name only**.
8. The open rows of `docs/work-orders/QUESTIONS.md` with what the site does until each is answered.
9. Write the message to the founder as the first part of `docs/work-orders/launch.md`, under “To the founder”, at most 300 words, and copy it into the pull request. The session that leads this folder reads the pull request and hands the message on. Start nothing.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No workflow, no deploy, no upload and no dry run is started.
- No secret is asked for, read, printed or written down.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the museum does not reach a floor of step 1, or the thinnest age has fewer than 23 pages, so that nine tenths are below 20;
- `check:launch` fails for a reason that no order owns;
- the sum of all writes does not fit into what is left of the month's free million, less the fifth that the runbook keeps for repairs.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check:launch` | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-71-journeys.md 8` | eight journeys: who, the way that was walked, where the reader was lost, and last what was repaired; 0 open |
| `grep -c 'the founder reads it from the plan-only run' docs/work-orders/launch.md` | 3 or more: `max_writes` of the runs for UAT, production and media, as the runbook's table has them |
| `find dist -type f -not -path 'dist/_meta/*'` piped to `wc -l`, and `grep max_writes museum.json` | the second is the first, rounded up to the next thousand |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: the message for the founder, as it was sent.
