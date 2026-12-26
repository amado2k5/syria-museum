# Syria: resolving the chatbot source catalogue (26 December 2026)

The source resolver (one helper of the Syria ground work, following `docs/helper-brief.md`) went through every row of
`catalogue/web-sources.jsonl`: **278 rows** (176 from ChatGPT, 52 from Gemini run 1, 50 from Gemini run 2). The
chatbots' identifiers, licences and terms quotes were treated as leads, not facts. Every host's robots.txt was read
before the first request, and licences were checked at the source (the record page, DataCite, the repository's
LICENSE file, the article page or the archive.org `/metadata` record). Iraq's resolver
(`/Volumes/LaCie/iraq-museum-raw/sources-raw/iraq-sources-resolution.md`) was the template, and its row fields are
kept. One row per source is in `sources-raw/syria-sources-resolution.jsonl`. That file also has a
`catalogue_licence_lead` field holding the chatbot's licence claim, so it can be compared with what was found.

## Counts

| decision | ChatGPT | Gemini 1 | Gemini 2 | all |
|---|---:|---:|---:|---:|
| harvest | 64 | 3 | 1 | **68** |
| covered (another manifest or helper already has it) | 30 | 27 | 9 | **66** |
| read-and-cite | 14 | 14 | 26 | **54** |
| link-only | 46 | 2 | 11 | **59** |
| rejected | 22 | 6 | 3 | **31** |
| all | 176 | 52 | 50 | 278 |

- Marked `next_harvest: true` (worth harvesting later by a permitted route): 76 rows. `queued: true` (harvest
  waiting for a shared host to be free): 31. `side` labels: 13. `founder`: 3. `human_remains`: 1 (the Ingholt
  tomb diaries: ancient burials, no modern photographs).
- **Hard block:** all 278 rows (name, institution, notes, country filter) were screened in English and Arabic with
  `scripts/syria_screen.py`, and so was every config this helper wrote. **0 rows dropped.**
- **Gemini's archive.org identifiers:** 16 of its 22 do not exist (checked with `/metadata/<id>`). The 6 that do
  exist are already on the books helper's list. For the missing ones, real editions were found and are covered by the
  books helper's list, by Arabic Wikisource scans, or by five items on this helper's own list
  (`scripts/countries/syria-res-books.json`). Gemini's two Gallica ark ids were each given twice, for different
  books (syr-003 = syr-023, syr-004 = syr-033).

## What was harvested (manifests `res-*`, 26 Dec 2026)

Every manifest is `manifests/harvest_manifest-res-<name>.jsonl`. At 11:30 UTC, 224 files (2.38 GB) were saved:

