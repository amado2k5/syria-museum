# S-50c · What was destroyed: Palmyra, Aleppo, Bosra, the limestone villages and the Crac

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the row of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A visitor who asks what still stands gets an answer building by building, with the day, the source and who did it as the source states it.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.18; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The destruction at Palmyra, Aleppo, Bosra, the limestone villages and the Crac des Chevaliers”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and G.
   - The agreed core is taken from: UNESCO reports; academic damage surveys.
   - Perspectives, in this order: Finding of UNESCO; Academic consensus; Official position of Syria.
   - The museum's own words: destroyed, blew up, shelled, looted, by "an armed group", by "the army", by "an air strike of <state>", as the report states.
   - Left to those who use them: a group's stated reasons, which are not repeated.

- **Sources, by whose account they carry:** **UNESCO:** its reports and the decisions of the World Heritage Committee by number (step 5). **Damage surveys:** UNOSAT's sets of 2016 on Aleppo and Palmyra, `modern/heritage-damage/unosat-aleppo-2016/` and `unosat-palmyra-2016/`; the study of Homs and others in `zenodo`, `homs-destruction-of-cultural-heritage-dissertation` and `syria-heritage-damage-remote-sensing-mobaied`; Casana and Laugier 2017, a source of the slice; the study by satellite in `articles/pmc/PMC5708659/`; the article on the temple of Bel, `articles/mdpi/`; Baird 2020, a source of the slice. **Syria:** the Directorate-General of Antiquities and Museums in its own reports, dated (its pages may refuse us). The two resolutions of the Security Council on heritage are held by the ground work for the founder: cite them by number only when the founder has released them. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 26 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come” is not in hand: the title was written from catalogues and from knowledge, or a text was opened that says too little; ask `ground-work` for a book once, and compare title page and year before you cite it. A text that does not say what the page needs counts as missing too. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (S-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-destruction-at-palmyra` | `Finding of UNESCO` | wished | the report on the mission to Palmyra of April 2016 (step 5) | has to come |
  | `the-damage-to-aleppo` | `Finding of UNESCO` | wished | UNESCO and UNITAR-UNOSAT, Five Years of Conflict: The State of Cultural Heritage in the Ancient City of Aleppo (Paris 2018) | has to come |
  | `the-damage-to-bosra-the-limestone-villages-and-the-crac` | `Finding of UNESCO` | wished | the decision of the World Heritage Committee of June 2013 on the six sites (step 5) | has to come |
  | `the-destruction-at-palmyra`, `the-damage-to-aleppo`, `the-damage-to-bosra-the-limestone-villages-and-the-crac` | `Academic consensus` | needed | Casana and Laugier 2017 and Baird 2020, both sources of the slice; `articles/pmc/PMC5708659/`; for Aleppo and Palmyra the sets of UNOSAT of 2016 in `modern/heritage-damage/` | harvest |
  | `the-destruction-at-palmyra`, `the-damage-to-aleppo`, `the-damage-to-bosra-the-limestone-villages-and-the-crac` | `Official position of Syria` | needed for `the-damage-to-aleppo`, `the-damage-to-bosra-the-limestone-villages-and-the-crac`; else wished | none known: a dated report of the Directorate-General of Antiquities and Museums, by title and address. A search names figures of its director on Aleppo of May 2017 and an assessment of Palmyra of April 2017, in the state's news agency and on the Directorate's own site: look there first | missing |

  **What is not in hand today,** by `proof.py sources`. **Waits today, a warning and no decision,** because S-09a and step 1 look first: `the-destruction-at-palmyra`: every needed account is there, but it is the only one in hand. Look at: a dated report of the Directorate-General of Antiquities and Museums, April 2016 and April 2017, on its own site and in the state's news agency. `the-damage-to-aleppo`: without `Official position of Syria`, and with one account in hand. Look at: a dated report of the Directorate-General of Antiquities and Museums, from May 2017 on, on its own site and in the state's news agency. `the-damage-to-bosra-the-limestone-villages-and-the-crac`: without `Official position of Syria`, and with one account in hand. Look at: the yearly reports of the Directorate-General of Antiquities and Museums on the damage, 2013 to 2018, on its own site and in the state's news agency. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json`, its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/what-was-destroyed.json` with the step `{ "name": "what-was-destroyed", "run": "selected", "stage": "library", "list": "what-was-destroyed" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-50c-what-was-destroyed` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “has to come” or “missing”: first in `docs/work-orders/accounts-found.md`, where S-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that S-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `topic/the-destruction-at-palmyra` | “The destruction at Palmyra, 2015 to 2017” |
   | `topic/the-damage-to-aleppo` | “The damage to the old city of Aleppo since 2012” |
   | `topic/the-damage-to-bosra-the-limestone-villages-and-the-crac` | “The damage to Bosra, the limestone villages and the Crac des Chevaliers” |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "topic/the-destruction-at-palmyra":{"frame":"destroyed-monuments","kind":"A","order":"modern","labels":["Finding of UNESCO","Academic consensus","Official position of Syria"],"left_to_others":["idols","liberated"],"way_out":"place/palmyra"},
   "topic/the-damage-to-aleppo":{"frame":"destroyed-monuments","kind":"A","order":"modern","labels":["Finding of UNESCO","Academic consensus","Official position of Syria"],"left_to_others":["idols","liberated"],"way_out":"place/aleppo"},
   "topic/the-damage-to-bosra-the-limestone-villages-and-the-crac":{"frame":"destroyed-monuments","kind":"A","order":"modern","labels":["Finding of UNESCO","Academic consensus","Official position of Syria"],"left_to_others":["idols","liberated"],"way_out":"area/orontes"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and nothing of it is committed but its record.

   **The records.** Label, `desc`, `tie` and frame of each:

   ```json
   {"id":"topic/the-destruction-at-palmyra","kind":"history","label":"The destruction at Palmyra, 2015 to 2017","desc":"What was destroyed at Palmyra between 2015 and 2017, building by building.","tie":"The temples of Bel and Baalshamin stood at Palmyra.","imp":2,"flags":["contested"],"x":{"frame":"destroyed-monuments"}},
   {"id":"topic/the-damage-to-aleppo","kind":"history","label":"The damage to the old city of Aleppo since 2012","desc":"What was damaged in the old city of Aleppo since 2012, building by building.","tie":"The old city of Aleppo was damaged in the war.","imp":2,"flags":["contested"],"x":{"frame":"destroyed-monuments"}},
   {"id":"topic/the-damage-to-bosra-the-limestone-villages-and-the-crac","kind":"history","label":"The damage to Bosra, the limestone villages and the Crac des Chevaliers","desc":"What was damaged at Bosra, in the limestone villages and at the Crac des Chevaliers since 2011.","tie":"These sites are on the World Heritage List for Syria.","imp":2,"flags":["contested"],"x":{"frame":"destroyed-monuments"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/what-was-destroyed.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where S-04 has not written it, and the kind stays as the import has it.

   Where S-04 or S-02 made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-destruction-at-palmyra` | `tie`: “The temples of Bel and Baalshamin stood at Palmyra.” |
   | `topic/the-damage-to-aleppo` | `tie`: “The old city of Aleppo was damaged in the war.” |
   | `topic/the-damage-to-bosra-the-limestone-villages-and-the-crac` | `tie`: “These sites are on the World Heritage List for Syria.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. **Papers of the United Nations** (this folder's README: nobody waits for one). Ask for each by its number, and until it is there:

   | Paper | What rests on it | What the page tells without it |
   |---|---|---|
   | UNESCO's report on the mission to Palmyra of April 2016, and on the emergency mission to Aleppo of January 2017 | `Finding of UNESCO` on the first two pages | the surveys of UNOSAT in the harvest, Casana and Laugier 2017, PMC5708659 and Baird 2020 under the academic label; the Directorate-General under the official one. Two accounts are enough for each page |
   | the decisions of the World Heritage Committee of 2013 on the six sites of Syria in danger | the sentence that all six are on the list of sites in danger | the sentence stands when an open study prints the decision; both are named. Else it is left out |

   The closing part of the page names each paper that was not read.
6. Read the accounts of the buildings that S-17, S-18, S-19b and S-19d wrote: each says what stood, one dated line on the damage, and links here once the page is read. Repair what differs.
7. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap, or let the page wait. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
8. Two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- Destroyed, blew up, shelled, looted; “an armed group”, “the army”, “an air strike of <state>”, as the report states. A stated reason of a group is not repeated.
- Each building has one row: what it was, what happened, on which day, by whom as which report states it, what stands today and as of when.
- **No picture of a ruin as decoration, and no pair “before and after”.** One survey picture or map for each page at most, as a document, with maker and day.
- Khaled al-Asaad, who kept the antiquities of Palmyra for forty years and was killed there in August 2015, has his record: his work first, then one sentence on his death with its source, without details.
- What is rebuilt, by whom and with whose money: dated, with its source and no praise.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two reports give the damage of one building to two sides;
- the only source for a building is the statement of a side in the war;
- the file on heritage that was withdrawn by the ground work (decision 21) would be needed.
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the line in `content/reviews/pages.json` holds for the present words; a page that waits has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-destruction-at-palmyra.md content/en/topic/the-damage-to-aleppo.md content/en/topic/the-damage-to-bosra-the-limestone-villages-and-the-crac.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its id in `docs/work-orders/QUESTIONS.md` and is passed over |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-50c-five.md 5 content/en/topic/the-destruction-at-palmyra.md content/en/topic/the-damage-to-aleppo.md content/en/topic/the-damage-to-bosra-the-limestone-villages-and-the-crac.md` | 0 open, 5 rows for each page: one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: a survey by satellite that says “possible damage” is not told as “damaged”. |
| `for p in topic/the-destruction-at-palmyra topic/the-damage-to-aleppo topic/the-damage-to-bosra-the-limestone-villages-and-the-crac; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
