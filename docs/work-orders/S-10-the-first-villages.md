# S-10 · Age 1: The first villages

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 8 to 20 accounts, from 14 sites of the check lists; no person of this age has a name. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The first villages” at `/course/the-first-villages/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of Abu Hureyra and Tell Aswad, where people began to sow what they had gathered.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-first-villages` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the open articles on Abu Hureyra and its neighbours, `articles/pmc/PMC12494774/`, `PMC8178372`, `PMC9473395`, `PMC7060197` (each with its licence in the manifest); on Dederiyeh, `articles/pmc/PMC13535174/`; on Tell Qarassa in the south, `articles/plos/` (the file names Tell Qarassa); the tables of Open Context `abu-hureyra`, `halaf-figurines` and `tell-zeidan`; the EAMENA periods of PeriodO. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/the-first-villages.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-10-the-first-villages` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: that people lived here long before the first houses, at Dederiyeh and El Kowm, and that the museum's wall begins with the villages; how a house, a field and a herd are recognised in the earth
   - The north: the round houses of Jerf al-Ahmar and Tell Qaramel, now partly under a lake
   - The south: Tell Aswad and Tell Ramad in the oasis of Damascus, and Tell Qarassa
   - The coast: the first layers of Ras Shamra
   - The Orontes: what a source gives, or the plain sentence
   - The east: Abu Hureyra; Bouqras; Tell Halaf and its painted ware; Tell Zeidan and the first copper
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Tell Abu Hureyra Q1754526, Tell Aswad Q826532, Jerf al-Ahmar Q928706, Tell Qaramel Q4178402, Tell Halula Q7697400, Dja'de el Mughara Q1231957, Tell Ramad Q7697509, Bouqras Q4950065, Tell Sabi Abyad Q1147286, Tell Halaf Q2142541, Tell Zeidan Q7697534, Dederiyeh Cave Q16128072, El Kowm Q5351494, Umm el-Tlel Q28003712. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/the-first-villages/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/the-first-villages/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- “First” and “oldest” stand only with the scholar who says so and the thing that is meant.
- No people of today is named as the heir of a village of this age.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two studies date one layer more than 500 years apart: both stand, and the question goes to the next reader;
- a study of ancient DNA is the only source for a sentence.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-first-villages.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-first-villages.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/the-first-villages.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-10`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-10`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/the-first-villages/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
