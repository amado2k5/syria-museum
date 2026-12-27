# S-61 · Search

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-31 for the letters |
| May run beside | every other order of group B; it changes `schema/search.json` and `schema/search-guides.json`, which no other order touches |
| Model | Sonnet |
| Size | 50 guides, 12 typed queries and 40 known people (the floors that S-71 sets), and a list of 200 questions |
| Second reader | no |

## Goal

Whoever types a name finds it: “Aleppo”, “حلب”, “Alep”, “Halab”, “Heleb”, “Deir ez-Zor”, “Der Ezzor”. A question that the museum cannot answer gets an honest sentence.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.22: the exact words of each state, and the spellings that are one; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.
- The engine's `docs/engineering/02-architecture.md`, the rows on search and guides.

## Inputs

- `schema/search.json` and `schema/search-guides.json` of the slice: `folds`; `guides` with `words`, `title`, `to`; `first` with `words`, `to`; `start.people`, a record id and a year each; `typed`, pairs of a query and an address.
- The records of S-02 to S-09 and their names.
- **Example** of a row of the 200: `| دير الزور | Arabic | a town | place/deir-ez-zor | place/deir-ez-zor | came-first |`; of a guide: “Three years” in `schema/search-guides.json`.
- Not to be touched: the engine's search index and `site/scripts/search.js`, except by a repair that a check asks for.

## Steps

1. Branch `wo/S-61-search` from `main`.
2. Write `docs/work-orders/search-200.md`: one table with 200 questions as people ask them: the words, script and language, the kind, the id of the page that must be the first answer (“none” for the ten that are nonsense words or places of other lands: no question is written for a person who has no record), the id that came first, and last the verdict: `came-first`, `rightly-none`, or the reason of the miss. At least 70 in Arabic letters, 10 in Armenian, 10 in Syriac, 5 in Hebrew, 10 in Greek, 15 in Kurdish in Latin letters, 25 French spellings of the Mandate (Alep, Lattaquié, Deir-ez-Zor, Soueïda), 20 with and without dots, macrons and “al-”, 25 villages and small towns, 10 that must find nothing.
3. Spellings that are one go into `schema/search.json`, as section 2.22 lists them: “al-” before a sun letter (ash-Sham, as-Suwayda), `ou`/`u`, `ch`/`sh`, `dj`/`j`, `q`/`k`, `gh` as one, ç, ê, î, ş, û with and without their signs. One fold at a time: run the 200 questions after each, and drop a fold that breaks an answer.
4. Write 50 guides into `schema/search-guides.json`: the words that people type, a plain title, and two to four pages. Every age, every land and every word of the header has one.
5. `first`: for each name that several records share (Antiochus, Damascus, Hama, Zaynab, Banias), the page that comes first, with a reason in the pull request.
6. `start.people`: 40 known people from at least ten ages and all five lands, women among them, none under a frame. `typed`: 12 questions of the list, with their answers; three objects of the slice have a new address since S-05.
7. Write `docs/work-orders/proof/S-61-search.mjs`: it asks the names index of `dist/` with the functions that the engine's own check uses (`answer` and `lookup` of `site/scripts/search-keys.js` of the engine; pattern: `tools/check/search.ts`) and writes the last two columns. Run it on the built site, repair, and run it again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A word that a frame leaves to its users leads to the page of the subject, and is never the title or the first line of the answer. “Kobani”, “Ain al-Arab”, “Golan”, “Hatay” and “Iskenderun” each find their page.
- A question for a blocked organisation finds nothing, and no guide mentions that something was left out. Such a question, or one for any person without a record, is not written into the list.
- No question of a real visitor is copied: the list is invented, and says so.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a private person who may be living is found by a name that the museum should not know;
- a fold for Arabic breaks a Kurdish name, or the other way round.

## Done when

| Command | Result |
|---|---|
| `node docs/work-orders/proof/S-61-search.mjs`, then `python3 -I docs/work-orders/proof.py table docs/work-orders/search-200.md 200` | 200 rows, 0 open |
| `grep -c -e came-first -e rightly-none docs/work-orders/search-200.md` | 190 or more; the 10 that must find nothing are all right |
| `python3 -I -c "import json;d=json.load(open('schema/search-guides.json'));print(len(d['guides']),len(d['start']['people']),len(d['typed']))"` | 50 or more, 40 and 12 or more; `npm run check` refuses a guide that leads to no record |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: the result by script and kind of question.
