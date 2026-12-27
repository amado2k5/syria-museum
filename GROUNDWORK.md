# syria.islam.museum: the ground work, folder by folder

Gathered on 26 December 2026 by Claude Code (Opus 5.5) and its helpers, for the builder of syria.islam.museum. This
file says what each folder holds, which script made it, its licence and how to use it. The live counts are in
`groundwork-summary.json` (run `MUSEUM_RAW=$PWD python3 scripts/groundwork_summary.py` again for fresh numbers).
Every downloaded file has one line in a manifest under `manifests/` (`harvest_manifest-<harvester>.jsonl`) with its
source, URL, licence, sha256, size and time; `manifests/harvest_manifest.classified.jsonl` is all of them together,
each line with a licence class.

Many downloads were still running or queued when this was written, because the drive and several hosts were shared
with the Iraq, Turkey and Morocco ground work: their logs are in `logs/`, and `START-HERE.md` lists them. Every script
is resumable: it skips what its manifest already records, so you can run it again at any time. The figures below are
those of the freeze; the folders may hold more by the time you read this.

## The scope (founder, 26 December 2026)

Today's Syria in every era, the Golan included, and every governorate, district, sub-district, city, town and village.
The full list of periods, peoples and subjects is in section 2 of `docs/kickoff/fable-kickoff-prompt.md`. In short: the
Palaeolithic of Dederiyeh and El Kowm; the Natufians and the first farmers of the Euphrates; Tell Halaf, Brak and the
Uruk colonies; Ebla, Mari, Ugarit, Qatna, Yamhad and the Amorites; Mitanni, the Hittites, Egypt and Kadesh; the
Aramaean kingdoms and the Syro-Hittite states; Assyria, Babylon and Persia; the Seleucids, Rome, the Nabataeans,
Palmyra and Dura-Europos; Byzantine Syria, the Dead Cities and the Ghassanids; the conquest and the Umayyad Caliphate
in Damascus; the Hamdanids, the Fatimids and the Seljuks; the Crusades, Nur al-Din, Saladin and the Ayyubids; the
Mamluks and Timur; the Ottomans; the Arab Kingdom of 1920, the French Mandate and independence; the coups, the union
with Egypt, the Ba'th, the Golan, Hama, the war since 2011, the transition since December 2024 and Syria today. Every
people and faith of the land is a full strand. Contested chapters are told with labelled perspectives; Hama 1982 and
the war since 2011 are told from UN and academic sources under the hard block (founder's decisions 2 and 3).

## Folders

| Folder | What it holds | Made by | Licence | How to use it |
|---|---|---|---|---|
| `existing-museum/syria-records.jsonl` | 11,586 records of islam.museum (`origin/main` c497f919d7e) that touch Syria, 5,905 of them about Syria in their label or summary | `scripts/existing_museum.py`, 26 Dec 2026 | the museum's own | Link to islam.museum, don't duplicate it. Islamic-era records stay owned by islam.museum |
| `wikidata/entities/`, `wikidata/entities-extra/` | Full Wikidata JSON for Syria and its historical states, then a wider pass (office holders, items tied to every historical state, one hop out from rulers and top people) | `scripts/wikidata.py syria`, `scripts/wikidata_extra.py syria` | CC0 | Don't read these raw: use the compact file |
| `index/wikidata/compact.jsonl.gz` | 36,888 items, one line each: labels (Arabic, English, French, Kurdish, Armenian, Syriac, Levantine Arabic, Kabardian, Adyghe and others), statements with start and end qualifiers, dates with precision and calendar, coordinates, external ids, sitelinks | `scripts/wikidata_compact.py` | CC0 | The entity backbone. Wikidata is a source for facts (dates, places, ids), never for prose |
| `index/must-not-miss/` | Check lists filtered to the land (the `land` block of `scripts/countries/syria.json`): 70 states and dynasties, rulers for 41 of them (1,175 rows; rows with `linked_by` are leads), the top 1,465 people, 1,000 places, 767 buildings and sites, 619 events, 67 works; 52 rows left out by the hard block | `scripts/must_not_miss.py syria` | CC0 | Coverage tests: every item gets a record or a written reason why not. Ranked by sitelinks, which favour the modern and the famous: weigh the periods yourself |
| `index/gazetteer/` | 5,554 places of Syria from Wikidata (4,053 with coordinates, 5,348 with an Arabic name: `syria-summary.json`), and `syria-coordinates-joined.jsonl` with 728 more points joined inside their P-coded unit and polygon | `scripts/gazetteer.py syria`, `scripts/gazetteer_join.py` | CC0; joined points CC BY-IGO (OCHA, 610) or ODbL (OSM, 118) | Every governorate, district and village. Each joined point carries its source, unit level and match type. GeoNames and Geofabrik were not fetched (robots) |
| `places/admin-divisions/` | geoBoundaries ADM0 to ADM3 | `scripts/files.py syria` | ODbL (ADM0); CC BY 3.0 IGO (ADM1 to ADM3) | Governorates, districts, sub-districts |
| `places/hdx/` | 99 HDX files: OCHA boundaries with P-codes, humanitarian locations 2020, population, heritage damage, the 2023 earthquake, water; HOT OSM populated places | `scripts/hdx.py syria` | CC BY / CC BY-IGO mostly; 12 ODbL; some CC0 and CC BY-SA | Sub-districts, P-codes, and the village points of the join |
| `places/pleiades`, `awmc`, `al-thurayya`, `natural-earth` | The ancient and early-Islamic place layers | `scripts/files.py syria` | CC BY / ODbL / CC BY / PD | Ancient and medieval places; al-Thurayya's routes |
| `datasets/syriaca-syria/` | Syriaca.org places (203 at the freeze), then persons and works, for Syria | `scripts/syriaca_subset.py` (running at the freeze) | CC BY 3.0 | Syriac Christian history |
| `periods/periodo/` | The PeriodO dataset | `scripts/files.py` | CC0 | Period definitions with their sources |
| `books-public-domain/aco/` | NYU's Arabic Collections Online: up to 50 GB of 400 ranked volumes out of 2,126 matches, in rank order (`ACO_MAX_GB=50`), each with its MARC record; `_selection.jsonl` gives the reason and score | `scripts/aco.py syria` (running at the freeze) | PD (ACO's statement) | Arabic primary and secondary sources. All on the OCR list |
| `books-public-domain/archive-org/` | Internet Archive items of `scripts/countries/syria-books.json` (260, chosen by hand: travellers and surveyors, the Princeton expeditions, Dura-Europos, Carchemish and Mari, Palmyrene and Syriac studies, the Arabic classics in Leiden and Cairo editions, the Crusades, the Aleppo salnames, the Mandate) | `scripts/books.py syria` (queued behind Iraq's book download) | 255 PD by date, 3 Crown copyright expired, 1 pd-author, 1 read-only | Curation notes: `sources-raw/syria-books-curation-notes.md`. Items already held by Iraq or Turkey are copied from their folders |
| `index/books.sqlite` | Full-text search, page by page, of the books with a usable text layer and of the Apple Vision OCR volumes as they land | `scripts/index_ia_books.py syria`, `scripts/index_ocr.py syria` | built here | The page is the scan leaf counted from 1. Rerun both scripts as downloads and OCR land |
| `sources-raw/syria-ocr-needed.txt` | The 48 Arabic-script Internet Archive items and the ACO volumes (two Syriac-script items Vision cannot read) | the books helper | — | The OCR queue reads the book lists |
| `ocr/` | Apple Vision output per volume (`pages.json`, `book.txt`), empty at the freeze | `scripts/ocr_queue2.sh` | — | Starts by itself after Iraq's OCR (`logs/run-ocr-after-iraq.sh`) |
| `texts/cdli/syria/` | 23,010 CDLI catalogue rows from 43 Syrian sites (Mari 9,758, Ebla 6,893, Ugarit 2,214, Emar 1,314) and 4,357 ATF transliterations, cut from Iraq's copy | `scripts/cdli_subset.py` | read-only (no open licence) | Find and cite tablets by CDLI number; never republish |
| `texts/oracc/` | 11 Oracc zips: Ugarit, the Amarna letters, Alalakh (`aemw`), the Assyrian provincial archives of Syria and Ebla's lexical texts | `scripts/oracc.py syria`, copies from Iraq | CC0 | Transliterations, translations, glossaries. RINAP, SAAo, RIAo stay in Iraq's folder: read them there |
| `datasets/zenodo/` (texts) | The Ugarit Texts Database; Public Inscriptions from Palmyra (1,134) | `scripts/zenodo.py syria-texts` | CC BY 4.0 | Ugaritic and Palmyrene texts |
| `texts/sefaria/` | The Hebrew Bible in the "Miqra according to the Masorah" edition, which follows the Aleppo Codex | `scripts/sefaria.py syria` | CC BY-SA | The Aleppo Codex |
| `texts/wikisource/` | 342 pages: constitutions, copyright laws, the Mandate, Sykes–Picot, McMahon–Hussein, UN resolutions, al-Mutanabbi, al-Ma'arri, Abu Firas, Abu Tammam, Usama ibn Munqidh, Ibn Jubayr, Kurd 'Ali, al-Kawakibi | `scripts/wikisource.py syria` (running at the freeze) | CC BY-SA 4.0 or PD | Primary texts. Rerun `scripts/screen_texts.py` when the run ends |
| `texts/openarabicpe/` | *al-Muqtabas* (Damascus, 1906–18), *al-Haqa'iq* (Damascus, 1910–12) | `scripts/git_snapshot.py syria-texts` (queued) | CC BY-SA (data); PD (transcription) | Damascus periodicals |
| `articles/` | 25 open-access articles kept of 43 (18 removed on review: `articles/pmc/_removed-on-review-syria.json`) | `scripts/articles.py syria` | CC BY | Read and cite |
| `datasets/` | Zenodo (13 records), Mendeley (2), figshare (the Yarmouk drought data), CLDF (40 languages), 7 UD treebanks, EDH inscriptions, Itiner-e roads | `scripts/zenodo.py`, `cldf.py`, `github_files.py`, `edh.py`, `itinere.py` | CC BY 4.0 mostly; CC0; CC BY-SA (UD) | Research data |
| `land/` | Copernicus DEM GLO-30 and ESA WorldCover (42 tiles), NOAA records (12 Syrian stations) | `scripts/big_files.py`, `files.py` | `copernicus` (credit DLR and Airbus); CC BY 4.0; US government | Relief, land cover, rivers, climate |
| `maps/pcl/` | 101 Perry-Castañeda maps | `scripts/pcl_syria_list.py`, `files.py`, copies from Iraq and Turkey | 79 US government, 22 PD | Historical and modern maps |
| `modern/` | Constitutions and the 2025 declaration (`law/`), the copyright law (WIPO Lex), the League of Nations Treaty Series vol. 54 (the 1921 Ankara agreement), `un/syria-un-read-and-cite.json` (93 Security Council resolutions, the 1974 Golan disengagement agreement, the Commission of Inquiry: links only), 31 FRUS volumes (1919–1980), the USGS 2023 earthquake (387 files), the World Bank | `scripts/files.py`, `frus.py`, `usgs.py` | `official`; read-only (UN links); US government; CC BY | Modern Syria. FRUS documents must be screened one by one when mined |
| `met-open-access/`, `cleveland-open-access/`, `museums/`, `images/` | The Met, Cleveland, the Walters, Penn (data only), AIC, Princeton, Minneapolis, the Rijksmuseum (data only), NGA, Wellcome, Berlin's coins (ikmk), the Smithsonian (2,513 records, data only), the Gertrude Bell Archive (65 photographs), Wikimedia Commons (219 sets): the Met, Princeton and the second chain still running, Commons queued, at the freeze; false matches in each `withdrawn-not-syria.jsonl` | `scripts/met.py`, `cleveland.py`, the museum harvesters, `commons.py` | CC0 mostly; each line has its own | Objects, coins and pictures. Check each image against the depiction rule before use. Report: `sources-raw/syria-open-museums-report.md` |
| `images/nasa/`, `esa/` | NASA and ESA pictures (running at the freeze) | `scripts/nasa.py`, `esa.py` | US government; CC BY-SA IGO | Land from space. DVIDS was refused for Syria |
| `scripts-and-languages/` | Noto fonts with their OFL texts; Unicode charts | `scripts/files.py syria` | OFL; Unicode Terms | Type and script support |
| `catalogue/web-sources.jsonl` | 278 sources found by ChatGPT (176) and Gemini (102) | `scripts/catalogue_build.py` | — | Each resolved in `sources-raw/syria-sources-resolution.jsonl` |
| `sources-raw/` | The chatbots' raw answers, the helpers' reports, the resolution, the decisions record, the OCR list | the ground work | — | Read `decisions.md` first |
| `docs/` | The kickoff prompt and the founder's decisions, the surveys, the concepts, the lessons of Egypt, Morocco, Turkey and Iraq, the groundwork log, the helper brief | the ground work | CC BY-SA 4.0 | Read in the order of `START-HERE.md` |

## What was not taken, and why

The decisions record (`sources-raw/decisions.md`) and the resolution (`sources-raw/syria-sources-resolution.md`) give
the full list. In short: anything naming a blocked organisation (counted, never named); non-commercial and
no-derivatives licences (OpenITI, the Copenhagen Ugaritic Corpus, Manar al-Athar, the Aleppo Heritage Catalogue), which
are listed or linked only; sites that reserve their rights (the Syrian Heritage Archive Project); sites behind bot
checks (Ifpo's photo library on MédiHAL, the Library of Congress, Yale, Harvard Dataverse); sites that shut out
ClaudeBot by name (UNESCO, HMML, the British Museum, the Louvre, the American Numismatic Society, `www.penn.museum`,
`www.smb.museum`), which are cited by link only; datasets behind accounts or made of social-media data (Hugging Face);
DVIDS pictures (almost all military operations or detainees); war photographs of the dead, the wounded and detainees;
health studies of refugees and war-affected people (privacy).
