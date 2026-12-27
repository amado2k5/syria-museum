# S-13 · Age 4: Ugarit and the great powers

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 12 to 25 accounts, from 5 persons, 14 places and 1 battle of the check lists, and the tablets of S-08. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every sentence about the alphabet and about the battle of Kadesh |

## Goal

The page “Ugarit and the great powers” at `/course/ugarit-and-the-great-powers/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of the alphabet of Ugarit, thirty signs pressed into clay.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/ugarit-and-the-great-powers` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Oracc `aemw-ugarit`, `aemw-alalakh-idrimi`, `aemw-amarna` and `aemw` (`cc0`); the open table of the tablets of Ugarit, `zenodo` 12820382; the letters of Amarna in Knudtzon, `dieelamarnatafel01knud` and `dieelamarnatafel02knud`; Breasted on Kadesh 1903, `battleofkadeshst00breauoft`; the Met's things of Mitanni. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/ugarit-and-the-great-powers.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-13-ugarit-and-the-great-powers` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: three great powers and the small kings between them; treaties, tribute and marriages
   - The north: Mitanni's hold and then the Hittites at Aleppo and Carchemish; Emar on the river; Ain Dara
   - The south: the towns near Damascus in the letters of Amarna
   - The coast: Ugarit: its harbour, its merchants, its queens, its scribes and their signs, its last letters; the seals and ivories; Amurru
   - The Orontes: Kadesh: the battle by the Egyptian and by the Hittite account; Qatna's royal tomb
   - The east: Washukanni, whose place is not sure; Terqa and the Khabur
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Ugarit Q191369, Royal Palace of Ugarit Q3273822, Minet el-Beida Q3314947, Ras Ibn Hani Q1438447, Mitanni Q178665, Amurru kingdom Q481766, Kadesh Q690035, Battle of Kadesh Q203729, Emar Q1196243, Ain Dara Q1807968, Baal with Thunderbolt Q3501413, Baal Cycle Q2735731, Royal Hypogeum of Qatna Q113540761. The coffin of the king of Qatna and the last letters of Ugarit may have a page from S-08: look at the library first. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Benteshina Q181253, Niqmepa Q365686, Ahatmilku Q4695015, Piyassili Q264523. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/ugarit-and-the-great-powers/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/ugarit-and-the-great-powers/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The alphabet of Ugarit is told here in two sentences. Its page and the card “Who invented the alphabet” belong to S-31.
- The battle of Kadesh has two accounts from its own time. The museum names no victor of its own.
- The people of the last letters, the “Sea Peoples”: a name of scholars, given as such.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source calls a god or a story of Ugarit the source of a text of the Bible: it is that scholar's view, with the name;
- the reading of a sign of a tablet differs between the open table and Oracc.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/ugarit-and-the-great-powers.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/ugarit-and-the-great-powers.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/ugarit-and-the-great-powers.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-13`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-13`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/ugarit-and-the-great-powers/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
