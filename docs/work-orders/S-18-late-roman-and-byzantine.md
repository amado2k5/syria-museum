# S-18 · Age 9: Late Roman and Byzantine

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 30 to 50 accounts, from 38 persons, 17 places and buildings and 2 battles of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every sentence about a dispute of doctrine or about a saint's relics |

## Goal

The page “Late Roman and Byzantine” at `/course/late-roman-and-byzantine/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of the limestone villages, whose churches, presses and houses still stand to the roof.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/late-roman-and-byzantine` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Syriaca.org, 679 files with their terms in the manifest, for persons, places and works in Syriac; Vogüé, `syriecentralearc01vogu` and `syriecentralearc02vogu`; the Princeton expedition of 1904 and 1909, `publicationsdivi01prinuoft`; Theodoret and the Syriac life of Simeon, `jstor-592644`; Duval, `lalittraturesy00duva`; Baumstark, `geschichtedersyr00baumuoft`; the article on earthquakes and floods at Sergiopolis, `articles/pmc/PMC7378183/`; Heidelberg's inscriptions. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/late-roman-and-byzantine.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-18-late-roman-and-byzantine` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: emperors at Constantinople, councils and the churches that did not accept them, told by date and by what each side held; villages that grew rich on oil and wine
   - The north: the villages and their churches: Serjilla, al-Bara, Qalb Loze, Saint Simeon and his pillar; Qinnasrin
   - The south: the churches of Izra and Bosra; the Ghassanid leaders at Jabiyah and what an inscription says of them; Maaloula
   - The coast: what a source gives of Laodicea and its bishops, or the plain sentence
   - The Orontes: Apamea's school of philosophers and its mosaics; Qasr ibn Wardan
   - The east: Resafa and Sergius; Halabiye on the river; the war with Persia; Callinicum in 388 and its burned synagogue, by the letter of Ambrose
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Dead Cities Q393841, Serjilla Q1132299, Bara Q310049, Qalb Loze Q984315, Church of Saint Simeon Stylites Q1112125, Barad Q896731, Resafa Q631407, Halabiye Q903630, Qasr ibn Wardan Q2662617, Battle of Callinicum Q1265750, Battle of Barbalissos Q2665461, Namara Q11938355, Androna Q12180802. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Simeon Stylites Q310987, Theodoret Q317029, Romanos the Melodist Q221059, Evagrius Scholasticus Q365678, Jacob Baradaeus Q559495, Mavia Q445782, Damascius Q315360, Apollinaris of Laodicea Q367946, Rabbula Q931700, Isaac of Dalmatia Q705202. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/late-roman-and-byzantine/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/late-roman-and-byzantine/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The churches are named as they name themselves; “heretic”, “monophysite” and “Nestorian” stand only with who said them.
- The inscription of Namara is read in more than one way: give two readings with their scholars.
- The burned synagogue of Callinicum is told with who burned it, as the source has it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a council's decision is told only by the side that won: look for the other side's own text (Syriaca.org names many);
- a source on the first Christians of the Arabs is cited by a community as proof of its descent.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/late-roman-and-byzantine.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/late-roman-and-byzantine.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/late-roman-and-byzantine.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-18`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-18`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/late-roman-and-byzantine/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
