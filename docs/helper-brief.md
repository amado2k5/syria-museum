# Rules for every helper of the Syria ground work (26 December 2026)

The founder of islam.museum is having the ground work gathered for **syria.islam.museum**, a free, open, all-digital
museum of today's Syria in every era (founder, 26 December 2026): the Palaeolithic of the Orontes and the Euphrates,
the first farmers of the Euphrates bend, Ebla, Mari, Ugarit, Qatna and Yamhad, the Amorites, Mitanni and the Hittites,
the Aramaean kingdoms and Damascus, the Assyrians, Babylonians and Persians, the Seleucids (Apamea, Laodicea), Rome and
Byzantium, Palmyra and Zenobia, Dura-Europos, Bosra and the Nabataeans, the Ghassanids, the Dead Cities and Saint
Simeon, the Islamic conquest and Yarmuk, the Umayyads of Damascus, the Abbasids, the Tulunids, Ikhshidids and
Fatimids, the Hamdanids of Aleppo, the Mirdasids, the Seljuks and Burids, the Crusades, Nur al-Din and Saladin, the
Ayyubids and Mamluks, Timur's sack, the Ottomans (the eyalets and vilayets of Damascus and Aleppo), the Arab Revolt and
the Arab Kingdom of 1920, the French Mandate and its states, independence in 1946, the union with Egypt, the Ba'th,
Hama 1982, the war since 2011, the transition since December 2024, and today. Every people and faith of the land is a
full strand: Sunni Arabs, Alawites, Druze, Ismailis, Twelver Shi'a, Christians of every church (Syriac Orthodox,
Melkite and Greek Orthodox, Maronite, Armenian, Assyrian, Catholic), Kurds, Turkmen, Circassians, Armenians,
Assyrians and Arameans, Jews of Damascus, Aleppo and Qamishli, Bedouin tribes, Palestinians in Syria. Claude Fable 5.2
will build the museum from this material. The material must be broad, cited, and reusable.

## Where you work

- Working folder: `/Volumes/LaCie/syria-museum-raw` (an exFAT drive; macOS writes `._*` files: delete the ones in your
  own output folders when you finish, never anywhere else). Always `export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw`
  and give every harvester its own manifest: `HARVEST_MANIFEST=<your-name>` (writes
  `manifests/harvest_manifest-<your-name>.jsonl`).
- The scripts in `scripts/` were copied from Iraq's ground work and take the country as an argument; country
  settings live in `scripts/countries/syria*.json` (`syria.json` holds the Wikidata ids and the box
  `[35.5, 32.2, 42.5, 37.4]`; add the museum search words, `museum_filters`, as Iraq's `iraq.json` has them). Many
  scripts hold a per-country dict (`"iraq": ...`): add a `"syria"` entry, never change the Iraq, Turkey or Morocco
  entries. Iraq's `scripts/countries/iraq-*.json` are your templates. Read a script before you run it.
- Iraq's folder `/Volumes/LaCie/iraq-museum-raw`, Turkey's `/Volumes/LaCie/turkey-museum-raw`, Morocco's
  `/Volumes/LaCie/morocco-museum-raw` and Egypt's `/Volumes/LaCie/egypt-museum-raw` are read-only for you: read their
  reports, lists and indexes (open SQLite with `?mode=ro`), never write to them. Iraq's reports in its `sources-raw/`
  are your best template. **Much of Syria's material is already on the drive in Iraq's and Turkey's folders** (Penn's
  collection CSV, the Met's and Cleveland's Iraq and Turkey sets, Oracc and the CDLI catalogue, NYU's ACO clone in
  `iraq-museum-raw/books-public-domain/aco/_aco-karms-clone/`, Syriaca.org, EDH, Itiner-e, the Pleiades dumps):
  filter those copies for Syria (copy the rows you need into this folder with their licence) rather than download
  them again.
- **One download per host at a time, machine-wide.** archive.org is busy with Turkey's book download (pid 99464), and
  Iraq's waits behind it (pid 74215); Wikimedia Commons is busy with Turkey's run (pid 94338), and Iraq's waits
  behind it (pid 88869). Queue Syria's runs on those hosts behind Iraq's waiters (wait on their pids), never beside
  them.
- Do not commit, push or open pull requests: the lead session does that. Do not deploy anything.
- Stop only processes you started. Do not start OCR: two Apple Vision workers at most run on this Mac, and they are
  queued already. Memory is tight (swap nearly full): run at most three of your own Python jobs at once.
