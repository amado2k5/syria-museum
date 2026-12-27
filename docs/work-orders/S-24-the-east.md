# S-24 · The land “The east”

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it, with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 50 to 75 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The east” at `/area/east/` tells this land with its rivers, towns, languages and ages, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Arabic and in the other languages that a source gives.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.5, 2.7 and 2.8; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/east` in `data/area/schema-00.jsonl`; the places, monuments, events and roads whose land it is.
- **Measured on 26 December 2026** with the units of the UN of 2017 over `index/wikidata/compact.jsonl.gz` and the check lists: 2,884 items with a position in the governorates of Raqqa, Deir ez-Zor and al-Hasakah and in the eastern parts of Homs and Hama; 103 of the 1,000 best-known places and 97 buildings and sites of the check lists.
- **Sources, in the order in which they are opened:** Musil, `palmyrenatopogra00musi` and `middleeuphratest00musi_0`; Bell's diaries and pictures (`gertrude-bell`); Sarre and Herzfeld, `archaologischere01sarr`; Oppenheim on Tell Halaf, `dertellhalafundd0010oppe`, read and cited; the open sets on kites and herders, `zenodo` in `globalkites-desert-kites`; the item and article of each town; the Handbook, `handbksyria`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/palmyra.md` and `content/en/place/dura-europos.md`; `data/place/selected-palmyra-00.jsonl`.
- **Files that this order writes:** `content/en/area/east.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-24-east` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: the Euphrates with its two rivers from the north, Balikh and Khabur; the steppe and its herders, wells and salt; Palmyra's spring; the mounds of the Jazira; new towns of the 1920s and later; the dam of 1973 and its lake; cotton, wheat and oil; the languages Arabic, Kurdish, Syriac and Armenian where a source counts or names them.
3. **Towns that must have a page** (Q numbers read in the harvest): Palmyra Q5747, Tadmur Q938457, Raqqa Q283368, Deir ez-Zor Q239097, Hasakah Q311321, Qamishli Q212757, Abu Kamal Q152828, Tell Abyad Q1896205, Mayadin Q310895, Tabqa Q1822804, al-Malikiyah Q2603127, Amoudah Q481427, Ras al-Ayn Q1023330, Ayn Issa Q12247256, Al-Sukhnah Q2053494.
4. **Rivers, mountains and lakes that must have a page:** Euphrates Q34589, Khabur River Q685344, Balikh River Q815591, Çağ Çağ Creek Q3309873, Jebel Bishri Q12204720, Syrian Desert Q339162, Upper Mesopotamia Q311819, Euphrates Lake Q979315.
5. **Sites that must have a page:** Mari Q244762, Dura-Europos Q464266, Tell Abu Hureyra Q1754526, Tell Halaf Q2142541, Tell Brak Q978443, Circesium Q1092772, Terqa Q644872, Tell Leilan Q588192, Resafa Q631407, Qasr al-Hayr al-Sharqi Q1149473, Hamoukar Q1536445, Tell el Fakhariya Q1149666, Halabiye Q903630, Zalabiye Q144924, Chagar Bazar Q4120161, Tell Beydar Q1658146, Dūr-Katlimmu Q487614, Tell Sabi Abyad Q1147286, Qalʿat ar-Rahba Q1309261, Tell Chuera Q1693787, Tell Barri Q3822951, Tell Zeidan Q7697534, Bouqras Q4950065, Fakhr-al-Din al-Maani Castle Q458776. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its age. For a town: where it lies, since when it is attested and by what, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the ages** at `/area/east/` lead to `/course/<age>/east/`: open each of the sixteen, compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/east/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A governorate is told by its lands and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- Raqqa, Deir ez-Zor and Palmyra from 2014 to 2019: the fourth sentence of section 4 of the frames, and nothing more; the pages are S-50c's and S-52's. The group is not named.
- The census of 1962 in al-Hasakah belongs to S-50b: one dated line on the page of the governorate.
- “Rojava” and “the Jazira” are names with their users. The museum says “the north-east” and gives both names once.
- Tadmur and Palmyra: the town of today and the ancient city are two records, tied to each other.
- The prison of Tadmur is told with S-50b and S-52, by the UN's and the rights bodies' findings, not here beyond one dated line.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source on a tribe ranks it, or counts its people without a year;
- a site was looted after 2011 and a source names the finders or the sellers.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/east.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/east.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts S-24`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-24`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/east/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
