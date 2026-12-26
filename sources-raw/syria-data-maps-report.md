# Syria ground work: places, maps, land, research data and modern Syria

Helper report, 26 December 2026 (data-and-maps helper of syria.islam.museum). Template: Iraq's
`iraq-data-maps-report.md`. Folder: `/Volumes/LaCie/syria-museum-raw` (`MUSEUM_RAW` set to it for every run). Nothing
was committed, pushed or deployed; no OCR was started; Iraq's, Turkey's, Morocco's and Egypt's folders were only read
(their manifests, to copy files they already hold after checking size and SHA-256).

Figures below were read from the manifests at the time of writing (about 11:00 UTC). Queues still running are listed
in section 9 with their logs and resume commands; their figures will grow.

## 1. Totals per manifest

| Manifest | Files | Size | Copied from a neighbour | Licence classes |
|---|---|---|---|---|
| `hdx` | 99 | 406.5 MB | 0 | cc-by 78, odbl 12, cc0 5, cc-by-sa 4 |
| `pcl` | 101 | 440.0 MB | 36 (Iraq, Turkey) | us-gov 79, pd 22 |
| `land` | 19 | 97.8 MB | 7 (Iraq) | us-gov 18, cc-by 1 |
| `land-big` | 42 | 1,794.7 MB | 31 (Iraq, Turkey) | copernicus 34, cc-by 8 |
| `cldf` | 48 | 13.5 MB | 0 | cc-by 39, cc-by-sa 9 |
| `github` (UD treebanks) | 41 | 23.7 MB | 0 | cc-by-sa 41 |
| `edh` | 300 | 1.5 MB | 0 | cc-by-sa 300 |
| `itinere` | 3 | 5.5 MB | 0 | cc-by 3 |
| `figshare` | 10 | 4.9 MB | 0 | cc-by 8, read-only 2 |
| `mendeley` | 4 | 1.6 MB | 0 | cc-by 4 |
| `zenodo` | 32 | 171.7 MB | 0 | cc-by 30, cc-by-sa 2 |
| `articles` (PMC) | 75 (25 articles) | about 200 MB | 0 | cc-by 75 |
| `law` | 16 | 9.6 MB | 0 | official 15, read-only 1 |
| `frus` | 744 TOCs (volumes next) | 12.9 MB so far | all TOCs (Iraq) | cc0 |
| `usgs` | 387 | 862.4 MB | all (Turkey) | pd |
| `nasa-images` | 123 files and growing (52 items name Syria) | 123.2 MB so far | 0 | us-gov |
| `nasa-captions`, `esa` | queued after NASA images | | | |
| `mandate` | queued | | | |

## 2. Gazetteer and coordinates

- Input: the lead's `index/gazetteer/syria-places.jsonl` (5,554 Wikidata places, 4,053 with coordinates, built
  10:23 UTC).
- Sources fetched from HDX (`places/hdx/`):
  - OCHA COD-AB 2026 admin boundaries (`cod-ab-syr`, SY P-codes, polygons).
  - OCHA humanitarian locations 2020 (`ocha-populated-places-2020`, P-coded communities, CC BY-IGO).
  - HOT OpenStreetMap populated places and cultural places (ODbL 1.0).
  - Who's On First Syria (CC0).
- Join: `scripts/gazetteer_join.py syria`, Iraq's rule unchanged.
  - Each place's P131 chain is resolved top-down to OCHA's P-coded units (governorate, district, subdistrict).
  - Its Arabic, English and Kurdish labels and aliases are matched only against settlements inside the deepest
    resolved unit. A subdistrict with no match is retried in its own district, never wider, and never by name alone
    across the country.
  - A match must be unique in its unit, or all hits must lie within 2 km of each other, and the point must fall inside
    the unit's COD-AB polygon (3 km tolerance).
  - Admin units come from the same OCHA workbook (sheets admin1–3). The Arabic word «مركز» is stripped from unit names.
- Output: `index/gazetteer/syria-coordinates-joined.jsonl` and `syria-coordinates-joined-summary.json`.
  - 728 of the 1,501 places without coordinates gained one: 610 from OCHA 2020 (CC BY-IGO) and 118 from HOT OSM
    (ODbL).
  - Admin level of the match: subdistrict 659, district 63, governorate 6.
  - Not joined: 470 had no resolvable admin unit, 302 had no match in their unit, 11 were ambiguous in their unit, and
    1 had no usable name.
