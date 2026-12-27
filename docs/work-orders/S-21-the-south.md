# S-21 · The land “The south”

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it, with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 70 to 100 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: every sentence about the Golan, and the accounts of Majdal Shams, Ghajar, Banias and Quneitra |

## Goal

The page “The south” at `/area/south/` tells this land with its rivers, towns, languages and ages, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Arabic and in the other languages that a source gives.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.5, 2.7 and 2.8; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- “The note on the Golan” of this folder's README; `docs/engineering/05-editorial-frames.md`, the row “The Golan”.

## Inputs

- The record `area/south` in `data/area/schema-00.jsonl`; the places, monuments, events and roads whose land it is.
- **Measured on 26 December 2026** with the units of the UN of 2017 over `index/wikidata/compact.jsonl.gz` and the check lists: 4,189 items with a position in the governorates of Damascus, Rif Dimashq, Daraa, as-Suwayda and Quneitra; 241 of the 1,000 best-known places and 140 buildings and sites of the check lists.
- **Sources, in the order in which they are opened:** Kurd Ali's Khitat, `books-public-domain/aco/auc_aco000346/` to `auc_aco000352`, and the volume on the Ghouta, `auc_aco000376` (1952, citation only); Porter, `fiveyearsindamas01port` and `fiveyearsindamas02port`; Burckhardt, `b22017355`; the Princeton expedition in the Hauran, `publicationsdivi01prinuoft`; Dussaud on the black stone land, `voyagearchologi00maclgoog`; the article on Maaloula, `articles/periodica-polytechnica/maaloula-traditional-architecture-2021.pdf`; that on the houses of Damascus, `articles/mdpi/`; the Handbook, `handbksyria`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/palmyra.md` and `content/en/place/dura-europos.md`; `data/place/selected-palmyra-00.jsonl`.
- **Files that this order writes:** `content/en/area/south.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-21-south` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: Mount Hermon and the river Barada, whose arms water the oasis; Damascus between river, garden and steppe; the black basalt of the Hauran, its wheat and its towns of stone; Jabal al-Druze; Western Neo-Aramaic, still spoken at Maaloula and two villages near it; Arabic in several dialects, with the open study of them; the Golan in the words of the frame and with its link.
3. **Towns that must have a page** (Q numbers read in the harvest): Damascus Q3766, Daraa Q238217, Bosra Q272680, Suwayda Q311099, Quneitra Q576368, Khabab Q219664, Maaloula Q740804, Douma Q403446, Shahba Q926336, Al-Zabadani Q374768, Jaramana Q195531, Darayya Q1033066, Yabrud Q172251, Majdal Shams Q670612, Izra Q1676159, Salkhad Q24343, Ghajar Q1261045, Nawa Q1758024, Saidnaya Q2031428, Al-Tall Q2650067, Qanawat Q763167, Qatana Q1280049, Jasim Q4116040, Al-Dumayr Q345253, Shaqqa Q2231167, Deir Atiyah Q2147497, Muzayrib Q6944401, Mezzeh Q3303175.
4. **Rivers, mountains and lakes that must have a page:** Mount Hermon Q215471, Barada Q765106, Mount Qasioun Q1261879, Ghouta Q1522001, Hauran Q1589883, Jabal al-Druze Q1262056.
5. **Sites that must have a page:** Tell Aswad Q826532, Jabiyah Q3607443, Abila Lysaniou Q3106439, Caesarea Philippi Q2484244, Bab Kisan Q4119844, Jobar Synagogue Q6206772, Nimrod Fortress Q1404704, Al-Omari Mosque Q287023, Umayyad Mosque Q183562, Citadel of Damascus Q206246. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its age. For a town: where it lies, since when it is attested and by what, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the ages** at `/area/south/` lead to `/course/<age>/south/`: open each of the sixteen, compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/south/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A governorate is told by its lands and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- The Golan is a page of its own, S-51's. This page says of it: “the Golan, which Israel has held since June 1967”, gives the UN's term as the UN's, and links once that page is read. Majdal Shams, Ghajar, Banias, Caesarea Philippi and Nimrod Fortress lie there: their accounts carry the note on the Golan.
- Douma, Darayya and the Ghouta: the attack with chemical weapons of August 2013 and the sieges belong to S-52. One dated sentence with an open study that names the UN's paper.
- Suwayda in July 2025 belongs to S-52: one dated line in the frames' words.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source calls the Golan “annexed”, “liberated” or “disputed” as a settled fact and the sentence cannot be written without it;
- a village of the Golan that no longer stands has a record: what the record says of its people is a question for S-51.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/south.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/south.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts S-21`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-21`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/south/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| `grep -L "The Golan, which Israel has held since June 1967" dist/area/south/index.html` | prints nothing |
| `node .engine/bin/museum.ts check own-voice` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
