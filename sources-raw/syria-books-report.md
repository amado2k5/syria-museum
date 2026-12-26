# Syria: books, manuscripts and text corpora (books helper, 26 December 2026)

Working folder `/Volumes/LaCie/syria-museum-raw`. The template was Iraq's books helper (`/Volumes/LaCie/iraq-museum-raw/sources-raw/iraq-books-report.md`). Every harvester wrote to a manifest of its own (`manifests/harvest_manifest-<name>.jsonl`). The Iraq, Turkey, Morocco and Egypt folders were only read, never written. Nothing was committed, pushed or deployed.

## Syria's copyright law

- **Law.** Legislative Decree No. 62 of 2013, the Law on the Protection of Copyright and Related Rights. It was issued on 16 September 2013 and repeals Law No. 12 of 2001 (Art. 104). Sources: WIPO Lex record SY015 (https://www.wipo.int/wipolex/ar/legislation/details/17231, Arabic text) and the Arabic Wikisource transcription, «قانون حماية حقوق المؤلف والحقوق المجاورة ⁦(سوريا، 2014)⁩», which is queued in this harvest.
- **Official texts.** Art. 4(a)(3) excludes from protection "laws, regulations, judicial decisions, arbitral awards, international agreements, administrative decisions and all other official documents, and their official translations". Art. 4(a)(2) also excludes the scriptures themselves, though not their design, typography or recorded recitations. Art. 4(b) protects a compilation of these texts only where its selection or arrangement is original.
- **Term.** The author's life plus 50 years from the end of the year of death (Art. 19). Joint works run from the death of the last surviving author (Art. 20). Audiovisual and collective works run 50 years from first publication (Art. 21), and anonymous works 50 years from publication (Art. 22).
- **Licence key.** `official-sy` was added to `scripts/books.py` for official Syrian texts. The museum's rule is stricter than the Syrian term: US public domain (published before 1931), or the author dead more than 70 years.

## What was gathered

| Source | Licence | Where, and how much |
|---|---|---|
| **Internet Archive** (`scripts/countries/syria-books.json`, 260 items) | 255 `pd`, 3 `crown-expired`, 1 `pd-author` (T. E. Lawrence, d. 1935; the scan is a 1935-or-later edition), 1 `read-only` (Princeton volume with no date of its own) | **Queued, not started.** About 9.8 GB of PDFs. By language: 123 English, 57 French, 46 Arabic, 23 German, 3 Latin, 2 Ottoman, 2 Syriac and 4 others. 22 items are shared with Iraq's or Turkey's lists and are copied from those folders. Details below. |
| **NYU Arabic Collections Online** (`scripts/aco.py syria`) | ACO's statement that NYU "believes the materials displayed on this site are all in the public domain" (aco.dlib.nyu.edu/about) | `books-public-domain/aco/`: 400 ranked volumes chosen from 2,126 candidates. **Running**, with a 50 GB cap and volumes taken in rank order: about 13 GB held at hand-back. Volumes average about 200 MB, so the cap will probably stop the run at around 250 of the 400; the rest stay listed in the selection and in the OCR list. Volumes already held by Iraq, Turkey or Morocco are copied, not fetched. |
| **CDLI Syria subset** (`scripts/cdli_subset.py`, new) | read-only (CDLI states no open licence; text data may be re-used "according to common and fair academic practice") | `texts/cdli/syria/`: 23,010 catalogue rows from 43 provenience strings, plus the ATF of 4,357 texts and `_proveniences.json`. Cut from Iraq's copy of cdli-gh/data, last updated August 2022. Largest sites: Mari 9,758, Ebla 6,893, Ugarit 2,214, Emar 1,314, Dur-Katlimmu 472, Shubat-Enlil (Leilan) 435. |
| **Oracc** (`scripts/oracc.py syria`, family `aemw` added) | CC0 (each zip's metadata.json: "This data is released under the CC0 license") | `texts/oracc/`, 11 zips in all. Six `aemw` zips were fetched: Ugarit, the Amarna letters in three projects, Alalakh-Idrimi and the top-level zip, 46 MB. Five were copied from Iraq's folder: `atae-burmarina`, `atae-durkatlimmu`, `atae-guzana`, `atae-tilbarsip` and `dcclt-ebla`, 6.8 MB, recorded with `copied_from`. |
| **Ugarit Texts Database** (Zenodo 12820382, F. Válek, 2024) | CC BY 4.0 | `datasets/zenodo/ugarit-texts-database/`: one CSV of 1.6 MB covering the texts of Ugarit and nearby sites, from RSTI, TEO, SAU and KTU. |
| **Public Inscriptions from Palmyra** (Zenodo 18934260; Raja, Steding, Yon, Romanowska, 2026; *Journal of Open Archaeology Data* 10.5334/joad.189) | CC BY 4.0 | `datasets/zenodo/palmyra-public-inscriptions/`: 1,134 public inscriptions in Palmyrene Aramaic, Greek and Latin, in 4 files (2.2 MB). |
| **Syriaca.org** (`scripts/syriaca_subset.py`, new: Iraq's `res_syriaca.py` made to take the country) | CC BY 3.0 (Syriaca.org TEI records) | `datasets/syriaca-syria/`. It takes places with a point in Syria's box or naming Syria, then the persons and works that point to them. Source: Turkey's snapshot of srophe/syriaca-data (read-only). **Running; see "Jobs".** |
| **Wikisource** (`scripts/countries/syria-wikisource.txt`, 342 entries) | CC BY-SA 4.0 for the transcription. The texts underneath are official (Decree 62/2013 Art. 4) or long public domain | `texts/wikisource/`. **Running.** It covers the Syrian constitutions of 1950, 1973 and 2012; the copyright laws of 2001 and 2013; the Mandate for Syria and the Lebanon (English and French); the Sykes–Picot Agreement and the McMahon–Hussein correspondence; UN Security Council resolutions 242, 338, 350, 1559 and 1595; 288 poems by al-Mutanabbi and al-Ma'arri's *Risalat al-ghufran*; and texts by Abu Firas, Abu Tammam, al-Buhturi, Ibn 'Asakir (*Tahdhib*), Kurd 'Ali (*al-Muqtabas*), al-Kawakibi, al-Nabulusi, Abu al-Fida, Usama ibn Munqidh, Ibn Jubayr and Yaqut. |
| **Sefaria** (`scripts/sefaria.py syria`) | CC BY-SA (the version's own licence) | `texts/sefaria/<book>/Hebrew/`: the 39 books of the Hebrew Bible in the "Miqra according to the Masorah" edition only, whose text follows the Aleppo Codex. A version filter was added to the script for this. **Queued after Wikisource.** |
| **OpenArabicPE** (`scripts/countries/syria-texts-git.json`) | CC BY-SA 4.0 for the data files; the transcription is marked Public Domain Mark 1.0 (each repository's LICENSE.md) | `texts/openarabicpe/al-muqtabas` (Kurd 'Ali's journal, Cairo and Damascus 1906–1918, 43 MB of TEI) and `al-haqaiq` (Damascus 1910–1912, 6 MB). **Queued behind Iraq's GitHub job.** |
| **OpenITI** | CC BY-NC-SA 4.0: **listed only, not downloaded** | `sources-raw/syria-openiti-list.tsv`: 423 primary versions by 56 authors. OpenITI records each author as born in, resident in or dying in a Syrian town (Damascus, Aleppo, Hama, Homs, Raqqa, Ma'arrat al-Nu'man, Busra, Manbij, Nawa, Jasim, Balis, Shayzar, al-Rahba). They include Ibn 'Asakir's *Tarikh Dimashq*, Ibn al-'Adim's *Bughyat al-talab* and *Zubdat al-halab*, Ibn al-Qalanisi, Yaqut, Abu Shama, al-Dhahabi, al-Mizzi, Ibn Kathir and al-Safadi. Visits alone, and Lebanese or Turkish towns, were left out. |
| **OCR need** | — | `sources-raw/syria-ocr-needed.txt` lists 48 Internet Archive items in Arabic script (ar, ota), 2 Syriac-script items that wait for a Syriac engine, and all 400 ACO volumes. OCR was not started. |

Read-only, link-only or covered elsewhere:

- **EDH** (Epigraphic Database Heidelberg, CC BY-SA 4.0) is harvested for Syria by the data helper (`scripts/edh.py syria`, find spot `land sy`). It is not done twice here.
- **IGLS** (*Inscriptions grecques et latines de la Syrie*, Ifpo) is link only and was not checked volume by volume.
- **RINAP, SAAo and RIAo** (Oracc, CC0) are in Iraq's `texts/oracc/` and name many Syrian places. They are not copied: use them in place.
- **The Oxford-BYU Syriac Corpus** (CC BY 4.0) is whole in Iraq's `texts/syriac-corpus/`. Use it in place.
- **Copenhagen Ugaritic Corpus** (DT-UCPH/cuc) is CC BY-NC 4.0: listed, not downloaded.
- **EUPT** (Göttingen's edition of the Ugaritic poetic texts) is open access, but no open licence was found. Link only.

## Internet Archive list: how it was chosen

- **Searches.** Hand searches of archive.org's advancedsearch covered travellers; Palmyra; Dura-Europos; the Princeton expeditions and Vogüé; the Crusades and the Damascus and Aleppo chronicles in translation (RHC *Historiens orientaux* v.1–5, Ibn al-Qalanisi, Usama, Imad al-Din, Ibn al-'Adim); Arabic classics in old editions (Abu al-Fida, al-Mutanabbi, Abu Firas, al-Ma'arri, al-Akhtal, al-Buhturi, Ibn 'Asakir 1911); Syriac and Christian Syria (Michael the Syrian, Bar Hebraeus, the Melkite documents); the Druze, Alawites and Ismailis; the Damascus affair of 1840; Hittites, Carchemish, Aramaeans, Kadesh, Amarna, Seleucids and CIS II; Ottoman salnames of Aleppo; the Arab Revolt and 1918; King–Crane; the Mandate to 1930; and Arabic works printed in Damascus, Aleppo and Beirut before 1931.
- **Journals.** The list includes the journal *Syria* vols 2, 4, 5, 8, 10 (the first Ras Shamra report) and 11, *al-Muqtabas*, *Majallat al-Majma' al-'Ilmi* and the *Mélanges* of Saint-Joseph.
- **Checks.** Every identifier was checked on 26 December 2026 against `archive.org/metadata/<id>`. An item had to exist, not be lending-only, have a PDF and be under 2 GB, and it was screened with the hard-block pattern.
- **Dropped.** Six items were left out: four Ibn 'Asakir volumes whose identifiers do not exist (`altrkhalkabr02`–`05ibnauoft`), Butler's *Early churches in Syria* (no PDF), and *Carchemish* part III (published 1952).
- **Added.** Two items were found by probing: the Peace Handbooks vol. 10 (No. 60, Syria and Palestine) and vol. 11 (No. 66, The French in the Levant).
- **Notes.** One line per item, with its reason, is in `sources-raw/syria-books-curation-notes.md`.
- **Download.** The run waits until archive.org is free (see "Jobs"). `scripts/books.py` gained two things for this: a copy step (`BOOKS_COPY_FROM`), so the 22 shared items come from Iraq's and Turkey's folders, and streaming of files over 100 MB. Three items are 0.6–1.0 GB each: the Aleppo salname set (40 PDFs), al-Muradi's *Silk al-durar* (1874) and Abu al-Fida's *Tarikh* (1870–71).

## What was refused, and why

- **Hard block.** The pattern (`BLOCKED_SY` in `scripts/aco.py`: English and Arabic, word-bounded, with the PKK, and keeping the non-matches of AGENTS.md) dropped:
  - **ACO:** 1 record.
  - **Internet Archive searches:** 1 search result seen and never picked.
  - **Internet Archive list, Wikisource list, OpenITI list:** 0.
- **Wikisource screen.** The pages fetched so far (271 files at hand-back) were screened with `scripts/screen_texts.py`, which uses the same pattern. 2 files matched; both were reviewed by hand and are false positives: the ordinary Arabic word for zeal, in al-Kawakibi (1902), and a classical personal name in Yaqut. Both were kept. Run the screen again when the Wikisource run ends: `python3 scripts/screen_texts.py texts/wikisource`.
- **UN Security Council resolutions after 2005** were left out, as Iraq did, because their texts name groups under the hard block. Only the count is given here.
- **The modern period** uses only UN texts, official texts and academic or heritage sources.
- **Licence.**
  - OpenITI (NC-SA) and the Copenhagen Ugaritic Corpus (NC) are listed, not downloaded.
  - CDLI is read-only.
  - Sefaria versions other than the one CC BY-SA Masoretic text were not taken. They include the NC JPS translations, and Hayyim Vital's Damascus writings and Israel Najara's poems, which are not on Sefaria.
- **Date.** Only the first Dura-Europos preliminary report (1929) is in the list; the later seasons were printed in 1931 or later. *Carchemish* III (1952) was dropped.
- **Unclear status.** The Princeton expedition volume `publicationsdivi01prinuoft` (series dated 1907–49, the volume undated) is `read-only`.
- **Scan-only Wikisource pages** (*Diwan Abi Firas*, *Khitat al-Sham*) hold no text and were left off the Wikisource list. Both books are in the Internet Archive or ACO lists.
- **Pictures.** No images were collected by this helper. None of the sources here is a set of pictures of people, and no social-media data was used.

## Needs the founder

- **Nothing over 2 GB** was found.
- **Seven Pillars of Wisdom** (`sevenpillarsofwi00tela`) is marked `pd-author`. Lawrence died in 1935, but the scan is a Doubleday, Doran edition (1935 or later), so its US status is not settled. Read and cite; republish only after a check.
- **Syriaca.org** records are CC BY 3.0. The rest of this harvest is CC0, CC BY, CC BY-SA, PD or official.

## Jobs

| Job | pid | Log | State at hand-back | Resume |
|---|---|---|---|---|
| ACO download | 6552 | `logs/aco.log` | running | `cd /Volumes/LaCie/syria-museum-raw && MUSEUM_RAW=$PWD ACO_MAX_GB=50 ACO_COPY_FROM=/Volumes/LaCie/iraq-museum-raw:/Volumes/LaCie/turkey-museum-raw:/Volumes/LaCie/morocco-museum-raw ACO_KARMS=/private/tmp/claude-501/s/465699114328/scratchpad/aco-karms HARVEST_MANIFEST=aco nohup python3 -u scripts/aco.py syria >> logs/aco.log 2>&1 &` (resumes from the manifest) |
| Internet Archive books waiter | 6422 | `logs/books-waiter.log`, then `logs/books.log` and `logs/index-ia-books.log` | waiting on pid 74215, then 85274, then any other country's `books.py` | `nohup scripts/run/books_after_iraq_books.sh > logs/books-waiter.log 2>&1 &` |
| Syriaca subset | 4372 | `logs/syriaca.log` | running, slowed by the drive; 203 places kept (175 in the box, 28 naming Syria), persons and works next | `HARVEST_MANIFEST=texts-syriaca python3 -u scripts/syriaca_subset.py syria > logs/syriaca.log 2>&1` (resumable) |
| Wikisource | 5599 | `logs/texts-wikisource.log` | running | `HARVEST_MANIFEST=texts-wikisource python3 -u scripts/wikisource.py syria >> logs/texts-wikisource.log 2>&1` |
| Sefaria waiter | 7525 | `logs/texts-sefaria.log` | waits for the Wikisource run | `nohup scripts/run/texts_sefaria_after_wikisource.sh > logs/texts-sefaria.log 2>&1 &` |
| OpenArabicPE waiter | 6882 | `logs/texts-git.log` | waits for Iraq's `git_snapshot.py` (pids 75770, 84996) | `nohup scripts/run/texts_git_after_iraq_git.sh > logs/texts-git.log 2>&1 &` |
| Zenodo text corpora | ended | `logs/texts-zenodo.log` | done, 5 files | — |

The ACO run needs the aco-karms clone in the session scratch folder (`ACO_KARMS`) only to rebuild its selection. The drive copy at `/Volumes/LaCie/iraq-museum-raw/books-public-domain/aco/_aco-karms-clone/` had no `work/` folder when this ran, because Iraq's rsync was still copying it. If the scratch folder is cleared, point `ACO_KARMS` at the drive copy once that rsync has finished.

## Trust criteria (recorded for audit and reuse)

1. **Status comes from the catalogue date.** Published before 1931 means `pd`. A multi-part work is `pd` only for the parts printed before 1931 (Dura first season only; *Carchemish* I–II, not III). Where the item is undated or carries a series date, it is `read-only` unless the work can only be older (the Ottoman Aleppo salnames, 1867–1918).
2. **Author dead more than 70 years** also counts as `pd`, but an edition of 1931 or later is marked `pd-author`: read and cite only.
3. **UK government handbooks** of 1920 are `crown-expired` (as Iraq did).
4. **The CDLI subset** is by an explicit list of provenience strings for sites in today's Syria. Sites in Turkey (Alalakh, Tell Ta'yinat), Iraq, Lebanon or of unsure location are left out. The list is in `scripts/cdli_subset.py`.
5. **OpenITI and Syriaca.org** are matched by place. OpenITI's author geodata counts only for birth, residence or death in a Syrian town (visits are not enough). Syriaca.org places count when their `<geo>` point lies in Syria's box, `[35.5, 32.2, 42.5, 37.4]`, or the record names Syria.
6. **Wikisource** pages were checked to exist on 26 December 2026. Author pages list a poet's poems, and each poem is its own page.
7. **One download per host.** archive.org waits behind Iraq; GitHub waits behind Iraq; Zenodo waited behind the data helper; ACO (mc.dlib.nyu.edu) and Oracc were free.
8. **robots.txt was read before the first request to each host:**
   - archive.org: only `/control/` and `/report/` are disallowed.
   - aco.dlib.nyu.edu: everything allowed.
   - mc.dlib.nyu.edu: only `/files/nyupress/pdfs/*.pdf` is disallowed.
   - Wikisource (en, ar, fr): `/w/` and `/api/` are disallowed, and ClaudeBot is not named.
   - Sefaria: only account pages are disallowed.
   - Zenodo: `/api` is disallowed except file links, with a crawl delay of 10.
   - Oracc: there is no robots.txt (`/robots.txt` returns an HTML page), so no rules apply; the opendata zips are offered for download.
