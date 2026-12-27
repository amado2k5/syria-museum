# S-19e · Age 15: Faisal's kingdom and the French Mandate

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-50a and S-51 for the links, which wait until those pages are read |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 45 to 80 accounts, from 89 persons of the check list who died from 1918 to 1945 or have no year of death, 9 states and 8 events. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every account of a leader of these years |

## Goal

The page “Faisal's kingdom and the French Mandate” at `/course/faisals-kingdom-and-the-french-mandate/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age in which a kingdom lasted from March to July 1920, and the land was then cut into states and joined again.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/faisals-kingdom-and-the-french-mandate` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the constitution of 1920 and that of 1930 with the High Commissioner's decree 3111, `modern/law/constitutions/`; the Mandate, `modern/un/league-mandate-syria-lebanon-1922-A_70-EN.pdf`; the report of the King-Crane commission, `recommendations-of-the-king-crane-commission-on-syria-and-palestine-august-28-1919`; the French reports to the League, `rapportsurlasitu01fran`; Foreign Relations of the United States by document number (`frus`, 776 files); Rabbath 1928, `levolutionpoliti00rabb`; the Syrian book on Maysalun, `books-public-domain/aco/aub_aco003196/`, and on the Mandate, `nyu_aco001732` to `nyu_aco001734`, cited only. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/faisals-kingdom-and-the-french-mandate.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-19e-faisals-kingdom-and-the-french-mandate` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: the end of the war, the Syrian congress, King Faisal, the battle of Maysalun; the Mandate and its states by their dates; the vote and the constitution; independence and the last soldiers
   - The north: the State of Aleppo; Hananu's revolt
   - The south: Damascus, the congress and the university; the Druze mountain
   - The coast: the state on the coast by its changing names; the harbour
   - The Orontes: Homs and Hama; Hashim al-Atassi
   - The east: Raqqa in 1920 and 1921; new towns of refugees in the Jazira, Qamishli in 1926; digging at Mari and Dura
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Arab Kingdom of Syria Q146600, State of Damascus Q146562, State of Aleppo Q146872, Alawite State Q130802, Jabal Druze Q146740, Syrian Federation Q12183911, State of Syria Q146880, Syrian Republic under French mandate Q108868568, Battle of Maysalun Q994316, Franco-Syrian War Q2992403, Capture of Damascus Q7509962, San Remo conference Q1365425, Evacuation Day Q4118788. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Faisal I of Iraq Q212486, Yusuf al-Azma Q1745687, Ibrahim Hananu Q1337578, Abd al-Rahman Shahbandar Q4664585, Sultan al-Atrash Q403646, Naziq al-Abid Q15999354, Muhammad Kurd Ali Q3123742, Faris al-Khoury Q671162, Shukri al-Quwatli Q59981, Hashim al-Atassi Q59930, Muhammad Ali Bey al-Abid Q60216, Asmahan Q1766092, Sabat Islambouli Q41834942. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/faisals-kingdom-and-the-french-mandate/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/faisals-kingdom-and-the-french-mandate/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The making of the states, the revolt of 1925 to 1927 and the shelling of Damascus belong to S-50a, Alexandretta to S-51: one dated line, and the link once the page is read.
- The states of the Mandate have the names that their decrees give, with the dates.
- “Bandit”, “rebel”, “patriot” and “traitor” stand with those who use them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the name of a state in a decree differs from the label of the data: the decree wins, and the row goes to S-04's list;
- a leader's part in a killing is told by one side alone.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/faisals-kingdom-and-the-french-mandate.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/faisals-kingdom-and-the-french-mandate.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/faisals-kingdom-and-the-french-mandate.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-19e`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-19e`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/faisals-kingdom-and-the-french-mandate/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
