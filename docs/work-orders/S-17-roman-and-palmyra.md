# S-17 · Age 8: Roman, and Palmyra

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 45 to 70 accounts, from 50 persons of the check list, 16 places, 9 buildings and the objects of S-05. The slice has written six of them. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, the card, and every sentence about Zenobia, about Paul and about tombs |

## Goal

The page “Roman, and Palmyra” at `/course/roman-and-palmyra/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of the slice: the slice's texts stay, and the page grows to the five lands.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/roman-and-palmyra` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the slice's sources; the table of the inscriptions of Palmyra (`zenodo` 18934260); Heidelberg's inscriptions (`edh`, 229 inside Syria); the articles `articles/plos/` (three hundred years of Palmyra's portraits), `articles/pmc/PMC8565770/` and `PMC9491547` on Palmyra; the archive and diaries of Ingholt (`figshare`); Vogüé, `syriecentralearc01vogu`; the Princeton expedition, `publicationsdivi01prinuoft`; Lucian on the goddess of Manbij, `syriangoddessbei00luciuoft`; the Augustan History only as the late and doubted book that it is. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/roman-and-palmyra.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-17-roman-and-palmyra` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`. The slice's text of this age has four paragraphs and no part for each land: write it anew, and keep each of its sentences that still fits, with its citation.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: what the slice says of the years and of the province; who spoke which language
   - The north: Cyrrhus, Manbij, the first of the limestone villages
   - The south: Bosra and its theatre; Shahba, the town that Philip built; Qanawat; the temple of Jupiter at Damascus; the Nabataeans until 106
   - The coast: Latakia, Arwad, and the temple of Hosn Suleiman
   - The Orontes: Apamea and its street; Emesa, its priests and the empresses who came from it
   - The east: Palmyra; Dura-Europos and what its earth kept, with a link to the framed page
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Palmyrene Empire Q877875, Palmyra Q5747, Temple of Bel Q797481, Temple of Baalshamin Q20871005, Roman Theatre at Palmyra Q555201, Great Colonnade at Palmyra Q5598980, Arch of Palmyra Q21077991, Bosra Q272680, Roman Theatre at Bosra Q3056297, Shahba Q926336, Temple of Jupiter, Damascus Q7698734, Hosn Suleiman Q609197, Great Colonnade at Apamea Q211162, Battle of Immae Q2273280, Battle of Emesa Q2530973. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Zenobia Q189705, Odaenathus Q348583, Vaballathus Q507623, Elagabalus Q1762, Philip the Arab Q1817, Julia Domna Q229246, Julia Maesa Q231258, Julia Soaemias Q232380, Julia Avita Mamaea Q235090, Apollodorus of Damascus Q189375, Papinian Q315765, Nicolaus of Damascus Q313924, Iamblichus Q310916, Numenius of Apamea Q707344, Cassius Longinus Q436634, Avidius Cassius Q299291. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/roman-and-palmyra/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension card “Zenobia: rebel, queen, empress”,** `content/tensions/zenobia-rebel-queen-empress.json`, with `by`, `written`, `question`, `agreed`, `open` and `readings`. The row of section 5 of the frames names the Roman writers, the Arabic tradition, the inscriptions and Academic consensus. The first three are no labels of section 1: what they say stands in `agreed`, attributed and dated: what the column of August 271 names her; what the coins of 272 name her; what the Augustan History and Zosimus write, and when; what al-Tabari tells of al-Zabba', and how many centuries later. The readings stand under `Academic consensus` and `Academic debate`, or under `Academic debate` twice with the scholars named. A card with fewer than two readings waits. It stands on `person/zenobia`: add the line `'person/zenobia': 'zenobia-rebel-queen-empress'` to `CARDS` in `site/templates/record.ts`. Two fresh readers read it; their line goes into `content/reviews/pages.json`.
7. Build, and look at `/course/roman-and-palmyra/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The slice's sentences on Zenobia stay as they are. A new sentence about her says which of the three kinds of source it comes from: a stone or a coin of her time, a Roman writer, or an Arabic one.
- “Rebel”, “heroine” and “empress” stand on the card with those who say them.
- Paul belongs to S-54a: one dated line and the link once that page is read.
- What was destroyed at Palmyra in 2015 is told in S-50c. The accounts of the temples say what stood there, and link.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence on Zenobia rests on the Augustan History alone;
- a bust of Palmyra is named by a holder after a person whom its inscription does not name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/roman-and-palmyra.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/roman-and-palmyra.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/roman-and-palmyra.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-17`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-17`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/roman-and-palmyra/index.html && echo there` | there |
| `node .engine/bin/museum.ts check second-reader` | passes: the card has its line |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
