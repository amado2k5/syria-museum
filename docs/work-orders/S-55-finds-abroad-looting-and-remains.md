# S-55 · Finds abroad, looting, and human remains

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/templates/record.ts` (`CARDS` alone), `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 7 pages and 1 card; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the row; the page on Dura-Europos is done and counts as the example |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Whoever sees a bust of Palmyra in another country can read here how it left, by the words of the museum that keeps it, the law of its day, and what is not known.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.18; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The paintings of the synagogue of Dura-Europos; the finds of Palmyra, Ugarit, Mari and Tell Halaf abroad; looting since 2011; human remains from the tombs”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: G.
   - The agreed core is taken from: each holder's own statement; the antiquities laws of the Mandate; UNESCO and police records.
   - Perspectives, in this order: Holder's statement, in the agreed core; Academic consensus or debate; Official position of Syria.
   - The museum's own words: excavated, divided under the law of <year>, exported, looted, returned.
   - Left to those who use them: "gift"; "rescued"; "saved".

- **Sources, by whose account they carry:** **Holders:** the Louvre (Q19675), whose collection pages give the way of entry of each object, for Ugarit, Mari and Palmyra; the Ny Carlsberg Glyptotek (Q1140507) and the open archive and diaries of Ingholt (`figshare`) for Palmyra; the Hermitage in Saint Petersburg for the stone with the tariff (look up its Q number), and the Istanbul Archaeology Museums (Q636978); the Vorderasiatisches Museum (Q542084), the British Museum (Q6373, refuses us: a link) and the Met for Tell Halaf; the records of S-05 with their numbers. Each holder is read on its own page, after its robots.txt, with the day. **Laws:** the Ottoman law of 1884; the High Commissioner's orders 207 of 1926 and 166 of 1933 (their texts are missing; Griswold tells of the first); Syria's decree 222 of 1963. **Scholars:** Griswold, Baird 2020, Casana and Laugier 2017, all sources of the slice; Oppenheim 1931 on his own division, `dertellhalafundd0010oppe`; the study by satellite, `articles/pmc/PMC5708659/`. **Police and return:** the statement of the court or office that seized or returned a thing, dated; the return of 23 objects from France in July 2026 is a source of the slice. **Syria:** the National Museums of Damascus (Q617254) and Aleppo (Q1164599) in their own words, dated: **yes** for the position of Syria, as is a statement of the Directorate-General (missing). Until one is read, this account stands open on each page with its one sentence, and a page needs its academic account in full. The holders and the scholars are **no** voice of the state. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 26 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come” is not in hand: the title was written from catalogues and from knowledge, or a text was opened that says too little; ask `ground-work` for a book once, and compare title page and year before you cite it. A text that does not say what the page needs counts as missing too. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (S-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `dura-europos-synagogue` | `Academic consensus` | needed | Baird 2020 and Griswold, both sources of the slice, for the excavation and the division of its finds. Also, when it can be read: Carl H. Kraeling, The Synagogue, Final Report VIII, part 1 (New Haven 1956) | in the museum |
  | `the-finds-of-palmyra-abroad` | `Academic debate` | needed | Griswold; Rubina Raja and others on the diaries of Harald Ingholt, `figshare` | harvest |
  | `the-finds-of-ugarit-abroad`, `the-finds-of-mari-abroad` | `Academic debate` | needed | Griswold on the law and on the Louvre, for the years that the study covers | harvest |
  | `the-finds-of-tell-halaf-abroad` | `Academic debate` | needed | Lionel Gossman, The Passion of Max von Oppenheim (Cambridge 2013), chapter 8, `https://books.openedition.org/obp/1681`, CC BY 4.0: what stayed at Aleppo and what went to Berlin. Also, when it can be read: Lutz Martin and Nadja Cholidis, Die geretteten Götter aus dem Palast vom Tell Halaf (Berlin 2011). In the queue: Oppenheim 1931, `dertellhalafundd0010oppe`, on his own division | opened on 26 December 2026 |
  | `the-looting-of-sites-since-2011` | `Academic debate` | needed | Casana and Laugier 2017; `articles/pmc/PMC5708659/` | harvest |
  | `human-remains-from-the-tombs-of-palmyra` | `Academic debate` | needed | none known: a study that says who keeps them | missing |
  | `dura-europos-synagogue`, `the-finds-of-palmyra-abroad`, `the-finds-of-ugarit-abroad`, `the-finds-of-mari-abroad`, `the-finds-of-tell-halaf-abroad`, `the-looting-of-sites-since-2011` | `Official position of Syria` | needed | the Law on Antiquities, Legislative Decree 222 of 1963, and the words of the ministry of foreign affairs of July 2026 on antiquities held abroad: `source/syria-law-on-antiquities` and `source/aawsat-returned-objects-2026`, as the slice's page on Dura-Europos cites them. Neither names these finds, and the page says so | in the museum |
  | `human-remains-from-the-tombs-of-palmyra` | `Official position of Syria` | needed | none known: the slice's two sources do not speak of remains | missing |

  **What is not in hand today,** by `proof.py sources`. **Waits today, a warning and no decision,** because S-09a and step 1 look first: `human-remains-from-the-tombs-of-palmyra`: without `Academic debate`, `Official position of Syria`, and with no account in hand. Look at: the catalogues of the museums that hold them, open studies of the bones and mummies, and theses on the tombs. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` is **the finished page of this kind:** read it whole, with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json` and its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards and their lines in `CARDS`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/finds-abroad-looting-and-remains.json` with the step `{ "name": "finds-abroad-looting-and-remains", "run": "selected", "stage": "library", "list": "finds-abroad-looting-and-remains" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-55-finds-abroad-looting-and-remains` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “has to come” or “missing”: first in `docs/work-orders/accounts-found.md`, where S-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that S-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `monument/dura-europos-synagogue` | “The paintings of the synagogue of Dura-Europos” (Q1577089) |
   | `topic/the-finds-of-palmyra-abroad` | “The finds of Palmyra in museums abroad” |
   | `topic/the-finds-of-ugarit-abroad` | “The finds of Ugarit in museums abroad” |
   | `topic/the-finds-of-mari-abroad` | “The finds of Mari in museums abroad” |
   | `topic/the-finds-of-tell-halaf-abroad` | “The finds of Tell Halaf in museums abroad” |
   | `topic/the-looting-of-sites-since-2011` | “The looting of sites since 2011” |
   | `topic/human-remains-from-the-tombs-of-palmyra` | “Human remains from the tombs of Palmyra” |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "monument/dura-europos-synagogue":{"frame":"dura-europos-synagogue","kind":"G","labels":["Academic consensus","Official position of Syria"],"left_to_others":["gift","rescued","saved"],"way_out":"place/dura-europos"},
   "topic/the-finds-of-palmyra-abroad":{"frame":"finds-abroad","kind":"G","labels":["Academic debate","Official position of Syria"],"left_to_others":["gift","rescued","saved"],"way_out":"place/palmyra"},
   "topic/the-finds-of-ugarit-abroad":{"frame":"finds-abroad","kind":"G","labels":["Academic debate","Official position of Syria"],"left_to_others":["gift","rescued","saved"],"way_out":"place/ugarit"},
   "topic/the-finds-of-mari-abroad":{"frame":"finds-abroad","kind":"G","labels":["Academic debate","Official position of Syria"],"left_to_others":["gift","rescued","saved"],"way_out":"place/mari"},
   "topic/the-finds-of-tell-halaf-abroad":{"frame":"finds-abroad","kind":"G","labels":["Academic debate","Official position of Syria"],"left_to_others":["gift","rescued","saved"],"way_out":"place/tell-halaf"},
   "topic/the-looting-of-sites-since-2011":{"frame":"looting-since-2011","kind":"G","labels":["Academic debate","Official position of Syria"],"left_to_others":["gift","rescued","saved"],"way_out":"period/the-republic"},
   "topic/human-remains-from-the-tombs-of-palmyra":{"frame":"remains-from-palmyra","kind":"G","labels":["Academic debate","Official position of Syria"],"left_to_others":["gift","rescued","saved"],"way_out":"place/palmyra"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and nothing of it is committed but its record.

   **The records.** Label, `desc`, `tie` and frame of each:

   ```json
   {"id":"monument/dura-europos-synagogue","kind":"synagogue","label":"The paintings of the synagogue of Dura-Europos","desc":"The house of prayer of the Jews of Dura-Europos, with walls that were painted in the third century.","imp":2,"x":{"frame":"dura-europos-synagogue"}},
   {"id":"topic/the-finds-of-palmyra-abroad","kind":"history","label":"The finds of Palmyra in museums abroad","desc":"What was found at Palmyra and is kept in museums of other countries.","tie":"They were found at Palmyra.","imp":2,"x":{"frame":"finds-abroad"}},
   {"id":"topic/the-finds-of-ugarit-abroad","kind":"history","label":"The finds of Ugarit in museums abroad","desc":"What was found at Ugarit and is kept in museums of other countries.","tie":"They were found at Ras Shamra.","imp":2,"x":{"frame":"finds-abroad"}},
   {"id":"topic/the-finds-of-mari-abroad","kind":"history","label":"The finds of Mari in museums abroad","desc":"What was found at Mari and is kept in museums of other countries.","tie":"They were found at Tell Hariri.","imp":2,"x":{"frame":"finds-abroad"}},
   {"id":"topic/the-finds-of-tell-halaf-abroad","kind":"history","label":"The finds of Tell Halaf in museums abroad","desc":"What was found at Tell Halaf and is kept in museums of other countries.","tie":"They were found at Tell Halaf.","imp":2,"x":{"frame":"finds-abroad"}},
   {"id":"topic/the-looting-of-sites-since-2011","kind":"history","label":"The looting of sites since 2011","desc":"What studies and courts say of the digging without a permit at the sites of Syria since 2011.","tie":"The sites that this page names lie in Syria.","imp":2,"x":{"frame":"looting-since-2011"}},
   {"id":"topic/human-remains-from-the-tombs-of-palmyra","kind":"history","label":"Human remains from the tombs of Palmyra","desc":"The human remains from the tombs of Palmyra that museums keep.","tie":"They come from tombs of Palmyra.","imp":2,"x":{"frame":"remains-from-palmyra"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/finds-abroad-looting-and-remains.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where S-04 has not written it, and the kind stays as the import has it.

   Where S-04 or S-02 made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.
3. **Write these cards** in `content/tensions/`, each in the shape that “The readings of a tension card” prints, its accounts in the order of the framed page of the same subject, and place each by a line of `CARDS` in `site/templates/record.ts` (record id to card; a record carries one card):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `the-division-of-finds-under-the-mandate.json`, “The division of finds under the Mandate: law or loss” | the laws of the time and the holders' statements, in `agreed`; `Academic debate`, two scholars by name; `Official position of Syria` | `topic/the-finds-of-ugarit-abroad`, because the page of Dura-Europos has a card already |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `monument/dura-europos-synagogue` | `["located_in","place/dura-europos"]` |
   | `topic/the-finds-of-palmyra-abroad` | `tie`: “They were found at Palmyra.” |
   | `topic/the-finds-of-ugarit-abroad` | `tie`: “They were found at Ras Shamra.” |
   | `topic/the-finds-of-mari-abroad` | `tie`: “They were found at Tell Hariri.” |
   | `topic/the-finds-of-tell-halaf-abroad` | `tie`: “They were found at Tell Halaf.” |
   | `topic/the-looting-of-sites-since-2011` | `tie`: “The sites that this page names lie in Syria.” |
   | `topic/human-remains-from-the-tombs-of-palmyra` | `tie`: “They come from tombs of Palmyra.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Give each museum abroad that a page names a record of the class `holder`, by hand, with its Q number and its country, where S-01 and S-05 made none; an object that is only linked has no record.
6. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap, or let the page wait. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
7. Two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “excavated, divided under the law of <year>, exported, looted, returned”: each only when a document says it. “gift”, “rescued” and “saved” belong to those who use them, or stand in a quoted number of a holder.
- **“Holder's statement”** is no label. It stands in the agreed core, attributed and dated: “The record of the Louvre, read in <month and year>, says …”.
- **The paintings of the synagogue show prophets: the text is full, and no picture of them is shown, linked or described face by face.** The page says that the museum shows none, and why.
- The Tell Halaf statues that burned in Berlin in 1943 and were put together again: by the holder's words, with the count and who counted.
- Looting: by satellite studies and court papers, by period and by who held the area, as the study says. No price, no route, no dealer who may be living, no place that a looter could use.
- Human remains: words, no photograph, no link to a picture of them. The page says who keeps them and who has asked for them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's page has changed since the harvest: cite the page as read, with its day;
- an object of S-05 has a gap in its provenance after 1970: name the gap in the holder's words, and ask before calling it anything;
- a study of looting names a blocked organisation in its title.
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page and card of this order | the line in `content/reviews/pages.json` holds for the present words; a page that waits has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/monument/dura-europos-synagogue.md content/en/topic/the-finds-of-palmyra-abroad.md content/en/topic/the-finds-of-ugarit-abroad.md content/en/topic/the-finds-of-mari-abroad.md content/en/topic/the-finds-of-tell-halaf-abroad.md content/en/topic/the-looting-of-sites-since-2011.md content/en/topic/human-remains-from-the-tombs-of-palmyra.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its id in `docs/work-orders/QUESTIONS.md` and is passed over |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-55-five.md 5 content/en/monument/dura-europos-synagogue.md content/en/topic/the-finds-of-palmyra-abroad.md content/en/topic/the-finds-of-ugarit-abroad.md content/en/topic/the-finds-of-mari-abroad.md content/en/topic/the-finds-of-tell-halaf-abroad.md content/en/topic/the-looting-of-sites-since-2011.md content/en/topic/human-remains-from-the-tombs-of-palmyra.md` | 0 open, 5 rows for each page: one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: Order 207 of 1926 is tied to a division only by a source that ties them. Test 5: that order is known through Griswold, and the page says so. |
| `for p in monument/dura-europos-synagogue topic/the-finds-of-palmyra-abroad topic/the-finds-of-ugarit-abroad topic/the-finds-of-mari-abroad topic/the-finds-of-tell-halaf-abroad topic/the-looting-of-sites-since-2011 topic/human-remains-from-the-tombs-of-palmyra; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| `node .engine/bin/museum.ts check depiction` | passes: no picture stands on the page of the synagogue |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
