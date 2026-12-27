# S-63 · The home page, the wall and the landing pages

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-18, S-19, S-19a, S-19b, S-19c, S-19d, S-19e, S-19f; S-20, S-21, S-22, S-23, S-24 |
| May run beside | S-50a to S-55, S-61, S-62; it shares `site/templates/lists.ts` and `site/strings/en.json` with S-31 (“Files that several orders write”) |
| Model | Opus for the words; Sonnet for the templates |
| Size | 9 landing pages (`/`, `/course/`, `/place/`, `/script/`, `/topic/`, `/person/`, `/gate/`, `/az/`, `/map/`), 16 ages, and 80 pages of a land in an age (16 by 5) |
| Second reader | no; a fresh reader comes in S-71 |

## Goal

The home page and each page behind a word of the header show the real museum: true numbers, sixteen courses of the same height, five stones in each, and a way on from everywhere.

## Read

- `docs/engineering/03-information-architecture.md`, sections 1, 2.1 to 2.7, 2.9, 2.11 to 2.13, 2.20, 2.23, and 3 to 7; `docs/engineering/01-concept.md`, sections 1, 2, 4 and 11; `docs/engineering/02-journeys.md`, section 1.
- `docs/engineering/04-design-system.md`: the courses, the two grounds, the themes.

## Inputs

- The slice's templates `site/templates/landings.ts`, `lists.ts` and `tools.ts`, `site/museum.ts`, `site/strings/en.json`; `content/home-pairs.json`.
- **Example:** the slice's own pages: `npm run build`, then `dist/index.html`, `dist/course/index.html`, `dist/place/index.html`.
- The records and texts of groups A and B. Record classes: all; none is changed.
- Not to be touched: a text of another order. A fault in one goes to its order as a line in the pull request.

## Steps

1. Branch `wo/S-63-landing-pages-and-home` from `main`.
2. **The home page,** section 2.2: choose the three pairs of `content/home-pairs.json` anew by this rule: three objects with an open picture that passed its look, a `found_at` with a page, and an account; of three different ages and three different lands. **The order decides, and no eye:** sort the objects that pass by the number of sources in `src`, the most first; then by importance, 1 before 2 before 3; then by id, by the alphabet. Take the first; then go down the list and take each time the next object whose age and whose land are both new, until there are three. If the list ends before that, begin again with its second object as the first. Its own two gates name the age and the place of the first pair.
3. **The wall,** section 2.3: sixteen courses of the same height, each with its five stones, and each stone with the number of its records. An age with little keeps its course and its sentence.
4. Places, Alphabets, Crafts, People, Gates and the lists A to Z, each with its blocks in the order written in its section. Each number is counted from the data and has its `data-claim`, as section 6 asks.
5. **The Orontes as a third column.** The concept and section 7 leave it to the number of records. The rule: count the records of the Orontes, the north and the south in each age (S-09's table). When the Orontes has at least four fifths of the smaller of the other two in nine ages or more, it gets a third column on screens of 1,200 pixels or wider, in the blocks 4 and 6 of section 2.4 alone. Else nothing changes. Write the count and the answer into `docs/engineering/decisions.md`.
6. The pages `/course/<age>/<land>/`: all eighty are there. One without a record says so in the words of `cross.none`, and leads on to the next age of the same land.
7. **What the museum promises.** The smoke test of a deploy asks for one page of each family in `families` of `site/promises.json`. The content orders have made families that the slice did not have. Add one line, sorted by name, for each class that now has a page in `dist/`: `area`, `event`, `group`, `holder`, `monument`, `route`, `source`, `state`, `topic`, `work`, each as `"event": "/event/"`; the script pages as `"script": "/script/"`. A class without a page gets no line. No other part of the file changes: `atlas` belongs to S-60.
8. Walk from every word of the header to a record and back without the browser's Back key. Repair in the theme.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No number is typed. No “largest”, “oldest” or “first” without a source.
- The five lands have the same size, weight and order everywhere: the north, the south, the coast, the Orontes, the east.
- A page that waits for its readers is named without a link.
- An object under a frame, with a caution flag or without an open picture is none of the three pairs; the build stops at one.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a landing page has a block that no record can fill: leave it out as section 2 allows, or ask when section 2 does not say.

## Done when

| Command | Result |
|---|---|
| `npm run check:built` | passes; every `data-claim` equals its count |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-63-blocks.md 9` | one row for each landing page: address, the blocks that its section names, the blocks in the built page in their order, and last “the same” or what was left out by which rule; 0 open |
| `ls -d dist/course/*/*/` piped to `wc -l` | 80 |
| `grep -o 'id="c-[a-z0-9-]*"' dist/course/index.html` piped to `sort -u` and `wc -l` | 16 |
| `grep -c -i orontes docs/engineering/decisions.md` | 1 or more: the count and the answer of step 5 |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures of the home page and of the wall at 390 and 1440 pixels in both themes.