- Long downloads: start them with `nohup ... > logs/<name>.log 2>&1 &`, check that they work, and do not wait hours for
  them. Report their state and the exact resume command. Every script is resumable through its manifest.
- To wait for another process, wait on its pid (`while kill -0 <pid>; do sleep 60; done`), never with
  `pgrep -f <name>` in a command whose own text contains `<name>` (it matches itself and never ends).

## Etiquette and licences

- Read `robots.txt` before the first request to any host and obey it (paths and crawl delays). Never bypass a bot
  check, CAPTCHA, login or paywall. User agent: `islam.museum research (https://islam.museum)`, and nothing personal.
  GeoNames' dump host and Geofabrik's extracts are disallowed: skip them. **If a site's `robots.txt` disallows
  ClaudeBot by name, do not harvest it under any other name** (Iraq found this for vHMML, the Iraqi Jewish Archive, the
  Rijksmuseum's and the ANS's images, the British Museum and the Louvre): list it as link-only.
- Download for reuse only openly licensed material: public domain (US: published before 1931; elsewhere the author
  died more than 70 years ago), CC0, PDM, CC BY, CC BY-SA, US government works, official texts where the law leaves
  them unprotected (check Syria's copyright law, Law No. 62 of 2013 on copyright and related rights, which replaced Law No. 12 of
  2001, and record what it says about official texts and the term of protection, with its source). Copyrighted or
  unclear books may be kept only to read and cite (`read-only` licence in the manifest). Non-commercial or
  no-derivatives media are listed, not downloaded. Record the licence of every file.
- Nothing over 2 GB per item without the founder: list it in your report.

## Content rules (islam.museum, binding)

- **The hard block.** islam.museum's `AGENTS.md`
  (`/Users/ahmedabdelaal/islam-museum/.claude/worktrees/theory-islam-research-547472/AGENTS.md`, the paragraph
  "HARD BLOCK: no content about, from or sympathetic to terrorist organisations") lists the blocked organisations and
  their media. It covers harvesting: collect nothing by, from, about or sympathetic to them, and drop any item whose
  title, description or tags name one (copy the word-bounded pattern `BLOCKED` in `scripts/must_not_miss.py` or
  `scripts/openmuseum.py`, and keep "Marj Dabiq", "Ibn Hamas", "Tafsir al-Manar", "al-Shabab" meaning youth, the
  Qur'anic "hizb Allah" and the generic "Islamic state" as non-matches). Record only counts of what was dropped,
  never the names, in reports. Many blocked organisations were active in Syria after 2011: for the modern period take only UN, academic,
  official and heritage sources, framed on the people and the heritage (the displaced and the refugees, the damage to
  Aleppo, Palmyra, the Dead Cities, Krak des Chevaliers and the museums, the work to save and restore them), and only
  items whose titles do not name a blocked group. Several groups on the list were armed groups in Syria's war, and some
  of the people who lead the state since December 2024 once led one of them: record state facts (offices, dates) from
  official, UN and academic sources and never name the group; where a sentence cannot be written without it, write "an
  armed group" or leave it out. Screen for every name on the list, in English and in Arabic. Turkey's harvesters also screened out one armed group listed by
  Turkey as a conservative screen, and so do these.
- **No pictures of prophets or Companions.** Egypt's rule (its decisions D72/D74/D142): an object that depicts a
  prophet (Muhammad, and also Abraham, Noah, Jonah, Daniel, Ezekiel, Jesus, Moses...) or a Companion (including 'Ali,
  Hasan and Husayn in Shi'i devotional art, posters and miniatures) keeps its record and text, with no image
  downloaded. Mark such records `image_withheld: "depicts-prophet-or-companion"`. Do not download AI-generated images.
- **Human remains** (tombs and burials, Palmyra's funerary busts are objects and fine; mass graves): keep the record, set `human_remains: true` where the record
  says so, and do not download photographs of the dead from the modern period at all.
- **Privacy:** no social-media datasets, no photographs of identifiable detainees or victims.
- Never type or correct Qur'an text; no honorifics typed in anything you write.

## What to hand back

A report at `sources-raw/syria-<your-topic>-report.md` (what you gathered, with counts and licences; what you refused and
why; what needs the founder; jobs still running with their logs and resume commands; any trust criteria you invented),
and a short summary as your final message. Write in plain English; use they/them for people whose pronouns you do not
know.
