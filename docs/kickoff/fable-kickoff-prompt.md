# Build syria.islam.museum

### Why this museum exists

The founder of islam.museum is commissioning a fifth sister museum, **syria.islam.museum**. It is a free, open,
all-digital museum of the whole history of today's Syria, from the Palaeolithic of the Orontes and the Euphrates,
Ebla, Mari and Ugarit to today. It is for everyone who wants to know this land: a child, a student, a teacher, a
scholar, a visitor planning a journey, the Syrians who have left and the Syrians who stayed, the members of every
community that lived here and lives here, and every person in Syria who wants to find their own city, town or village
and its past.

No digital museum does this today. `docs/kickoff/digital-syria-museums-survey.md` shows why: Syria's official web
presence is thin (the antiquities directorate rebuilt its site in 2025 with no catalogue, and none of the national
museums has a site of its own), the best open material is held abroad, much of it in Berlin, Paris, Oxford, Yale and
Aarhus, several heritage domains have been lost, and a war has scattered both the people and the record. This museum
brings it together, cited and open: Islamic Syria, with Damascus as the first capital of a caliphate, at the centre of
one story that runs from the first farmers to today, with every community as a full strand.

The first sister museum, **egypt.islam.museum**, went live on 25 December 2026. One session built it from a prompt like
this one and from the same kind of groundwork, in about 29 hours. The second, third and fourth,
**morocco.islam.museum**, **turkey.islam.museum** and **iraq.islam.museum**, were prepared the same way and handed to
build sessions after Egypt. Their repositories, engineering documents and lessons are yours to learn from and to reuse
(section 5a). Egypt also left gaps, and this museum must close them (section 2a). The goal of this run is to get Syria
right the first time: start from what the earlier museums proved, and avoid what they had to redo.

Nobody will be at the Mac during most of the run. The founder reads what you write in this conversation and the build
journal (section 7).

### 1. Your freedom and your ownership

You are the architect, designer and builder of syria.islam.museum. **You are the owner and long-term maintainer of this
codebase, and its design is up to you.**

Design something magnificent and new. Do not make a copy of egypt.islam.museum, morocco.islam.museum,
turkey.islam.museum or iraq.islam.museum with other colours. Invent the visitor experience:
- how a visitor enters;
- how they travel through hundreds of thousands of years, and through the dozens of states that ruled the same land,
  without getting lost;
- how the land carries the story: the coast and the mountains behind it, the Orontes and the Ghab, the basalt of the
  Hauran and the Leja, the Anti-Lebanon and Mount Hermon, the Ghouta of Damascus, the limestone massif of the Dead
  Cities, the steppe and Palmyra's oasis, the Euphrates, the Khabur and the Jazira, and the routes that crossed it all;
- how a tell, a temple, a church of the Dead Cities, a citadel, the Umayyad Mosque, a desert castle, a madrasa, a
  bimaristan, a khan, a souq and a Damascene courtyard house become ways into history;
- how the first alphabets (Ugaritic), Akkadian and Eblaite in transliteration, Aramaic, Palmyrene, Nabataean, Greek,
  Latin, Syriac, Arabic, Armenian, Kurdish and Turkish live on a page without clutter;
- how objects held in museums all over the world come home to the places and people they came from, and how the
  damage to sites and museums is told;
- how each kind of visitor finds their way.

Use these as evidence and inspiration, not as templates:
- `docs/kickoff/islam-museum-survey.md`: what islam.museum is and what to reuse;
- `docs/kickoff/digital-syria-museums-survey.md`: 60 digital museums, archives and heritage projects of Syria's
  history, their gaps, their licences and the record models worth learning from;
- `docs/kickoff/concepts-chatgpt/concepts.md`: six concepts by ChatGPT ("The Guest Entrance", "The Lake Came Last",
  "Awaiting a Reply", "The Plural of Palmyra", "Within Earshot" and "One for You, One for Me"), with a comparison,
  ChatGPT's pick ("The Guest Entrance") and twelve hard questions to settle before building, with its suggested
  answers. The founder has no preferred direction among them: the design is yours;
- egypt.islam.museum itself, live; morocco.islam.museum, turkey.islam.museum and iraq.islam.museum if they are live when
  you start; and the four repositories (section 5a).

Where the code of the sister museums or islam.museum serves your design, reuse it. The engine below the design (build,
publish, Worker, graph service, checks) should be Egypt's, adapted, because it is proved in production; if a later
sister's build has improved it, start from the latest one (section 5a).

### 2. Scope: the entire story of Syria

Everything about today's Syria: all its governorates, every district, sub-district, city, town and village, and all
its history from the first people until now. Lands outside today's Syria (Lebanon, Palestine, Jordan, Iraq, Anatolia)
appear only where the story passes through them; egypt.islam.museum, turkey.islam.museum, iraq.islam.museum and
islam.museum tell their own subjects, so link to them rather than retelling them.

- **Every place.** All 14 governorates and their districts (mintaqa) and sub-districts (nahiya) of the geoBoundaries
  and OCHA files; every city, town and village. A visitor from any village in Syria should find it: its name in
  English, Arabic and, where it has one, Kurdish, Syriac, Armenian, Turkish or Circassian, its earlier names
  (Akkadian, Aramaic, Greek, Latin, Ottoman) where the sources give them, where it is, what it belonged to in each
  period, and the history, monuments, people and objects that belong to it. `index/gazetteer/` is built from Wikidata
  and joined to the OCHA and HOT place lists (section 3c); record how each point was found. GeoNames' and Geofabrik's
  download hosts refuse robots, so neither was fetched. The ancient and medieval layers come from Pleiades,
  al-Thurayya, the Ancient World Mapping Center, Syriaca.org, Itiner-e and the cuneiform corpora. **The Golan**, held
  by Israel since 1967, is part of today's Syria in international law (UN Security Council resolution 497 of 1981):
  its places are Syria's places, and its history since 1967 is told as labelled perspectives. **Hatay**
  (Alexandretta), transferred to Turkey in 1939, is told as an event and a claim; turkey.islam.museum tells the
  province.
- **Every period, each given its full weight:**
  - the Palaeolithic (Dederiyeh Cave and its Neanderthal children, Nadaouiyeh and Hummal in the El Kowm basin, Umm el
    Tlel), the Natufians and the first farmers of the Euphrates bend (Abu Hureyra, Mureybet, Jerf el Ahmar, Tell
    Qaramel), Tell Halaf and the Halaf culture, Tell Brak, Hamoukar and the Uruk colonies (Habuba Kabira);
  - the Bronze Age: Ebla and its archive, Mari and its palace and letters, Tell Leilan (Shubat-Enlil), Tell Mozan
    (Urkesh) and the Hurrians, Yamhad and Aleppo, Qatna, Ugarit and its alphabet, Emar, the Amorites, Mitanni, the
    Hittites and the Egyptians, Kadesh (1274 BCE), the Amarna letters of Syrian kings;
  - the Iron Age: the Aramaean kingdoms (Aram-Damascus, Bit Adini, Bit Agusi and Arpad, Hamath, Guzana), the
    Syro-Hittite states and Ain Dara, Arwad and Amrit on the coast; the Assyrian provinces, the Babylonians, the
    Achaemenids;
  - Alexander and the Seleucids (Apamea, Laodicea, Dura-Europos), Rome and the province of Syria, the Emesene dynasty
    and Julia Domna, Palmyra (Odaenathus and Zenobia), Bosra, the Nabataeans and the province of Arabia,
    Philippopolis (Shahba) and Philip the Arab, the limes and the roads;
  - Byzantine Syria: the Dead Cities of the limestone massif, Saint Simeon Stylites, Resafa (Sergiopolis), Syriac
    Christianity and its councils, the Ghassanids, the Sasanian wars;
  - the Islamic conquest (Damascus 634, Yarmuk 636, Hims and Qinnasrin), Mu'awiya and the Umayyad Caliphate in
    Damascus, the Umayyad Mosque, the desert castles (Qasr al-Hayr al-Gharbi and al-Sharqi, Jabal Says, Hisham's
    Resafa), the Abbasid shift and Harun al-Rashid's Raqqa;
  - the Tulunids, Ikhshidids and Fatimids; the Hamdanids of Aleppo (Sayf al-Dawla, al-Mutanabbi, Abu Firas,
    al-Farabi); the Mirdasids; al-Ma'arri of Ma'arrat al-Nu'man; the Byzantine reconquests;
  - the Seljuks and the Burids of Damascus, the Nizari Ismailis of the Syrian castles (Masyaf), the Crusades (Krak des
    Chevaliers, Marqab, Tartus, the County of Tripoli and the Principality of Antioch where they touched Syria), Zengi
    and Nur al-Din, Saladin and the Ayyubids, Ibn Asakir's History of Damascus, the madrasas and the bimaristans;
  - the Mongol invasions, the Mamluk provinces (Damascus, Aleppo, Hama of Abu al-Fida), Ibn Taymiyya and the scholars
    of Damascus, Ibn al-Nafis, the enamelled glass and the inlaid metalwork, Timur's sack of Aleppo and Damascus
    (1400–1401);
  - the Ottomans from Marj Dabiq (1516): the eyalets and later the vilayets of Damascus (Syria) and Aleppo, the
    pilgrimage caravan, the al-Azm governors and their palaces, Aleppo's khans and its trade, the 1860 events in
    Damascus, the Tanzimat, the Hejaz Railway, the Nahda;
  - the First World War and the famine, the Arab Revolt, the Arab Kingdom of Syria (1920) and Maysalun, the French
    Mandate and its states (Damascus, Aleppo, the Alawite State, Jabal Druze, the Sanjak of Alexandretta), the Great
    Syrian Revolt (1925–1927), the 1936 treaty, independence (1946);
  - the coups of 1949, the union with Egypt (1958–1961), the Ba'th from 1963, 1967 and the Golan, 1970 and the Assad
    years, 1973, Lebanon, Hama (1982), the war since 2011, the transition since December 2024, and Syria today.
