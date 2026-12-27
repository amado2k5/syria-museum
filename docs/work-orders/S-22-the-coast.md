# S-22 · The land “The coast”

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it, with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 35 to 55 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The coast” at `/area/coast/` tells this land with its rivers, towns, languages and ages, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Arabic and in the other languages that a source gives.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.5, 2.7 and 2.8; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/coast` in `data/area/schema-00.jsonl`; the places, monuments, events and roads whose land it is.
- **Measured on 26 December 2026** with the units of the UN of 2017 over `index/wikidata/compact.jsonl.gz` and the check lists: 1,522 items with a position in the governorates of Latakia and Tartus; 101 of the 1,000 best-known places and 38 buildings and sites of the check lists.
- **Sources, in the order in which they are opened:** Walpole, `ansayriiassassin01walp`, and Dussaud, `histoireetrelig00dussgoog`, for places and roads alone (the people are S-30a's); van Berchem's journey, `MIFAO37`; the Handbook, `handbksyria`; the flora of Post, `floraofsyriapale00post`; the table of the tablets of Ugarit, `zenodo` 12820382; the item and article of each town. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/palmyra.md` and `content/en/place/dura-europos.md`; `data/place/selected-palmyra-00.jsonl`.
- **Files that this order writes:** `content/en/area/coast.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-22-coast` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: the narrow plain between the sea and the mountains; the only island, Arwad; the harbours Latakia and Tartus and what they shipped; tobacco, citrus and olives; the forests of the north; the castles above the roads; the mound of Ugarit; the winters that bring the rain.
3. **Towns that must have a page** (Q numbers read in the harvest): Latakia Q200030, Tartus Q174916, Baniyas Q263922, Jableh Q175923, Arwad Q377802, Safita Q1002557, Qardaha Q2121450, Kesab Q1026301, Al-Haffah Q2371098, Duraykish Q4120566, Slinfah Q986334, Al-Shaykh Badr Q2132653, Al-Qadmus Q305241, Mashta al-Helu Q1004715, Al-Kafrun Q387249, Salma Q7405356, Al-Hamidiyah Q2369490.
4. **Rivers, mountains and lakes that must have a page:** the coastal mountains Q978233, Nahr al-Kabir al-Janoubi Q2553222, Jabal al-Aqra Q383473, Jabal al Akrad Q17064640, Ras al-Bassit Q4119291.
5. **Sites that must have a page:** Ugarit Q191369, Minet el-Beida Q3314947, Amrit Q290054, Tell Kazel Q3398568, Tell Tweini Q7697529, Siyano Q54864291, Hosn Suleiman Q609197, Citadel of Salah Ed-Din Q277531, Margat Q906516, Chastel Rouge Q653936, Khawabi Q6401026, Areimeh Castle Q12233397, Mahalibeh Castle Q6832851, Roman Theatre of Jableh Q56376871. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its age. For a town: where it lies, since when it is attested and by what, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the ages** at `/area/coast/` lead to `/course/<age>/coast/`: open each of the sixteen, compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/coast/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A governorate is told by its lands and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- The mountains have in some sources the name that others gave to the people who live there. The title of the record is “the coastal mountains” with the Arabic name of the maps; the older name stands only as a name that others gave.
- The coast in March 2025 belongs to S-52: one dated line in the frames' words.
- No town is called “the town of” a community.
- al-Qadmus and the castles of the Ismailis: their past belongs to S-30a and S-54b.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a governorate's page would need a number for a faith: only with counter and year, or none;
- the item of the mountains cannot take another title without a break of its address: ask.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/coast.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/coast.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts S-22`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-22`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/coast/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
