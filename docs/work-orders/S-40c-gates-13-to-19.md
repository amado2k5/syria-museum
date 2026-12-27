# S-40c · Gates 13 to 19

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-40 |
| May run beside | every other order of group B, the other two orders of gates among them; it shares `ingest/own-manifest.jsonl`, `ingest/alt.json`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus |
| Size | Seven gates of 600 to 1,200 words, each with five to eight parts |
| Second reader | no: no gate touches a subject of the frames |

## Goal

Seven more gates stand open: the numbers 13 to 19 of the list. Each sets two things side by side and then goes on from one real place or thing to the next.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.13; `docs/engineering/02-journeys.md`, sections 2.2 and 2.3.
- “A text and its citations” and “The proof of a content order” of this folder's README.

## Inputs

- `docs/work-orders/stories-for-the-founder.md`, the numbers 13 to 19: title, line, kind, halves, stops by record id, sources.
- **Example:** `content/en/story/three-years.md` with its `.cites.json`: the head has `title`, `kind` and `line`; a part has `:: place`, `:: period`, `:: picture` and `:: see`.
- The records and accounts of the stops. Record class: `story`, made by the build from the file; no record of another class is changed.
- Files that this order writes: `content/en/story/<slug>.md`, one for each gate, with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; rows of `ingest/alt.json`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it.

## Steps

1. Branch `wo/S-40c-gates-13-to-19` from `main`. Look that each stop still has its record and no frame. A stop that has gone is replaced by the next full record of the same land and age, by the alphabet; if fewer than five are left, stop that gate and write a question.
2. Write each gate: an opening of 40 to 80 words that says what is told; then **the two halves,** the first two parts, each with a `:: picture`, a `:: place` or a `:: see`, or the build stops; then three to six further parts under “What the one says of the other”. Each part has 80 to 180 words, its place, its age, the records it names, and one citation or more; the whole has three sources or more.
3. A road and a town give the distance between the stops, as `proof.py road` prints it from the positions of the records (a straight line: say “about”). A life goes by dates. A craft shows the thing, the hand and the tool, each from a source. A river goes from its source to its mouth.
4. A picture for a part only when it passed its look and has its row in `ingest/alt.json`.
5. Read each gate aloud against its sources. A sentence that no source carries goes out.
6. Build; look at `/gate/`, each new page at 390, 844 × 390 and 1440 pixels, and the pages of the ages that now list it; `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title, the halves and the stops are those of the list; only a stop whose record has gone is replaced, as step 1 says. Nobody swaps one gate for another.
- No sentence on a subject of the frames beyond one dated line. No “imagine”, no invented speech, no feeling put into a person of the past.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the material shows that a gate touches a subject of the frames after all: it goes out of the list, and the question names it.

## Done when

| Command | Result |
|---|---|
| `git diff --name-only --diff-filter=A main...HEAD -- content/en/story` piped to `grep -c '\.md$'` | seven: the numbers 13 to 19 of the list, or fewer with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py parts` with the new gates | each 600 to 1,200 words and five to eight parts; the first two name a picture, a place or a record; each part has a citation |
| `python3 -I docs/work-orders/proof.py cited 5/3` with the new gates | 5 citations or more and 3 sources or more in each |
| `for f in $(git diff --name-only --diff-filter=A main...HEAD -- content/en/story | grep "\.md$"); do s=$(basename $f .md); if ! test -f dist/gate/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words, parts and sources of each gate.