- Weak matches are marked in the file:
  - 26 by English consonant skeleton (`"match": "English consonant skeleton (medium confidence)"`).
  - 4 with two candidates within 2 km (`candidates_in_unit: 2`).
  - 6 matched at governorate level, the widest unit allowed (`admin_unit.level: 1`). Treat these as weaker too.
- Spot check: 13 random rows; Arabic labels and source names agree in every one.
- Screen: 0 hits in the joined file. One hit in the lead's `syria-places.jsonl` is the town of Dabiq (wd:Q128731).
  It is a place name, the site of Marj Dabiq, and a listed non-match: keep it.

## 3. Maps and land

- **PCL (Perry-Castañeda Library, UT Austin)**: 101 maps, listed by the new `scripts/pcl_syria_list.py`
  (`syria-r3-files.json`). Iraq's `pcl_iraq_list.py` was not touched.
  - Series: K521 Syria 1:200,000 (13), K421 Levant (7), JOG Syria (10), K502 sheets touching Syria (10), I205 (2),
    Turkey 800k K300 (3), ONC G-4, TPC G-4A to G-4D, IMW Damas NI-37.
  - Also: 26 CIA country, atlas and Golan maps; 2 AMS city maps (Alep and Damas, 1958); and 22 historical maps
    (Baedeker 1912, Shepherd, the crusades 1905, Beke's Syria 1862, and others).
  - Licences: U.S. government producers are U.S. government works; maps before 1931 are public domain.
  - The PCL index pages are kept in `maps/pcl/_index-pages/`.
  - Note: the three K300 sheets are classed us-gov because their licence text names the Army Map Service.
- **Copernicus DEM GLO-30**: 34 tiles over [35.5, 32.2, 42.5, 37.4], each found by a HEAD request (sea tiles do not
  exist). Licence class `copernicus`: free use with attribution, under the Copernicus DEM licence.
- **ESA WorldCover 2021**: 8 tiles (CC BY 4.0) and the tile grid.
- **NOAA NCEI** (U.S. government works): the GHCN-Daily station list, inventory and readme, the 12 Syrian (SY)
  stations' `.dly` files, and the GHCNm v4 monthly files. Only `/pub/` paths were used: robots.txt disallows `/data*`.
- **Land layers from HDX**:
  - HydroATLAS basins, lakes and rivers for Syria (CC BY 4.0).
  - OCHA 2020 infrastructure: roads, waterways and dams, power (ODbL).
  - State Department HIU border crossings, 2015.
- **Old maps**: the 22 historical PCL maps are the open set.
  - The British World 1:500,000 Series 1404 is listed only: the edition dates are unknown, so Crown copyright expiry
    cannot be checked sheet by sheet.
  - David Rumsey's collection is CC BY-NC-SA: not downloaded.
  - Gallica has French Mandate maps, which are a lead for a later pass.

## 4. Research data

- **CLDF** (`datasets/cldf/`): Glottolog, WALS, Grambank, PHOIBLE and ASJP, filtered to 40 languages and 304
  languoids of Syria and its history.
  - The name list was matched to Glottolog, for example Hurrian, Hittite, Akkadian, Ugaritic, Phoenician, Classical
    Syriac, Nabatean, Palmyrene, Christian Palestinian Aramaic, Safaitic, Kabardian, Chechen, Western Armenian and
    Ladino.
  - No Glottolog name match (the lead can add their glottocodes by hand): Adyghe, Ancient Greek, Armenian, Imperial
    Aramaic, Judeo-Arabic, Koine Greek, Mlahso, Nabataean, North Levantine Arabic, Official Aramaic, Old Aramaic,
    Palmyrene Aramaic, Syriac. Several are spelling variants of matched names.
- **UD treebanks** (`datasets/github/`, CC BY-SA, each licence read from the README): South Levantine Arabic MADAR,
  Arabic PUD, Northern Kurdish Kurmanji, Assyrian AS, Western Armenian ArmTDP, Hittite HitTB and Akkadian RIAO.
- **EDH** (Epigraphic Database Heidelberg, CC BY-SA 4.0): 294 inscriptions from Syria (text, EpiDoc, persons, places,
  bibliography) and the Roman province boundaries.
- **Itiner-e** (CC BY 4.0): the Roman roads inside Syria's outline (geoBoundaries ADM1).
- **Zenodo** (`datasets/zenodo/`, 13 records, 32 files; each record's licence read from its export JSON):
  - Maps and history: the Homs 1862–63 manuscript atlas; Grallert's *Mapping Ottoman Damascus* news reports
    (CC BY-SA 3.0).
  - Water: five Orontes basin datasets (land use, soil and river gauges, water requirements, flow-out 1992–2013, PMP
    inputs and results); Euphrates–Tigris surface-water desiccation.
  - The 2023 earthquake: 3D displacements (111 MB); template-matching catalogue.
  - Heritage: a doctoral dissertation on the destruction of cultural heritage in Homs. Screen its PDF when it is mined.
  - One record had no files: the Euphrates–Tigris climate-risk report.
  - Left out, with reasons in `syria-zenodo.txt`: single images, self-published essays and Sketchfab 3D mirrors.
- **Mendeley Data** (`/public-api/`): Syrian dust hotspots (7937gn7g8c v1) and Syria's water resources (2zbyxvp7nz
  v1), both CC BY 4.0.
- **figshare**:
  - Yarmouk basin drought dataset: 8 files, CC BY 4.0 per DataCite. The API's licence field is empty, so the DataCite
    record was used.
  - Two Buccellati PDFs, kept under `sources-raw/read-only/` (read and cite).
- **Hugging Face**: nothing taken. The Syria-relevant datasets are gated (aleppo-codex, noldeke), social-media data,
  or machine translations. The reasons are in `syria-huggingface.txt`.
- **Open-access articles** (PMC open-access dataset, CC BY only): 43 found by 12 queries; 18 removed on review; 25
  kept.
  - Topics kept: Abu Hureyra, Jeftelik, the Natufian, Palmyra, Bosra and Sergiopolis floods, Damascus, Druze
    population history, satellite monitoring of site damage, Levantine land cover, the 2023 earthquake and dams, and
    Abbasid glass.
  - Removed: off topic, about a neighbour, one retracted article, and modern health studies of refugees and
    war-affected people (privacy). They are listed with reasons in `articles/pmc/_removed-on-review-syria.json`.
- **Population**:
  - From HDX (`modern/population/`): UNHCR and UNHCR ODP, IDMC and IDMC IDU, UNRWA, U.S. Census, Kontur, WorldPop
    2015–2030 (33 GeoTIFFs, 294 MB) and HIU refugee sites 2016.
  - World Bank: `modern/world-bank/` was not written by this helper.
- **Heritage damage and the 2023 earthquake** (HDX):
  - UNOSAT Aleppo 2016 damage assessment (shapefile, 35.5 MB). UNOSAT Palmyra 2016 is `hdx-other`, so listed only.
  - State Department HIU cultural sites 2013 (dataset record) and HOT cultural places.
  - The 2023 earthquake: UNOSAT EQ20230206SYR, the HDX ShakeMap and the ACU impact files.
  - ASOR's Cultural Heritage Initiatives reports were not found under an open licence: read and cite.
- **Listed only** (not downloaded):
  - Harvard Dataverse CC0 sets: NE Syria landscapes (doi:10.7910/DVN/NYWQO2) and the Upper Khabur settlement survey
    (doi:10.7910/DVN/7H8K3N). Dataverse answers with a bot challenge (202, empty body), which was not bypassed.
  - The ADS Dura-Europos "Ruins of Local Memory" audio (10.5284/1142014, CC BY 4.0).
  - Oxford Cult of Saints CC0 records, with many Syrian inscriptions: for the texts helper.
  - The ETCBC Syriac corpus (Zenodo 16966128): for the texts helper.

## 5. Modern Syria

- **FRUS** (Office of the Historian, GitHub `HistoryAtState/frus`, CC0):
  - `scripts/frus.py` has a new `PATTERNS["syria"]`. It covers the country, its cities, the Mandate states, the UAR,
    the Golan, Quneitra, Hatay and Alexandretta, the Tapline, the leaders of 1946–1980, the disengagement, and the
    Euphrates and Tabqa dam.
  - Volumes are limited to 1919–1980 (`YEARS`).
  - Every TOC head also goes through `syria_screen`, besides the existing `BLOCKED`.
  - The 744 TOCs were copied from Iraq's folder. The Syria selection was running at hand-back; then the volumes are
    copied from Iraq's folder where held and the rest fetched from GitHub (section 9).
- **Constitutions** (`modern/law/constitutions/`):
  - From Arabic Wikisource, one fixed revision each (the revision id is in the manifest):
    - 1920 basic law of the Syrian Arab Kingdom
    - 1930 constitution of the State of Syria, and High Commissioner's decision 3111 of 1930
    - 1950 and 1953 constitutions
    - 1958 UAR constitution
    - 1961 interim constitution (a short page pointing to its source)
    - 1962 constitution
    - 1969 interim constitution
    - 1973 and 2012 constitutions
    - the 2025 constitutional declaration
  - From ConstitutionNet: the 2025 constitutional declaration, Arabic PDF (official text) and English translation.
    The translation is read-only: it is not official.
  - The lead's Constitute 2012 English text stays read-only (CC BY-NC).
  - **The 1964 interim constitution was not found** on Wikisource or ConstitutionNet: still open.
- **Copyright law**: the Law on the Protection of Copyright and Related Rights, Legislative Decree No. 62/2013, from
  WIPO Lex SY015, in Arabic (`modern/law/copyright/wipolex-sy015-ar.html`). It repeals Law No. 12/2001 (Art. 104) and
  came into force six months after publication. What it says:
  - **Art. 4(a)(3)**: laws, regulations, judicial rulings, arbitral awards, international agreements, administrative
    decisions, all other official documents and their official translations are not protected.
  - **Art. 4(b)**: an original compilation of such texts is protected.
  - **Art. 4(a)(2)**: the scriptures are not protected, but their designs, their style of writing and recorded
    recitations are.
  - **Term**: the author's life plus 50 years (Art. 19). Joint works: 50 years after the last author's death
    (Art. 20). Audiovisual and collective works: 50 years from first publication (Art. 21). Anonymous and pseudonymous
    works: 50 years (Art. 22). Applied art: 25 years (Art. 23).
  - The museum's own rule (author dead 70+ years outside the US) is stricter than this term.
  - Every official Syrian text above carries this licence note.
- **Treaties**:
  - League of Nations Treaty Series vol. 54 (public domain). It holds the Franco-Turkish Agreement of Ankara of
    20 October 1921, registered 30 August 1926, which drew the Syria–Turkey border. Pages were checked in the PDF.
  - The 1936 Franco-Syrian treaty was never ratified by France, so it is not in the LNTS. No open text was found.
  - No open text was found either for the June 1939 Franco-Turkish agreements on Hatay.
  - Lead for both: the *Journal officiel* on Gallica (French official texts, public domain by age).
  - The 1974 Agreement on Disengagement between Israeli and Syrian Forces is UN document S/11302/Add.1. The symbol is
    confirmed by Wikipedia's UNDOF article. It is listed in the UN file.
- **League of Nations Mandate reports**: the French Foreign Ministry's *Rapport sur la situation de la Syrie et du
  Liban* (1923, volumes 1 and 2, Boston Public Library copies on archive.org; PDFs and OCR text). They are public domain:
  official, and published before 1931. They are queued behind Iraq's archive.org waiter (section 9).
- **UN documents** (read and cite; nothing republished): `modern/un/syria-un-read-and-cite.json`.
  - 93 Security Council resolutions concerning Syria, 1948–2022. Each has its symbol and docs.un.org links in English
    and Arabic. They were found through Wikipedia's category and its revisions, identifiers only.
  - 3 more were dropped because their Wikipedia description names a blocked organisation.
  - The disengagement agreement.
  - The Commission of Inquiry: its official page and four report symbols seen in Wikipedia.
  - OHCHR's pages answered 403 to this client and were not retried by other means. docs.un.org is a JavaScript viewer,
    so the existence of a symbol could not be checked by script; only symbols cited by a Wikipedia revision were used.
  - Held back as well: the Security Council resolutions on antiquities trafficking and on heritage in armed conflict.
    They are framed on the blocked organisations. The founder may decide on them.
- **USGS**: the 6 February 2023 Kahramanmaraş events (us6000jllz, us6000jlqa). Damage and casualties were in
  northern Syria too.
  - All 387 product files were copied from Turkey's folder (`syria-r8-usgs.json`) after checking size and SHA-256, rather than downloaded again.
  - `usgs.py` is unchanged.
- **NASA and ESA**: Syria entries were added to `nasa.py` and `esa.py`.
  - Queries cover Syria, Damascus, Aleppo, Palmyra, the Orontes, Lake Assad and Tabqa, the Khabur, the Golan, Hermon
    and the Syrian Desert.
  - The place regex includes the Euphrates only with Syrian context.
  - Every record goes through `syria_screen` before it is kept.
  - These runs are queued (section 9).
- **DVIDS: refused for Syria.** Almost every DVIDS picture located in Syria documents military operations against a
  blocked organisation, or detainees. Heritage and landscape pictures there are very few and cannot be found without
  the disallowed search. No `dvids.py` entry was added.
- **Portals** (checked 26 Dec 2026, by https and http):
  - Answer:
    - DGAM, the Directorate-General of Antiquities and Museums (dgam.gov.sy): WordPress, its REST API open, no
      robots.txt. It is the best official heritage source to read next.
    - Ministry of Culture (moc.gov.sy): robots disallows `/admin` and `/api`.
    - SANA (sana.sy): crawl-delay 5.
    - Ministry of Justice (moj.gov.sy), Ministry of Finance (mof.gov.sy), Ministry of Foreign Affairs
      (mofaex.gov.sy), Ministry of Higher Education (mohe.gov.sy), and Ministry of Education (moe.gov.sy, http only).
  - **cbssyr.sy, the old Central Bureau of Statistics address, is now a parked domain offered for sale: it is not an
    official source.** The CBS statistical abstracts survive only in web archives, behind the busy archive.org host.
  - No answer: pministry.gov.sy, parliament.gov.sy, egov.sy, awqaf.gov.sy, damascusuniversity.edu.sy, and the
    national-library and research addresses tried.
  - No official open-data portal was found (opendata.gov.sy and data.gov.sy do not resolve).
  - Nothing was harvested from the portals.

## 6. robots.txt by host

- HDX: robots.txt answers 202 with an empty body, and CKAN `package_show` works. Only datasets with an open licence
  were taken; `hdx-other` was skipped.
- PCL (maps.lib.utexas.edu): no robots.txt (404).
- NCEI: `/data*` is disallowed, so only `/pub/` was used.
- Copernicus and ESA WorldCover: public S3 buckets.
- Zenodo: `/api` and `/search` are disallowed, but `/api/records/*/files` is allowed; crawl-delay 10. Records were
  read through `/records/<id>/export/json`, and discovery used DataCite.
- Mendeley: `/public-api/`.
- figshare: its public API.
- Dataverse: bot challenge, not bypassed.
- constitutionnet.org and ohchr.org: Drupal defaults only. OHCHR still answered 403 to this client.
- wipo.int: `/wipolex` is allowed.
- digitallibrary.un.org: `/search` is disallowed; crawl-delay 5. It was not used.
- treaties.un.org: crawl-delay 2.
- docs.un.org: no robots.txt (it serves an HTML page).
- ar.wikisource.org: API and raw pages.
- None of the hosts checked names ClaudeBot.

## 7. Refused, and hard-block counts

Counts only, never names.

- DataCite topic queries: 2 titles dropped.
- PCL: 1 map refused (the HIU 2014 conflict map). A 2013 attack map and news-site maps were left out as conflict
  material.
- HDX candidates: 0 hits.
- Security Council resolutions: 3 dropped, and 2 heritage resolutions held back (section 5).
- FRUS: TOC heads are screened as the selection runs. The count will be in `modern/frus/` metadata (`dropped`).
- NASA and ESA: screened as they run (logged as "hard block: one item dropped").
- Re-screen of 181 of my text outputs (HDX records, CLDF, EDH, Zenodo and figshare records, article metadata, the
  constitutions, the UN list and the gazetteer): 0 hits. The one hit in the lead's file is the town of Dabiq (above).
- Refused for other reasons:
  - The CHIoP Palmyra image set on Mendeley: scraped from Flickr.
  - Hugging Face gated and social-media datasets.
  - DVIDS for Syria.
  - 18 PMC articles (off topic, retracted, or health studies of private people).
  - UNOSAT Palmyra 2016 (`hdx-other`) and the OCHA 2018 ADM4 set (`hdx-other`): listed only.

## 8. What needs the founder

- **ODbL share-alike.** 12 HDX files and the 118 HOT OSM coordinates in the joined gazetteer are under ODbL. A database
  built from them must stay under ODbL, so the museum's CC0 data cannot absorb them as they stand. Choose between
  keeping them as a separate ODbL layer and using only the 610 OCHA (CC BY-IGO) and Wikidata (CC0) coordinates.
- **CC BY-IGO** (OCHA) needs attribution, which fits the museum's citation practice. Confirm.
- **Official texts.** Decree 62/2013 Art. 4(a)(3) frees laws, constitutions, treaties and official documents. Confirm
  that the museum may rely on it for Syrian constitutions, gazettes and ministry documents.
- **Dataverse** (two CC0 archaeology sets) and **UNOSAT Palmyra**: they can be fetched by hand in a browser if wanted.
- **The two held-back heritage resolutions.**
- **AuraDB and the secrets** before any Fable run (standing reminder).

## 9. Running jobs and resume commands

All from `/Volumes/LaCie/syria-museum-raw` with `export MUSEUM_RAW=$PWD`. Each script skips what its manifest already
holds, so rerunning a runner resumes it.

| Job | Log | Resume |
|---|---|---|
| FRUS: TOC copy, then Syria selection, volume copy, then GitHub fetch | `logs/syria-data-queue-d.log` | `nohup logs/run-syria-data-queue-d.sh > logs/syria-data-queue-d.log 2>&1 &` (edit out the wait on the finished queue B pid if needed) |
| NASA images, NASA captions, ESA (waits for the two copy jobs) | `logs/syria-data-queue-e.log` | `nohup logs/run-syria-data-queue-e.sh > logs/syria-data-queue-e.log 2>&1 &` |
| Mandate reports on archive.org (waits on Iraq's pid 74215, which waits on Turkey's 99464) | `logs/syria-data-queue-ia.log` | `nohup logs/run-syria-data-queue-ia.sh > logs/syria-data-queue-ia.log 2>&1 &` |

Finished: queue A (PCL, land, land-big), queue B (CLDF, UD, EDH, Itiner-e, figshare, Mendeley), queue C (Zenodo,
articles), HDX, law, the USGS copy, and the gazetteer join.

Cleanup: 625 `._*` files were removed, only beside files in my own finished manifests and beside my own scripts, lists,
logs and report. The `._*` files of the folders still being written (`modern/frus`, `images/nasa`, `images/esa`,
`modern/mandate`) are left until those jobs end; remove them the same way, beside the files in those manifests only.

## 10. Trust criteria (Iraq's reused; new ones marked)

- PCL: maps by U.S. government producers are U.S. government works; maps published before 1931 are public domain;
  British maps published before 1976 are Crown copyright expired, so they are taken only when the edition date is
  known.
- Zenodo: keep datasets with named authors or institutions; skip single images, self-published essays and 3D-model
  mirrors.
- New: a figshare item with an empty API licence takes the licence stated in its DataCite record.
- New: a constitution's text is taken from a fixed Wikisource revision (revision id recorded). Its legal status comes
  from Decree 62/2013 Art. 4(a)(3), not from Wikisource's own licence.
- New: a UN document symbol is used only when a recorded Wikipedia revision cites it, because docs.un.org cannot
  confirm a symbol by script.
- New: PMC articles found by search terms are reviewed by title. Off-topic articles, articles about neighbours,
  retracted articles and modern health studies of private people are removed.
- New: an item is dropped when its description, not only its title, names a blocked organisation (applied to the
  Security Council list).

## 11. Scripts changed or added

- **Added:**
  - `scripts/syria_screen.py`: the English and Arabic screen. It is Iraq's screen plus the Syria-specific designated
    names and the PKK. False positives tested: Marj Dabiq, the goddess Isis, al-Shabab the club, the Qur'anic phrase
    and "Islamic state" in its generic sense.
  - `scripts/pcl_syria_list.py`
  - `scripts/copy_known.py`
  - `scripts/syria_land_lists.py`
- **New lists:**
  - `scripts/countries/`: `syria-hdx.txt`, `syria-zenodo.txt`, `syria-mendeley.txt`, `syria-huggingface.txt`,
    `syria-r3-files.json`, `syria-r4-big.json`, `syria-r4-files.json`, `syria-r5-files.json`, `syria-r6-files.json`,
    `syria-r7-files.json`, `syria-r2-toc.json`, `syria-r8-usgs.json`.
  - Runners: `logs/run-syria-data-queue-{a,b,c,d,e,ia}.sh`.
- **Changed** (Syria entries only; the Iraq, Turkey and Morocco entries were not changed):
  - `cldf.py`, `github_files.py`, `edh.py`, `itinere.py`
  - `articles.py`: the Syria queries and the screen on titles.
  - `gazetteer_join.py`: `CFG["syria"]`, `load_ocha20_syria()` and a Syria branch in `main()`.
  - `frus.py`: `PATTERNS["syria"]`, `YEARS` and the screen on heads.
  - `nasa.py` and `esa.py`: queries, places and the screen.
