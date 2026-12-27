# S-20 · The land “The north”

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it, with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 70 to 100 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The north” at `/area/north/` tells this land with its rivers, towns, languages and ages, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Arabic and in the other languages that a source gives.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.5, 2.7 and 2.8; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/north` in `data/area/schema-00.jsonl`; the places, monuments, events and roads whose land it is.
- **Measured on 26 December 2026** with the units of the UN of 2017 over `index/wikidata/compact.jsonl.gz` and the check lists: 3,711 items with a position in the governorates of Aleppo and Idlib; 344 of the 1,000 best-known places and 178 buildings and sites of the check lists.
- **Sources, in the order in which they are opened:** Russell on Aleppo 1794, `naturalhistoryof01russ` and `naturalhistoryof02russ`; the volumes on Aleppo of the harvest, `books-public-domain/aco/aub_aco001672/` to `aub_aco001675` (1923) and `aub_aco001265` (1909); Vogüé on the limestone villages, `syriecentralearc01vogu`; the articles on the houses of Aleppo, `articles/mdpi/`; Burton and Drake, `unexploredsyriav01burt`; the Handbook of Syria, `handbksyria`; the English Wikipedia's article on each town with its revision, for its first sources. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/palmyra.md` and `content/en/place/dura-europos.md`; `data/place/selected-palmyra-00.jsonl`.
- **Files that this order writes:** `content/en/area/north.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-20-north` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: the plain of Aleppo and its red earth; the limestone hills and their villages of stone; the rivers Queiq and Afrin and the salt lake of al-Jabbul; Aleppo and its khans; olives, pistachios and soap; the languages Arabic, Kurdish and Turkmen Turkish, Armenian and Domari where a source counts or names them; the earthquakes, 1822 and 2023 among them; what lies under the Euphrates lake.
3. **Towns that must have a page** (Q numbers read in the harvest): Aleppo Q41183, Idlib Q504657, Aïn al-Arab Q126415, Afrin Q302268, Manbij Q1146939, Ma'arrat Nu'man Q728226, Azaz Q277674, al-Bab Q310892, Jarabulus Q1149502, Khan Shaykhun Q603516, Dabiq Q128731, Jisr ash-Shughur Q798765, Al-Safira Q575774, Harem Q771907, Ariha Q2631639, Salqin Q1498128, Binnish Q3012768, Atarib Q4118953, Kafr Nabl Q6346193, Maarrat Misrin Q6721179, Kafr Takharim Q4120373, Maskanah Q2044596.
4. **Rivers, mountains and lakes that must have a page:** Queiq River Q4117863, Sayur Brook Q3033332, Sabkhat al-Jabbul Q3072369, Mount Simeon Q3274184, Mount Barsa Q6919631, Zawiya Mountain Q8067497, Afrin River Q387842, Euphrates Lake Q979315.
5. **Sites that must have a page:** Dead Cities Q393841, Ebla Q5743, Church of Saint Simeon Stylites Q1112125, Emar Q1196243, Tell Rifaat Q7697511, Bara Q310049, Arpad Q698634, Til Barsip Q176458, Qalb Loze Q984315, Ain Dara Q1807968, Serjilla Q1132299, Arslan Tash Q1254502, Barbalissos Q3634572, Qinnasrin Q979091, Khanasir Q4751791, Cyrrhus Q536924, Barad Q896731, Habuba Kabira Q1567031, Citadel of Aleppo Q206231. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its age. For a town: where it lies, since when it is attested and by what, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the ages** at `/area/north/` lead to `/course/<age>/north/`: open each of the sixteen, compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/north/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A governorate is told by its lands and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- Dabiq, Kobani, Khan Shaykhun and Aleppo of the years after 2011 are known from the news: the account tells the town through its whole life, and gives those years in one or two dated sentences with an open source and the frames' words. No sentence waits for a paper of the United Nations (this folder's README). No blocked organisation is named, also not in a source's title.
- A town with two or three names in use has them all, each with its language: Ain al-Arab and Kobani, Aleppo, Halab and Heleb.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a UN report on a town names a group in the only sentence that gives the fact: tell the fact without the name, or ask;
- the damage of a building after 2011 has only a satellite study as its source.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/north.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/north.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts S-20`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-20`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/north/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
