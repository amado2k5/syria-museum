# S-30b · Communities 2: Greek Orthodox and Melkite, Syriac, Armenian, Maronite, Jewish

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-09a; S-30a, because all three write `ingest/selected/communities.json` |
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

2. **The row “The Damascus affair of 1840”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Consular reports of 1840; the studies of it; the community's own publications.
   - Perspectives, in this order: Academic consensus; Official positions of the states of the time (dated); the Jewish community's own account.
   - The museum's own words: accused, arrested, tortured, died in prison, released; "the accusation was false".
   - Left to those who use them: "ritual murder" outside the words "the false accusation of"; "affair" as if both sides had a case.

- **Sources of the communities themselves, and beside them:** Behind each stands whether it counts as the community's own account; the answers on the volumes of `aco` come from the catalogue, and the title page and the preface decide. **Greek Orthodox:** `books-public-domain/aco/aub_aco000353/`, Mikha'il Burayk on the patriarchs of Antioch (printed in Cairo 1903): **yes**; `aub_aco001311`, on the jubilee of the metropolitan of Homs (1911): **yes**; the journey of the patriarch Macarius by his son Paul, `travelsmacarius01pauluoft`: **yes**, with the translator named. **Melkite:** `nyu_aco001004`, the patriarch Maximos Mazlum (edited in 1907): **yes**; `nyu_aco001698`, documents of the see, edited by Constantin Bacha (1926): **yes**. **Syriac:** Benni 1871, `traditionofsyria00bennuoft`, a bishop on his own church: **yes**; `aub_aco000557`, Ishaq Armalah (Beirut 1909): **yes**; `aub_aco001635`, the patriarch Ignatius Aphrem I (Homs 1943, citation only): **yes**; `columbia_aco000894`, Butrus Nasri, a Chaldean priest of Mosul (1905): **yes**, with his church named; Syriaca.org: **no**, scholars. **Maronite:** `aub_aco000377` to `aub_aco000379`, Mikha'il Ghabra'il (Baabda, from 1900): **yes**; `aub_aco000422`, the acts of the synod of 1736: **yes**. **Armenian:** nothing of their own is in the harvest; the Armenian prelacy of Aleppo and the book of a member are the first to be looked for (**yes** for both), and the page waits without one. **Jewish:** a letter and a memoir of the community of Damascus in 1840, printed in `persecutionjews00jewsgoog`: **yes**, for that year alone, with who printed it; an account of the whole community is missing, so that page waits without one; the item of the Aleppo Codex: **no**. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 26 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come” is not in hand: the title was written from catalogues and from knowledge, or a text was opened that says too little; ask `ground-work` for a book once, and compare title page and year before you cite it. A text that does not say what the page needs counts as missing too. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (S-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.  `1840` is the page on the affair of that year.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `greek-orthodox-and-melkite` | `The Greek Orthodox and Melkite communities' own account` | needed | for the Greek Orthodox Mikha'il Burayk (Cairo 1903), `aub_aco000353`; for the Melkites Constantin Bacha's documents (1926), `nyu_aco001698` | harvest |
  | `greek-orthodox-and-melkite` | `Academic debate` | needed | Bernard Heyberger, Les chrétiens de Syrie (Marseille 2021), `https://books.openedition.org/diacritiques/2110`, CC BY-NC-ND 4.0. Also, when it can be read: Bruce Masters, Christians and Jews in the Ottoman Arab World (Cambridge 2001) | opened on 26 December 2026 |
  | `syriac-christians` | `The Syriac community's own account` | needed | the patriarch Ignatius Aphrem I (Homs 1943), `aub_aco001635`; Ishaq Armalah (Beirut 1909), `aub_aco000557` | harvest |
  | `syriac-christians` | `Academic debate` | needed | Bernard Heyberger, Les chrétiens de Syrie (Marseille 2021), `https://books.openedition.org/diacritiques/2110`, CC BY-NC-ND 4.0. Syriaca.org for persons and places. Also, when it can be read: Bruce Masters, as above | opened on 26 December 2026 |
  | `armenians` | `The Armenian community's own account` | needed | Avedis K. Sanjian, The Armenian Communities in Syria under Ottoman Dominion (Cambridge, Massachusetts 1965), a scholar and a member of the people, when his preface says so; beside it a text of the Armenian prelacy of Aleppo | has to come |
  | `armenians` | `Academic debate` | needed | Seda Altuğ, Refugees, Labour and Sectarianism in Syria under the French mandate (Revue des mondes musulmans et de la Méditerranée 156, 2024), `https://journals.openedition.org/remmm/21593`, CC BY-SA 4.0; Heyberger 2021, as above. Also, when it can be read: Nicola Migliorino, (Re)constructing Armenia in Lebanon and Syria (New York 2008) | opened on 26 December 2026 |
  | `maronites` | `The Maronite community's own account` | needed | Mikha'il Ghabra'il (Baabda, from 1900), `aub_aco000377` to `aub_aco000379` | harvest |
  | `maronites` | `Academic debate` | needed | Bernard Heyberger, Les chrétiens de Syrie (Marseille 2021), `https://books.openedition.org/diacritiques/2110`, CC BY-NC-ND 4.0. Also, when it can be read: Matti Moosa, The Maronites in History (Syracuse 1986) | opened on 26 December 2026 |
  | `syrian-jews` | `The Jewish community's own account` | needed | Joseph A. D. Sutton, a son of the community of Aleppo, Magic Carpet: Aleppo-in-Flatbush (New York 1979) | has to come |
  | `syrian-jews` | `Academic debate` | needed | an open study on the community in the 19th and 20th centuries, which is still to be found (S-09a); Eddé 2022, as in S-54a, was opened and tells the Jews of Aleppo in the 13th century alone. Also, when it can be read: Walter P. Zenner, A Global Community: The Jews from Aleppo, Syria (Detroit 2000) | has to come |
  | `1840` | `Academic consensus` | needed | an open study, which is still to be found (S-09a). Heyberger 2022, `https://journals.openedition.org/cdlm/16140`, was opened and says one sentence on it. Also, when it can be read: Jonathan Frankel, The Damascus Affair (Cambridge 1997); two more scholars, or the label is `Academic debate` | has to come |
  | `1840` | `Official position of the Ottoman Empire` | needed | the sultan's firman of November 1840, printed in L. Loewe (ed.), Diaries of Sir Moses and Lady Montefiore (London 1890) | has to come |
  | `1840` | `Official position of France` | needed | the answer of the president of the council in the Chamber of Deputies, 2 June 1840, in Le Moniteur universel of the next day | has to come |
  | `1840` | `Official position of Austria`, `Official position of the United Kingdom` | wished | none known by date and place: Frankel's notes are looked at first | missing |
  | `1840` | `The Jewish community's own account` | needed | the letters from Damascus of 1840 in `persecutionjews00jewsgoog`, in the queue | has to come |

  **What is not in hand today,** by `proof.py sources`. **Waits today, a warning and no decision,** because S-09a and step 1 look first: `armenians`: without `The Armenian community's own account`, and with one account in hand. Look at: the prelacy of Aleppo, Armenian newspapers and schools of Aleppo, and the bulletins of Armenian associations. `syrian-jews`: without `The Jewish community's own account`, `Academic debate`, and with no account in hand. Look at: the associations and synagogues of the communities from Aleppo and Damascus, their magazines and memoirs; for scholars, open journals of Jewish studies and theses. `1840`: without `Academic consensus`, `Official position of the Ottoman Empire`, `Official position of France`, `The Jewish community's own account`, and with no account in hand. Look at: the letters of 1840 in `persecutionjews00jewsgoog`; the firman in the edition of Loewe (1890); Le Moniteur universel of 3 June 1840; for scholars, journals of Jewish studies and of Ottoman history. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card and its lines in `content/reviews/pages.json`. It is a page of kind G; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; for a record that S-04 made, `ingest/frames.json` and rows of `schema/record-fixes.json`; the records that S-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (S-30a writes it, the other two find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it.

## Steps

1. Branch `wo/S-30b-orthodox-melkite-syriac-armenian-maronite-jewish` from `main`. Look in `data/group/` for each community, by its Q number. If S-04 made the record, its id stands, and frame, label, `desc` and edge go where “A frame on a record” of this folder's README says. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. A record that S-04 made without any of them gets its edge in `schema/record-fixes.json`. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source |
   |---|---|---|---|
   | Greek Orthodox and Melkite | `greek-orthodox-and-melkite` | none for the people; Q323301 and Q1239092 are the two patriarchates | “The Greek Orthodox patriarch of Antioch has his seat in Damascus.” |
   | Syriac | `syriac-christians` | none for the people; Q210540 is the Syriac Orthodox Church, Q625826 “Assyrians in Syria” | “Syriac Christians live in Sadad, Homs and al-Hasakah.” |
   | Armenian | `armenians` | Q683045 | “Armenians live in Aleppo.” |
   | Maronite | `maronites` | Q18639954 | “Maronites live in Aleppo.” |
   | Jewish | `syrian-jews` | Q1840268 | “Jews lived in Aleppo and Damascus.” |
3. **The records,** for `ingest/selected/communities.json`, letter by letter (“Records by hand” says what you add; for a record that S-04 made, “A frame on a record” says where each of these words goes):

   ```json
   {"id":"group/greek-orthodox-and-melkite","kind":"religious-community","label":"Greek Orthodox and Melkite Christians","desc":"Christians of two churches with the Byzantine rite; both have a patriarch of Antioch with a seat in Damascus.","tie":"The Greek Orthodox patriarch of Antioch has his seat in Damascus.","imp":2,"x":{"frame":"community-greek-orthodox-and-melkite"}},
   {"id":"group/syriac-christians","kind":"religious-community","label":"Syriac Christians","desc":"Christians whose churches pray in Syriac.","tie":"Syriac Christians live in Sadad, Homs and al-Hasakah.","imp":2,"x":{"frame":"community-syriac-christians"}},
   {"id":"group/armenians","kind":"people","label":"Armenians","desc":"A people with a language and an alphabet of its own; in Syria many live in Aleppo.","tie":"Armenians live in Aleppo.","imp":2,"x":{"frame":"community-armenians"}},
   {"id":"group/maronites","kind":"religious-community","label":"Maronites","desc":"Christians of the Maronite church, whose tradition begins in the valley of the Orontes.","tie":"Maronites live in Aleppo.","imp":2,"x":{"frame":"community-maronites"}},
   {"id":"group/syrian-jews","kind":"religious-community","label":"Jews of Syria","desc":"The Jewish community of Aleppo, Damascus and al-Qamishli, most of whom have left the country.","tie":"Jews lived in Aleppo and Damascus.","imp":2,"x":{"frame":"community-syrian-jews"}}
   ```
4. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The kind D has no `order`: the community's account first, then the academic one. Only the rows of the pages that are finished are committed.

   ```json
   "group/greek-orthodox-and-melkite":{"frame":"community-greek-orthodox-and-melkite","kind":"D","labels":["The Greek Orthodox and Melkite communities' own account","Academic debate"],"left_to_others":["schismatic","sect"],"way_out":"place/damascus"},
   "group/syriac-christians":{"frame":"community-syriac-christians","kind":"D","labels":["The Syriac community's own account","Academic debate"],"left_to_others":["Monophysite","Jacobite","Nestorian","schismatic"],"way_out":"area/east"},
   "group/armenians":{"frame":"community-armenians","kind":"D","labels":["The Armenian community's own account","Academic debate"],"left_to_others":["Monophysite","schismatic"],"way_out":"place/aleppo"},
   "group/maronites":{"frame":"community-maronites","kind":"D","labels":["The Maronite community's own account","Academic debate"],"left_to_others":["schismatic","sect"],"way_out":"place/aleppo"},
   "group/syrian-jews":{"frame":"community-syrian-jews","kind":"D","labels":["The Jewish community's own account","Academic debate"],"left_to_others":["heretics","sect"],"way_out":"place/aleppo"}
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
- The two patriarchates are told on one page in two parts of the same size, because the label joins them; each has its own account.
- “Syriac”, “Assyrian”, “Aramean” and “Chaldean” are names that people use for themselves: each stands with the body that uses it, and none is put above another.
- “Monophysite”, “Jacobite”, “Nestorian” and “schismatic” are names given by others.
- The deportees of 1915 belong to S-50a, in the same words as Turkey's museum: one dated line and the link.
- **The Damascus affair of 1840** has its own page, `event/` as S-04 made it (Q1158270), under a frame of kind A that this order writes, letter by letter:

   ```json
   "event/<slug>":{"frame":"damascus-in-1840","kind":"A","order":"modern","labels":["Academic consensus","Official position of Austria","Official position of France","Official position of the Ottoman Empire","Official position of the United Kingdom","The Jewish community's own account"],"left_to_others":["ritual murder"],"way_out":"place/damascus"}
   ```

   The four states are those of 1840: each label stands only when the page has read a statement of that state of the time, with its date, and is taken out of the row if not. A consul's report is one when the source prints it. The states of the time are a group in the sense of “A framed page”, step 4: one of them or more has its account; the academic and the Jewish account are named singly. An import made the record, so its id goes into both places as “A frame on a record” of this folder's README says: `ingest/frames.json` has `{"event/<slug>":"damascus-in-1840"}`; a row of `labels` gives it the label “The Damascus affair of 1840”; a row of `descs` the `desc` “In 1840 Jews of Damascus were falsely accused, arrested and tortured, and some died in prison.”; its flag comes from `contested`, where S-04 has it; its kind stays as the import has it. The core uses the words of the row: accused, arrested, tortured, died in prison, released; “the accusation was false”. The row allows the name of the charge after “the false accusation of” alone; the check knows no exception and refuses it in the museum's words, so the core says “the false accusation” and the name stands inside an account. “Affair” stands in the title and nowhere as if both sides had a case. A monk and his servant vanished; Jews of the city were falsely accused and tortured, and some died; they were released after appeals from abroad. The charge is called false in the museum's voice, because every study says so. No detail of the charge is told. The page has two readers like the others.
- The Jews of Aleppo in December 1947 and the departure until the 1990s: dated, with counts and who counted.
- The Aleppo Codex: where it was kept, what burned, how it came to Jerusalem by the accounts of more than one witness. No word “rescued” or “stolen” in the museum's voice.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a state of 1840 is known only through what another state reports of it;
- a community has two bodies with two histories and one source.

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/{greek-orthodox-and-melkite,syriac-christians,armenians,maronites,syrian-jews}.md` | 5 files, or fewer with one row each in `docs/work-orders/QUESTIONS.md`; where S-04 made the record, its id |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | 400 to 700 words on the whole page; two accounts or more, each with a citation and at most 200 words; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3 |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-30b-five.md 5 content/en/group/greek-orthodox-and-melkite.md content/en/group/syriac-christians.md content/en/group/armenians.md content/en/group/maronites.md content/en/group/syrian-jews.md content/en/event/<slug>.md` | 0 open, 5 rows for each page: one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every church, council or author whom the page's sources name as a party has its account or stands among what the page says it lacks. |
| `for p in group/greek-orthodox-and-melkite group/syriac-christians group/armenians group/maronites group/syrian-jews; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where S-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `python3 -I docs/work-orders/proof.py unwritten`, after the build | the sentence “Its page is not written yet.” stands on the letters of `/az/group/` as often as there are records of the class `group` without a page in `dist/`; 0 faults |
| `grep -c damascus-in-1840 ingest/frames.json schema/perspectives.json`, and `check second-reader` | 1 or more in each, and the page has both readers' line; or 0 in each, and a row in `docs/work-orders/QUESTIONS.md` |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits and where you looked, with address and day.