| manifest | what | licence | state |
|---|---|---|---|
| res-files (72 files) | ADS Tell Jerablus Tahtani vol. II (49 object files), the 1950 constitution in Arabic (ConstitutionNet), League of Nations A.70 (the 1922 Mandate), 4 UN documents and the 2013 Demographic Yearbook (read-only, `sources-raw/read-only/un/`), 2 PLOS ONE articles (PDF and XML), 5 MDPI articles, the Maaloula article (Periodica Polytechnica), the Nâbra paper (ACL), 5 Open Context project JSONs | CC BY 4.0 / CC BY 3.0 / official text / public domain / read-only | done |
| res-figshare (13 files, 2.1 GB) | Ingholt diaries (6 PDFs; one duplicate with the same checksum skipped), Ingholt Archive Ny Carlsberg sheets and the sheets without PS number, 5 STL scans of Palmyrene tesserae | CC BY 4.0 (DataCite) | done |
| res-zenodo (27 rows, 10 records) | Globalkites, Ebla Red Temple and Ishtar Temple, Aleppo Storm-God temple, the Jebel Aruda bowl (3D), Syro-Palestinian chamber tombs, Apamea damage monitoring (CC BY 3.0), the Kurdish and Northern Domari chapters, the Tell Chuera strike of 1963 | CC BY 4.0, one CC BY 3.0 | done; Jebel Aruda's 5 thumbnail files answered XML errors and were not saved |
| res-wikisource (15 pages) | Franco-British convention 1920, Constitution of Syria 1930 (en), Leary ch. 10, Ankara 1921, Lausanne, the Ottoman council decision of 31 May 1915 (tr), Ibn Kathir on the conquest of Damascus, Ibn Battuta on the gates of Damascus (ar), Benjamin of Tudela (he), William of Tyre XVII (la), Anabasis I (el), Lamartine Damas (fr), Meyer's Universum Palmyra and Damaskus (de), Gibbon (it) | public domain / CC BY-SA per page | done |
| res-iiif | Paul Sbath's catalogue of his manuscripts (Cairo 1928–34), 628 page images from ULB Bonn through IIIF, one request every 10 s | public domain (Sbath d. 1945) | **running** (~105 min in all) |
| res-copy | CIGS v1.7 (from Turkey's zenodo-r2) and Prochazka's chapter (from Iraq's res-zenodo), copied with checksum | CC BY 4.0 | done (7 files) |
| res-usgs | USGS "The Syrian Desert" image (43 MB) and the 2023 earthquake press briefing video (110 MB) | public domain (US government) | done (2 files) |
| res-git | Open-Syria/data-geography `data/*.json` | CC BY 4.0 (LICENSE.md: intended) | **queued** behind the GitHub runs |
| res-books | travelsofibnjuba05ibnjuoft, in.ernet.dli.2015.107185 (Oppenheim, Tell Halaf 1931), b28770535_0001/_0002 (Volney 1787), gtu_32400003159914_1 (IGLS I, 1929) | public domain | **queued** behind archive.org |
| res-uploads | 11 Arabic Wikisource PDF scans, 173 MB (Khitat al-Sham 6 vols, Nahr al-dhahab vol. 1, I'lam al-nubala' vol. 2, Ibn Jubayr 1907, Usama 1882, Ibn Shashu 1886, Freytag 1834, Yaqut vol. 1, al-Idrisi on Syria, al-Azdi 1854, Fadl bilad al-Sham manuscript) | public domain (file page tags) | **queued** behind Commons |

## Running jobs and how to resume them

All are started with `nohup` from `/Volumes/LaCie/syria-museum-raw`, and each writes its pid to `logs/<name>.pid`.
Each skips what its manifest already holds, so running the same file again resumes it.

- `logs/run-res-now.sh` → `logs/res-now.log` (pid file `logs/res-now.pid`): files.py syria-res, then big_files.py
  syria-res-big, then copy_known.py syria-res-copy. Resume with `nohup logs/run-res-now.sh > logs/res-now.log 2>&1 &`.
- `logs/run-res-usgs.sh` → `logs/res-usgs.log`: waits for res-now, then big_files.py syria-res-usgs.
- `logs/run-res-bonn.sh` → `logs/res-bonn.log`: res_iiif.py (Sbath catalogue). Resume the same way.
- `logs/run-res-queued.sh` → `logs/res-queued.log`: zenodo (done) → wikisource (done) → **git** (waits for Iraq's
  75770 and 84996 and the books helper's git waiter 6882, then any git_snapshot.py) → **archive.org** (waits for
  74215, 85274, 6422, 4426 and any books.py; `BOOKS_COPY_FROM` set to Iraq, Turkey and Egypt) → **upload.wikimedia.org**
  (waits for 88869, 4367 and any commons.py). These waits may take hours. Resume with
  `nohup logs/run-res-queued.sh > logs/res-queued.log 2>&1 &`.

No more than three of this helper's Python jobs run at once.

## Scripts and configs added

- New: `scripts/res_iiif.py`, which takes page images from a IIIF Presentation 2 manifest through the Image API only,
  with a crawl delay. ULB Bonn's robots.txt disallows `/download/` and `/oai/` for every agent, so they are not used.
- `scripts/files.py`: added a `CRAWL_DELAY` entry for `opencontext.org: 20`. Nothing else was changed.
- `scripts/countries/syria-res-files.json`, `syria-res-big.json`, `syria-res-copy.json`, `syria-res-usgs.json`,
  `syria-res-uploads-files.json`, `syria-res-wikisource.txt`, `syria-res-zenodo.txt`, `syria-res-git.json`,
  `syria-res-books.json`. Every URL on these lists was checked against robots.txt for both our agent and ClaudeBot
  before launch: 0 problems.

## Rejected and link-only, by reason

- **ClaudeBot barred by name** (link-only, never harvested under another name), 26 rows: datashare.ed.ac.uk (7),
  discovery.ucl.ac.uk, dp.la, parismuseescollections.paris.fr, whc.unesco.org (13), vHMML, numismatics.org,
  British Museum.
- **Every agent disallowed**, 4 rows: persee.fr (2), e-manuscripta.ch, aleppocodex.org.
- **e-rara.ch**, 10 rows: its robots.txt has `User-agent: * Disallow: /` and lets in only named crawlers. Our agent
  falls under `*`, so these are link-only (the books are public domain; look for other copies).
- **Robots disallow the only bulk path:** data.unesco.org (`/api/` and `/explore/dataset/*/download` disallowed;
  whc001 and ich001 are CC BY-SA 4.0), so link-only. Princeton DPUL (`/*?*` disallowed, so its search cannot be used),
  link-only. Open Context's item tables are behind disallowed `/query/` paths, so only the project JSONs were taken.
- **Bot-check or challenge pages, never bypassed** (rejected, 20 rows): www.loc.gov (13), qdl.qa (5), Gallica (1, plus
  rows with substitutes), Yale Art Gallery and LUX. Also refused: nli.org.il 403 (4), odd.syria-report.com 403,
  ADS `/archives/view/` Cloudflare, Harvard Dataverse "Access Denied".
- **Unreachable on 26 Dec 2026:** parliament.gov.sy (DNS), cbssyr.sy (TLS), damascusuniversity.edu.sy (timeout),
  www.arabacademy.gov.sy (certificate for another name), qatna.de (TLS), ebetharke.org (DNS), krc.orient.ox.ac.uk
  (timeout), opendigi.ub.uni-tuebingen.de (timeout twice), arabimagefoundation.org (refused),
  eupt.uni-goettingen.de (holiday page). These are marked `next_harvest` where the material is open.
- **Non-commercial or no-derivatives** (listed, not downloaded): OpenITI (CC BY-NC-SA 4.0), RPC, two OBP chapters
  (CC BY-NC 4.0 per Crossref), two Zenodo 3D records (CC BY-NC 1.0 and CC BY-NC-SA 2.0), Manar al-Athar, Arachne,
  ORBIS. CORONA Atlas is read-and-cite, as in Iraq.
- **Barred by the brief:** the GeoNames dump host.
- **Google Form only:** the Nâbra corpus (the ACL paper describing it was harvested).

## For the founder

1. Two Ingholt Archive items on figshare are over 2 GB each (CC BY 4.0): "Archive Additions" 14959386 (3 PDFs,
   4.19 GB) and "Numbered PS Sheets" 14980284 (16 PDFs, 2.62 GB). They need a yes. Their file lists are in the
   resolver's scratch work and can be added to `syria-res-big.json`.
2. A Europeana API key is needed for row syr-076. The web pages answer a challenge.
3. An NYPL API token is needed for the NYPL views of Syria (row nypl-syria-views).
4. Hosts that answer bot checks hold much public-domain material: LoC (Matson, Abdul Hamid II albums, Bonfils,
   photochroms), QDL, Gallica, NLI and Yale. They need a permitted route (an API that answers, Commons copies, or a
   request to the institution).

## Slips, recorded honestly

- **Wikisource API:** before noticing `scripts/wikisource.py`'s note that Wikisource's robots.txt disallows `/w/` and
  `/api/`, this helper made about 12 batched MediaWiki API calls (`/w/api.php`): imageinfo and revisions on
  ar.wikisource, and one info query each on en, tr, ar, hy, he, la, el, fr, de and it. They are not repeated. Every
  later Wikisource request used `/wiki/` pages and `?action=raw`, as the harvester does.
- The first ADS object scan used a wrong path and returned nothing. It was re-run on the right path, and all 49
  objects state CC BY 4.0.

## Trust criteria used (for audit and reuse)

- **Licences:**
  - ADS: the licence of each object page, not of the collection.
  - MDPI, PLOS and Periodica Polytechnica: the article page's licence line.
  - figshare and Zenodo: the DataCite record, and for Zenodo `zenodo.py` checks it again on the record.
  - GitHub: the repository's LICENSE file. A repository with no licence file is read-and-cite.
  - Arabic Wikisource scans: the file page's public-domain template together with a printed date before 1931.
- **archive.org identifiers:** a chatbot identifier is used only when `/metadata/<id>` returns the item and its title
  and date match the book named.
- **UN documents** are kept read-only, following the data helper's precedent. Their figures can enter data with a
  citation.
- **Syrian law:** checked in the WIPO Lex Arabic text of Legislative Decree 62/2013 (decisions.md item 9 can be
  closed):
  - Art. 4(a)(3) excludes laws, regulations, judgments, international agreements, administrative decisions, all
    official documents and their official translations.
  - Art. 4(b) protects original compilations of these, so a third party's arrangement or translation is not free.
  - Art. 19 sets the term at life + 50 years. Art. 23(b) gives databases 15 years. Art. 104 repeals Law 12/2001.
  - The brief's life + 70 rule is still the one applied to books.
- **Contested claims:** the Abu Hureyra "airburst" supplement is cited, not reused as data, following the data
  helper's decision.
- **Modern period:** only UN, official, academic and heritage sources, framed on people and heritage. No armed group
  is named in any row.