- **Every people and faith that made this land:** Sunni Arabs; Alawites; Druze; Ismailis; Twelver Shi'a; Christians of
  every church (Syriac Orthodox and Syriac Catholic, Greek Orthodox and Melkite, Maronite, Armenian Apostolic and
  Catholic, Assyrian Church of the East, Chaldean, Latin, Protestant); Kurds; Armenians; Assyrians and Arameans
  (including the Western Neo-Aramaic speakers of Maaloula); Turkmen; Circassians; the Jews of Damascus, Aleppo and
  Qamishli; the Bedouin tribes; the Palestinians in Syria; the Yazidis of the Jazira. Each is a full strand, not a
  sidebar.
- **Every subject:** places, monuments, objects, events, people, languages and scripts, rulers, states and dynasties,
  wars, land and water, irrigation and the norias of Hama, trade and the caravan routes, daily life, work, science and
  medicine, law, literature, poetry, art, architecture, music (the muwashshahat and qudud of Aleppo), crafts (brocade,
  inlay, glass, soap), food, Sufi orders, shrines and pilgrimage, living culture, and feature exhibits on unique
  topics.

**Language (founder, 26 December 2026).** The first version is in **English only**, as the sister museums' were: pages,
interface, labels, alt text and legal pages. Arabic, Syriac, Aramaic, Greek, Latin, Armenian, Kurdish, Turkish,
Akkadian and Ugaritic forms appear inside the English where they belong, with a transliteration. Keep the code able to
take more languages later, Arabic first, but build none now. Sources in Arabic, French, German, Syriac, Armenian,
Ottoman Turkish and the other languages are read and cited; the prose is English.

**Contested history (founder, 26 December 2026).** Tell the painful chapters in full: the conquest and the Umayyads as
Sunni and Shi'i communities remember them; the Crusades from every side; the 1860 events; the famine of 1915–1918; the
Mandate's division of Syria into states and the communities' different places in it; the loss of Alexandretta; the
coups; the Kurds stripped of citizenship by the 1962 census; the Golan since 1967; Hama (1982); the war since 2011 with
its dead, its detained and disappeared, its millions displaced inside the country and abroad, and the destruction of
cities and heritage (Aleppo's old city and souqs, Palmyra, the Dead Cities, Krak des Chevaliers, the museums); the
coastal and southern violence of 2025; and the transition since December 2024. Show **labelled perspectives**: the
scholarly literature as such, Sunni accounts and the accounts of the Alawites, Druze, Ismailis, Christians, Kurds,
Armenians, Assyrians and others as such, and official positions as such, each dated and sourced, with no verdict in
the museum's voice. Describe what happened, with numbers and their sources (the UN Commission of Inquiry, OHCHR, UNHCR,
academic studies); attribute every judgement.

**Hama 1982 and the war since 2011 (founder, 26 December 2026).** They are told from UN and academic sources. The hard
block of section 4 holds in full: many organisations on islam.museum's list fought in Syria, and **none is ever
named**, in any form or language, and none of their material is used. Their acts are told from UN, academic, official,
heritage and survivors' sources as the acts of "an armed group" or "armed groups". Some of the people who lead the
state since December 2024 once led one of the listed organisations: record state facts (offices, dates, decrees) from
official, UN and academic sources, and never name the organisation; where a sentence cannot be written without it,
write "an armed group" or leave the sentence out.

All the founder's decisions are in `docs/kickoff/founder-decisions.md`. Read it before you plan.

#### 2a. What egypt.islam.museum left undone, and what this museum must do better

Two audits of the Egypt museum are in `docs/kickoff/egypt-lessons/` (`groundwork-usage-audit.md` and
`live-site-audit.md`). Read both before you plan. In short:
- **Thin pages.** Egypt has 140,967 pages and no broken links, but only about 1% of object pages and 12% of person
  pages carry prose, and 88% of person pages have neither prose nor a picture. A page with a title and a Wikidata
  sentence is not an exhibit.
- **Balance.** Egypt has 14,444 New Kingdom records and 149 for the Arab conquest. Syria's material leans the other
  ways at once: Wikidata is weighted towards the modern state and the war, and the open museum collections towards
  Palmyra, Dura-Europos and the Bronze Age tablets. Give the Umayyads, the Ayyubids, the Mamluks, the Ottoman centuries
  and the communities their full weight, from the books and corpora.
- **Errors that checks should have caught:** many places sharing one point; slugs that repeat a word
  (`champollion-street-street`) or carry a Wikidata number; a state named "Dynasty 00"; raw Wikidata descriptions used
  as the opening line of a page.
- **Groundwork left unused, and books left unread.** About a third of Egypt's folders were never read by any ingest
  tool. 381 of 428 book folders had no text in the index, because nobody OCR'd them in time. For Syria, the
  Arabic-script books are OCR'd with Apple Vision and loaded into the page index (sections 3b and 3c); the queue waits
  behind Morocco's, Turkey's and Iraq's, so plan around it.
- **Harvests that had to be redone.** Egypt's Met and Cleveland harvests took only one department; the Art Institute
  stopped at its API's ceiling of 1,000 results; the Smithsonian "images" were refusal pages. Syria's harvests were made
  by place, and image files were checked to be real images. Check again what you rely on.
- **Usage limit.** Fable reached its usage limit after 8.7 hours of the Egypt run, and the founder switched the session
  to another model. Keep your plan, progress and decisions in files at all times (section 8), so any model can
  continue from them.
- **Memory.** The Mac had a kernel panic at the end of the Egypt run, very likely from memory pressure. Keep to the
  memory budget in section 3b.

**What "done" means for this museum.** Before you build, write your acceptance targets down in
`docs/engineering/plan.md`, and turn each one into a check that runs on every set (Egypt's lesson
`write-the-check-the-doc-promises.md`). Choose the numbers yourself. At the least, the targets cover:
- every item of `index/must-not-miss/` has a record, or a written reason why not;
- every governorate and district has a page with its names, its place on the map and its history in each period;
- every place shown on a map has a point whose origin is recorded, and no two unrelated places share one point;
- the prose and picture coverage of each class and each period, measured and published on the method page;
- no period and no community falls below the weight you set for it;
- the error classes above are zero, and the hard-block check finds nothing.

### 3. Your working ground, your tools and your material

#### 3a. The LaCie is your working ground

Work on the LaCie drive, at `/Volumes/LaCie/syria-museum-raw/`. It is this museum's repository and its store of
material in one folder, with about 3.6 TB free on 26 December 2026. Start with `START-HERE.md`, `GROUNDWORK.md`,
`groundwork-summary.json` and `sources-raw/decisions.md`. Keep everything you make or download on the LaCie, not on the
Mac's internal disk, except caches that tools put there themselves.

