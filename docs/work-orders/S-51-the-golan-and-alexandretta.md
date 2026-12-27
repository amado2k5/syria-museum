# S-51 · The Golan, and the Sanjak of Alexandretta

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/templates/record.ts` (`CARDS` alone), `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 2 pages and 1 card; the core of each 400 to 600 words, each account 100 to 200 words. Counted from the two rows, section 5 and section 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The status of the Golan and the end of the Sanjak are told by resolutions, laws and dates, and each state and community says in its own words what it holds. The museum gives no verdict, and says so on every map.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.18; `docs/engineering/02-journeys.md`, section 4.
- “The note on the Golan” of this folder's README.

## Inputs

- **The frames of this order:**

1. **The row “The Golan”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: UN Security Council resolutions 242 and 497; the armistice and disengagement lines; counts of the displaced.
   - Perspectives, in this order: Findings of the Security Council and General Assembly; Academic consensus; Official positions of Israel and Syria; account of the Druze of the Golan.
   - The museum's own words: "the Golan, which Israel has held since June 1967"; the page gives the UN's term, "the occupied Syrian Golan", as the UN's; every map carries the same note.
   - Left to those who use them: "liberated"; "annexed" as a settled fact; "disputed".

2. **The row “The Sanjak of Alexandretta, 1936 to 1939”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: League of Nations decisions; the vote of 1938.
   - Perspectives, in this order: Finding of the League; Academic consensus; Official positions of Syria and Turkey; accounts of the communities of the province.
   - The museum's own words: "the Sanjak of Alexandretta, today's Hatay in Turkey": the same words as Turkey's museum.
   - Left to those who use them: "annexation"; "return"; "stolen province".

