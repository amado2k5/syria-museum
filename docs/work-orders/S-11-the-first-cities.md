# S-11 · Age 2: The first cities

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 10 to 25 accounts, from 15 names of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The first cities” at `/course/the-first-cities/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of Ebla and Mari, and of the scribes who left their archives in clay.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-first-cities` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Oracc, `dcclt-ebla` (`cc0`), for the words of Ebla; the articles on the temples of Ebla, `zenodo` in the folders `ebla-ishtar-temple-d` and `ebla-red-temple-d2`; `jebel-aruda-beveled-rim-bowl`; Tell Zeidan of Open Context; the item and article of each city; the Met's seals from Tell Brak. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/the-first-cities.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-11-the-first-cities` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: what a city is in this age: a wall, a temple, stores, and signs on clay; that the oldest signs count goods
   - The north: Ebla, its palace and its archive, and who dug it; Habuba Kabira on the river, a town with ties to the south of Iraq
   - The south: what a source gives, or the plain sentence
   - The coast: what a source gives of Byblos and Ugarit in these years, or the plain sentence
   - The Orontes: Qatna in its beginnings, or the plain sentence
   - The east: Mari and its canal; Tell Brak, Hamoukar and Tell Chuera in the Jazira; the wars of Mari and Ebla by the letters
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Ebla Q5743, Mari Q244762, Tell Brak Q978443, Hamoukar Q1536445, Tell Chuera Q1693787, Habuba Kabira Q1567031, Jebel Aruda Q16629469, Umm el-Marra Q7881676, Tell Banat Q16679232, Tell Bi'a Q657272, Tell Beydar Q1658146, Terqa Q644872, Abarsal Q21075369. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Irkab-Damu Q6071941, Idi-ilum Q15639388. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/the-first-cities/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/the-first-cities/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The languages have the names that the sources give: Eblaite, Sumerian. No language is called the mother of another.
- Cuneiform is shown with its reading and its translation beside it, or as a picture of the tablet.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source reads the tablets of Ebla as proof of a story of the Bible: it stands as that scholar's claim or not at all;
- the order of the kings of Ebla differs between two sources.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-first-cities.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-first-cities.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/the-first-cities.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-11`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-11`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/the-first-cities/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