The LaCie is formatted exFAT, and that has three consequences:
- exFAT has **no symbolic links**, and it stores many small files slowly. `node_modules`, build output and anything
  else that needs symlinks or holds thousands of small files will fail or crawl there. Make an APFS disk image on the
  LaCie for them (`hdiutil create -size 300g -type SPARSEBUNDLE -fs APFS -volname syria-build
  /Volumes/LaCie/syria-build.sparsebundle`, then `hdiutil attach` it), and keep a clone of the repository there for all
  repository work (Egypt's lesson `work-in-the-build-image.md`). The exFAT folder stays the store of harvested
  material. Do not mount or write to the build images of the other museums (`egypt-build`, `morocco-build`,
  `turkey-build`, `iraq-build`).
- macOS writes `._*` files beside every file it touches on exFAT. They are not ours: never commit them, and delete them
  from `.git` if they appear there (they break git packs).
- Unpack any archive inside the APFS image, not on the exFAT folder itself.

The working folders of the Morocco, Turkey and Iraq museums, `/Volumes/LaCie/morocco-museum-raw/`,
`/Volumes/LaCie/turkey-museum-raw/` and `/Volumes/LaCie/iraq-museum-raw/`, are on the same drive. Read from them if it helps; never write to them. Their jobs
may still be running (below).

#### 3b. Your tools and your budget

- **Memory and load budget.** The Mac has 128 GB of memory. Jobs started during the groundwork may still be running
  when you begin: downloaders, and OCR workers of this museum or of Morocco's, Turkey's or Iraq's (their logs are in each
  folder's `logs/`). Leave them to finish; you may restart one of this museum's after it ends, because every script is
  resumable. Count all of them in your load. Run at most four heavy processes of your own at once (builds, OCR workers,
  image processing, large downloads), and never more than two Apple Vision OCR workers on the machine, whichever museum
  they serve. Watch `memory_pressure` and `sysctl vm.swapusage`, and slow down when free swap falls below 1 GB. Egypt
  put its build output on a RAM disk (`build-output-on-a-ram-disk.md`) and then had a kernel panic from memory: prefer
  the APFS image, and use a RAM disk only for small, measured outputs.
- **The Mac's browsers.** You can use a browser on this Mac: Claude in Chrome (the founder's own Chrome, with his
  sign-ins) and the built-in browser pane of the Claude app. Use them to read sources, search catalogues, look at museum
  collections, check how other sites solve a problem, and test the museum on localhost and, once it is live, at
  syria.islam.museum. Open your own tabs and close them when you are done; leave the founder's tabs alone. A sign-in that
  a site needs is the founder's to give. Do not sign out of an account, change account settings, solve a CAPTCHA or get
  around a bot check.
- **Apple Vision for anything that needs reading.** Use Apple's Vision text recognition (through `ocrmac`) for scanned
  books, page images, map labels and captions, in Arabic script (Arabic, Ottoman Turkish, Persian), English,
  French, German and the other languages it reads. It does not read Syriac, Aramaic, Hebrew, Armenian or cuneiform: for those, use the
  published transliterations of the corpora (3c), not OCR. The tool is islam.museum's
  `/Users/ahmedabdelaal/islam-museum/scripts/harvest/library/ocr_book.py`. `scripts/ocr_queue2.sh` (two workers,
  `logs/ocr-worker-1.log` and `-2.log`) runs it pass after pass: each pass rebuilds `ocr/queue2.tsv` with
  `scripts/ocr_queue_build.py syria`, with a lock folder per book, and a worker stops after a pass with nothing to do.
  Syria's two workers were queued to start by themselves when Iraq's have ended; Iraq's start when Turkey's end, and
  Turkey's when Morocco's end (`logs/run-ocr-after-iraq.sh`, `logs/ocr-after-iraq.log`); check whether they are running. Restart them the same
  way if they have stopped and books remain: `cd /Volumes/LaCie/syria-museum-raw; for i in 1 2; do COUNTRY=syria nohup
  scripts/ocr_queue2.sh $i >/dev/null 2>&1 & done`, only while no other OCR workers run. `scripts/index_ocr.py syria`
  loads `ocr/*/pages.json` into `index/books.sqlite` (engine `apple-vision`); run it again after each batch. For a book
  that has both, search the Vision volume, not the IA one. Read a page against its scan before you quote it
  (`read-the-text-layer-before-you-index-it.md`). Measure Vision's quality on a sample of old Damascus and Aleppo
  Arabic print and of Ottoman Turkish before you rely on it, and record what you find.
