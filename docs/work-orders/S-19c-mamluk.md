# S-19c · Age 13: Mamluk

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 35 to 55 accounts, from 57 persons of the check list, 8 buildings and 8 battles. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every account of a scholar whom schools of today claim or reject |

## Goal

The page “Mamluk” at `/course/mamluk/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of the glass and metalwork of Damascus, and of the scholars who filled its schools.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/mamluk` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Gaudefroy-Demombynes 1923, `lasyrielpoquedes0000gaud`; Ibn Battuta, `voyagestextearab01ibnb`; Abu al-Fida, prince of Hama, `bub_gb_GLIaAAAAYAAJ`; Sauvaire on the monuments of Damascus, `in.ernet.dli.2015.69523`; the article on glass, `articles/pmc/PMC10246801/`; the Met's 61 things of glass, 152 of ceramics and 35 of metal from these years; the volumes on Damascus of the harvest. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/mamluk.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-19c-mamluk` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: the sultans at Cairo and their governors; the Mongol campaigns of 1260, 1281, 1299 and 1303; the plague of 1348; Timur in 1400 and 1401
   - The north: Aleppo's khans and gates; its citadel after Timur
   - The south: Damascus: schools, hospitals, markets, the clock and the astronomer Ibn al-Shatir; A'isha and other women who taught hadith
   - The coast: the end of the crusader towns in 1285 to 1302; Latakia's trade
   - The Orontes: Hama under its last Ayyubid princes, Abu al-Fida among them; the waterwheels; the Crac after 1271
   - The east: Rahba and the frontier; the Arab leaders of the steppe
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Mamluk Sultanate of Egypt Q282428, Tankiz Mosque Q12204319, Yalbugha Mosque Q8047315, First Battle of Homs Q939358, Second Battle of Homs Q2726734, Fall of Krak des Chevaliers Q264915, Battle of Wadi al-Khaznadar Q2290814, Battle of Marj al-Saffar Q2732255, Siege of Damascus Q9389452, Battle of Marj Dabiq Q971248, Masyaf Castle Q602945. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Baibars Q192960, Abulfeda Q311462, Ibn al-Shatir Q718169, Ibn al-Nafis Q319146, Al-Dhahabi Q293554, Ibn Kathir Q369690, Al-Nawawi Q293571, Ibn Khallikan Q71394, Ibn al-Adim Q846536, Zaynab bint al-Kamal Q28923568, Ahmad ibn Arabshah Q400930, Ibn Taymiyyah Q491558. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/mamluk/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/mamluk/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- Ibn Taymiyya's account gives his life, his trials and his books by date. What movements of today take from him is their claim and stands in no sentence here.
- What a ruling of these years says of Alawites, Druze or Ismailis is told on their pages in S-30a and S-54b, not here.
- The number of the dead of the plague stands with the writer who gives it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a school of today asks for a word of honour or blame in an account;
- a thing of glass is called “from Damascus” by one holder and “Egypt or Syria” by another.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/mamluk.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/mamluk.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/mamluk.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-19c`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-19c`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/mamluk/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
