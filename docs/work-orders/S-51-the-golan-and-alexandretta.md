# S-51 · The Golan, and the Sanjak of Alexandretta

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/templates/record.ts` (`CARDS` alone), `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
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

- **Sources, by whose account they carry:** **UN:** Security Council resolutions 242 (1967) and 497 (1981); the General Assembly's yearly resolution on “the occupied Syrian Golan” by number; the disengagement agreement of 1974, S/11302/Add.1; the reports of the force that observes it, by symbol; counts of the displaced with who counted. **Israel:** the Golan Heights Law of 14 December 1981 (Q2667243) in the text that its foreign ministry prints. **Syria:** its statements to the United Nations, dated, the letter of 1987 in the harvest among them, `un/a-42-202-s-18771-letter-1987.pdf` below `$MUSEUM_RAW/sources-raw/read-only/`. **Druze of the Golan:** the declaration of 1981 of the people of the villages, in a printed text; the reports of a body of the villages itself (both missing). **Alexandretta:** the League's decisions of 1937, the statute of the Sanjak and the registration of voters of 1938 (missing); the treaties of 1921 and 1939, of which the Ankara agreement stands in `texts/wikisource/`; Foreign Relations, `frus`; dated statements of both states. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json`, its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards and their lines in `CARDS`; `content/reviews/pages.json`; `schema/record-fixes.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/the-golan-and-alexandretta.json` with the step `{ "name": "the-golan-and-alexandretta", "run": "selected", "stage": "library", "list": "the-golan-and-alexandretta" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-51-the-golan-and-alexandretta` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `place/golan-heights` | “The Golan” (Q83210): the example page of kind B |
   | `topic/the-sanjak-of-alexandretta` | “The Sanjak of Alexandretta, 1936 to 1939” (Q1657225) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "place/golan-heights":{"frame":"the-golan","kind":"B","labels":["Finding of the UN Security Council","Finding of the UN General Assembly","Academic consensus","Official position of Israel","Official position of Syria","The Druze of the Golan's own account"],"left_to_others":["liberated","annexed","disputed"],"way_out":"area/south"},
   "topic/the-sanjak-of-alexandretta":{"frame":"sanjak-of-alexandretta","kind":"B","labels":["Finding of the League of Nations","Academic consensus","Official position of Syria","Official position of Turkey","Turkmen's own account","Alawite's own account","Armenian's own account","Greek Orthodox and Melkite's own account"],"left_to_others":["annexation","return","stolen province"],"way_out":"period/faisals-kingdom-and-the-french-mandate"}
   ```

   A label without a source of its holder is taken out of the row, and the page says so (“A framed page”, steps 1 and 4).

   **The records.** For a page whose record no import made, this row goes into `ingest/selected/the-golan-and-alexandretta.json`; “Records by hand” says what you add. For one that an import made, its label, `desc` and `x.frame` come from here, through `schema/record-fixes.json`:

   ```json
   {"id":"place/golan-heights","kind":"region","label":"The Golan","desc":"The high land between Mount Hermon and the Yarmouk, which Israel has held since June 1967.","imp":2,"flags":["contested"],"x":{"frame":"the-golan"}},
   {"id":"topic/the-sanjak-of-alexandretta","kind":"history","label":"The Sanjak of Alexandretta, 1936 to 1939","desc":"The Sanjak of Alexandretta, today's Hatay in Turkey, between 1936 and 1939.","tie":"The Sanjak was part of Syria under the French Mandate until 1938.","imp":2,"flags":["contested"],"x":{"frame":"sanjak-of-alexandretta"}}
   ```

   Where S-04 or S-02 made the record under another id, that id stands here and in `frames`: look by the Q number.

   Write the Golan first. When no source of the Druze of the Golan has been read, the card leaves the label out and says so in `open`.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, as “The readings of a tension card” says, and place each by a line of `CARDS` in `site/templates/record.ts` (record id to card; a record carries one card):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `whose-is-the-golan.json`, “Whose is the Golan” | `Finding of the UN Security Council`; `Official position of Israel`; `Official position of Syria`; `The Druze of the Golan's own account` | `place/golan-heights` |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `place/golan-heights` | `["part_of","area/south"]`, as S-02 made it |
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
7. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
8. Two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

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
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 2 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/place/golan-heights.md content/en/topic/the-sanjak-of-alexandretta.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-51-five.md 10` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every state that the resolutions name, and the United States for 2019, stands on the page or in its list of gaps. |
| `for p in place/golan-heights topic/the-sanjak-of-alexandretta; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| `grep -L "The Golan, which Israel has held since June 1967" dist/area/south/index.html dist/map/index.html dist/place/index.html dist/place/golan-heights/index.html` | prints nothing |
| `node .engine/bin/museum.ts ingest --plan` | the 75 held items are taken in or still held, and the plan says which; `hold_types` in `ingest/places.json` agrees |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
