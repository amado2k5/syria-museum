# The work orders of Two Stones, the museum of Syria

This folder holds 60 work orders that turn the thin slice into the whole museum: 10 for its foundation (A), 45 for its content (B)
and 5 for the opening and after it (C). Whoever takes an order needs that order, this file, and the documents that the order names, and nothing else.

The rules of `docs/work-orders/README.md` of the engine apply to every order. `docs/engineering/05-editorial-frames.md` stands above every order:
its words are used to the letter. An order that begins writes its line in `STATE.md`; a question goes into `QUESTIONS.md`.

## All orders, in the order of work

“Needs” names orders of this folder (S), orders of the engine (E), and answers. The full wording stands in the head of each order. Phase B starts
when the engine has its first version and this museum is pinned to it.

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| S-01 | [The base lists](S-01-base-lists.md) | the thin slice (merged as `75986ed`) | nothing: every other order of this folder waits for it | Sonnet | no | 16 ages, 5 lands, 14 governorates, 21 holders, 43 sources; 71 files of the slice (counted with … |
| S-02 | [Places: the gazetteer](S-02-places.md) | S-01; E-01; E-09, for the outline | S-09a; no other: S-03 to S-08 read what it makes | Sonnet | no | Measured on 26 December 2026 in `index/wikidata/compact.jsonl.gz` (36,888 items): 15,185 items … |
| S-03 | [islam.museum's records of this land](S-03-islam-museum-records.md) | S-02, which makes the outline; E-02 | S-08; both write `ingest/order.json` (“Files that several orders write”) | Haiku | no | 709 records at the commit named below (`contracts/im.md`, section 8); 18 of them have a … |
| S-04 | [States, rulers, persons, events and works](S-04-states-rulers-persons.md) | S-03; E-03 | S-08; both write `ingest/order.json` (“Files that several orders write”) | Sonnet | yes | Measured on 27 December 2026 in `index/must-not-miss/summary.json`: 70 states and dynasties, … |
| S-05 | [Objects from the open collections](S-05-objects.md) | S-04; E-13 | S-08; both write `ingest/order.json` (“Files that several orders write”) | Sonnet | yes | Measured on 26 December 2026, in records of holders: `met` 1,327, `rijksmuseum` 444 files, … |
| S-06 | [Pictures](S-06-pictures.md) | S-05; E-14 | S-07 and S-08; all three write `ingest/order.json` (“Files that several orders write”) | Sonnet for the import; Opus for every look | yes | Measured on 26 December 2026: pictures in the harvest: `met` 1,326, `princeton` 239, … |
| S-07 | [Roads, pilgrims and railways](S-07-routes.md) | S-02; E-12 | S-03 to S-06; all write `ingest/order.json` (“Files that several orders write”) | Sonnet | no | Measured on 26 December 2026: Itiner-e has 294 segments inside Syria; `contracts/routes.md` … |
| S-08 | [The library: books, articles, inscriptions](S-08-library.md) | S-02, which makes the outline; E-10; E-11 | S-03 to S-07; all write `ingest/order.json` (“Files that several orders write”) | Sonnet | no | Measured on 26 December 2026: 400 Arabic volumes (`aco`, 1,189 paths), 7,538 paths of … |
| S-09 | [Flags, gaps, and the sharing out of the accounts](S-09-flags-and-gaps.md) | S-03; S-04; S-05; S-06; S-07; S-08 | S-09a, which touches no record; no other, because it reads every record | Sonnet; the second reader Opus | yes | every record of `data/`, counted with `wc -l data/*/*.jsonl`; estimated 14,000 to 20,000 after … |
| S-09a | [Open sources for the framed pages](S-09a-open-sources-for-the-framed-pages.md) | S-01 | every other order of group A | Opus | yes | 33 pages, 51 accounts to look for; 20 minutes a page |
| S-10 | [Age 1: The first villages](S-10-the-first-villages.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 8 to 20 accounts, from 14 sites of the check lists; no person of this age has a … |
| S-11 | [Age 2: The first cities](S-11-the-first-cities.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 10 to 25 accounts, from 15 names of the check lists. |
| S-12 | [Age 3: The Amorite kingdoms](S-12-the-amorite-kingdoms.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 10 to 20 accounts, from 7 persons and 10 places of the check lists. |
| S-13 | [Age 4: Ugarit and the great powers](S-13-ugarit-and-the-great-powers.md) | S-09 | every other order of group B; shared files in its head | Opus | yes | estimated: 12 to 25 accounts, from 5 persons, 14 places and 1 battle of the check lists, and … |
| S-14 | [Age 5: Aramaean and Neo-Hittite kingdoms](S-14-aramaean-and-neo-hittite-kingdoms.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 10 to 20 accounts, from 3 persons and 12 places of the check lists. |
| S-15 | [Age 6: Assyrian, Babylonian and Persian rule](S-15-assyrian-babylonian-and-persian-rule.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 6 to 14 accounts; the check lists name no person who died in this age, so most … |
| S-16 | [Age 7: The Seleucid kingdom](S-16-the-seleucid-kingdom.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 20 to 35 accounts, from 17 persons and 9 places of the check lists. |
| S-17 | [Age 8: Roman, and Palmyra](S-17-roman-and-palmyra.md) | S-09 | every other order of group B; shared files in its head | Opus | yes | estimated: 45 to 70 accounts, from 50 persons of the check list, 16 places, 9 buildings and … |
| S-18 | [Age 9: Late Roman and Byzantine](S-18-late-roman-and-byzantine.md) | S-09 | every other order of group B; shared files in its head | Opus | yes | estimated: 30 to 50 accounts, from 38 persons, 17 places and buildings and 2 battles of the … |
| S-19 | [Age 10: The coming of Muslim rule and the Umayyad caliphate at Damascus](S-19-the-umayyad-caliphate-at-damascus.md) | S-09; S-54b for the links, which wait until those pages are read | every other order of group B; shared files in its head | Opus | yes | estimated: 60 to 110 accounts: the check list has 225 persons who died in these years, most of … |
| S-19a | [Age 11: Abbasids, Hamdanids, Fatimids and Seljuks](S-19a-abbasids-hamdanids-fatimids-and-seljuks.md) | S-09 | every other order of group B; shared files in its head | Opus | yes | estimated: 35 to 60 accounts, from 97 persons of the check list, 5 dynasties and 3 battles. |
| S-19b | [Age 12: Crusaders, Zengids and Ayyubids](S-19b-crusaders-zengids-and-ayyubids.md) | S-09 | every other order of group B; shared files in its head | Opus | yes | estimated: 45 to 75 accounts, from 92 persons of the check list, 16 castles and mosques and 9 … |
| S-19c | [Age 13: Mamluk](S-19c-mamluk.md) | S-09 | every other order of group B; shared files in its head | Opus | yes | estimated: 35 to 55 accounts, from 57 persons of the check list, 8 buildings and 8 battles. |
| S-19d | [Age 14: Ottoman](S-19d-ottoman.md) | S-09; S-50a for the links, which wait until its pages are read | every other order of group B; shared files in its head | Opus | yes | estimated: 50 to 85 accounts, from 81 persons of the check list, 14 buildings and the objects … |
| S-19e | [Age 15: Faisal's kingdom and the French Mandate](S-19e-faisals-kingdom-and-the-french-mandate.md) | S-09; S-50a and S-51 for the links, which wait until those pages are read | every other order of group B; shared files in its head | Opus | yes | estimated: 45 to 80 accounts, from 89 persons of the check list who died from 1918 to 1945 or … |
| S-19f | [Age 16: The Republic](S-19f-the-republic.md) | S-09; S-50b, S-50c, S-51 and S-52 for the links, which wait until those pages are read | every other order of group B; shared files in its head | Opus | yes | estimated: 60 to 120 accounts. The check list has 676 persons who died in 1946 or later or may … |
| S-20 | [The land “The north”](S-20-the-north.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 70 to 100 accounts of places. |
| S-21 | [The land “The south”](S-21-the-south.md) | S-09 | every other order of group B; shared files in its head | Opus | yes | estimated: 70 to 100 accounts of places. |
| S-22 | [The land “The coast”](S-22-the-coast.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 35 to 55 accounts of places. |
| S-23 | [The land “The Orontes”](S-23-the-orontes.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 45 to 65 accounts of places. |
| S-24 | [The land “The east”](S-24-the-east.md) | S-09 | every other order of group B; shared files in its head | Opus | no | estimated: 50 to 75 accounts of places. |
| S-30a | [Communities 1: Ismaili, Druze, Alawite, Twelver Shi'i, Sunni](S-30a-ismaili-druze-alawite-shii-sunni.md) | S-09; S-09a | every other order of group B but S-30a to S-30c: one after the other | Opus; reader A Opus, reader B Sonnet | yes | 5 pages of 400 to 700 words |
| S-30b | [Communities 2: Greek Orthodox and Melkite, Syriac, Armenian, Maronite, Jewish](S-30b-orthodox-melkite-syriac-armenian-maronite-jewish.md) | S-09; S-09a; S-30a, because all three write `ingest/selected/communities.json` | every other order of group B but S-30a to S-30c: one after the other | Opus; reader A Opus, reader B Sonnet | yes | 5 pages of 400 to 700 words |
| S-30c | [Communities 3: Kurdish, Yazidi, Turkmen, Circassian, Palestinian, the Druze of the Golan](S-30c-kurdish-yazidi-turkmen-circassian-palestinian-golan.md) | S-09; S-09a; S-30b, because all three write `ingest/selected/communities.json` | every other order of group B but S-30a to S-30c: one after the other | Opus; reader A Opus, reader B Sonnet | yes | 6 pages of 400 to 700 words |
| S-31 | [Alphabets, scripts and the rail](S-31-alphabets.md) | S-08; S-09 | every other order of group B | Opus for the texts; Sonnet for the records and the letter tables | yes | 12 pages of scripts, the rail, 1 card |
| S-32 | [Crafts](S-32-crafts.md) | S-05; S-06; S-09 | every other order of group B | Opus | no | 8 to 12 pages of crafts, by a count |
| S-40 | [Gates: the first gate, and the choice of the next nineteen](S-40-stories.md) | S-09; S-07 for the roads | every other order of group B | Opus | no | 30 candidates, 19 chosen by a rule |
| S-40a | [Gates 1 to 6](S-40a-gates-1-to-6.md) | S-40 | every other order of group B | Opus | no | Six gates of 600 to 1,200 words |
| S-40b | [Gates 7 to 12](S-40b-gates-7-to-12.md) | S-40 | every other order of group B | Opus | no | Six gates of 600 to 1,200 words |
| S-40c | [Gates 13 to 19](S-40c-gates-13-to-19.md) | S-40 | every other order of group B | Opus | no | Seven gates of 600 to 1,200 words |
| S-50a | [The states of the Mandate, the revolt and the shelling; 1860, the famine and 1915](S-50a-the-mandate-1860-and-1915.md) | S-09; S-09a | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 6 framed pages |
| S-50b | [The census of 1962, and Hama in February 1982](S-50b-the-census-of-1962-and-hama-1982.md) | S-09; S-09a | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 2 framed pages, 1 card |
| S-50c | [What was destroyed: Palmyra, Aleppo, Bosra, the limestone villages and the Crac](S-50c-what-was-destroyed.md) | S-09; S-09a | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 3 framed pages |
| S-51 | [The Golan, and the Sanjak of Alexandretta](S-51-the-golan-and-alexandretta.md) | S-09; S-09a | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 2 framed pages, 1 card |
| S-52 | [The war since 2011, December 2024, and the killings of 2025](S-52-the-war-since-2011.md) | S-09; S-09a | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 4 framed pages, 1 card |
| S-53 | [Peoples for whom the museum has no label yet](S-53-peoples-without-a-label.md) | S-09a; S-30a; S-30b; S-30c | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 6 to 12 records; pages by their sources |
| S-54a | [Places of belief: John the Baptist, Paul, Abel, the cave on Qasiyun, Abraham](S-54a-places-of-belief.md) | S-09; S-09a | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 5 framed pages |
| S-54b | [Siffin, Mu'awiya, the house of 'Ali, Sayyida Zaynab, and the castles of the Ismailis](S-54b-siffin-the-umayyads-and-the-castles.md) | S-09; S-09a | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 5 framed pages, 1 card |
| S-55 | [Finds abroad, looting, and human remains](S-55-finds-abroad-looting-and-remains.md) | S-09; S-09a | every other order of group B | Opus; reader A Opus, reader B Sonnet | yes | 7 framed pages, 1 card |
| S-60 | [The maps](S-60-maps.md) | S-02; E-09; E-15 | every other order of group B after S-02; it changes no record, and shares … | Sonnet; the second reader Opus | yes | frame of the land `[33.5, 30.7, 44.5, 38.9]`, zooms 4 to 12, two archives, together about 17 … |
| S-61 | [Search](S-61-search.md) | S-09; S-31 for the letters | every other order of group B | Sonnet | no | 50 guides, 12 typed queries and 40 known people (the floors that S-71 sets), and a list of 200 … |
| S-62 | [The graph and the pair](S-62-graph.md) | S-09 | every other order of group B | Haiku | no | the number of records after S-09; limits 170,000 nodes and 340,000 relations (85% is 144,500 … |
| S-63 | [The home page, the wall and the landing pages](S-63-landing-pages-and-home.md) | S-10 to S-19f; S-20 to S-24 | S-50a to S-55, S-61, S-62 | Opus for the words; Sonnet for the templates | no | 9 landing pages (`/`, `/course/`, `/place/`, `/script/`, `/topic/`, `/person/`, `/gate/`, … |
| S-64 | [The pages about the museum](S-64-pages-about-the-museum.md) | S-06; S-08; S-09; S-60 for the credits of the maps | every other order of group B | Opus; the reader Sonnet | yes | 8 pages, counted from section 2.24 of the information architecture: `/about/` and seven below … |
| S-65 | [The lines of the fourteen governorates](S-65-the-lines-of-the-governorates.md) | S-02; S-05; S-09 | every other order of group B | Opus; the reader Sonnet | yes | 224 entries: 14 governorates by 16 ages |
| S-70 | [Every screen and every reader](S-70-every-screen-and-every-reader.md) | all of group B | nothing: it reads and repairs the whole site | Sonnet; Opus for what a screen reader hears | no | 378 looks: 27 pages, 7 screens, 2 themes |
| S-71 | [Ready to open](S-71-ready-to-open.md) | S-70 | nothing | Sonnet; the reader Opus | yes | 8 journeys, 7 workflows, the launch checks |
| S-72 | [After the founder's first deploy](S-72-after-the-first-deploy.md) | S-71; the founder's first deploy to production | S-81 | Sonnet | no | one deploy; a second one of at most 50 changed files |
| S-80 | [The final import](S-80-final-import.md) | S-09; S-65; `HARVEST-STATUS.md` gives Syria as FINAL | S-70 to S-72 wait for it when it starts first; else nothing | Sonnet; Opus for the looks and the reader | yes | the difference between the count of that day and the counts in the pull requests of S-02 to … |
| S-81 | [A second language, proved on ten pages](S-81-second-language.md) | S-63; question 1 of the README | S-72; S-80 | Opus; the reader Sonnet, and a person who speaks the language if the founder names one | yes | 10 pages and the strings of `site/strings/en.json` (counted with `grep -c '": "' … |

## What can run at the same time

- **First S-01, then S-02, each alone.** S-02 also makes the outline of the country, `schema/geo/units-1.json`, which S-03 and S-08 read. After it **S-08** and **S-07** may run
  beside S-03 to S-06.
- **S-03, S-04, S-05 and S-06 run one after the other,** because each reads the records of the one before. They and S-07 and S-08 all write
  `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json`: whoever merges second runs the import again on the new `main`.
- **S-09a needs S-01 alone and runs beside all the others of group A.** It searches and touches no record. The orders with framed pages (S-30a to S-30c, S-50a to S-55) wait for its table.
- **S-09 stands alone** but for S-09a. Nobody writes an account before it is merged.

  **The framed pages today,** counted from the tables of the orders by `python3 -I docs/work-orders/proof.py sources`: **51 pages; 18 have every needed account in hand; 8 have one gap; 25 would wait.** “In hand” is only what can be opened. The number is a
  warning and no decision: S-09a searches first, and then the order of the page.

- **After S-09 the orders of ages, lands, communities, scripts, crafts and frames may run beside each other.** Each touches only its own texts.
  Some files are shared: “Files that several orders write” names them and says who waits. Merge `main` before the pull request.
- **S-30a, S-30b and S-30c run one after the other:** all three write `ingest/selected/communities.json`. S-53 follows them.
- **Good first orders of group B:** S-17 (the slice is its base), S-20 and S-21 (the most records), S-30a (the Ismaili page is the example of kind D), S-51 (its words
  stand on the south and on every map), S-31.
- **Best after others:** S-19 after S-54b; S-19d after S-50a; S-19e after S-50a and S-51; S-19f after S-50b, S-50c, S-51 and S-52; the page on the Druze of the Golan in S-30c after S-51;
  S-40a to S-40c after S-40; S-63 after all ages and lands; S-64 after S-60; S-65 as late as it can, because every record that comes after it can turn a “none” into a line.
- **S-70, S-71 and S-72 stand at the end, one after the other.** S-80 runs when the harvest is FINAL and S-65 is merged, but not while S-70 or S-71 is open; its
  last step, `check:launch`, waits for every order that fills a floor (the table in S-71).
- **The machine is shared:** one full build or one import at a time on it. Writing and reading can go on beside.

## Open for the founder

Three questions. The founder's decisions of 26 December 2026 (E25 in the engine) are not asked again; the seven sentences of section 4 of the frames, an office
that the engine gives without a name, and the words for Hama in 1982 are among them. Until an answer is there, the stricter reading holds, as each row says.

| No. | Question | Answers to choose from | Waits | Until the answer |
|---|---|---|---|---|
| 1 | Which language comes first after English? The concept names none. | (a) Arabic: the lead's advice. (b) Kurdish (Kurmanji) or Armenian. (c) None before the museum has been open for some months. | S-81 | English alone; every name in its own tongues. |
| 2 | May somebody write to institutions in the founder's name? The ground work names these cases: Yale, the Syrian Heritage Archive Project, Manar al-Athar, Ifpo, the Directorate-General of Antiquities and Museums, Harvard Dataverse and UNOSAT, for permission; two resolutions of the UN Security Council that the harvest holds back until their terms are clear; two files of the Ingholt archive above 2 GB. | (a) The founder writes to those that they choose. (b) A letter is drafted for each, and the founder sends it. (c) Nobody writes. | nothing | Links only. Nobody writes to anybody. |
| 3 | From which source are two lines drawn: the lines at the Golan (the armistice line of 1949, the line of 1967, the area of separation of 1974), and the boundary of the Sanjak of Alexandretta before 1939? The harvest has no UN geodata with clear terms, and no measured boundary of the Sanjak. | (a) From the UN's own geodata, after its terms are cleared in writing, and from a scanned map of the Mandate that is free. (b) From the public-domain data of the United States Department of State, compared with the UN's map. (c) No line, for good: the note alone. | S-60 and S-51, for the lines only | No line is drawn. “The note on the Golan” stands on every map. |

**Settled on 26 December 2026 by the lead, and written into the orders:** the order of the accounts for the kinds D, E, F and G, as the rows of the frames now have it (decision E28);
1915 has on every museum's page the labels `Academic consensus`, `Official position of Turkey`, `The Armenian community's own account` and, where it is told, `The Syriac community's own account`, in this order (S-50a);
“The war in Syria since 2011” is the example page of kind C (S-52), the Ismailis are that of kind D (S-30a); the gates are chosen by count (S-40); a people with a published source of
its own gets a label (S-53); this museum leaves nobody out by a word of a description (S-01); no page has notes in its margin and no age has a seal.

## Passages that several orders share

An order points to a passage by its heading. The passage then belongs to the order, word for word.

### How a website is opened

The founder decided on 27 December 2026 that every website is opened in Chrome on their Mac, single pages and large collections alike.

- **In Chrome, with the browser tools.** No API of a website, no `curl`, no `wget`, no script that asks a website for pages, and no header of our own: Chrome sends its own.
- **`https://<host>/robots.txt` first,** in Chrome too, and written down with its day. **It no longer closes a site to a visit in Chrome:** the founder decided on 27 December 2026, in this project's own chat, that sites whose `robots.txt` turns AI readers or programs away may be visited in Chrome on their Mac, and files downloaded from them, under their authority. It still binds every script and program, without exception. Where an order says that a host is "closed to us" because of its `robots.txt` or names `schema/closed-sites.json`, this line goes before it. Go gently there: one page at a time, only the pages that a named account needs, never a whole collection.
- **No login, no paywall, no bot check, no CAPTCHA.** Where one appears, or the site refuses the page (403), the page is closed to us, and no other way in is tried: write it down and go on. The licence of a file still decides whether it is published or only cited.
- **An AI is never denied.** If a site or a person asks whether an AI is at work, the answer is yes.
- **Tabs of your own,** closed when you are done. One session at a time works in the browser: ask for it by the mailbox. Never sign out, never change an account.
- **A download goes through Chrome too,** books included: the founder agreed to it on 27 December 2026. Only a work that is free to download and that its licence or its age lets us keep; no pirate copy; nothing that the manifests, the catalogue or the queues of the ground work already hold. The file goes from the download folder to `MUSEUM_OWN_RAW`, with its line in the manifest.
- **A scan without a text layer is read with Apple Vision** on the Mac, with `country-museums/tools/ocr_book.py`, one book at a time. The ground work reads its books on the same Mac: ask it by the mailbox before you start.
- **A large collection is the ground work's.** Its own downloads go on by script (the founder, 27 December 2026: "Keep downloads running"). Ask it by the mailbox for what is missing, write the request into `QUESTIONS.md`, and go on with what the harvest already holds.

This passage stands above every other line of these orders that speaks of opening a page.

### The engine

```sh
npm run engine
```

It fetches the version of the engine that `museum.json` names, into `.engine`, which git ignores. If it stops, stop and tell. The pin in `museum.json` (`engine.ref`, `engine.sha`) is
moved by the lead for all museums together: no order changes it. `museum <command>` in an order means `node .engine/bin/museum.ts <command>`; `node .engine/bin/museum.ts --help`
lists the commands.

### Work folders

Every command that imports needs these. `<id>` is the order's id in small letters, for example `s-02`.

```sh
export MUSEUM_WORK=/Volumes/country-build/work/<id>/syria
export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
export MUSEUM_OWN_RAW=/Volumes/country-build/work/syria/own
export MUSEUM_PRIVATE=/Volumes/LaCie/country-museums/private
export PLAYWRIGHT_SKIP_BROWSER_GC=1
mkdir -p "$MUSEUM_WORK"
```

- `MUSEUM_RAW` is read only. Nothing is ever written, moved or deleted there.
- `MUSEUM_OWN_RAW` holds the 71 files that the slice opened. The museum has no `ingest/own-manifest.jsonl` yet: S-01 writes it.
- `MUSEUM_PRIVATE` is read by the engine's tools alone. Never open, print or copy a file of it.

### Count the harvest

The later line of a path wins. The command prints number, source, kind and licence class, and then the sum.

```sh
timeout 110 python3 -I -c '
import json,glob,os,collections,sys
last={}
for f in sorted(glob.glob(sys.argv[1]+"/manifests/harvest_manifest*.jsonl")):
    if os.path.basename(f).startswith("._"): continue
    for l in open(f,encoding="utf-8"):
        if l.strip():
            d=json.loads(l); last[d.get("local_path")]=d
c=collections.Counter((d.get("source"),d.get("kind"),d.get("license_class")) for d in last.values())
for k,n in sorted(c.items(),key=lambda x:str(x[0])): print(n,*k,sep="\t")
print(len(last),"paths")' /Volumes/LaCie/syria-museum-raw
```

Counted on 27 December 2026 at 00:58 UTC, in 55 manifest files, while the harvest was growing: **18,572 paths.** It is a snapshot: count again.

| `source` | Paths | What |
|---|---|---|
| `openarabicpe` | 7,538 | `dataset-file`, `cc-by-sa`: Arabic journals of the late Ottoman time |
| `met` | 2,653 | 1,326 `image`, 1,327 `metadata`, all `cc0` |
| `aco` (Arabic Collections Online) | 1,189 | 400 `book-pdf`, 389 `marcxml`, 400 `metadata`, all `pd` |
| `wikisource`, `wikisource-ar` | 1,032 | 510 `html` and 510 `wikitext`, `cc-by-sa`; 12 `file`, `official` |
| `frus`, `historyatstate` | 778 | documents of the United States Department of State, `cc0` |
| `syriaca` | 679 | `dataset-file`, `cc-by` |
| `iiif` | 629 | 628 `page-image`, 1 `metadata`, all `pd` |
| `princeton` | 489 | 239 `image`, 239 `metadata`, `pd`; 11 `read-only` |
| `rijksmuseum` | 444 | `metadata`, `cc0` |
| `usgs` | 389 | 387 `pd`, 2 `us-gov` |
| `berlin-muenzkabinett` | 316 | 158 `image`, `pdm`; 158 `metadata`, `cc-by-sa` |
| `edh` (Heidelberg's inscriptions) | 300 | 294 `epidoc-xml`, 5 `dataset-file`, 1 `metadata`, all `cc-by-sa` |
| `cleveland` | 275 | 135 `image`, 140 `metadata`, all `cc0` |
| `nasa` | 203 | 41 `image`, 80 `caption`, 82 `image-metadata`, all `us-gov` |
| `aic` (Chicago) | 183 | `metadata`, `cc0` |
| `wellcome` | 167 | 47 `image` `pdm`, 35 `image` `cc-by`, 85 `metadata` `cc0` |
| `zenodo` | 147 | 145 `cc-by`, 2 `cc-by-sa`: read the line of each file |
| `gertrude-bell` | 131 | 65 `image`, 66 `metadata`, all `cc-by-sa` |
| `mia` (Minneapolis) | 117 | `metadata`, `cc0` |
| `pcl-maps` | 101 | 22 `pd`, 79 `us-gov` |
| `hdx` | 99 | 85 under open terms (`cc-by`, `cc-by-sa`, `cc0`), 12 `odbl`, and 2 `withdrawn`, which are not used |
| `sefaria` | 78 | 39 `text`, `cc-by-sa`; 39 `metadata`, `cc0` |
| `wikidata` | 77 | 68 `entities`, 7 `entities-extra`, 2 `labels`, all `cc0` |
| articles: `pmc`, `mdpi`, `plos`, `acl-anthology`, `periodica-polytechnica` | 86 | `pmc` has 25 articles in three forms; all `cc-by` |
| `copernicus-dem`, `copernicus-dem-glo30` | 79 | heights, `copernicus` |
| `ads`, `figshare`, `mendeley`, `opencontext`, `penn-museum` | 82 | `cc-by`; 2 files of `figshare` are `read-only` |
| `cldf-wals`, `cldf-grambank`, `cldf-phoible`, `cldf-glottolog`, `cldf-asjp` | 48 | languages: `cc-by`, and `cc-by-sa` for `phoible` |
| `walters`, `nga`, `smithsonian` | 71 | `cc0`; 9 `image` of `nga` |
| `github`, `google-fonts`, `unicode` | 76 | `cc-by-sa`; `ofl`; `unicode` |
| `oracc`, `cdli` | 16 | cuneiform texts: `oracc` `cc0`; 3 of the 4 files of `cdli` are `read-only` |
| `pleiades`, `periodo`, `awmc`, `itiner-e`, `al-thurayya`, `geoboundaries`, `natural-earth` | 20 | places, periods, roads, boundaries; `awmc` and one of `geoboundaries` are `odbl` |
| `esa`, `esa-worldcover`, `noaa-ghcn`, `open-syria` | 50 | pictures from space `cc-by-sa`, land cover `cc-by`, weather `us-gov`, lists `cc0` |
| `ground-work-index` | 16 | 15 `cc0`, 1 `odbl` |
| `un-digital-library`, `un-treaties`, `unstats`, `constitutionnet`, `constituteproject`, `wipo-lex`, `world-bank`, `openfootball` | 14 | read each line: 6 are `read-only`, 1 is `nc-nd` |

No line yet for Wikimedia Commons, or for any scanned book of archive.org.

**The extract of OpenStreetMap is whole** and lies beside the harvest, not in it: `/Volumes/LaCie/country-museums/osm/extracts/syria.osm.pbf`, 233,893,940 bytes, sha256
`22393937025af68989e10b78b6390847f8439448847123ee0f97bf98ce0dd581`, cut from the planet file of 21 December 2026, under the Open Database License 1.0 (`odbl`). `SHA256SUMS` stands beside it. S-60 alone reads it.

### Read the state first

```sh
grep -n -i syria /Volumes/LaCie/country-museums/HARVEST-STATUS.md
```

On 26 December 2026 the row said **GROWING**. An order of group A runs when the row says GROWING, FINAL or HANDED OVER.
Write the state, the day and the count of paths at the head of the pull request. When a source that the order names has
no line yet, import what is there, list the source under "Not here yet" in the pull request, and send the request of the
order to `ground-work`. The rest comes with S-80.

### A book that is queued

`scripts/countries/syria-books.json` lists 260 books of archive.org, and `sources-raw/syria-books-curation-notes.md` says what each gives. On 26 December 2026
none of them was in the harvest; the 400 volumes of `aco` were. A number such as `b22017355` or `syriecentralearc01vogu` is the item's name at archive.org. A number with `_aco` in it
is a volume of `aco` and is in the harvest. So:

1. Look first whether the book has come: `grep -l <number> "$MUSEUM_RAW"/manifests/*.jsonl`.
2. If not, **read the single pages that the text needs** at `https://archive.org/details/<number>`, after `https://archive.org/robots.txt`, and cite
   them by their printed page. The page that was opened gets its line in `ingest/own-manifest.jsonl` and its file in `MUSEUM_OWN_RAW`, as
   “Records by hand” says. Never fetch a whole book.
3. A **whole** book, for a table, an index or many pages, is asked of `ground-work` (“Ask the ground work”).
4. **No order waits for one book alone.** A sentence that only that book carries is left out, and the pull request names it.

The order in which S-01 asks for them, the books that most orders open first:

| Order | Books, by their number |
|---|---|
| 1. Travellers and measured buildings | `b22017355` (Burckhardt), `fiveyearsindamas01port`, `fiveyearsindamas02port`, `syriadesertsownw00belluoft`, `naturalhistoryof01russ`, `naturalhistoryof02russ`, `syriecentralearc01vogu`, `syriecentralearc02vogu`, `publicationsdivi01prinuoft`, `voyagearchologi00maclgoog`, `archaologischere01sarr` |
| 2. The east and its digs | `palmyrenatopogra00musi`, `middleeuphratest00musi_0`, `dertellhalafundd0010oppe`, `excavationsatdur01yale`, `textbookofnorths00cookuoft`, `semiticinscripti00littuoft` |
| 3. Chronicles and lives | `in.ernet.dli.2015.323690` (Ibn al-Qalanisi), `arabsyriangentle00usma`, `voyagestextearab01ibnb`, `recueildeshistor01acad`, `chroniquedemiche01mich`, `travelsmacarius01pauluoft`, `sefernamehrelati01nasiuoft`, `lasyrielpoquedes0000gaud`, `dasarabischerei00wellgoog` |
| 4. The Mandate | `rapportsurlasitu01fran`, `rapportsurlasitu02fran`, `levolutionpoliti00rabb`, `lemandatfranai00catr` |
| 5. The others | in the order of `syria-books.json` |

### What the orders need and the harvest lacks

On 27 December 2026 none of these was in the harvest. S-01 sends the list to `ground-work` as one request. An order looks first whether its row has come. Until then
its sentences rest on what is there; “A framed page”, step 4, says what becomes of an account without a source of its holder.

| What | Orders |
|---|---|
| Typefaces, each with its licence file: Noto Serif Hebrew, Noto Serif Armenian, and Noto Sans Old North Arabian for Safaitic | S-31. Until then these three pages give the signs in words and Latin letters |
| Pictures of Wikimedia Commons, by `schema/commons-places.json` | S-06 |
| The 260 scanned books, in the order of “A book that is queued” | all of group B |
| Papers of the United Nations, which the founder saves by hand (“A paper of the United Nations”): the Commission of Inquiry on Syria, A/HRC/20/CRP.1, A/HRC/21/50, A/HRC/34/64, A/HRC/58/66; on the coast in 2025 A/HRC/59/CRP.4; on Suwayda in 2025 A/HRC/61/CRP.7; and A/HRC/61/62 | S-52, S-50c |
| The UN human rights office on civilian deaths, A/HRC/50/68 (by hand too); the findings of the Organisation for the Prohibition of Chemical Weapons, by document | S-52, S-19f |
| League of Nations: Collection of Texts concerning the Sanjak of Alexandretta, Geneva, 21 June 1937; Official Journal, July and August 1939, pages 356 to 360; Permanent Mandates Commission, Minutes of the Eighth (Extraordinary) Session, Rome 1926, C.174.M.65.1926.VI; France's report to the League for 1925 | S-51, S-50a |
| Letters of states to the Security Council, by hand: S/2015/789, S/2015/792, S/2015/563, S/2014/695, and Israel's letter of 9 December 2024 | S-52 |
| Dated statements of Syria that were not found: on the revolt of 1925, on the Sanjak in 1937 to 1939, on Hama in 1982 and today, of the Directorate-General on Aleppo, Palmyra and finds abroad | S-50a to S-50c, S-51, S-55 |
| **The books and papers of the tables “Each account has its document”** that say “has to come”. S-09a searches for an open text of the same account first | S-30a to S-30c, S-50a to S-55 |
| Decree 93 of 1962 and Decree 49 of 2011, in the official text; open studies on the census of 1962 | S-50b |
| Hama in 1982: open academic studies, and the reports of human rights bodies of 1983 and 2006 | S-50b |
| An open study on the famine of 1915 to 1918; the consular reports of 1860 | S-50a |
| By hand: S/11302/Add.1 with its map, S/RES/497 (1981), the last resolution of the General Assembly on “the occupied Syrian Golan”, one report of the UN force on the Golan | S-51, S-60 |
| UNESCO's damage reports and the decisions of the World Heritage Committee (by hand) | S-50c |
| Published sources of the communities' own: Alawite, Druze, Ismaili (papers of the Institute of Ismaili Studies), Twelver Shi'i, Syriac, Armenian, Maronite, Jewish, Kurdish, Yazidi, Turkmen, Circassian, Palestinian, the Druze of the Golan; also Bedouin, Chechen, Dom, and the Greek-speakers of al-Hamidiyah | S-30a to S-30c, S-53, S-50a to S-52 |
| Al-Baladhuri in Hitti's English of 1916, `originsofislamic01albauoft`: it is in the queue of the ground work; Nasr ibn Muzahim on Siffin; Ibn 'Asakir on the merits of Damascus; al-Harawi's guide to places of pilgrimage; the memoir of Mikhail Mishaqa in a free text | S-19, S-54a, S-54b, S-50a |
| An open study on the building that became the Umayyad Mosque, and on the relics shown there | S-54a, S-19 |
| The Mandate's orders on antiquities, No. 207 of 1926 and No. 166 of 1933, and Decree 222 of 1963, in the official texts; statements of the National Museums of Damascus and Aleppo and of the Directorate-General on finds abroad | S-55 |
| A measured boundary of the Sanjak of Alexandretta before 1939 | S-51, S-60 (question 3) |

### A paper of the United Nations

`documents.un.org`, `un.org`, `undocs.org` and `whc.unesco.org` are closed to our programs. No order opens them, and nobody looks for a way around it. The founder saves the papers by hand,
from a list that the ground-work session keeps. So:

1. Look whether the paper has come: `grep -l "<document number>" "$MUSEUM_RAW"/manifests/*.jsonl`. The harvest has five already, for reading and citing only, below
   `$MUSEUM_RAW/sources-raw/read-only/un/`.
2. If not, ask for it **by its document number** (“Ask the ground work”), and go on. **No order waits for such a paper.**
3. **Another open source may carry the finding,** when it prints it and names the paper: a study, a page of Wikisource, a paper of a state. The page then names both: “The Commission of
   Inquiry, in A/HRC/21/50, as <the source> prints it”. The account under `Finding of …` may rest on such a source. A newspaper's summary of a paper is none.
4. Without both, the label `Finding of …` stays out of the page and out of its row in `frames` (this is no gap in the sense of “A framed page”, step 4), no number of that paper is printed, and the closing part of the page names the gap:
   “This museum has not read <document number>, <what it is>. It is a paper of the United Nations.” The order says what the page tells without it.
5. When the paper comes, the page is opened again: its account is written, and two readers read the whole page (S-80, step 7).

### Where an open source is looked for

S-09a goes this way for every framed page, and each framed order after it for what is still missing. The places, in this order:

1. The harvest and `own/`: `grep -il <word> "$MUSEUM_RAW"/manifests/*.jsonl`, `ls "$MUSEUM_OWN_RAW"`.
2. **Open studies:** OpenEdition (`journals.openedition.org`, `books.openedition.org`), DOAJ, OAPEN, DOAB, the repositories and theses of universities, and the open issues of a journal. Search the subject in English, French, German and Arabic.
3. The community's own associations, churches, mosques, foundations, archives and newspapers, in its own language too.
4. Ministries, the state's news agency, the official journals and the debates of parliaments.
5. Wikisource and the Internet Archive, for texts out of copyright alone (“A book that is queued”).

The rules, for each of them:

- **`robots.txt` first,** in a command of its own; look at the answer; the page comes in a later command, and with a pause between two pages. “A text and its citations” says when a host is closed: then its address is a link, and nothing is taken from it.
- No login, no form, no way around a bot check or a pay wall, no mirror of a book in copyright. The hosts of `schema/closed-sites.json` stay closed.
- **What was found on 26 December 2026:** OpenEdition, OAPEN, the Institute of Ismaili Studies, Human Rights Watch and `environmentandsociety.org` let us in; of these OAPEN asks for ten seconds between two pages, and so does the last. **Persée** closes to
  every program but some search engines, and **HAL** names ClaudeBot: both are closed to us, and the same article often stands on OpenEdition or on the journal's own site. **eScholarship** answered even for its `robots.txt` with an empty page of the code 202, as a bot check does: it is closed too. The
  Statelessness and Citizenship Review asks for sixty seconds between two pages. Read each file again: it can change.
- **A page that is read is saved** to `MUSEUM_OWN_RAW`, with its line in `ingest/own-manifest.jsonl`, only when it is out of copyright or its licence is CC0, CC BY or CC BY-SA. Everything else, NC and ND among it, is read and cited: the address, the
  day and the place in the text are noted, and no copy is kept.
- A summary by a search engine or by another program is no reading. Whoever writes a row has opened the text and stands at the place.
- A source whose title or address the hard block catches is not cited, and it is not written down anywhere.

### The shared subjects

The engine's `registry/subjects.json` says which museum tells a subject that several museums share. `check:launch` asks this museum for every record of this table. The id is exact. **No order makes a
record for the same subject under another id,** and an item of the data that is the same subject joins this record. A record with `own` is short: its name, one sentence, and what binds it to this land.

| Record | Home | Made by | `own` |
|---|---|---|---|
| `event/campaign-of-alexander-the-great` | none: each museum tells its part | S-04 | no key |
| `person/alexander-the-great` | none: each museum tells its part | S-04 | no key |
| `route/damascus-pilgrim-road` | this museum | S-07 | no key |
| `route/frankincense-route` | the museum of Yemen | S-07 | `"own":"yemen"` |
| `route/silk-roads` | none: each museum tells its part | S-07 | no key |
| `state/abbasid-caliphate` | the museum of Iraq | S-04 | `"own":"iraq"` |
| `state/achaemenid-empire` | none: each museum tells its part | S-04 | no key |
| `state/akkad` | the museum of Iraq | S-04 | `"own":"iraq"` |
| `state/anatolian-beyliks` | the museum of Turkey | S-04 | `"own":"turkey"` |
| `state/aram-damascus` | this museum | S-04 | no key |
| `state/aramaean-kingdoms` | this museum | S-04 | no key |
| `state/assyria` | the museum of Iraq | S-04 | `"own":"iraq"` |
| `state/ayyubids` | the museum of Egypt | S-04 | `"own":"egypt"` |
| `state/babylon` | the museum of Iraq | S-04 | `"own":"iraq"` |
| `state/byzantine-empire` | the museum of Turkey | S-04 | `"own":"turkey"` |
| `state/ebla` | this museum | S-04 | no key |
| `state/fatimid-caliphate` | the museum of Egypt | S-04 | `"own":"egypt"` |
| `state/french-mandate-for-syria` | this museum | S-04 | no key |
| `state/ghassanids` | this museum | S-04 | no key |
| `state/great-seljuks` | none: each museum tells its part | S-04 | no key |
| `state/hamdanids` | this museum | S-04 | no key |
| `state/hittite-kingdom` | the museum of Turkey | S-04 | `"own":"turkey"` |
| `state/ilkhanate` | none: each museum tells its part | S-04 | no key |
| `state/jalayirids` | none: each museum tells its part | S-04 | no key |
| `state/mamluk-sultanate` | the museum of Egypt | S-04 | `"own":"egypt"` |
| `state/mari` | this museum | S-04 | no key |
| `state/mitanni` | this museum | S-04 | no key |
| `state/muhammad-ali-dynasty` | the museum of Egypt | S-04 | `"own":"egypt"` |
| `state/ottoman-empire` | the museum of Turkey | S-04 | `"own":"turkey"` |
| `state/palmyra` | this museum | the slice | no key |
| `state/parthian-empire` | the museum of Iraq | S-04 | `"own":"iraq"` |
| `state/rashidun-caliphate` | islam.museum | S-04 | `"own":"im"` |
| `state/roman-empire` | none: each museum tells its part | S-04 | no key |
| `state/safavids` | none: each museum tells its part | S-04 | no key |
| `state/sasanian-empire` | the museum of Iraq | S-04 | `"own":"iraq"` |
| `state/seleucid-empire` | the museum of Turkey | S-04 | `"own":"turkey"` |
| `state/seljuks-of-rum` | the museum of Turkey | S-04 | `"own":"turkey"` |
| `state/sumer` | the museum of Iraq | S-04 | `"own":"iraq"` |
| `state/timurids` | none: each museum tells its part | S-04 | no key |
| `state/ugarit` | this museum | S-04 | no key |
| `state/umayyad-caliphate` | this museum | S-04 | no key |
| `state/ur` | the museum of Iraq | S-04 | `"own":"iraq"` |
| `state/yamhad` | this museum | S-04 | no key |
| `state/zengids` | this museum | S-04 | no key |
| `topic/anatolian-hieroglyphs` | the museum of Turkey | S-31 | `"own":"turkey"` |
| `topic/arabic-script` | islam.museum | S-31 | `"own":"im"` |
| `topic/aramaic-alphabet` | this museum | S-31 | no key |
| `topic/carian` | the museum of Turkey | S-31 | `"own":"turkey"` |
| `topic/cuneiform` | the museum of Iraq | S-31 | `"own":"iraq"` |
| `topic/lycian` | the museum of Turkey | S-31 | `"own":"turkey"` |
| `topic/lydian` | the museum of Turkey | S-31 | `"own":"turkey"` |
| `topic/phoenician-alphabet` | this museum | S-31 | no key |
| `topic/syriac` | the museum of Turkey | S-31 | `"own":"turkey"` |
| `topic/ugaritic-alphabet` | this museum | S-31 | no key |

### Ask the ground work

One message for one order, with everything that it lacks, by the script of the mailbox:

```sh
python3 /Volumes/LaCie/country-museums/messages/mail.py send eight-countries ground-work "Syria, <id>: <what>" < request.md
```

The message names the exact file, set or item, why the museum needs it, and the order that waits. Nobody waits for the
answer: finish the order without the material, or take the next one. Never start, stop or edit a job of the ground work.

### Run an import

1. `node .engine/bin/museum.ts private:check --on <today>`. If a list is missing, stop: an import without the lists does not run.
2. Write the settings file of the order, and add its step to `ingest/order.json` at the place that the order names.
3. `node .engine/bin/museum.ts ingest --plan --blocked-report "$MUSEUM_WORK/blocked.json"`. Compare the plan with the
   numbers of the order. A plan writes no record.
4. The same command without `--plan`, with `--on <today, as 2027-01-05>`.
5. Read every new file in `ingest/reports/`. No report in the repository holds a caught name; `blocked.json` stays in the
   work folder and is never copied, quoted or committed.
6. Run the same import again. It must change no file (`git status --short` prints the same list).
7. `node .engine/bin/museum.ts flags:lock`, and commit `schema/flags.lock.json`.
8. The command of step 1 once more, and only then `npm run check`: after any change in `content/`, `data/` or `schema/` the check `private-lists` fails until the mark is new.
   Commit `ingest/reports/private-lists.json`. The report gives **one number** for all private lists together, and never an id or a name.
9. **Rows of `schema/former.json` are written now and not before:** the import writes its own rows. Run `node .engine/tools/ingest/former.ts`, look which rows are there, add
   those that the order names and that are missing, and run `node .engine/bin/museum.ts check addresses`.

### A repair of a record

A record under `data/` is never changed by hand. A wrong land, age, name or date is repaired where its importer reads it:

| The record comes from | The row stands in |
|---|---|
| `ingest/places` | `keep`, `leave_out` or `contested` of `ingest/places.json` |
| `ingest/wikidata` | `keep`, `leave_out` or `contested` of `ingest/wikidata.json` |
| an importer of objects | `places`, `home` or `elsewhere` of `ingest/objects.json` |
| a list by hand (`ingest/selected-…`) | that list in `ingest/selected/` |
| any of them, for one label, name, date or relation that a book or a page proves | `schema/record-fixes.json`, with its evidence (the keys stand in the engine's `tools/ingest/lib/fixes.ts`) |

**No person ever stands in `leave_out`:** the repository would show who was left out. When a person must go, the id goes to the lead in your closing message, and the pull request gives a number.

`prov.by` of the record names its importer. Then run the import as “Run an import” says, and commit the settings and the changed records together: these are the
only lines of `data/` that an order of group B changes, with the records of its new sources (“A text and its citations”). More than ten repairs of one kind are one fault of a setting: write it as one row for `museum` into
`docs/work-orders/QUESTIONS.md` instead.

### Files that several orders write

The engine's `docs/work-orders/README.md` gets a part with this name; it binds. In this museum these files are shared:

| File | Orders | Rule |
|---|---|---|
| `ingest/order.json`, `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json` | S-01, S-02 to S-09, S-30a to S-32, S-50a to S-55, S-65, S-80, and an order that repairs a record | the later one merges `main`, keeps every step, and runs the import and `flags:lock` again; the last three files are never merged by hand |
| `docs/work-orders/accounts-found.md` | S-09a writes it; S-30a to S-30c and S-50a to S-55 read it | a later order that finds an account adds its row at the end of the first table, and changes no other row |
| `ingest/own-manifest.jsonl` | S-01, S-09a, and every order that opens a page outside the harvest | add your lines at the end, one for each file; change no other line. Two orders that opened the same page keep one line: the first that was merged |
| `schema/former.json` | S-01, S-05, S-08, S-80 | add rows **after** the import, which writes its own; no row is ever taken out |
| `ingest/maps.json`, `schema/geo/units-1.json` | S-02, then S-60 | S-02 writes the frame, `units` and `pairs` and makes the outline; S-60 adds the other keys and changes none of these three. `site/map-styles.json` is final: no order writes it |
| `ingest/selected/shared.json`, `ingest/selected/routes.json`, `ingest/selected/scripts.json` | S-04; S-07; S-31 | the shared subjects: each record stands in one list alone |
| `schema/sources.json`, `data/source/`, `ingest/stamps.json`, `ingest/state.json` | S-01, then every order that cites a source without a record, those of the ages and lands among them | add complete rows, change no other row; of two rows for one source the first that was merged stays. After `main` is merged in, `node .engine/bin/museum.ts ingest base --on <today>` runs again and settles the other three; none of them is merged by hand |
| `schema/own-voice.json` | S-04, then every order that needs a settled name | add rows, sorted by name; merged row by row (“Settled names that hold a refused word”) |
| `site/promises.json` | S-60 (`atlas`, `search`, `about`); S-63 (`families`); then any order that adds or takes away a page family or a file that a page reads | change your own line alone; `node .engine/tools/deploy/smoke.mjs --files-only` after a build passes |
| `ingest/reports/private-lists.json` | every order that changes `content/`, `data/`, `schema/`, `ingest/` or `site/` | never merged by hand: after `main` is merged in, `private:check --on <today>` runs again and the file is committed |
| `ingest/frames.json` | S-30a to S-30c, S-50a to S-52, S-54a to S-55 | add rows, change no other row; then the import |
| `schema/holders.json` | S-01, then an order that brings a holder | add complete rows, change no other row |
| `ingest/selected/communities.json`, `data/group/` | S-30a, S-30b, S-30c | one after the other, in this order |
| `ingest/places.json`, `ingest/wikidata.json`, `schema/record-fixes.json` | S-02, S-04, S-05, S-09, then any repair | add rows, change no other row |
| `schema/first-rank.json`, `schema/picture-links.json` | S-01, S-04, S-06 | one after the other |
| `ingest/objects.json` | S-05, S-32 | one after the other |
| `schema/perspectives.json`, `content/reviews/pages.json` | S-17, S-30a to S-31, S-50a to S-55 | add rows, change no other row |
| `schema/admin.json`, `schema/areas.json` | S-02 alone writes `item`, `record` and the district of Tadmur; S-01, S-09 and S-65 read it | S-65 waits for it |
| `site/templates/record.ts` | S-17, S-31, S-50b, S-51, S-52, S-54b, S-55 | `CARDS`: add your own lines, one for each record; a record carries one card. S-31 changes the page of a script and nothing in `CARDS` |
| `site/templates/lists.ts`, `site/templates/landings.ts`, `site/templates/tools.ts` | S-01, S-31, S-60, S-63, S-64 | the later one merges `main` and looks at the pages of the earlier one again |
| `site/addresses.lock` | every order that makes a page | never merged by hand: merge `main`, build, `addresses:lock` |
| `site/strings/en.json` | S-01, S-60, S-63, S-64, S-70 | add lines |
| `ingest/alt.json`, `schema/closed-sites.json` | S-06, S-40a to S-40c; an order that finds a closed host | add rows, change no other row |
| `docs/work-orders/STATE.md`, `docs/work-orders/QUESTIONS.md` | every order | its own line or row |

### The proofs that no command of the engine gives

`docs/work-orders/proof.py` stands beside this file, and `waiting.mjs`, which lists the pictures that wait for a look. Both read and change nothing. `proof.py` ends with 1 when something is
missing or outside its limits. Run them from the root of the museum:

```sh
python3 -I docs/work-orders/proof.py            # prints the list of its commands
python3 -I docs/work-orders/proof.py words 120-300 content/en/place/palmyra.md
node docs/work-orders/waiting.mjs met            # the pictures of one source
```

- **Every length in these orders is counted by `proof.py words`:** without the head, the headings, the lines that begin with `::`, and the
  citations. `wc -w` counts all of these and is not used.
- **A source** in `proof.py cited` is one record of `data/source/`: ten articles of one encyclopedia are one source.
- **A table that “Done when” names** stands in `docs/work-orders/proof/`, in the file that the row names, not in the pull request. Its last column holds the answer, and
  an empty last cell is an open row. Such a table names records by id. It holds no name of a private list and no name that `check safety` refuses.
- **Nobody can read in this repository who was left out.** No table, question, report, proof or pull request names a person without a record, and none describes one, gives a number of an item, a
  label or a reason. The engine leaves out whom it must; what is told is one number. States, places, monuments and works that are missing may be named, with the reason.

### The look at a picture

- One rule decides for each picture: the engine's `tools/safety/pictures/rule.ts`. It passes a picture, refuses it or lets it wait.
- A picture that waits is not shown. It gets a look by a reader **who did not import it**, and by two readers where the
  rule asks for two.
- The look is written into `content/reviews/media.json`: the picture's id, `reader`, `date`, the answer (one of the
  rule's closed list, for example `no-people`, `people-alive-and-free`, `remains-before-1900`, `refuse`), `saw` (the hash
  of the file that was looked at), and in at least 30 letters and five words what the picture shows; then `second`.
- After the looks: import again, `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `flags:lock`.
- Refused in this museum, always: a figure of a prophet or a Companion in the art of any tradition, the paintings of the synagogue and of the Christian building of Dura-Europos included; a
  photograph of the dead, the wounded or the detained; a picture that comes from a place of detention; a ruined building as decoration; weapons, parades and flags of a side in the war as
  decoration; a photograph of human remains, a mummy or an opened grave until a reviewer has marked it.

### Settled names that hold a refused word

The engine refuses sixteen words in the museum's own voice (its `schema/own-voice.json`), also in the label of a record: “liberation”, “occupation”, “conquest”, “revolution”, “invasion” and others.

1. **An official name** of a state, a party, an army, a treaty, a holiday or an institution goes into the museum's own `schema/own-voice.json`:
   `{"names":[{"name":"<letter for letter>","why":"<whose official name it is>"}]}`. The engine takes a name of more than one word, with a capital letter, that holds such a word, and with its `why`. S-04 writes the
   file first; a later order adds rows. The rows are sorted by name.
2. **The label of an event** that merely needs the word gets plain words in `schema/record-fixes.json`: who did what, where, when. “Army officers take power in Damascus, 8 March 1963”; “French troops in Egypt and Syria, 1798 to 1801”.
3. **A name that a side gives to an event** is no settled name. It stands inside that side's labelled account, and nowhere else. A name with “revolution” or “liberation” for the years since 2011 is of this kind, also where a state paper prints it.
4. A word that a settled name on the page holds is not repeated in `left_to_others`.
5. `node .engine/tools/check/own-voice.ts` prints the labels that still wait for a decision. `check:launch` fails while one is left. A name of the hard block is never written into any of these files.

### Before every commit

```sh
python3 -I /private/tmp/claude-501/s/999995619400/scratchpad/strip-held.py --check $(git ls-files -c -o --exclude-standard docs/work-orders docs/engineering)
```

It says 0. If the program is not at this path, ask the lead for it and do not commit without it. It prints counts and no name; when it counts something, take the sentence out and write what was done, where and when. The private lists behind it grow, so an old text can fail tomorrow. No order and no pull request lists the items of
attacks, of armed groups or of their members by number: the import brings the class, and the engine leaves out what it must.

### Records by hand

A record that no importer makes is written into a list `ingest/selected/<list>.json` and made by the step
`{ "name": "<list>", "run": "selected", "stage": "<stage>", "list": "<list>" }`. The shape is in the engine's
`contracts/selected.md`; the slice's own list is `ingest/selected/palmyra.json`. **An order prints the rows of its records with `id`, `kind`, `label`, `desc` and `tie`: copy them.** What the order cannot print is added by whoever
reads the source: `names` in other languages, dates, `src` and the marks `s` that say which source carries which statement. If the source contradicts a printed sentence, the source is right: change the sentence and name it in the pull request. Every row of `src` names a manifest line or a
place in a source that the museum has. **Each record says what binds it to this land:** a `tie` with its source in `x.s.tie`, or a year that gives its age, or an
area, or an edge to a place. A person, an object, a monument, an event, a work, a group, a topic or a route that has none of these gets no page, whatever
text is written for it, and no check says so (the engine's `site/lib/floor.ts`). A stop of a route and an edge to a person do not count. So every order looks that
the page of each text that it writes is there in `dist/`: an age at `dist/course/<slug>/`, a gate at `dist/gate/<slug>/`, a script at `dist/script/<slug>/`, any other record at
`dist/<class>/<slug>/`. **A source that has no record yet** gets a row in `schema/sources.json` with `id`, `kind`, `label`, `desc`, `lic`, `url`, `publisher` and `terms`, the licence words as its page prints them. **The
licence follows this rule and is not a choice:** `cc0`, `cc-by`, `cc-by-sa`, `pd` or `odbl` only when the page of the work itself names that licence with its version, or when the work is
older than the law's term by a year that is printed in it; every other source is `link-only`, which means that it is read and cited and that nothing of it is copied. The words
of `terms` must read as the class in `lic`: `pd` needs its reason beside it, `us-gov` the words “US government work”. The row becomes a record by the command in “A text and its citations”. The second
reader of the order looks at each such row; an order without a second reader lists them in the pull request. A page that was opened alone gets its line in `ingest/own-manifest.jsonl` and its
file in `MUSEUM_OWN_RAW`; its host's `robots.txt` is read first. The hosts of `schema/closed-sites.json` are closed to us: `whc.unesco.org`, `documents.un.org`, `undocs.org`, `un.org`, `artgallery.yale.edu`,
`beinecke.library.yale.edu`, `harvardartmuseums.org` and `pleiades.stoa.org` are cited by link only. No identifier is typed: it is read from the file that stands beside it.

### A text and its citations

- A text stands in `content/en/<class>/<slug>.md` with the head `by` (model and version, for example `by: Claude Opus 5.6`), `written` and, after a correction, `revised`.
  Pattern: `content/en/place/palmyra.md` and `content/en/person/zenobia.md`.
- Every statement has `{cite:<source> <place>}`: a printed page, an item number, or an article with its revision.
  `uv run python .engine/tools/cite/verify.py <the text>` writes `<slug>.cites.json` beside it. A sentence without a source is
  not written.
- **A source must have its record in `data/source/` before a text cites it.** Look there first. An article of Wikipedia is always `{cite:wikipedia-en <title>, revision <number>}`, and nobody adds a row for
  one. Any other source without a record gets one so: (1) its row in `schema/sources.json`, as “Records by hand” says, with an id made from publisher and short title; (2)
  `node .engine/bin/museum.ts ingest base --on <today>`, which writes `data/source/`, `ingest/stamps.json` and `ingest/state.json`; (3) `verify.py`; (4) `private:check --on <today>`. All four files are
  committed with the text. Every order of group B may do this. “Files that several orders write” says what happens when two do.
- **Which source comes first:** an inscription, a tablet or a document of the time, in a published edition; a study with an open licence that was read; then a scanned book, by its
  printed page; then the holder's record; then Wikidata; then Wikipedia, at its `/wiki/` address with the revision that was
  read. Two of them where a date or a number differs, each named.
- **A page on a holder's, a state's, a community's or a scholar's own host** is read only after the host's `robots.txt`. That file is read in one command and its answer is looked at; the page is
  fetched in a later command, never in the same one. A host that disallows ClaudeBot by name, or every agent but named search engines, is cited by link only, and no statement is taken from it,
  unless an open API of the holder on a host of its own allows it. Such a host gets its row in `schema/closed-sites.json`, with the reason and the day.
- A traveller, a consul or an officer of the Mandate gives facts, measures and dates. Their judgments of peoples are not repeated.
- This museum has no notes in the margin: a word that needs an explanation gets it in the sentence.
- The museum's own voice uses none of the words of the engine's `docs/engineering/08-editorial-method.md`, section 5, and no
  adjective of feeling. Short sentences. A child of ten can follow the first paragraph.
- Dates: BCE and CE; from 622 CE the engine sets the Hijri year. No year is taken from the working table of the concept.
- No quotation over 25 words from a work that is not free, and none over 40 words from any work. No page is translated by machine and printed as a quotation.
- **No sentence, citation, title of a source or file name holds the name of an organisation of the hard block.** A source whose title or address holds one is not cited.

### How the accounts are shared out

`docs/work-orders/accounts.md` is made by S-09. It has one row for each record of importance 1 and for the half of the
records of importance 2 with the most language editions of Wikipedia (`floors.cornerstone_accounts` 1 and
`floors.major_accounts` 0.5 of `museum.json`), with the one order that writes its account:

| Record | Order |
|---|---|
| a subject of `docs/engineering/05-editorial-frames.md`, section 2 | the frame's order, S-50a to S-55 |
| `group` of the kinds people, community and faith | S-30a to S-30c; S-53 for a people that these three do not name |
| `topic` of the kind script | S-31 |
| `topic` of the kinds craft, art form and technology | S-32 |
| `area`, `place`, `route` | the order of its land, S-20 to S-24 |
| every other record | the order of its age, S-10 to S-19f |

The table has seven columns, and nothing else in its last one:

| Record | Label | Class | Age | Land | Importance | Order |
|---|---|---|---|---|---|---|
| `place/aleppo` | Aleppo | place | 3 | the north | 1 | S-20 |

An **account** is a text of 120 to 300 words with at least three citations from at least two sources. `proof.py accounts <order>` holds each to this, and to its page in `dist/`.

### An age

Every order S-10 to S-19f makes these, for one age. The page is that of `docs/engineering/03-information-architecture.md`,
section 2.4. The voice is that of `content/en/period/roman-and-palmyra.md`.

1. **The years.** Read the row of the age in `schema/periods.json`, as S-01 wrote it. If the records of the first import
   contradict a limit, change the row with its source, and say so in the pull request.
2. **The text of the age,** 600 to 900 words by `proof.py words`, at least 10 citations from at least 4 sources. First an **opening** without a heading: what changed at the
   beginning, who ruled and where, how people lived. It never begins with “The era”: the line stands behind a year, and the two would read as one. Then **five parts under these headings, in this order:** `## The north`, `## The south`, `## The coast`, `## The Orontes`, `## The east`.
   Each says what stood, happened or was made there in this age, with its source. A land of which the museum knows little keeps its heading and gets one plain sentence, with the words of the headings:
   “This museum knows little of the coast in this age.” After the east a sixth part, `## Beyond the border`, only when a source names a place outside today's Syria that the
   age cannot be told without. The last sentence says what came next.
3. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them.
4. **The names that the page must hold.** Each place, state, event and work that the order names has a page, or a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason, and stands
   in the pull request under "Not in the import". A person whom the order names has a page where there is a record; how many have none is one number, without a name, a reason or a question.
   Nobody adds one from memory.
5. **The tension cards** that the order names, in `content/tensions/<slug>.json`, and their lines in `CARDS` of
   `site/templates/record.ts`. A card waits until its line stands in `content/reviews/pages.json`.
6. **The lead picture,** at most one: a picture that passed its look, of a place or an object, never under a frame, never
   a person who is never shown. Without one the page is complete.

### A land

Every order S-20 to S-24 makes these, for one land. The pages are at `/area/<slug>/` and `/course/<age>/<slug>/` (`docs/engineering/03-information-architecture.md`, sections 2.4 to 2.6).
Pattern: `data/area/schema-00.jsonl` and `content/en/place/palmyra.md`.

1. **The text of the land,** 500 to 800 words, at least 8 citations from at least 2 sources: its rivers, hills and plains; its towns; its languages;
   its ages in order; its crafts. The five lands are equals: no land is a centre, an edge, a frontier or a "remote" land.
2. **"In its own tongue":** the name in each language of the land, each with its source.
3. **The languages of the land,** each from a source that counts or names them, with its year. No count of a faith in today's Syria is official: an estimate has its counter.
4. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them. A town's account goes age by age.
5. **The page of each age in the land,** `/course/<age>/<slug>/`: data only. All 80 pages stand, sixteen ages by five lands, also the one that says that little is known. Read each one of
   your land. A record with a wrong age or land is repaired as “A repair of a record” says.
6. **The roads** that cross the land: the sentence of each, when S-07 left it empty.

### A framed page

The orders S-30a to S-30c and S-50a to S-55 make pages with accounts (`docs/engineering/03-information-architecture.md`, section
2.18). The pattern, for its form and not for its lengths, is `content/en/topic/the-finds-of-dura-europos.md`, its frame in `schema/perspectives.json`, its card
`content/tensions/the-finds-of-dura-europos-abroad.json` and its lines in `content/reviews/pages.json`. Two readers have passed it.

1. **Write the frame** into `frames` of `schema/perspectives.json`: `frame`; `kind`; `order` only for the kinds A (`modern`)
   and E (`ancient`); where a row of the frames has two kinds, the record carries the first; `labels`: the accounts that stand on the page, because the check
   asks for each label of the frame, in the order of the row; `left_to_others`, `way_out`. Add each label that is new to `labels`; only labels of
   `docs/engineering/05-editorial-frames.md`, section 1. The order of work prints the whole row; step 4 says which label without a source stays and which goes out. `Academic consensus` becomes `Academic debate` when
   fewer than three scholars were read who agree. A word that the engine's own list `schema/own-voice.json` refuses everywhere is not repeated in `left_to_others`, where the page prints a sentence of the founder that holds it.
2. **The agreed core:** 300 to 600 words of dated facts and counted figures, each figure with who counted it and when,
   and the range where counts differ. Its last paragraph says how the subject is remembered.
3. **The accounts,** each under `:: view <label>`, 100 to 200 words each. They should be of
   one size: that the longest has at most one and a half times the words of the shortest is an aim and no gate, and `proof.py views` prints a warning. An account is short when its sources say no more, and
   then the page says so: “The sources of this account that the museum has read say no more.” No account is filled up or cut for the measure. Each has its own `{cite:…}`, from a source **of its holder**: a published statement of that state with its
   date, or a publication of that community. They stand one above the other at every width, never side by side.
4. **An account without a source of its holder** is never filled from another's words. Some accounts are **needed**, the others are **wished**; the order says which.
   - **Needed are three kinds:** the academic view; the official position of the state whose act or claim the page tells; the own account of each people that the page names as a victim. On a page of a tradition it is the
     tradition whose place, person or story the page tells. Every other label of the row is wished: a third state, a second community, a holder, a neighbour. When your text names one more people as a victim, its account becomes needed.
   - **In hand is only a text that can be opened today:** a file of the harvest, a file of `own/`, or an address that was opened. “Has to come”, asked for, or queued without a text is not in hand. The table of the order says it for
     each account, and `accounts-found.md` of S-09a after it.
   - **Look first, before anything is written,** for each needed account that is not in hand, the academic one too, as “Where an open source is looked for” says. S-09a has looked once; you look where it did not. Write into the hand-back where
     you looked, also when nothing was found. Only then is something a gap.
   - **The academic account never rests on a book in copyright alone.** The first document that it cites is one that anyone can open. A book in copyright stands beside it when you could read it.
   - **One needed account may stand open.** Its label stays in `frames` and has its `:: view`, and under it stands this one sentence: “The museum has found no published text of <whose account>;
     it looked in <the study, the catalogue or the list>.”, with the `{cite:…}` of that work, because the check asks every account for one. The readers answer `gap-stated`.
   - **A wished account without a source is no gap** and never makes a page wait. Its label is taken out of the row of this page and named after `:: end`: “This museum has read no source of its own for the … account yet.”
   - **At least two accounts have a source,** always.
   - A `Finding of …` of a court, a commission or a body of the United Nations is needed only when it is the only source of the core. Each order says what its page tells without the paper, so no core of this folder rests
     on a finding alone; then a paper that has not come is no gap: “A paper of the United Nations”, step 4. A core that you could write from the finding alone waits for it.
   - **With two needed accounts without a source, with fewer than two accounts that have one, or when the own account is missing on the page of a community itself (kind D), the page waits, and nothing of it is half done.** Not committed are: its row in `frames`, its text and
     citations, `x.frame`, `x.tensions`, its row in `ingest/frames.json`, a card. The record keeps `"flags":["below-floor"]`, and `contested` where it has it; it gets no tie or edge from the order. So it has no page and no
     link, and `check frames` stays green. One row in `docs/work-orders/QUESTIONS.md` has its id with the class, `event/<slug>`, and the source that is wanted: `proof.py` reads the id there and passes over the
     missing text. The other pages of the order are merged without it.
   - **Each framed order has a table, “Each account has its document”:** for each label the author or office, the title, the year or day, and the address or the place in the harvest, or “none known”. Under it stands what is
     missing today, page by page. For a state it is one paper that speaks for that state, which you open and read, after `robots.txt` when it is a page. A newspaper's report of a statement is no such paper; the state's own news agency is, and the page says that it is the source.
5. **The words that people use:** each word that the row leaves to others stands **inside a labelled account:** in that of the people who use it, or in the academic one with who used it, each with a source. The check refuses it in the core, after `:: end`, in the label, `desc` and `tie`, also between quotation marks. A name of the hard block is no such word: it is not given, not even as a quotation.
6. **A doubt that a cited source states** about the page's central fact is told in the core and attributed.
7. **A source is read to its outcome.** A judgment is cited with its appeal, a claim with its answer, a count with its
   correction. The writer notes the last page that was read. A paper of the United Nations that is not there: “A paper of the United Nations”.
8. "This museum has read", never "the page has read". Wikipedia is cited at its `/wiki/` address with the revision.
9. **The way out:** one line to a calmer page, the one that the order names.
10. **Two fresh readers,** agents that had no part in writing or correcting it, and when it can be of two different models, read the text that
    `node .engine/tools/check/second-reader.ts <id>` prints, and open its sources. They answer the five questions of the
    engine's `docs/engineering/08-editorial-method.md`, section 9. When both give the same answers, the line goes into
    `content/reviews/pages.json`. A change of one word makes the line stale: read again.
    A reader is named by model and role: `Claude Opus 5.6, reader A` in `reader`, `Claude Sonnet 5.6, reader B` in `reader` of `second`.
11. **The build makes the page only when the line stands** and holds for the present words. Before that `dist/` has no page, and that is right. After the line: `node .engine/bin/museum.ts ingest --on <today>`
    when the record has its frame from `ingest/frames.json`, because only the import takes `below-floor` away again; then `private:check --on <today>`, `npm run build`, then `node .engine/bin/museum.ts addresses:lock`, and commit `site/addresses.lock`.
12. A page of the kinds A, B or C is quiet: the text card, no colour of a side, no movement, no picture as decoration. A page of
    the kinds D to G has the same blocks in the museum's usual frame.
13. **The five tests.** The first framed pages of four museums were stopped at their first reading, each time by one of these. The reader answers all five for each page, one row each in
    `docs/work-orders/proof/<id>-five.md`; the order gives an example of its own.
    - **Test 1:** a scholar is told to the end of the argument, the main reason first and then the others, never only the part that suits the page.
    - **Test 2:** a law, a treaty or a date is tied to the event only by a source that ties them.
    - **Test 3:** every holder and every party that the cited sources name stands on the page or in its list of gaps. A party that the hard block covers is “an armed group” in both.
    - **Test 4:** a card, and a sentence, gives the weight that its source gives. Two names against two is a claim about weight.
    - **Test 5:** a scholar or a speaker who is known only through another book is given as such.
14. **From the readers of other framed pages:**
    - What a historian reports of a chronicle stands under the academic label. The account of a community stands only on that community's own published words.
    - One historian is no consensus: with one, the label is `Academic debate`, or the sentence names the historian in the core.
    - The person who gave an order, the deed itself, and those who survived are named when a source names them and no rule of the frames forbids the name.
    - A day that only a statement of Wikidata without a reference gives is no fact.
    - A card needs a source that shows the disagreement.
15. The slice's page shows the form. Its accounts have 226 and 53 words, so it is no measure of length: `proof.py views` is.
    It refuses the first for its length and warns of the second.

16. **Whose voice an own account is.** A text is a community's own account when its author or its publisher belongs to the community; the first sentence of the account names both the text and its year. It is one
    also when a scholar prints it, and then the scholar is named too. A colonial officer, a traveller, a consul or a novelist from outside is never a community's voice. The orders say **yes** or **no** behind each
    source; a source that you find yourself gets its yes or no, with the page that proves it, in the pull request.

### A frame on a record

The check `frames` asks for both: a row of `frames` in `schema/perspectives.json`, and the same word as `x.frame` on the record. An order prints label, `desc`, `tie` and frame of each record. Where they go depends on who made it.

- **No import made the record.** The printed row goes into the order's list in `ingest/selected/`, with its `x.frame`, as “Records by hand” says.
- **An import made it** (`prov.by` is not `ingest/selected-…`). Its id is read from `data/` by the Q number and never guessed from the label; this id stands in `frames`, in the name of the text and in the cards. Then:

| What the order prints | Where it goes for a record of an import |
|---|---|
| `x.frame` | `ingest/frames.json`, `{ "<id>": "<frame>" }`. The import puts it on the record, and stops at an id or a frame that is not there. Until both readers' lines stand in `content/reviews/pages.json` it also sets the flag `below-floor` |
| `label` | a row of `labels` in `schema/record-fixes.json`: `["Q…", "<label of the source>", "<label of the record>", "<reason>"]` |
| `desc` | a row of `descs` there: `["Q…", "<label>", "<description of the source>", "<description of the record>", "<evidence>"]` |
| `tie`, or an edge | a row of `rels` there: `{"wikidata":"Q…","label":"…","pred":"…","target":"…","targetLabel":"…","src":{"id":"source/…","loc":"…"},"says":"…"}`; `"alone":true` when it takes the place of what the import says |
| the flag `contested` | `contested` of `ingest/places.json` for a place, of `ingest/wikidata.json` for all others; S-04 has written most. The flag stays on the record for good: the frame and the two lines open the page, never the removal of a flag |
| `kind` | nowhere: the kind stays as the import has it |

Then the import runs (“Run an import”), the readers read, their lines are written, and the import runs once more.

### The readings of a tension card

A card is a file `content/tensions/<slug>.json`. `agreed` and `open` are plain texts. Each reading has `label`, `says` and `sources`, a list with one id or more. No other key. The card of the slice, whole, but for the length of its texts:

```json
{
 "by": "Claude Fable 5.2, Claude Opus 5.6 and Claude Sonnet 5.6",
 "written": "2026-12-26",
 "question": "On what ground are finds of Dura-Europos kept outside Syria?",
 "agreed": "The finds of 1928 to 1937 were divided under agreements of the excavation, between Yale and Syria, with a smaller number going to Paris. Most of the objects are today at Yale University and in the National Museum of Damascus.",
 "open": "This museum has read no statement of the Syrian state, nor of the National Museum of Damascus, on the finds that are kept at Yale or in Paris. No source that it has read says under which law the finds of Dura-Europos were divided.",
 "readings": [
  {
   "label": "Academic debate",
   "says": "J. A. Baird ties the excavation to the colonial project: local people were made to dig and to send the finds away, and the painted buildings were taken apart.",
   "sources": [
    "source/baird-ruination-2020"
   ]
  },
  {
   "label": "Academic debate",
   "says": "Sarah Griswold calls it quite accurate that the laws on antiquities served foreign institutions and the mandatory powers. Archaeologists disagreed about division, the Louvre's curators pushed for it and prevailed, and the dispute gave local people no leading part.",
   "sources": [
    "source/griswold-antiquities-norms"
   ]
  }
 ]
}
```

The check of a card wants each reading under a label of the closed list, and asks for no order; the order of work does: **a card gives its accounts in the order of the framed page of the same subject.** What section 5 of the frames
calls “the inscriptions”, “Roman writers”, “the Arabic tradition”, “the early chronicles” or “Holder's statement” is no label: it stands in `agreed`, attributed and dated.
A count stands under the label of who counted. A card with fewer than two readings waits. The checks that look at a card are `check frames` and `check second-reader`.

### The note on the Golan

Every page of Quneitra and of a place on the Golan, and every map, carries this note, to the letter:

> The Golan, which Israel has held since June 1967. The UN's term is “the occupied Syrian Golan”.

The map shows the Golan inside the governorate of Quneitra, as the United Nations drew it. No other word for the status stands in the museum's voice.

### Stop and ask, in every order

Stop the order, write one row into `docs/work-orders/QUESTIONS.md`, and take the next order that does not depend on it, when:

- a subject of the frames fits no kind of `docs/engineering/05-editorial-frames.md`, or a page needs a label that section 1 lacks;
- a class of record, a kind or a predicate is needed that the schema does not have;
- a check fails and seems wrong: write the file, the line and the check's own words, and for the hard block the number of
  the entry, never the name;
- a floor of `museum.json`, or a number of “Done when”, cannot be met with what the harvest holds: nobody lowers it;
- the licence of a source is unclear: "CC BY-IGO" without a version, "public domain" without a reason, or an uploader's mark
  on a book that is not old.

### The proof of a content order

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>`, before the next row | 0 numbers of a private list; `ingest/reports/private-lists.json` is committed. After `main` is merged in it runs again, or `npm run check` fails |
| `npm run check` | passes |
| `npm run build`, then `npm run check:built` | both pass |
| `npm run check:browser` | passes |
| `node .engine/bin/museum.ts check:launch --list` | names no page, card or account of this order |
| `node .engine/bin/museum.ts check safety`; `npm run check:built` looks at the built site too | passes |
| `uv run python .engine/tools/cite/verify.py --check` | exit code 0 |

### Hand back, in every order

A finding that belongs to the engine or to another repository goes into the pull request and into `docs/work-orders/QUESTIONS.md`, with “engine” under “Who answers”. No order opens an issue elsewhere.

The pull request in `amado2k5/syria-museum` from the branch `wo/<id>-<short-name>`: the state of the harvest and the day;
the numbers of "Done when", each copied from a command; what the second reader found and what was repaired; what is "Not in
the import" (of persons one number alone); the request that was sent to `ground-work`. In the same pull request, the order's line in
`docs/work-orders/STATE.md`: state, pull request, and the numbers in one line. The text of the pull request follows the frames like a page: no name of the hard block, not even to say that it is blocked.
