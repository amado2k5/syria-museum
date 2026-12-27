# S-14 · Age 5: Aramaean and Neo-Hittite kingdoms

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 10 to 20 accounts, from 3 persons and 12 places of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Aramaean and Neo-Hittite kingdoms” at `/course/aramaean-and-neo-hittite-kingdoms/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age in which Aramaic began to be written, the language that this land then spoke for more than a thousand years.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/aramaean-and-neo-hittite-kingdoms` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Oracc `atae-guzana`, `atae-tilbarsip` and `atae-burmarina` (`cc0`); the article of the battle of Qarqar; Cooke's inscriptions 1903, `textbookofnorths00cookuoft`; Kraeling 1918, `aramisraeloraram00kraeuoft`; Oppenheim on Tell Halaf 1931, `dertellhalafundd0010oppe`, read and cited; the temple of Aleppo, `zenodo` in `aleppo-storm-god-temple`; the ivories from Arslan Tash of the Met. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/aramaean-and-neo-hittite-kingdoms.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-14-aramaean-and-neo-hittite-kingdoms` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: the end of the great powers, new names of peoples and new small kingdoms; iron; the alphabet of 22 letters
   - The north: Arpad and Bit Agusi; Til Barsip; Aleppo's temple; Ain Dara and its footprints of stone; Tell Rifaat
   - The south: Aram-Damascus, Hazael, and what stands of his kingdom: little, under the city
   - The coast: Arwad, the island; Tell Kazel; Phoenician letters
   - The Orontes: Hamath, Irhuleni and the battle of Qarqar in 853 BCE, by the stone of the Assyrian king; Luwian signs and Aramaic side by side
   - The east: Tell Halaf, ancient Guzana, its palace and its statue in two languages from Tell Fakhariya
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Aram-Damascus Q625649, Arpad Q698634, Tell Rifaat Q7697511, Bit Adini Q878717, Bit Agusi Q11909456, Til Barsip Q176458, Ain Dara Q1807968, Arwad Q377802, Tell Kazel Q3398568, Qarqar Q386756, Battle of Qarqar Q849474, Tell Halaf Q2142541, Tell el Fakhariya Q1149666, Arslan Tash Q1254502, Tell Afis Q7697374. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Hazael Q127170, Irhuleni Q14596334. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/aramaean-and-neo-hittite-kingdoms/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/aramaean-and-neo-hittite-kingdoms/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The Assyrian stone counts the soldiers of Qarqar. Its numbers are the king's, and stand as his.
- What the books of Kings tell of Damascus is given as what they tell.
- Where the statues of Tell Halaf are kept, and what the war of 1943 did to them, is told in S-55. This page gives the holder and links there.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the name “Aramaean” is claimed by a community of today: this page speaks of the age, and S-30b of the community;
- two sources read a Luwian or Aramaic line differently.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/aramaean-and-neo-hittite-kingdoms.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/aramaean-and-neo-hittite-kingdoms.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/aramaean-and-neo-hittite-kingdoms.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-14`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-14`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/aramaean-and-neo-hittite-kingdoms/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
