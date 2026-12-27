# S-19d · Age 14: Ottoman

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-50a for the links, which wait until its pages are read |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 50 to 85 accounts, from 81 persons of the check list, 14 buildings and the objects of the Met that it dates to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every sentence about 1840, 1860 and 1915 |

## Goal

The page “Ottoman” at `/course/ottoman/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of the great houses and khans of Aleppo and Damascus, and of the pilgrims who gathered there each year.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/ottoman` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Russell on Aleppo 1794, `naturalhistoryof01russ` and `naturalhistoryof02russ`; Volney, `travelsthroughsy01voln`; Burckhardt, `b22017355`; Paul of Aleppo, `travelsmacarius01pauluoft`, and the volume `books-public-domain/aco/aub_aco001370/`; the chronicle of Damascus 1720 to 1782, `aub_aco001696`; the salnames, `salnameivilyetih00hale`; Kurd Ali's Khitat, `auc_aco000346` to `auc_aco000352`; the articles on the houses of Damascus and Aleppo and on the calligraphy of the Azem palace at Hama, `articles/mdpi/`; `zenodo` in `caravanserais-silk-roads` and `mapping-ottoman-damascus-news-reports`; Porter, `fiveyearsindamas01port`. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/ottoman.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-19d-ottoman` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: governors, tax and the pilgrimage; the Azem family; Egypt's rule from 1831 to 1840; the laws of reform; railways, schools and newspapers
   - The north: Aleppo, its khans, its consuls and its houses; the earthquake of 1822; Marrash and al-Kawakibi
   - The south: Damascus: the Sulaymaniyya; al-Nabulsi; the caravan to Mecca; the Hauran and its mountain
   - The coast: Latakia and its tobacco
   - The Orontes: Hama and Homs; the weavers; the Azem palace of Hama
   - The east: the Bedouin, new towns on the river; the railway
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Sulaymaniyya Takiyya Mosque Q112336981, Sinan Pasha Mosque Q7521764, Darwish Pasha Mosque Q5226084, Azm Palace Q4832778, Bahramiyah Mosque Q12204208, Al-Adiliyah Mosque Q4702150, Beit Ghazaleh Q18398379, Beit Achiqbash Q28222038, Al-Jdayde Q19893882, Hauran Druze Rebellion Q5682791, Capture of Damascus Q5037002. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Abd al-Ghani al-Nabulsi Q4164547, 'A'isha al-Ba'uniyya Q12222083, Taqi al-Din Muhammad ibn Ma'ruf Q1379164, Hanna Diyab Q63341689, Paul of Aleppo Q2667256, Macarius III Ibn al-Za'im Q2482350, Abdelkader El Djezairi Q179825, Francis Marrash Q4899, Maryana Marrash Q3296283, Abd al-Rahman al-Kawakibi Q2499944, Ibn Abidin Q4166497, Mikhail Mishaqa Q6849630, Hayyim ben Joseph Vital Q2302424, Mustafa Naima Q712787. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/ottoman/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/ottoman/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The events of 1860 in Damascus, the famine of 1915 to 1918 and the deportees of 1915 belong to S-50a: one dated line in the frames' words, and the link once the page is read.
- The Damascus affair of 1840: a charge against Jews of the city that was false; who was accused, tortured and killed, who intervened, with the sources of the community and of the consuls. No word of the charge is repeated as if it could be true. It has a line here, and its page belongs to S-30b.
- “Turkish rule”, “four hundred years of darkness” and “golden age” stand with those who say them.
- A consul's or a traveller's judgment of a people is not repeated.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence on 1860 or 1915 cannot be written in one dated line;
- a person of the Arab movement was hanged in 1915 or 1916: name who ordered it, with the source, and ask if two sources differ.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/ottoman.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/ottoman.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/ottoman.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-19d`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-19d`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/ottoman/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