- **Download, harvest, mine and ingest from anywhere.** You may download anything the museum needs, from any website,
  archive, library, museum collection, API, dataset or book, and harvest, mine and ingest it as you judge best. Read
  anything, copyrighted or not, and rewrite what you learn in the museum's own words with a citation. What you copy into
  the museum, as text, images, sound or data, must carry a licence that allows reuse (section 4); `read-only` and
  `link-only` material is cited or linked, never copied. Keep the harvest etiquette of this groundwork: read
  `robots.txt` first, on download hosts too, and respect it and its crawl delays (GeoNames' dump host and Geofabrik's
  `.osm.pbf` files refuse robots, so neither was fetched; do not fetch them); identify the client as
  `islam.museum research (https://islam.museum)`; prefer an API or a bulk dump to scraping; do not get around a login,
  paywall or bot check; stop when a site says no. Where a site's `robots.txt` disallows ClaudeBot by name
  (vHMML, UNESCO, the British Museum, the Louvre, the American Numismatic Society, `www.penn.museum`,
  `www.smb.museum`, MédiHAL, the Smithsonian's Cultural Rescue site), do not harvest it under another name: cite it by link. Record every file you keep in the manifest through
  `scripts/common.py`, as the existing scripts do: a tool that runs beside others sets `HARVEST_MANIFEST=<name>` and
  writes `manifests/harvest_manifest-<name>.jsonl`, and every reader loads all of them (`manifest_files()`). The hard
  block (section 4) applies to harvesting too: screen every list you fetch before you keep it.
- **The downloaders already written** (`scripts/`). Each takes the country, or a list name such as `syria-commons`, as its
  argument, and reads `scripts/countries/<name>*.json`. The root is `MUSEUM_RAW`, then `EGYPT_RAW`, then the folder
  above `scripts/`. Set `MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw` in the same command that starts a writing tool
  (Egypt's lesson `a-default-path-can-be-another-drive.md`): the Morocco, Turkey and Iraq folders are on the same drive.
  Reuse and extend them rather than writing new ones.
- **No originals in git.** The founder's rule: books, PDFs, OCR text, page images, scans, dumps and other original
  files stay on the LaCie or the Mac. They are never committed. Media reach the site through R2.

#### 3c. The material already gathered

Read `groundwork-summary.json` for the real counts. It was written at the freeze on 26 December 2026: 5,745
manifest lines, every one with a licence class in `manifests/harvest_manifest.classified.jsonl`. Many jobs were still
running or queued at the freeze, because the drive and the hosts were shared with the Iraq, Turkey and Morocco
groundwork: `START-HERE.md` lists them with their logs and resume commands, and every one is resumable. The folders
will hold more than the figures here. `GROUNDWORK.md` describes every folder.

- **The entity backbone.** `index/wikidata/compact.jsonl.gz`: 36,888 Wikidata items about Syria and its historical
  states, one line each, with labels in many languages (Arabic, English, French, Kurdish, Armenian, Syriac, Levantine
  Arabic, Kabardian and Adyghe among them; `index/wikidata/compact-summary.json`), statements with their start and end
  dates, dates with precision and calendar, coordinates, external ids and sitelinks. Like Iraq, Syria is thinly covered
  on Wikidata, so the books, the corpora and the museum collections carry more of the weight. Most of it can live in
  the AuraDB Free instance (section 6); count the relationships first.
- **Must-not-miss lists.** `index/must-not-miss/`, filtered to the land (what lies in, comes from or ruled today's
  Syria): 70 states and dynasties, rulers for 31 of them (1,110 rows), and the top 1,484 people, 1,000 places, 767
  buildings and sites, 647 events and 67 works. They are ranked by Wikidata sitelinks, which favour the famous and the
  modern: they are a floor, not the shape of the museum. 32 rows were left out because they named a blocked
  organisation. Some noise remains for you to judge: Lebanese, Palestinian and Jordanian subjects that Wikidata places
  in "Syria" of the Ottoman or Mandate period, and wars fought outside Syria in which Syria took part.
- **Places.** `index/gazetteer/`: 5,554 places of Syria from Wikidata, 4,053 with coordinates and 5,348 with an Arabic
  name (`index/gazetteer/syria-summary.json`). The data helper joined 728 of the 1,501 without a point to the OCHA
  humanitarian locations of 2020 (610, CC BY-IGO) and the HOT OpenStreetMap populated places (118, ODbL) inside their
  P-coded sub-district, district or governorate, each point inside the unit's polygon
  (`index/gazetteer/syria-coordinates-joined.jsonl`, with the source, the unit level and the match type of each: treat
  the 26 medium-confidence spellings, the 4 with two candidates and the 6 joined only at governorate level as weaker);
  773 still have none. Also: geoBoundaries governorates and districts in `places/admin-divisions/`, the OCHA
  boundaries, places, population and heritage-damage data in `places/hdx/` (99 files); Pleiades, the Ancient World
  Mapping Center, al-Thurayya, Natural Earth and Syriaca.org's places in `places/` and `datasets/`; Copernicus 30 m
  elevation and ESA WorldCover land cover (42 tiles) in `land/`; NOAA records, 12 Syrian weather stations among them;
  101 historical and modern maps from the Perry-Castañeda Library in `maps/`; the PeriodO periods.
- **Books.** In `books-public-domain/`: up to 50 GB of NYU's Arabic Collections Online, 400 volumes ranked for Syria
  out of 2,126 matches (`aco/_selection.jsonl` gives the reason and score of each; the download stops at 50 GB in rank
  order, so expect about 250 volumes; 194 volumes had arrived at the freeze, about 31 GB, and the download was still running), and the 260 Internet Archive items of
  `scripts/countries/syria-books.json`, chosen by hand (about 9.8 GB; queued behind Iraq's book download at the freeze;
  none had arrived): travellers and surveyors (Burckhardt, Porter, Wetzstein, de Vogüé, Butler and the Princeton expeditions
  to Syria, Dussaud, Musil), the excavators of Dura-Europos (first season, 1929), Carchemish and Mari, Palmyrene and
  Syriac studies, the Arabic classics in their Leiden and Cairo editions (Ibn 'Asakir, Ibn al-Qalanisi, Abu al-Fida,
  Ibn Shaddad, Yaqut, al-Baladhuri), the Crusades, the Ottoman salnames of Aleppo, the Mandate. 255 are public domain
  by date, 3 are expired Crown publications, and 2 are read and cite only (`sources-raw/syria-books-curation-notes.md`
  says why for each, among them T. E. Lawrence's *Seven Pillars of Wisdom*, whose US status is unsettled). Where an item
  was already in Iraq's or Turkey's folder it was copied, not fetched again. `index/books.sqlite` is searchable page by
  page (FTS5) and grows as `scripts/index_ia_books.py syria` and `scripts/index_ocr.py syria` run. The Arabic-script
  books (48 IA items and all the ACO volumes, `sources-raw/syria-ocr-needed.txt`) need Apple Vision OCR first (section
  3b), and their OCR waits behind Morocco's, Turkey's and Iraq's: plan for it. Two Syriac-script items cannot be read
  by Vision. The Egypt, Morocco, Turkey and Iraq library indexes hold more volumes relevant to Syria: read them in
  place, read-only.
- **Texts of the ancient languages and the scriptures.** The CDLI subset of Syria, 23,010 catalogue rows from 43 sites
  (Mari 9,758, Ebla 6,893, Ugarit 2,214, Emar 1,314) and 4,357 transliterations, in `texts/cdli/syria/` (read only:
  CDLI states no open licence; cite and link it, never republish it); Oracc's Ugarit, Amarna and Alalakh projects and
  the Assyrian provincial archives of Syria (Dur-Katlimmu, Guzana, Til Barsip, Burmarina) and Ebla's lexical texts (11
  zips, CC0); the Ugarit Texts Database and the 1,134 Public Inscriptions from Palmyra (Zenodo, CC BY 4.0); the
  Hebrew Bible in the "Miqra according to the Masorah" edition, whose text follows the Aleppo Codex (Sefaria, CC BY-SA);
  Syriaca.org's places, persons and works for Syria (CC BY 3.0); the Latin inscriptions of the EDH; and 342 Wikisource
  texts (the constitutions, the copyright laws, the Mandate, the Sykes–Picot and McMahon–Hussein texts, Security
  Council resolutions, al-Mutanabbi, al-Ma'arri, Abu Firas, Abu Tammam, Usama ibn Munqidh, Ibn Jubayr, Kurd 'Ali,
  al-Kawakibi); the Damascus periodicals *al-Muqtabas* and *al-Haqa'iq* from OpenArabicPE. OpenITI's 423 texts by 56
  authors tied to Syrian towns are listed only (CC BY-NC-SA), as is the Copenhagen Ugaritic Corpus (CC BY-NC); IGLS and
  EUPT are links. The Assyrian royal inscriptions, the State Archives of Assyria and the Oxford-BYU Syriac Corpus are
  in Iraq's folder: read them there. Report: `sources-raw/syria-books-report.md`.
- **Objects, coins and pictures.** At the freeze, with most harvests still running or queued: the Met (186 objects with CC0 images), Penn Museum (1,941 catalogue rows from Iraq's copy, its images not open), the Smithsonian (2,513 records, no images), Princeton (240), the Art Institute of Chicago (183), Cleveland (63, 61 CC0 images), the Walters (45) and the Gertrude Bell Archive (her Syria photographs, CC BY-SA, running), in `met-open-access/`, `cleveland-open-access/`, `museums/` and `images/`; Minneapolis, the Rijksmuseum's data, the National Gallery of Art, the Wellcome Collection and Berlin's coin cabinet were queued. Seeded first from the copies on the drive, then harvested by place
  through `scripts/countries/syria-match.json`, which scrubs false matches (Damascus in the United States, Damascus
  steel, damask, the Aleppo pine, the road to Damascus) and counts the short names (Mari, Hama, Homs, Emar, Dura) only
  as whole place fields. The Smithsonian's records have no images (`ids.si.edu` disallows all agents). The Wikimedia
  Commons sets of cities, sites, monuments and decades (219 sets planned in `scripts/countries/syria-commons.json`,
  queued behind Iraq's Commons run at the freeze), each image with a JSON of its licence, author and description; war
  photographs of the dead, the wounded, detainees, prisons, massacres and displaced people are screened out. The
  Dura-Europos synagogue and house-church paintings keep their records without an image. The British Museum, the
  Louvre, the Rijksmuseum's images, `www.smb.museum`, `www.penn.museum` and the whole American Numismatic Society site
  name ClaudeBot in their `robots.txt`: cite them by link. The Syrian Heritage Archive Project, Manar al-Athar, the
  Aleppo Heritage Catalogue and Ifpo's photo library are listed, not copied (rights reserved, non-commercial or behind
  a bot check), and Yale's Dura-Europos collection, public domain in its own records, sits behind a challenge that was
  not bypassed (a question for the founder). Report with every refusal: `sources-raw/syria-open-museums-report.md`.
- **Languages, research data and articles.** Language data for 40 languages (CLDF) and 7 Universal Dependencies
  treebanks; Roman roads (Itiner-e); Zenodo, Mendeley and figshare datasets (the Yarmouk drought data among them); 25
  open-access articles kept of 43 (18 removed: off topic, retracted, or health studies of refugees and war-affected
  people, for privacy); the USGS records of the 2023 earthquake (387 files) and HDX's earthquake and water data.
  Report: `sources-raw/syria-data-maps-report.md`.
- **Modern Syria.** The constitutions (12 texts and the 2025 constitutional declaration, from fixed Arabic Wikisource
  revisions and ConstitutionNet; no copy of the 1964 interim constitution was found); the copyright law; the League of
  Nations Treaty Series volume with the 1921 Ankara agreement; `modern/un/syria-un-read-and-cite.json` (links and
  citations only): 93 Security Council resolutions with English and Arabic links, the 1974 Golan disengagement
  agreement (S/11302/Add.1) and the Commission of Inquiry; 31 volumes of the Foreign Relations of the United States
  (1919–1980, CC0; screen each document when you mine it); NASA and ESA pictures; the World Bank
  indicators. No open text was found for the unratified 1936 Franco-Syrian treaty or the 1939 Hatay agreements: the
  French *Journal officiel* on Gallica is the lead, and Gallica's robots.txt answered 403. DVIDS was refused for Syria,
  because almost all its Syria pictures show military operations or detainees. Of Syria's official sites, the
  antiquities directorate (DGAM) answers and its API is open; the old statistics bureau's domain is parked for sale, and
  the parliament, the Prime Ministry, the Awqaf ministry and Damascus University did not answer.
- **islam.museum's own records.** `existing-museum/syria-records.jsonl`: 11,586 records that touch Syria, 5,905 about
  Syria in their label or summary (read from islam.museum's `origin/main` c497f919d7e). Damascus, Aleppo, the Umayyads,
  the Ayyubids and the Mamluks are at the heart of islam.museum: link to its records; do not duplicate them.
- **Web sources.** `catalogue/web-sources.jsonl`: 278 sources found by ChatGPT (176) and Gemini (102), and the decision
  for each in `sources-raw/syria-sources-resolution.jsonl` (harvested 68, already covered by another harvest 66, read-and-cite 54, link-only 59, rejected 31; 76 rows are marked `next_harvest`, among them two Ingholt Archive items over the 2 GB limit). Sources on contested history carry a
  `side` field.

Licences: each manifest line has a `license_class`: `pd`, `cc0`, `cc-by`, `cc-by-sa`, `pdm`, `us-gov`, `odbl`, `ofl`,
`unicode`, `read-only` (read and cite, never republish), `nkcr` (Commons files whose only statement is "No
restrictions": shown only if the founder allows), `copernicus` (the elevation tiles: free for any use, with the credit
"© DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and
ESA; all rights reserved"), `nc-nd` (one file, Constitute's English translation of the 2012 constitution: read
only), `official` (Syrian official texts: Legislative Decree
No. 62 of 2013, article 4(a)(3), leaves laws, regulations, court judgments, international agreements, administrative
decisions and other official documents outside protection; the term for other works is the author's life plus 50
years) and `withdrawn` (false matches, files deleted). OCHA's points are CC BY-IGO; the 118 village points joined from
OpenStreetMap and 12 HDX files carry ODbL's share-alike: publish the place layer under ODbL with credit, or use only the
OCHA points, and say which on the licences page. `manifests/harvest_manifest.classified.jsonl` is every manifest with
every line classified; use it.

`sources-raw/syria-sources-resolution.md` lists the `next_harvest` rows. If the material is missing something the
museum needs, harvest it yourself (3b). Most Syrian heritage sites are all rights reserved, several are offline, and
some domains have been lost and taken over: cite them by link after you check where the link now leads, and look for the
same objects in the open collections abroad.

#### 3d. The research already done

All of it is yours to read and build on:
- **About the Egypt museum** (`docs/kickoff/egypt-lessons/`): the two audits, Egypt's engineering lessons
  (`engineering-lessons/`), its hosting and deploy document and what changed after its launch.
- **About the Morocco, Turkey and Iraq groundwork** (`docs/kickoff/morocco-lessons/`, `docs/kickoff/turkey-lessons/`
  and `docs/kickoff/iraq-lessons/`): how their material was gathered, what went wrong, Iraq's decisions and Iraq's
  kickoff prompt. Read their repositories `amado2k5/morocco-museum`, `amado2k5/turkey-museum` and
  `amado2k5/iraq-museum` too, above all their `docs/engineering/` if their
  build sessions have written them by the time you start.
- **About islam.museum** (`docs/kickoff/islam-museum-survey.md`) and its records on Syria (section 3c).
- **About the digital museums of Syria** (`docs/kickoff/digital-syria-museums-survey.md`), including the open checks it
  left for a browser session and the partnership candidates (all the founder's decision).
- **Source research with Gemini and ChatGPT** (`sources-raw/`, `catalogue/web-sources.jsonl` and
  `sources-raw/syria-sources-resolution.md`), and the decision record of the groundwork (`sources-raw/decisions.md`):
  what was taken, what was left, and why.
- **The helpers' reports** (`sources-raw/syria-*-report.md`): books and corpora, museums and pictures, data and maps.
- **The groundwork log** (`docs/groundwork-log.md`): every step of this groundwork, in order, with what went wrong.
- **Concepts** (`docs/kickoff/concepts-chatgpt/`).

### 4. The rules that carry over from islam.museum

These bind this museum. Each has a reason; keep to the reason as well as the words.

- **Sources.** Every fact cites a source, and one source is enough. Never invent a date, quote, page number or
  citation: a museum that invents is worse than none. Take every identifier (a Wikidata id, a page number, an accession
  number, a CDLI or Oracc text number) from a tool, and check the label that comes back. Record provenance on everything
  a model writes.
- **Licences.** Copy only material whose licence allows reuse: public domain, CC0, CC BY, CC BY-SA and government works
  whose law leaves them free (United States federal works; Syrian official texts as section 3c says).
  Third-party material keeps its licence and its credit. The reason: the museum is open, and everything in it must be
  lawful to share. The Syrian Heritage Archive Project reserves its rights and asks for permission: read and cite it,
  link to it, and copy nothing from it.
- **Qur'an text** is shown only from a frozen source, never typed, completed or corrected. Honorifics are not typed; the
  interface renders them. Inscriptions in mosques, shrines and on objects are described and transliterated from a cited
  source; a Qur'anic inscription is identified by sura and verse and shown from the frozen text.
- **No figurative depictions of prophets or Companions,** historical art included. In Syria the rule meets four kinds
  of image: the paintings of the Dura-Europos synagogue (Moses, Aaron, Elijah, Ezekiel, Samuel, David and others) and
  of its house church (Jesus); the icons and church paintings of every Christian community (Mar Musa's frescoes,
  Melkite and Syriac icons); devotional pictures of 'Ali, al-Husayn and Zaynab at the shrines of Sayyida Zaynab and
  Sayyida Ruqayya and in homes; and manuscript paintings of the Prophet and his family. Egypt's decisions D72, D74 and
  D142 are the model: such an object, wall or building keeps its record and its text, and the picture is never shown,
  by any road (the museums helper already marked the Dura-Europos records `image_withheld`). Show the building, its
  architecture and the parts of a work without such a figure. When in doubt, the classifier flags. Build the check
  from both sides (Egypt's lesson `a-safeguard-needs-its-own-check.md`). Shrines (the head of John the Baptist, Yahya,
  in the Umayyad Mosque; the tombs of Companions such as Khalid ibn al-Walid at Homs and Bilal at Damascus; Sayyida
  Zaynab) are shown as buildings.
- **AI illustrations are allowed, labelled.** Use them for reconstructions and scenes where no open image exists
  (Ebla's palace, Umayyad Damascus, Palmyra before 2015, a Mamluk bimaristan). Each is labelled as the model's
  imagining. No AI portrait of a real person or of a prophet.
- **Human remains with care.** Show burials and remains (the Neanderthal children of Dederiyeh, Bronze Age tombs,
  Palmyra's tower tombs and hypogea) only where the exhibit needs them, behind a notice and a blurred preview that the
  visitor chooses to open, with respectful captions. Palmyra's funerary busts are sculpture and are shown. **No
  photographs of the dead, the wounded or the detained of the modern period**: the victims of Hama, of the war since
  2011, of the prisons, the chemical attacks and the massacres are told in words, with numbers and their sources, and
  with memorials, places and the names that communities and UN bodies have published, never with pictures of bodies.
- **Editorial frame.** For prehistoric, Bronze Age, Aramaean, Phoenician, Hellenistic, Roman, Byzantine, Christian and
  Jewish history, academic consensus is the default, and each community's own account is labelled as such. For the
  Islamic era, islam.museum's frame applies: Sunni sources first, then the academic view, then any other view, each
  labelled. Syria's Alawite, Druze, Ismaili and Twelver Shi'i communities are told fully, with their own sources where
  they exist, labelled, beside the Sunni and the academic; a community's beliefs are described as its members and
  scholars describe them, never through its opponents' polemic. Contested questions (section 2) show labelled
  perspectives with their sources and no verdict. Opponents, rebels and critics are told fairly, with their own
  sources where they exist.
- **The hard block on terrorist organisations,** exactly as in islam.museum's `AGENTS.md` and
  `docs/agents/content-safety.md`: no mention, citation or material of any listed organisation or its media. **Syria
  is where the rule is hardest.** Many listed organisations fought in Syria, the list names several by their Syrian
  names, and some of today's officials once led one of them (section 2 says how that is told); read the list itself
  and screen for every name on it, in English and Arabic, in every record, caption, source title and URL. Where a
  modern event involves a listed group, tell it neutrally ("an armed group", "militants") or leave it out. The same
  rule covers armed groups that states list as terrorist but islam.museum's list does not name (Turkey's and Iraq's
  groundwork screened out one such group as a conservative choice, and so did Syria's): describe them neutrally,
  attribute every designation, and use no material of their own media. Build the check that enforces the hard block
  into your validation, as islam.museum has, with the contextual patterns of `scripts/must_not_miss.py` and the Arabic
  list in `scripts/openmuseum.py`; keep the listed non-matches (place names, legal terms, family names and book titles that only look alike).
- **Voice.** A warm, precise, neutral docent: describe, never prescribe.
- **Accessibility.** WCAG 2.2 AA. Every page readable without JavaScript. Alt text on every image.
- **No AI at runtime.** Nothing a visitor does calls a model or per-visitor server code. The site is built ahead of
  time. The graph service is the one exception, as for Egypt: fixed, parameterised queries, no model.
- **Truth in public claims.** Every figure the site states about itself is read from the data on the day it is written,
  and the method page says plainly that AI agents built the museum.
- **Privacy of the living.** Syria's recent history involves living people: victims, survivors, the detained and
  the disappeared and their families, refugees, witnesses, officials. Name a private person only where a published,
  citable source names them in that role; never publish addresses, photographs of private people taken without
  consent, or material that could put someone or their family at risk. Treat refugees' and detainees' testimony with
  the same care, and use social-media material not at all.

The rest of islam.museum's `AGENTS.md` was written for that repository: its seven languages, its packet pipeline, its
release notes, its decision ledger. Read it as lessons (section 5a), not as rules for this repository, unless this
prompt carries a rule over.

### 5. What to deliver

**The complete museum, live.** End to end, not a draft, not a pilot, not a demo: all the interface and experience,
every page type with its content, search, maps, timelines and explorers, the legal pages, and the deploy. Nothing is
left as a placeholder for later. Plan the order of work as you judge best; the target is the whole museum.

**Write the design and the architecture down before you build them,** in this museum's engineering docs: the concept,
the visitor journeys, the information architecture, the visual language and key screens; then the data model,
repository layout, build, hosting, search, maps, media pipeline, checks, and how this museum shares the graph with
islam.museum and the sister museums.

**Prove the whole path early.** Egypt's slowest days came from parts that met for the first time near the end: a
Worker entry that the runtime refused, a deploy that was green while one part was dead, an edge that changed pages.
Early on, take one thin slice (one governorate, one dynasty, a few objects and tablets) through every layer: ingest,
page, search, map, graph, the publisher in plan-only mode, and the Worker in the local Workers runtime. Then widen.

**Ship in completed sets that you define.** After each set: commit it, push it, open a pull request, let CI run, fix
what CI finds, and merge it. No effort is ever lost, and CI reports every defect as it appears. Do not weaken a test or
a check to make it pass; fix the cause, which is usually in the ingest (Egypt's lesson `checks-find-source-defects.md`).

**Check your own work as you build.** Set up your own checks early (build, links, accessibility, contrast, page weight,
licences on every image, sources on every fact, the depiction rule, the hard block, rendering of Arabic, Kurdish,
Syriac, Hebrew and cuneiform, the acceptance targets of section 2a, every screen size) and run them on every set. After
every change to an ingest rule, read a sample of the records it produced (the well-known ones and the longest ones as
well as a random draw), and compare the ids with the published version. Before a large set is merged, have a fresh
subagent with no part in the work review it against this prompt and the design docs; check each finding against the
data, and fix what holds. Before launch, read the museum against itself, subject by subject, for contradictions between
pages.

### 5a. Learn from egypt.islam.museum, the sister museums and islam.museum first

Before you design or write code, read:
- **egypt.islam.museum**: its repository `amado2k5/egypt-museum` (read it from GitHub or with a fresh clone inside
  your own build image, not from Egypt's working tree), above all `docs/engineering/` (lessons from islam.museum,
  concept, design system, architecture, hosting and deploy, maps, places, graph service, library and citations,
  search, media, open points, decisions), its 70 lessons (also copied to
  `docs/kickoff/egypt-lessons/engineering-lessons/`), its workflows (`validate`, `deploy`, `deploy-uat`, `media`,
  `neo4j-sync`, `neo4j-awake`, `neo4j-check`, `cloudflare-check`) and its open points
  (`docs/engineering/18-open-points.md`).
- Its engine was proved in production on 25 December 2026: one Worker serving one folder of the bucket, a publisher
  that uploads only what changed and writes its manifest last, a write budget (`max_writes`) and a plan-only mode, a
  smoke test that asks for what the site promises, IndexNow, a media pipeline that lands packs from a GitHub release,
  and a read-only graph Worker. **Copy it and adapt it, with the country as a parameter.** Do not edit the Egypt
  repository, its bucket folder, its Workers or its graph instance.
- **morocco.islam.museum, turkey.islam.museum and iraq.islam.museum**: their repositories `amado2k5/morocco-museum`,
  `amado2k5/turkey-museum` and `amado2k5/iraq-museum`. Their build sessions may have run before you, from the same kind of prompt. Where they have
  improved Egypt's engine, made the country a parameter or written new lessons, start from the latest. Do not edit
  their repositories, their `morocco/`, `turkey/` and `iraq/` bucket folders, their Workers or their graph instances.
- **islam.museum** (`/Users/ahmedabdelaal/islam-museum`; read `origin/main`, because the local checkout is stale):
  `AGENTS.md`, `docs/engineering/`, `docs/site/README.md`, the deploy workflows, the Workers, and the checks under
  `scripts/`.

Of Egypt's lessons, these cost the most time; read them first: `ingest-run-order.md`, `identifiers-from-tools.md`,
`read-samples-of-ingest-output.md`, `read-every-pair-not-only-a-sample.md`, `compare-ids-with-the-published-version.md`,
`a-name-is-not-a-person.md`, `an-alias-of-wikidata-can-be-an-insult.md`, `a-date-reader-knows-one-period.md`,
`draw-the-positions-once.md`, `index-page-is-the-scan-leaf.md`, `look-inside-a-scan-before-you-name-its-author.md`,
`true-to-the-page-is-not-the-whole-page.md`, `a-pipe-hides-a-failed-build.md`, `worker-entry-exports-handlers-only.md`,
`run-the-workflow-from-a-branch.md`, `moved-main-fails-the-address-check.md`, `a-green-deploy-with-a-dead-part.md`,
`the-zone-changes-pages-at-the-edge.md`, `a-weekly-job-does-not-keep-awake.md`, `r2-legacy-cleanup-risk.md`,
`measure-the-screen-that-people-hold-sideways.md` and `svg-use-and-the-theme.md`.

Write down, in this museum's engineering docs, the pitfalls you found and how this museum avoids each one: deploy churn
(a line baked into every page rewrites every page), R2 Class A write costs, page weight, Arabic
bidirectional text and parentheses, the transliteration of Arabic and of cuneiform, ancient dates (BCE, the Middle
Chronology and its rivals, regnal years) and Hijri dates, fonts for Syriac, Aramaic, Armenian, Ugaritic and cuneiform, link rot
(several Syrian heritage domains have already gone dark or been taken over: check every external link you keep), licence and source
mistakes, and CI failures that kept coming back.

### 5b. Every screen, from phone to projector

Design for phones (portrait and landscape), tablets, laptops and desktops, large TV screens, and projectors in a room or
a classroom. Design each layout; do not just stretch one. Many visitors will be on a phone on a slow or costly mobile
connection: measure the pages on a throttled connection.

### 5c. Every script as text, and the visual language

- **Every script is text, not a picture.** Arabic names are shown in an open Arabic typeface with a transliteration
  (state the system you choose, for example IJMES). Kurdish (Kurmanji) is shown in Latin script, or in Arabic script as
  the source gives it. Armenian in its own script; Turkish and Turkmen in Latin script; Circassian (Kabardian, Adyghe)
  in Cyrillic as the source gives it. Syriac (Estrangela, Serto and East Syriac), Western Neo-Aramaic, Palmyrene,
  Nabataean, Imperial Aramaic, Greek, Hebrew and the Ugaritic alphabet in open faces you test. Akkadian, Eblaite and
  Hurrian are shown in the transliteration conventions of the corpora (Oracc ATF), with cuneiform signs in the Noto
  Sans Cuneiform face where a sign itself is the subject; the Ugaritic alphabet in Noto Sans Ugaritic where its signs
  are the subject. The Noto fonts and the Unicode charts are in `scripts-and-languages/`. Follow islam.museum's rule on
  Arabic parentheses (isolate them with U+2066 and U+2069). Search must find a name with or without diacritics and in
  its common spellings (Damascus, Damas, Dimashq, دمشق, al-Sham; Aleppo, Alep, Halab, حلب; Palmyra, Tadmur). Test every
  script in every browser and on every phone you can reach.
- **Colour, themes and type.** Choose a palette, typefaces and textures that suit this land and work in every scenario,
  drawn from its material culture without cliché (no Orientalist kitsch, no ruins-at-sunset postcards, no war imagery
  as decoration). Build a dark theme and a light theme, both complete and equally designed, following the visitor's
  system setting and switchable. Every pairing meets WCAG 2.2 AA contrast.

### 5d. Document every decision

Keep an engineering folder in this repository. Record each design, implementation and coding decision as you make it,
with its reasons and the options you set aside. Write it so the next agent, or the next country's
museum, can continue without asking.

Keep your own working memory in the repository too, in `docs/engineering/lessons/`: one lesson per file, with a
one-line summary at the top. Update a lesson rather than adding a duplicate, and delete one that turns out to be wrong.
Read the folder again after each compaction.

### 5e. Legal pages and the footer

The footer carries the same family of links as islam.museum's and egypt.islam.museum's, each written for this museum:
privacy policy; disclaimer; licences and credits (every source collection and its licence); how to cite; the method
(how the museum was made, AI agents included); the sources policy; an accessibility statement; a changelog; and how to
report an error or ask for a takedown. Every statement must be true for this museum on the day it goes live.

### 5f. What Egypt learnt after its launch

Egypt's second deploy (run 51732654403) went red at the smoke test, and its last pull request (42) fixed what it found.
A helper read both repositories on 25 December 2026 and wrote the details in
`docs/kickoff/egypt-lessons/updates-since-groundwork.md`. Start from these, not from the first deploy:
- **The zone's edge keeps old copies.** It served old stylesheets and scripts for more than 50 minutes despite
  `max-age=300`. Egypt's site Worker now stamps each edge copy and judges its age itself (H26, D358), and its smoke test
  compares every stylesheet and script with the build and tells a stale bucket from a stale edge. Copy both. The deploy
  form has an `announce_all` input for IndexNow (H27). The deploy path counts as proved only after a small second
  deploy has passed too.
- **Decisions to adopt from the first day:** a layout-shift check on a slow network that fails above 0.1 (D353); offices
  dated outside a person's life are dropped (D354); adoption and doubt qualifiers in kinship (D355); a 1200 × 630 JPEG
  preview card for every picture that may be shown, and none for human remains or hidden pictures (D356).
- **The publisher never deletes.** A picture hidden after upload stays in the bucket until someone deletes it by hand
  (D357). Review every picture of people and of religious figures with fresh eyes before the first media upload.
- **Runbook facts:** start every workflow from `main`, because the owner guard refuses branches; a new certificate came
  in under 13 seconds; IndexNow may answer 403 once and then 200.
- **The graph:** Egypt's free instance holds 341,516 relationships for 123,270 nodes (85.4% of the limit).
  Relationships run out before nodes: size Syria's graph against the 400,000 relationships first.
- **The safety list has a known gap** (Egypt open point 7): one blocked group is missing from the list that Egypt
  copied, and no file names it. Ask the founder for the name once, and add it to this museum's check.
- **The zone's WebMCP script:** name `/.webmcp/bridge.js` on the privacy page, as Egypt does, and have the smoke test
  note the injected tag and the missing ETag, not fail on them, until the founder decides (Egypt open point 2).

### 6. Hosting, deploy and storage

- **The subdomain is made by the deploy workflow, as egypt.islam.museum's was.** Read Egypt's
  `docs/engineering/06-hosting-and-deploy.md` (a copy is in `docs/kickoff/egypt-lessons/egypt-06-hosting-and-deploy.md`).
  In short: the site Worker's production configuration (`wrangler.production.toml`) names the Custom Domain
  `syria.islam.museum` on the `islam.museum` zone, and the UAT configuration names `uat-syria.islam.museum`. Nobody adds a
  DNS record by hand. The first `wrangler deploy` from the deploy workflow creates the record and the certificate. The
  zone's wildcard record does not block it, but a CNAME record of its own would. Give the first smoke test up to 600
  seconds, because a new certificate takes time. Set `workers_dev = false` and `preview_urls = false`, so the museum is
  reached at its own name only.
- **The repository** is `amado2k5/syria-museum` (public). Its working tree is the LaCie folder, and the founder's two
  check workflows are already in it. Its `.gitignore` admits only listed paths, so the harvested books, images and
  dumps never reach git. Extend that list for the site's code and content; never commit harvested source files.
- **Storage.** A new top folder, `syria/`, in islam.museum's existing buckets (`islam-museum-search` for production,
  `islam-museum-uat` for UAT), served by this museum's own Worker, as `egypt/` is. No tool or Worker of this museum
  reads or writes a key outside `syria/`. Upload only what changed. islam.museum's R2 clean-up script does not protect
  `egypt/` (Egypt open point 3), and it will not protect `syria/` either. Say so in the deploy runbook, and include the
  one-line fix (add `egypt|morocco|turkey|iraq|syria` to the protected-folder pattern of `scripts/r2-cleanup.mjs`, near line
  101 as read on 26 December 2026; read it again on `origin/main`, because a sister museum's door may already have
  changed it) in the islam.museum pull request of section 10, so the founder can review it.
- **Media.** Egypt landed its pictures, sounds, films and map tiles as packs attached to a GitHub release, which the
  `media` workflow uploads to R2. A workflow cannot read a draft release, so the founder had to make it public first.
  Write that step into the runbook.
- **The graph (founder, 26 December 2026).** This museum has its own schema, reusing islam.museum's and the sister
  museums' classes and predicates where they fit. Islamic-era records stay owned by islam.museum: copy them in
  read-only, with links back, and never fork them. The graph service runs on **its own Neo4j AuraDB Free instance**, in
  an Aura account of its own under syria@islam.museum (see `docs/kickoff/founder-decisions.md` for its state). The free
  tier allows 200,000 nodes and 400,000 relationships, pauses after 72 hours without queries, and is deleted after 30
  days paused. Plan what goes into it, keep it awake as Egypt does (`neo4j-awake.yml` and a daily query), and design
  every page to work without the service.
- **UAT.** Build the UAT configuration and workflow, as Egypt did. The founder left UAT out of Egypt's first deploy, so
  plan for a production deploy that does not depend on UAT.
- **Workflows.** Create every workflow the museum needs in `.github/workflows/`, starting from Egypt's. At the least: a
  validate workflow on every pull request; a production deploy workflow that starts by hand, refuses anyone but the
  repository owner or an admin, has a plan-only mode and a write budget, uploads only what changed, deploys this
  museum's Workers (the graph Worker first, because the site Worker binds it), runs a smoke test of the live pages,
  records what was deployed, and submits the changed URLs to IndexNow with `SYRIA_INDEXNOW_KEY`; the UAT deploy; the
  media workflow; Neo4j sync and keep-awake. Keep `neo4j-check.yml` and `cloudflare-check.yml`. Pin actions to
  versions, give each workflow only the permissions it needs, and never print a secret.
- **Crawlers: allow everything.** A `robots.txt` that allows every crawler, search engines and AI crawlers included;
  XML sitemaps; an `llms.txt`; an `X-Robots-Tag: all` header; no noindex in production; no bot challenge.
- **Secrets.** The secrets the workflows need are `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN` (edit Workers in the
  account and add a Custom Domain on the `islam.museum` zone), `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY` (objects
  in both buckets), `SYRIA_INDEXNOW_KEY`, and `NEO4J_URI`, `NEO4J_USERNAME`, `NEO4J_PASSWORD` and `NEO4J_DATABASE` (the
  database name is in the instance's credentials file; it is not `neo4j`). The founder adds them. Their state on the
  day you start is in `docs/kickoff/founder-decisions.md`; check it yourself with `gh secret list`. Start
  `cloudflare-check.yml` and `neo4j-check.yml` yourself to prove they work: both read the secrets by name only.
- **The first deploy.** Write a step-by-step runbook for the founder, modelled on Egypt's table in its hosting
  document: each workflow, its branch, its inputs, what a good result looks like, and how many R2 operations it costs.

### 7. Show your work: the conversation and the journal

The run is not screen-recorded (the founder's decision for Syria, 26 December 2026). The written record matters all the
more.

- **In this conversation.** Before you start, say in a line what you are about to do. Every few tool calls, give a
  one-line update. After each set, write a short recap that stands on its own: what you built, what CI said, what is
  next.
- **In the build journal.** Append one dated entry per set to `docs/making-of/build-journal.md`: what the set was, the
  decisions it took, what went wrong and how it was fixed, and the counts, read from tools (Egypt's lesson
  `board-facts-from-tools.md`).

Before you report progress anywhere, check each claim against a tool result from this session. Report only work you
can point to evidence for; if something is not yet verified, say so. If tests fail, say so with the output.

### 8. Finishing work

Please avoid stopping while you still owe work the founder asked for. Be persistent. Nobody is watching in real time,
so a question such as "Shall I continue?" blocks the work for hours: for reversible steps that follow from this prompt,
proceed. If you notice yourself offering to wait or inviting the founder to redirect you, go on to the next part of the
work instead.

You will meet ordinary obstacles: errors, timeouts, rate limits, failing tools, a slow CI run, a flaky test, a missing
font. Diagnose them, and work through them with the access you have: wait and retry, fix the request, use another tool
or source. If something is a deliberate blocker (the actions in section 9, the hard block, a licence that forbids
reuse, a site that says no), leave it alone, say plainly what you found, and look for another safe way to finish. When
an open question has no answer in this prompt or in `docs/kickoff/founder-decisions.md`, decide it yourself, record the
decision and its reasons in the engineering docs, keep it reversible, and go on. While you wait for an answer from the
founder, carry on with everything that does not depend on it.

Keep your plan, your progress and your decisions in files in the repository (`docs/engineering/plan.md`, the decisions
file and the lessons folder), and keep them current after every set. The conversation is compacted automatically, and
the session may reach its usage limit and be continued by another model: either way, whoever continues reads those
files first. Never stop, trim your work or suggest a new session because of context.

### 9. What needs the founder, and what does not

**Needs nobody's approval** (do it): editing any file in this museum's repository; installing development
dependencies; running builds, tests and checks; local servers on localhost and the local Workers runtime; making APFS
disk images and folders on the LaCie for this museum; downloading, reading, OCR'ing, harvesting, mining and ingesting
material within the licence and etiquette rules (3b); using the Mac's browsers in your own tabs; creating and changing
this repository's workflows and repository variables; starting this repository's `validate`, `cloudflare-check` and
`neo4j-check` workflows; committing, pushing, opening and merging pull requests in this museum's repository once CI
passes; creating and uploading to this repository's GitHub releases; reverting your own changes; starting subagents.

**Needs the founder** (prepare everything, then ask once, in plain words, and carry on with other work while you wait):
- **Starting any deploy, media or Neo4j sync workflow, plan-only runs included.** When a deploy is due, make sure the
  workflow is tested, write down which workflow to run and with what inputs (the runbook of section 6), and ask. The
  founder starts each run by hand from the Actions tab.
- **Making a release public.**
- **Creating a Neo4j instance, a Cloudflare API token or any secret, or entering a secret value anywhere.** Write down
  exactly what is needed: its name, its permissions and the secret name it goes to. The founder creates it.
- **Changing DNS, a Cloudflare setting or route on islam.museum's zone, or billing.**
- **Merging into `amado2k5/islam-museum`** (section 10).
- **Anything in the Egypt, Morocco, Turkey or Iraq museum's repository, working folder, bucket folder, Workers or graph
  instance.**
- **Any contact or partnership** with an institution, a community or a person (the survey lists candidates).
- **Deleting anything you did not create,** and anything on the LaCie drive outside this museum's own folders.

### 10. The last step: the Syria door on islam.museum

When syria.islam.museum is live, add a door to it on islam.museum, in one pull request to `amado2k5/islam-museum`. In
that repository, every rule of its `AGENTS.md` applies.

- **Model it on the Egypt door,** pull request 11990 (commit `a45d0b6e01b`, "a door to egypt.islam.museum, in seven
  languages"), and on the Morocco, Turkey and Iraq doors if they have been merged by then (look for
  `site/src/lib/morocco.ts`, `site/src/lib/turkey.ts` and `site/src/lib/iraq.ts` on `origin/main`; on 26 December 2026
  none was there yet). The Egypt door added
  `site/src/lib/egypt.ts` (the address and one on/off switch), `EgyptFront.astro` and `egypt-front.css`, the banner in
  `Landing.astro`, the Egypt link in `BaseLayout.astro` and `SiteFooter.astro`, six labels in each of the seven
  `i18n/*.yaml` files, `scripts/egypt-front.test.ts`, an entry in `tools/deploy/shell-paths.list`, the browser check in
  `tools/site-audit/browser-regressions.mjs`, and a note under `canary.d/`. Read those diffs from `origin/main` before
  you write yours.
- **The Syria banner goes on the landing page right after the Iraq banner,** or, if the Iraq door is not on `main`
  yet, right after the last sister museum's banner that is (then say so in the pull request, so the founder can order
  them). Add a Syria link in the same place in the header and in the footer. Labels in all seven languages; the banner
  says that the museum of Syria is in English. One switch in one file turns all three on or off.
- Give the Syria element a CSS prefix of its own, outside the shared sheets. Do not use the words "Egypt", "Morocco",
  "Turkey" or "Iraq" in any Syria code or comment in `Landing.astro`, `BaseLayout.astro` or `SiteFooter.astro`: each door's test
  checks that its word is gone from those files when its switch is off.
- Add the tests of the feature, and extend the browser check (its ordered list of addresses) with
  `https://syria.islam.museum/` after the last sister museum's address, expected while the Syria switch is on.
- Egypt's door was merged without `npm run validate`, `npm test` and `npm run build`, on the founder's instruction of
  25 December 2026, because they take hours. Run the feature's tests and the browser check; ask the founder once
  whether the full checks are wanted for this pull request. Add the note under `canary.d/` and the
  `rewrites-all-pages` label, because the header and footer are on every page.
- Put the R2 clean-up fix of section 6 (protect `syria/`, and any sister folder still missing) in the same pull request
  or in a second one, as islam.museum's rules prefer.
- Keep the change as small as the task allows. The founder merges it and starts the islam.museum deploy.

### 11. Delegation

Subagents help where work is independent and runs well in parallel: reading many sources, building separate page
families, harvesting, OCR, writing prose for separate periods, and reviewing finished sets with fresh eyes. Each one
adds to the cost of the session and to the Mac's load, so delegate where it saves real time or gives an independent
check. Brief each subagent fully: the goal, the files, the rules in section 4 that apply (the hard block and the
depiction rule above all), the memory budget, and what done looks like. Read the code before you tell a subagent what
does not exist (Egypt's lesson `read-the-code-before-you-brief-a-helper.md`). Check what each one reports against the
files before you rely on it.

### 12. Communicating clearly

Write for an intelligent but low-context reader. The person reading has not seen your tool calls, your reasoning or the
files you opened, and may be switching in from other work. Messages should be self-contained, with the key points
first. Use plain words and clear, full sentences, mostly in the style of ASD-STE100 Simplified Technical English: short
sentences, one idea per sentence, active voice, the same word for the same thing. Use a paragraph of prose where ideas
connect, and bullets for lists of separate items. Do not use terms or abbreviations you made up during the work.

When the museum is live and linked, close with a report to the founder: what was built, where it is, what the checks
showed, what was decided on his behalf and why, and what is left for him to do.
