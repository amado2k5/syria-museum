# S-40 · Gates: the first gate, and the choice of the next nineteen

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-07 for the roads |
| May run beside | every other order of group B; it shares `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | 1 gate to look at and a list of 30 candidates; the floor of `museum.json` is 20 stories at the opening, so 19 are chosen |
| Second reader | no: no gate of this list touches a subject of the frames |

## Goal

The next nineteen gates are chosen by count from what the museum really holds, so that every age and every land has its gates. The first one, “Three years”, still stands after the import.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.13; `docs/engineering/01-concept.md`, sections 1, 3 and 11; `docs/engineering/02-journeys.md`, sections 2.2 and 2.3.
- `docs/engineering/05-editorial-frames.md`, section 2: the subjects that are never in the list.
- “A text and its citations” of this folder's README.

## Inputs

- The slice's gate: `content/en/story/three-years.md` with its `.cites.json`. Its first two parts are the two halves; a part has `:: place`, `:: period`, `:: picture` and `:: see`.
- `docs/work-orders/accounts.md`, and the table of records by age and land of S-09.
- **The decision of 26 December 2026:** the 30 candidates are found by the rule of step 3 and the 19 chosen by that of step 5, not by hand.
- Files that this order writes: `docs/work-orders/stories.json`, for example `{"stories":[{"title":"…","line":"…","kind":"a craft","stops":["object/…","place/…"],"sources":["source/…"],"taken":1}]}`, where `taken` is 1 to 19 or left out; `docs/work-orders/proof/S-40-choose.py`; `docs/work-orders/stories-for-the-founder.md`; the gate “Three years”, if a stop of it changed.

## Steps

1. Branch `wo/S-40-stories` from `main`.
2. Open `/gate/three-years/`: each `:: see` still leads to a record after S-05 gave three objects new ids; its two halves still name a picture, a place or a record. Repair what does not.
3. **Find 30 candidates by count,** five of each kind. For each kind list the heads, the highest count first; of two with the same count the first by the alphabet. Leave out every head and every stop that has the flag `contested`, a frame, or a subject of section 2 of the frames. A head needs five stops with a record. Take the first five heads of each kind; of a head with more than eight stops take the eight with the most sources in `src`.

   | Kind | Head | Its stops | The count that ranks it | Title |
   |---|---|---|---|---|
   | a town | a `place` | the records of the class `monument` with `located_in` to it | those monuments | <Place>, building by building |
   | a road | a `route` | its `stops` that have an `id` | those stops | Along <the road> |
   | a craft | a kind of `object` | the places and monuments of its `found_at` and `made_in`, and the objects themselves | the objects of that kind | <The kind, plural>, from place to place |
   | a life | a `person` of importance 1 or 2 who died before 1946 | the places, monuments, events, objects and works that the record is tied to | those records | <Person>: a life in places |
   | a river | a `place` of the kind `river` | the towns, sites and monuments that the article on the river in the English Wikipedia names as lying on it, in the order from its source to its mouth | those records | Down the <river> |
   | a book | a `source` of the kind `book` | the places, monuments, objects and persons whose `src` or whose account names the book | those records | What <author> saw, or: What <book> tells |

   If a kind has fewer than five heads, the next heads of the other kinds fill its places in turn, in the order of this table. Then look at the whole: each of the sixteen ages is touched once or more, each of the five lands twice or more, and no more than ten candidates lie in one land. While an age or a land is short, take the next head down the lists, kind by kind in the order of the table, that touches it, in place of the lowest candidate whose loss makes nothing short. While a land has more than ten, its lowest candidate gives way to the next head that lies elsewhere. A candidate **lies in** the land that holds more than half of its stops, and **touches** every age and every land that a stop has. The one line of each says what is told, without a judgment.
4. A stop counts as **full** when its record exists and has two sources or more in `src`. `proof.py stories` prints for each candidate the land that it lies in and its full stops, and for all together the ages and lands.
5. **Choose nineteen by this rule,** with a small script, `docs/work-orders/proof/S-40-choose.py`, that reads `stories.json` and writes `taken`. (a) What is still missing: each age that no chosen gate touches counts 1; each land counts 2, less the chosen gates that touch it, never below 0. “Three years” counts as chosen from the start. (b) Take the candidate that fills the most of what is missing. (c) If two fill the same, take the one with more full stops. (d) If they are still equal, take the first by the alphabet of the titles. (e) Skip a candidate that would make more than six of the twenty gates, “Three years” among them, lie in one land. (f) When nothing is missing, go on with (c), (d) and (e) until there are nineteen.
6. **Every gate is a pair.** For each of the nineteen write into `stories.json` which two of its stops are the two halves: the first is told, the second is shown, and the two speak of one thing (a stone and the town where it stood; a book and the building that it describes).
7. Write `docs/work-orders/stories-for-the-founder.md`: the nineteen, numbered 1 to 19 in the order in which the rule took them, each with its row of step 4, its halves, its stops and its sources; then the eleven that were not taken. The list is for the founder's information: name it in the pull request. Nobody waits for an answer. S-40a, S-40b and S-40c write the gates.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A subject of the frames, section 2, is never in the list, and no stop is a page under a frame: no Mandate revolt, no Golan, no Siffin, no head of John the Baptist, no finds of Dura-Europos abroad, nothing of the years since 2011.
- A candidate without five stops that have a record is no candidate.
- The rule gives the list. Nobody puts Palmyra into it by taste.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 30 candidates can be found, or the rule ends with an age or a land still missing: hand over what there is, with the ages and lands that are thin.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py parts content/en/story/three-years.md` | no fault: each part has a citation, and the first two name a picture, a place or a record |
| `python3 -I docs/work-orders/proof.py stories` | no fault: 30 candidates, 19 of them numbered, no stop without a record; the candidates, and the chosen with “Three years”, touch each age once or more and each land twice or more; at most 10 of the candidates and 6 of the twenty lie in one land |
| `python3 -I docs/work-orders/proof/S-40-choose.py`, run twice, then `git diff --stat docs/work-orders/stories.json` | empty: the same nineteen in the same order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the nineteen by title and line, for the founder's information.
