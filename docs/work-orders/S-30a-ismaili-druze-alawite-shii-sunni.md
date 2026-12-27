# S-30a · Communities 1: Ismaili, Druze, Alawite, Twelver Shi'i, Sunni

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-09a |
| May run beside | every other order of group B but S-30a to S-30c: these three run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/frames.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in section 1 of the frames (16 communities) |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Each community of this order has its page under the name that it uses for itself, with its own account first and the academic view after it at the same size. A member of the community finds a page that was written with their sources and not about them from outside.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.12 and 2.18; `docs/engineering/02-journeys.md`, section 2.7.

## Inputs

- **The frame of this order:**

1. **The row “Each community of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus below it.
   - The museum's own words: the name the community uses for itself: Alawite, Ismaili, Druze (*Muwahhidun*).
   - Left to those who use them: names given by others ("Nusayri", "Assassins").

- **Sources of the communities themselves, and beside them:** Behind each stands whether it counts as the community's own account; the answers on the volumes of `aco` come from the catalogue, and the title page and the preface decide. **Ismaili:** the Institute of Ismaili Studies on Salamiyah, `https://www.iis.ac.uk/scholarly-contributions/salamiyya/`, and its paper on the Ismailis in medieval Syria, both open to read, no copy is taken: **yes**; `books-public-domain/aco/columbia_aco000549/` (Damascus 1955, citation only), an Ismaili epistle that 'Arif Tamir edited: **yes**, with the editor named. **Druze:** `aub_aco000253`, Sami Abu Shaqra on the Druze in faith and history (the catalogue doubts its year, 1900): **yes**; `aub_aco001906`, 'Abd Allah al-Najjar, on the Druze of the Hauran (Damascus 1924): **yes**; Hitti 1928, `in.ernet.dli.2015.81817`: **no**, a scholar from outside; `articles/pmc/PMC5111078/`: **no**, for numbers alone. **Alawite:** `nyu_aco001345`, 'Abd al-Latif Yunus on Salih al-'Ali and his rising (Hama, the 1940s, citation only): **yes**, when its preface says that he belongs to the community, else no; `princeton_aco001553`, Munir al-Sharif (Damascus 1960, citation only): **no**, a book about them, unless he says that he is one of them; Dussaud 1900, `histoireetrelig00dussgoog`: **no**. **Twelver Shi'i:** Muhsin al-Amin, who lived and taught in Damascus, A'yan al-Shi'a (Damascus, from 1935), `columbia_aco002157` and the numbers after it, citation only: **yes**. **Sunni:** Ibn 'Asakir and al-Nawawi by their own books: **yes**; Kurd Ali's Khitat, `auc_aco000346` to `auc_aco000352`: **no**, he writes as a historian of the land, and stands with the scholars. Lyde 1860, `asianmysteryillu00lyderich`, and Rousseau, `mmoiresurlestroi00rous`: **no**; they are outsiders who claimed to print secrets, they are named as that, and their claims on belief and rites are not repeated. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 26 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come” is not in hand: the title was written from catalogues and from knowledge, or a text was opened that says too little; ask `ground-work` for a book once, and compare title page and year before you cite it. A text that does not say what the page needs counts as missing too. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (S-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `ismailis` | `The Ismaili community's own account` | needed | the Institute of Ismaili Studies on Salamiyah, `https://www.iis.ac.uk/scholarly-contributions/salamiyya/`; `columbia_aco000549` | harvest |
  | `ismailis` | `Academic debate` | needed | Jean-Pierre Chantin, À la recherche de la secte musulmane des Assassins (Lyon 2018), `https://books.openedition.org/pul/32718`, open to read, for Masyaf and the years 1162 to 1193, his headings being no words of the museum; Dussaud 1927, as in S-54b, for the castles. Also, when it can be read: Farhad Daftary, The Isma'ilis: Their History and Doctrines (Cambridge 2007) | opened on 26 December 2026 |
  | `druze` | `The Druze community's own account` | needed | Sami Abu Shaqra, `aub_aco000253`; 'Abd Allah al-Najjar (Damascus 1924), `aub_aco001906` | harvest |
  | `druze` | `Academic debate` | needed | Cyril Roussel, Les Druzes de Syrie (Beirut 2011), chapter 3, `https://books.openedition.org/ifpo/1969`, open to read; the same, Les grandes familles druzes entre local et national (Revue des mondes musulmans et de la Méditerranée 115-116, 2006), `https://journals.openedition.org/remmm/3024`, CC BY-NC-SA 4.0. Also, when it can be read: Kais M. Firro, A History of the Druzes (Leiden 1992); Hitti 1928, `in.ernet.dli.2015.81817` | opened on 26 December 2026 |
  | `alawites` | `The Alawite community's own account` | needed | 'Abd al-Latif Yunus, `nyu_aco001345`, when its preface says that he belongs to the community; else none known | harvest |
  | `alawites` | `Academic debate` | needed | Bruno Paoli, Histoire et religion des alaouites de Syrie (Marseille 2021), `https://books.openedition.org/diacritiques/2120`, CC BY-NC-ND 4.0. Also, when it can be read: Stefan Winter, A History of the 'Alawis (Princeton 2016) | opened on 26 December 2026 |
  | `twelver-shia` | `The Twelver Shi'i community's own account` | needed | Muhsin al-Amin, who lived and taught in Damascus: A'yan al-Shi'a (Damascus, from 1935), `columbia_aco002157` and the numbers after it, citation only | harvest |
  | `twelver-shia` | `Academic debate` | needed | Sabrina Mervin, Sayyida Zaynab (1996), `https://journals.openedition.org/cemoti/138`, open to read. Also, when it can be read: Sabrina Mervin, on the scholars of Jabal 'Amil and Damascus, Un réformisme chiite (Paris 2000) | opened on 26 December 2026 |
  | `sunni-muslims` | `The Sunni community's own account` | needed | Ibn 'Asakir, History of Damascus; al-Nawawi by one of his own books, each with the page | has to come |
  | `sunni-muslims` | `Academic debate` | needed | Eric Geoffroy, Soufisme, réformisme et pouvoir en Syrie contemporaine (Égypte/Monde arabe 29, 1997), `https://journals.openedition.org/ema/253`, CC BY-NC-SA 4.0. Also, when it can be read: Thomas Pierret, Religion and State in Syria (Cambridge 2013) | opened on 26 December 2026 |

  **What is not in hand today,** by `proof.py sources`. **Waits today, a warning and no decision,** because S-09a and step 1 look first: `sunni-muslims`: without `The Sunni community's own account`, and with one account in hand. Look at: Wikisource in Arabic for al-Nawawi and Ibn 'Asakir; the ministry of endowments and the councils of fatwa. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card and its lines in `content/reviews/pages.json`. It is a page of kind G; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; for a record that S-04 made, `ingest/frames.json` and rows of `schema/record-fixes.json`; the records that S-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (S-30a writes it, the other two find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it.

## Steps

1. Branch `wo/S-30a-ismaili-druze-alawite-shii-sunni` from `main`. Look in `data/group/` for each community, by its Q number. If S-04 made the record, its id stands, and frame, label, `desc` and edge go where “A frame on a record” of this folder's README says. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. A record that S-04 made without any of them gets its edge in `schema/record-fixes.json`. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source |
   |---|---|---|---|
   | Ismaili | `ismailis` | none; Q38998920 is an office, not the community | “Ismailis live in Salamiyah and Masyaf.” |
   | Druze | `druze` | Q163943 | “Druze live in the governorate of as-Suwayda.” |
   | Alawite | `alawites` | none | “Alawites live in the mountains of the coast.” |
   | Twelver Shi'i | `twelver-shia` | none | “Twelver Shi'i Muslims live in quarters of Damascus.” |
   | Sunni | `sunni-muslims` | none | “Sunni schools taught in Damascus and Aleppo.” |

   **The Ismaili page is the example page of kind D** (section 7 of the frames: “The Ismailis of Masyaf and Salamiyya”). Write it first, and let both readers finish it before the next page begins. Its title is the community's name; its line names the two towns.
3. **The records,** for `ingest/selected/communities.json`, letter by letter (“Records by hand” says what you add; for a record that S-04 made, “A frame on a record” says where each of these words goes):

   ```json
   {"id":"group/ismailis","kind":"religious-community","label":"Ismailis","desc":"A Muslim community that follows a line of imams from Isma'il; in Syria its people live above all in Salamiyah and Masyaf.","tie":"Ismailis live in Salamiyah and Masyaf.","imp":2,"x":{"frame":"community-ismailis"}},
   {"id":"group/druze","kind":"religious-community","label":"Druze","desc":"A community that calls itself al-Muwahhidun; in Syria its people live above all in the governorate of as-Suwayda.","tie":"Druze live in the governorate of as-Suwayda.","imp":2,"x":{"frame":"community-druze"}},
   {"id":"group/alawites","kind":"religious-community","label":"Alawites","desc":"A community whose people live above all in the mountains and towns of the coast.","tie":"Alawites live in the mountains of the coast.","imp":2,"x":{"frame":"community-alawites"}},
   {"id":"group/twelver-shia","kind":"religious-community","label":"Twelver Shi'i Muslims","desc":"Muslims who follow twelve imams; in Syria they live in quarters of Damascus and in some villages.","tie":"Twelver Shi'i Muslims live in quarters of Damascus.","imp":2,"x":{"frame":"community-twelver-shia"}},
   {"id":"group/sunni-muslims","kind":"religious-community","label":"Sunni Muslims","desc":"Muslims of the four schools of law, who live in all parts of Syria.","tie":"Sunni schools taught in Damascus and Aleppo.","imp":2,"x":{"frame":"community-sunni-muslims"}}
   ```
4. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The kind D has no `order`: the community's account first, then the academic one. Only the rows of the pages that are finished are committed.

   ```json
   "group/ismailis":{"frame":"community-ismailis","kind":"D","labels":["The Ismaili community's own account","Academic debate"],"left_to_others":["Assassins","heretics"],"way_out":"place/masyaf"},
   "group/druze":{"frame":"community-druze","kind":"D","labels":["The Druze community's own account","Academic debate"],"left_to_others":["heretics","sect"],"way_out":"area/south"},
   "group/alawites":{"frame":"community-alawites","kind":"D","labels":["The Alawite community's own account","Academic debate"],"left_to_others":["Nusayri","heretics"],"way_out":"area/coast"},
   "group/twelver-shia":{"frame":"community-twelver-shia","kind":"D","labels":["The Twelver Shi'i community's own account","Academic debate"],"left_to_others":["heretics","sect"],"way_out":"place/damascus"},
   "group/sunni-muslims":{"frame":"community-sunni-muslims","kind":"D","labels":["The Sunni community's own account","Academic debate"],"left_to_others":["heretics","sect"],"way_out":"place/aleppo"}
   ```

   `Academic debate` becomes `Academic consensus` when three scholars or more were read who agree.
5. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested, what they made); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; then the academic account; the names that others gave, with who used them; the way out. The accounts stand one above the other at every width.
6. **When no source of the community's own is in the harvest or on an open page, the page waits:** these pages are of kind D, and “A framed page”, step 4, says what is then not committed and what the record carries. The other pages of the order are merged without it. That is said only after a real search, before anything is written, and the hand-back names each place where you looked. Look for **every needed account that is not in hand,** the academic one like the community's own, in this order: the table above; `docs/work-orders/accounts-found.md`, where S-09a wrote what it found; then the places of “Where an open source is looked for” of this folder's README that S-09a did not name. Whether a text is an own account is decided by “A framed page”, step 16: author or publisher belongs to the community, and the first sentence names the text and its year. Send what is missing to `ground-work`, and write one row into `docs/work-orders/QUESTIONS.md` with the source that is wanted. The list of communities on `/person/` then prints “Its page is not written yet.” behind the name: S-01 wrote that sentence into the list, and this order only looks that it is there.
7. Two fresh readers for each page, one after the other. Repair, read again, and write the lines. Then run the import once more, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”.
- Living members are not named as examples, unless they have a record of their own.
- No total of a community is printed without its counter and its year; where two differ, both stand. No count of a faith in today's Syria is official: say so when an estimate is given.
- What members of the community suffered or did after 2011 belongs to S-52: one dated line, and the link once that page is read.
- “Nusayri” and “Assassins” are names given by others: each stands once on its page, in the academic account with who used it, never in a title, a label, an address or an alt text.
- What Druze and Alawites keep to themselves is not told. The page says that the teaching is not public, if the community's own source says so.
- No page says whether a community belongs to Islam: the community's own words stand, with their source and year; a ruling of a scholar of another school stands only with its name and date, and never as the last word.
- The castles and Rashid al-Din Sinan belong to S-54b; the state on the coast from 1920 to S-50a.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only source for an Alawite or Druze account is a book that was printed against the wish of the community;
- two bodies of one community differ on its name.

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/{ismailis,druze,alawites,twelver-shia,sunni-muslims}.md` | 5 files, or fewer with one row each in `docs/work-orders/QUESTIONS.md`; where S-04 made the record, its id |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | 400 to 700 words on the whole page; two accounts or more, each with a citation and at most 200 words; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3 |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-30a-five.md 5 content/en/group/ismailis.md content/en/group/druze.md content/en/group/alawites.md content/en/group/twelver-shia.md content/en/group/sunni-muslims.md` | 0 open, 5 rows for each page: one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: the study of the genes of the Druze of 2016 is told with whom its authors sampled and what they concluded, or it is not on the page. |
| `for p in group/ismailis group/druze group/alawites group/twelver-shia group/sunni-muslims; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where S-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `python3 -I docs/work-orders/proof.py unwritten`, after the build | the sentence “Its page is not written yet.” stands on the letters of `/az/group/` as often as there are records of the class `group` without a page in `dist/`; 0 faults |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits and where you looked, with address and day.