- **Sources, by whose account they carry:** **UN:** Security Council resolutions 242 (1967) and 497 (1981); the General Assembly's yearly resolution on “the occupied Syrian Golan” by number; the disengagement agreement of 1974, S/11302/Add.1; the reports of the force that observes it, by symbol; counts of the displaced with who counted. **Israel:** the Golan Heights Law of 14 December 1981 (Q2667243) in the text that its foreign ministry prints. **Syria:** its dated statements, by the table below. `un/a-42-202-s-18771-letter-1987.pdf` in the harvest is a letter of Israel on Syria's troops in Lebanon: it is no statement of Syria and says nothing on the Golan. **Druze of the Golan:** the declaration of 1981 of the people of the villages, in a printed text: **yes**; the reports of a body of the villages itself: **yes**, with who runs it (both missing); a report about them by a state or a rights body from outside: **no**. **Alexandretta:** the League's decisions of 1937, the statute of the Sanjak and the registration of voters of 1938 (missing); the treaties of 1921 and 1939, of which the Ankara agreement stands in `texts/wikisource/`; Foreign Relations, `frus`; dated statements of both states. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 26 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come” is not in hand: the title was written from catalogues and from knowledge, or a text was opened that says too little; ask `ground-work` for a book once, and compare title page and year before you cite it. A text that does not say what the page needs counts as missing too. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (S-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `golan-heights` | `Finding of the UN Security Council` | wished | S/RES/242 (1967), `texts/wikisource/en/United_Nations_Security_Council_Resolution_242`; S/RES/497 (1981), on the list for `ground-work` | harvest |
  | `golan-heights` | `Finding of the UN General Assembly` | wished | the last yearly resolution on “the occupied Syrian Golan” (step 5) | has to come |
  | `golan-heights` | `Academic consensus` | needed | Julian Cole Phillips, The Anti-Assad Campaign in the Occupied Golan Heights, 2011-2012 (L'Espace Politique 27, 2015), `https://journals.openedition.org/espacepolitique/3576`, CC BY-NC-ND 4.0: what became of the villages since 1967, and the refusal of Israeli citizenship; two more scholars, or the label is `Academic debate`. Also, when it can be read: Muhammad Muslih, The Golan: The Road to Occupation (Washington 1999) | opened on 26 December 2026 |
  | `golan-heights` | `Official position of Israel` | needed | the Golan Heights Law, 5742-1981, of 14 December 1981, Sefer ha-Hukim 1034, page 6. The ministry's page `https://www.gov.il/en/pages/golan-heights-law-14-dec-1981` shows its text in a browser and gave none to a program; the report of the Law Library of Congress, Israel: Legal Aspects of Ceding Israeli Territory (October 2018), part II B, tells it with that place, `https://tile.loc.gov/storage-services/service/ll/llglrd/2019668142/2019668142.pdf` | opened on 26 December 2026 |
  | `golan-heights` | `Official position of Syria` | needed | the president before the General Assembly, as the state's news agency reported it on 6 October 2026, `https://sana.sy/en/middle-east/2348678/`: the office and the date, as section 4 of the frames says | opened on 26 December 2026 |
  | `golan-heights` | `The Druze of the Golan's own account` | needed | the document of the Syrian citizens of the occupied heights of 25 March 1981. The Institute for Palestine Studies keeps a print, `https://archive.palestine-studies.org/ar/node/1080`; its host refuses us, so it is a link, and a print of the text comes from `ground-work`. Or Tayseer Mara'i and Usama Halabi, Life under Occupation in the Golan Heights, Journal of Palestine Studies 22 (1992) | has to come |
  | `the-sanjak-of-alexandretta` | `Finding of the League of Nations` | wished | Collection of Texts concerning the Sanjak of Alexandretta (Geneva, 21 June 1937), with the reports of 27 January and 29 May 1937, the Statute and the Fundamental Law | has to come |
  | `the-sanjak-of-alexandretta` | `Academic consensus` | needed | André Raymond, La Syrie, du Royaume arabe à l'indépendance (1914-1946), in La Syrie d'aujourd'hui (1980), `https://books.openedition.org/iremam/730`, open to read: the statute of 1937, the treaty of 4 July 1938, June 1939 and those who left. Also, when it can be read: Majid Khadduri, The Alexandretta Dispute, American Journal of International Law 39 (1945); Keith Watenpaugh, Creating Phantoms, International Journal of Middle East Studies 28 (1996); Sarah Shields, Fezzes in the River (New York 2011) | opened on 26 December 2026 |
  | `the-sanjak-of-alexandretta` | `Official position of Turkey` | needed | the communiqué of the Turkish government of July 1938, as the ambassador of the United States reports it on 13 July 1938, Foreign Relations 1938, volume II, document 851, `modern/frus/volumes/frus1938v02.xml`; the agreement of 23 June 1939, League of Nations Official Journal, July and August 1939, pages 356 to 360, on the list | harvest |
  | `the-sanjak-of-alexandretta` | `Official position of Syria` | needed | none known: a dated protest of the Syrian government or chamber of 1937 to 1939 | missing |
  | `the-sanjak-of-alexandretta` | `The Armenian community's own account` | needed | none known: a text by a person of the villages that left the province in 1939 | missing |
  | `the-sanjak-of-alexandretta` | `The Turkmen community's own account`, `The Alawite community's own account`, `The Greek Orthodox and Melkite communities' own account` | wished | none known of the province | missing |

  **What is not in hand today,** by `proof.py sources`. **Waits today, a warning and no decision,** because S-09a and step 1 look first: `the-sanjak-of-alexandretta`: without `Official position of Syria`, `The Armenian community's own account`. Look at: the notes of the Syrian government and the debates of its chamber of 1936 to 1939; for the Armenians the prelacy of Aleppo, the associations of the villages of Musa Dagh and Kessab, and theses. **One gap:** `golan-heights`: `The Druze of the Golan's own account` is the one gap. Look at: associations of the five villages, their centres for law and for human rights, and what they print of the document of 25 March 1981. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json`, its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards and their lines in `CARDS`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-golan-and-alexandretta.json` with the step `{ "name": "the-golan-and-alexandretta", "run": "selected", "stage": "library", "list": "the-golan-and-alexandretta" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-51-the-golan-and-alexandretta` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “has to come” or “missing”: first in `docs/work-orders/accounts-found.md`, where S-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that S-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `place/golan-heights` | “The Golan” (Q83210): the example page of kind B |
   | `topic/the-sanjak-of-alexandretta` | “The Sanjak of Alexandretta, 1936 to 1939” (Q1657225) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "place/golan-heights":{"frame":"the-golan","kind":"B","labels":["Finding of the UN Security Council","Finding of the UN General Assembly","Academic consensus","Official position of Israel","Official position of Syria","The Druze of the Golan's own account"],"left_to_others":["liberated","annexed","disputed"],"way_out":"area/south"},
   "topic/the-sanjak-of-alexandretta":{"frame":"sanjak-of-alexandretta","kind":"B","labels":["Finding of the League of Nations","Academic consensus","Official position of Syria","Official position of Turkey","The Turkmen community's own account","The Alawite community's own account","The Armenian community's own account","The Greek Orthodox and Melkite communities' own account"],"left_to_others":["annexation","return","stolen province"],"way_out":"period/faisals-kingdom-and-the-french-mandate"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and nothing of it is committed but its record.

   **The records.** Label, `desc`, `tie` and frame of each:

   ```json
   {"id":"place/golan-heights","kind":"region","label":"The Golan","desc":"The high land between Mount Hermon and the Yarmouk, which Israel has held since June 1967.","imp":2,"flags":["contested"],"x":{"frame":"the-golan"}},
   {"id":"topic/the-sanjak-of-alexandretta","kind":"history","label":"The Sanjak of Alexandretta, 1936 to 1939","desc":"The Sanjak of Alexandretta, today's Hatay in Turkey, between 1936 and 1939.","tie":"The Sanjak was part of Syria under the French Mandate until 1938.","imp":2,"flags":["contested"],"x":{"frame":"sanjak-of-alexandretta"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-golan-and-alexandretta.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where S-04 has not written it, and the kind stays as the import has it.

   Where S-04 or S-02 made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   Write the Golan first. The record is a place that S-02 or its frame brings, so its frame stands in `ingest/frames.json`; `schema/flags.json` of the engine did not allow the flag `below-floor` on a place on 26 December 2026 (the row for `engine` in `docs/work-orders/QUESTIONS.md`): if the import stops there, stop and tell. When no source of the Druze of the Golan has been read, their account on the page stands open with its one sentence, and the card leaves the label out and says so in `open`.
3. **Write these cards** in `content/tensions/`, each in the shape that “The readings of a tension card” prints, its accounts in the order of the framed page of the same subject, and place each by a line of `CARDS` in `site/templates/record.ts` (record id to card; a record carries one card):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `whose-is-the-golan.json`, “Whose is the Golan” | `Finding of the UN Security Council`; `Official position of Israel`; `Official position of Syria`; `The Druze of the Golan's own account` | `place/golan-heights` |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `place/golan-heights` | `["in_area","area/south"]`, which the importer writes when the item states the governorate of Quneitra, Q219690. If it does not, a row of `rels` in `schema/record-fixes.json` with `"pred":"in_area","target":"area/south"`, `"alone":true` and the words of its source |
   | `topic/the-sanjak-of-alexandretta` | `tie`: “The Sanjak was part of Syria under the French Mandate until 1938.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. **Papers of the United Nations** (this folder's README: nobody waits for one). Ask for each by its number, and until it is there:

   | Paper | What rests on it | What the page tells without it |
   |---|---|---|
   | S/RES/242 (1967) | `Finding of the UN Security Council` | its text is in the harvest, `texts/wikisource/en/United_Nations_Security_Council_Resolution_242`: name the resolution and Wikisource |
   | S/RES/497 (1981) | the same account: what the Council said of the law of 14 December 1981 | the date and the number, and its words only as an open source prints them, for example Foreign Relations of the United States or a study; both are named |
   | S/11302/Add.1 (1974), with its map; S/RES/350 (1974) | the agreement on disengagement, its two lines and the area between them | resolution 350 is in the harvest at `texts/wikisource/en/`. The date and the parties are told; no line is described or drawn |
   | the last yearly resolution of the General Assembly on “the occupied Syrian Golan” | `Finding of the UN General Assembly` | the label stays away. The UN's term stands in the museum's note all the same: the founder decided its words |
   | one report of the UN force on the Golan | the counts of incidents and of the presence since December 2024 | a dated sentence from the statements of the two states, each attributed, and no count |

   The closing part of the page names each paper that was not read.
6. Read `/area/south/`, `/map/`, `/place/`, the pages of the towns of the Golan and the colophon: “The note on the Golan” stands on each, and no page says more about the status than the row does. Repair what S-21 wrote, and give S-30c the words of this page.
7. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap, or let the page wait. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
8. Two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “the Golan, which Israel has held since June 1967”. “The occupied Syrian Golan” is given as the UN's term. “liberated”, “annexed” as a settled fact and “disputed” stand with those who say them.
- The words for the second page are those of Turkey's museum, to the letter: “the Sanjak of Alexandretta, today's Hatay in Turkey”.
- **The held items** of the type Q582706 (75, by S-02) come in with this order only as places of a kind that the frame allows: “a settlement that Israel built in the Golan since 1967”, each with its year and source, and the UN's and Israel's words on the page of the Golan. If the schema has no plain kind for them, they stay held, and the page gives their number with who counted.
- **The villages of before June 1967** that no longer stand have a list on the page with who counted them, and a record where a source names and places them.
- The recognition by the United States in March 2019 is that state's dated position.
- Since December 2024 Israel's forces have held places beyond the line of 1974: dated, by UN documents, in the museum's words for states.
- A map on these pages is a map of the museum (S-60) or none. An old official map may be shown as a document of its maker, with year and maker in the caption.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an official map or statement of one state is the only source for a line: **the source of a disputed line is the founder's to choose; until then no line is drawn, and the museum's note stands;**
- a count of the displaced of 1967 has two numbers far apart from the two states;
- a body of the villages is close to one of the two states and says so.
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page and card of this order | the line in `content/reviews/pages.json` holds for the present words; a page that waits has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/place/golan-heights.md content/en/topic/the-sanjak-of-alexandretta.md` | core 400 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its id in `docs/work-orders/QUESTIONS.md` and is passed over |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-51-five.md 5 content/en/place/golan-heights.md content/en/topic/the-sanjak-of-alexandretta.md` | 0 open, 5 rows for each page: one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every state that the resolutions name, and the United States for 2019, stands on the page or in its list of gaps. |
| `for p in place/golan-heights topic/the-sanjak-of-alexandretta; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| `grep -L "The Golan, which Israel has held since June 1967" dist/area/south/index.html dist/map/index.html dist/place/index.html dist/place/golan-heights/index.html` | prints nothing |
| `node .engine/bin/museum.ts ingest --plan` | the 75 held items are taken in or still held, and the plan says which; `hold_types` in `ingest/places.json` agrees |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
