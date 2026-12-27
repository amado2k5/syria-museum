# S-52 · The war since 2011, December 2024, and the killings of 2025

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/templates/record.ts` (`CARDS` alone), `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 4 pages and 1 card; the core of each 400 to 600 words, each account 100 to 200 words. Counted from the three rows, section 5 and section 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A person who lived through it, and a person who knows only the news, find the same page: what UN bodies found and counted, what each state said, what communities say, and what is not known.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.18; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The war since 2011”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: C.
   - The agreed core is taken from: Reports of the UN Commission of Inquiry; counts of the UN human rights office; findings on chemical weapons; UN refugee counts.
   - Perspectives, in this order: Findings of UN bodies; Academic consensus or debate; Official positions of Syria (dated) and of the states that took part; the accounts of each community.
   - The museum's own words: "the war in Syria since 2011"; "the government of Bashar al-Assad"; "armed opposition groups"; "an armed group"; "Kurdish-led forces in the north-east"; "the forces of <state>".
   - Left to those who use them: "regime"; "revolution"; "crisis"; "conspiracy"; "civil war" as the museum's own term; "terrorist"; "martyr"; "liberated".

2. **The row “December 2024 and after”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: C.
   - The agreed core is taken from: UN documents; official statements, dated.
   - Perspectives, in this order: Findings of UN bodies; Academic debate; Official position of Syria, dated; the accounts of each community.
   - The museum's own words: "the fall of the government of Bashar al-Assad on 8 December 2024"; "the transitional authorities in Damascus".
   - Left to those who use them: the name of the group that led the offensive.

3. **The row “The killings on the coast in March 2025 and in Suwayda in July 2025”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and C.
   - The agreed core is taken from: UN reports; the findings of the official inquiry; counts with who counted.
   - Perspectives, in this order: Findings of UN bodies; Academic debate; Official position of Syria; Alawite and Druze accounts.
   - The museum's own words: killed, by whom as the UN report states it without a group's name.
   - Left to those who use them: "remnants"; "outlaws"; "cleansing" unless a UN body uses the word.

- **Sources, by whose account they carry:** **UN:** the reports of the Commission of Inquiry by symbol: A/HRC/20/CRP.1, A/HRC/21/50, A/HRC/34/64, A/HRC/58/66; on the coast A/HRC/59/CRP.4 of August 2025; on Suwayda A/HRC/61/CRP.7 of March 2026, and A/HRC/61/62; the human rights office on civilian deaths, A/HRC/50/68 of 2022, whose estimate runs from March 2011 to March 2021; the refugee agency's counts, with the day, which are in the harvest (`modern/population/`); the findings of the Organisation for the Prohibition of Chemical Weapons, by document. None of these is in the harvest: step 5 says what each page tells without them. **States:** dated statements to the Security Council, by the number of the meeting. **Syria since December 2024:** its statements and the report of its own inquiries, dated. **Scholars:** open studies whose title names no blocked organisation. **Communities:** each through a published book, body or statement of its own: **yes**; a report about it by a state, a rights body or a newspaper: **no**; a party or a force that took part in the war is no voice of a community: **no**. Most are missing. They are one group of the row, so those with a source stand, at least one, and the others are named after `:: end`; the states that took part are another group. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 26 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come” is not in hand: the title was written from catalogues and from knowledge, or a text was opened that says too little; ask `ground-work` for a book once, and compare title page and year before you cite it. A text that does not say what the page needs counts as missing too. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (S-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-war-in-syria-since-2011`, `the-fall-of-the-government-on-8-december-2024`, `the-killings-on-the-coast-in-march-2025`, `the-killings-in-suwayda-in-july-2025` | `Finding of …` | wished | the papers of step 5, by number | has to come |
  | `the-war-in-syria-since-2011` | `Academic consensus` | needed | Élizabeth Picard, the afterword of Syrian Society in Revolution and War (2011–2024) (Beirut 2025), `https://books.openedition.org/ifpo/27921`, open to read; Cyril Roussel, Le piège de l'enclave (e-Migrinter 26, 2025), on those who had to leave their homes, `https://journals.openedition.org/e-migrinter/6082`, CC BY 4.0; a third scholar, or the label is `Academic debate`. Also, when it can be read: Christopher Phillips, The Battle for Syria (New Haven 2016); Samer N. Abboud, Syria (Cambridge 2016) | opened on 26 December 2026 |
  | `the-fall-of-the-government-on-8-december-2024`, `the-killings-on-the-coast-in-march-2025`, `the-killings-in-suwayda-in-july-2025` | `Academic debate` | needed | an open study, which is still to be found (S-09a). Roussel 2025, as in the row above, was opened and says one sentence on each of these days: too little for an account | has to come |
  | `the-war-in-syria-since-2011`, `the-fall-of-the-government-on-8-december-2024` | `Official position of Syria` | needed | the Constitutional Declaration of the Syrian Arab Republic of March 2025, its introduction, `modern/law/constitutions/2025-constitutional-declaration-en-constitutionnet.pdf` and the Arabic beside it: what the authorities say of the years 2011 to 2024. For the years before: the letter of 14 October 2015, S/2015/789, on the list for `ground-work` | harvest |
  | `the-killings-on-the-coast-in-march-2025` | `Official position of Syria` | needed | the National Committee for Investigation and Fact-Finding, Damascus, 22 July 2025, as the state's news agency gives it, `https://archive.sana.sy/en/?p=365511`. The report itself was not published, and the page says so | opened on 26 December 2026 |
  | `the-killings-in-suwayda-in-july-2025` | `Official position of Syria` | needed | the National Investigation Committee on Suwayda, 17 March 2026, as the state's news agency gives it, `https://sana.sy/en/syria/2303648/`. The article does not say where the report can be read | opened on 26 December 2026 |
  | `the-war-in-syria-since-2011` | `Official position of the United States` | wished | the letter of the permanent representative of 23 September 2014, S/2014/695, `https://www.securitycouncilreport.org/`, among its papers on Syria | opened on 26 December 2026 |
  | `the-war-in-syria-since-2011` | `Official position of Russia` | wished | the letter of 15 October 2015, S/2015/792, on the list for `ground-work` | has to come |
  | `the-war-in-syria-since-2011` | `Official position of Turkey` | wished | the letter of 24 July 2015, S/2015/563, on the list | has to come |
  | `the-war-in-syria-since-2011` | `Official position of Israel` | wished | the letter of its permanent representative of 9 December 2024 to the Security Council; its number was not found: ask with the day | has to come |
  | `the-war-in-syria-since-2011` | `Official position of Iran` | wished | none known | missing |
  | `the-war-in-syria-since-2011`, `the-fall-of-the-government-on-8-december-2024` | `The Greek Orthodox and Melkite communities' own account`, for the war also `The Syriac community's own account` | wished | the joint statement of the patriarchs and heads of churches in Syria, Damascus, 29 December 2024, signed by the Greek Orthodox, the Syriac Orthodox and the Melkite patriarch. The patriarchate's old address, `https://antiochpatriarchate.org/en/page/2797/`, led to no text on 26 December 2026: look for it on that host by its title | has to come |
  | `the-killings-on-the-coast-in-march-2025` | `The Alawite community's own account` | needed | the statement of the Supreme Alawite Islamic Council in Syria of 25 July 2025 on the inquiry, in the council's own publication; newspapers report it and carry no account | has to come |
  | `the-war-in-syria-since-2011`, `the-fall-of-the-government-on-8-december-2024` | `The Alawite community's own account` | wished | a dated statement of the same council on these years, in its own publication | has to come |
  | `the-killings-in-suwayda-in-july-2025` | `The Druze community's own account` | needed | none known: the statements of July 2025 that were found come from a side in the fighting, and a force that took part is no voice of a community | missing |
  | `the-war-in-syria-since-2011`, `the-fall-of-the-government-on-8-december-2024` | every other community of the row | wished | none known | missing |

  **What is not in hand today,** by `proof.py sources`. **Waits today, a warning and no decision,** because S-09a and step 1 look first: `the-fall-of-the-government-on-8-december-2024`: without `Academic debate`, and with one account in hand. Look at: journals and institutes of 2025 and 2026. `the-killings-on-the-coast-in-march-2025`: without `Academic debate`, `The Alawite community's own account`, and with one account in hand. Look at: the councils and the religious leaders of the Alawites by their own offices, each with the question whether it took part in the fighting; for scholars, journals and institutes of 2025 and 2026. `the-killings-in-suwayda-in-july-2025`: without `Academic debate`, `The Druze community's own account`, and with one account in hand. Look at: the religious leaders of the Druze by their own offices, families and associations of Suwayda, and Druze bodies abroad, each with the question whether it took part in the fighting; for scholars, journals and institutes of 2025 and 2026. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json`, its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards and their lines in `CARDS`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-war-since-2011.json` with the step `{ "name": "the-war-since-2011", "run": "selected", "stage": "library", "list": "the-war-since-2011" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-52-the-war-since-2011` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “has to come” or “missing”: first in `docs/work-orders/accounts-found.md`, where S-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that S-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `event/the-war-in-syria-since-2011` | “The war in Syria since 2011” (Q178810): the example page of kind C |
   | `event/the-fall-of-the-government-on-8-december-2024` | “The fall of the government of Bashar al-Assad on 8 December 2024” (Q131401087) |
   | `event/the-killings-on-the-coast-in-march-2025` | “The killings on the coast in March 2025” (Q133187598) |
   | `event/the-killings-in-suwayda-in-july-2025` | “The killings in Suwayda in July 2025” (Q135319143) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "event/the-war-in-syria-since-2011":{"frame":"war-since-2011","kind":"C","labels":["Finding of the UN Commission of Inquiry on Syria","Finding of the UN human rights office","Finding of the Organisation for the Prohibition of Chemical Weapons","Academic consensus","Official position of Syria","Official position of Russia","Official position of Iran","Official position of Turkey","Official position of Israel","Official position of the United States","The Sunni community's own account","The Alawite community's own account","The Druze community's own account","The Ismaili community's own account","The Twelver Shi'i community's own account","The Greek Orthodox and Melkite communities' own account","The Syriac community's own account","The Armenian community's own account","The Kurdish community's own account","The Yazidi community's own account","The Turkmen community's own account","The Circassian community's own account","The Palestinian community's own account"],"left_to_others":["crisis","conspiracy","civil war","liberated"],"way_out":"period/the-republic"},
   "event/the-fall-of-the-government-on-8-december-2024":{"frame":"december-2024","kind":"C","labels":["Finding of the UN Commission of Inquiry on Syria","Academic debate","Official position of Syria","The Sunni community's own account","The Alawite community's own account","The Druze community's own account","The Greek Orthodox and Melkite communities' own account","The Kurdish community's own account"],"left_to_others":["regime","conspiracy","liberated"],"way_out":"place/damascus"},
   "event/the-killings-on-the-coast-in-march-2025":{"frame":"killings-of-2025","kind":"A","order":"modern","labels":["Finding of the UN Commission of Inquiry on Syria","Academic debate","Official position of Syria","The Alawite community's own account"],"left_to_others":["remnants","outlaws","cleansing"],"way_out":"area/coast"},
   "event/the-killings-in-suwayda-in-july-2025":{"frame":"killings-of-2025","kind":"A","order":"modern","labels":["Finding of the UN Commission of Inquiry on Syria","Academic debate","Official position of Syria","The Druze community's own account"],"left_to_others":["remnants","outlaws","cleansing"],"way_out":"area/south"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and nothing of it is committed but its record.

   **The records.** Label, `desc`, `tie` and frame of each:

   ```json
   {"id":"event/the-war-in-syria-since-2011","kind":"war","label":"The war in Syria since 2011","desc":"The war that began after the protests of March 2011.","imp":2,"flags":["contested"],"x":{"frame":"war-since-2011"}},
   {"id":"event/the-fall-of-the-government-on-8-december-2024","kind":"event","label":"The fall of the government of Bashar al-Assad on 8 December 2024","desc":"The end of the government of Bashar al-Assad on 8 December 2024.","imp":2,"flags":["contested"],"x":{"frame":"december-2024"}},
   {"id":"event/the-killings-on-the-coast-in-march-2025","kind":"event","label":"The killings on the coast in March 2025","desc":"The killing of people in the governorates of the coast in March 2025.","tie":"People were killed in the governorates of Latakia and Tartus.","imp":2,"flags":["contested"],"x":{"frame":"killings-of-2025"}},
   {"id":"event/the-killings-in-suwayda-in-july-2025","kind":"event","label":"The killings in Suwayda in July 2025","desc":"The killing of people in the governorate of as-Suwayda in July 2025.","tie":"People were killed in the governorate of as-Suwayda.","imp":2,"flags":["contested"],"x":{"frame":"killings-of-2025"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-war-since-2011.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where S-04 has not written it, and the kind stays as the import has it.

   Where S-04 or S-02 made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   Write the page of the war first: **it is the example of kind C,** as section 7 of the frames says. Its core has dated facts and UN figures only: March 2011, the sieges, chemical weapons and Ghouta in August 2013, the east from 2014 to 2019, the states that took part, those who left and those displaced inside, the earthquake of February 2023, December 2024.
3. **Write these cards** in `content/tensions/`, each in the shape that “The readings of a tension card” prints, its accounts in the order of the framed page of the same subject, and place each by a line of `CARDS` in `site/templates/record.ts` (record id to card; a record carries one card):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `what-to-call-the-years-since-2011.json`, “What to call the years since 2011” | `Finding of the UN Commission of Inquiry on Syria`, when it has a source; the academic label of the page, whichever of the two its frame has; `Official position of Syria`, dated, before and since December 2024; the labels of the communities whose accounts the page has: the order of the page. Each reading gives the word that its holder uses, and where | `event/the-war-in-syria-since-2011` |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-war-in-syria-since-2011` | `start` 2011 |
   | `event/the-fall-of-the-government-on-8-december-2024` | `start` 8 December 2024, and `["occurred_at","place/damascus"]` |
   | `event/the-killings-on-the-coast-in-march-2025` | `start` March 2025, and `tie`: “People were killed in the governorates of Latakia and Tartus.” |
   | `event/the-killings-in-suwayda-in-july-2025` | `start` July 2025, and `tie`: “People were killed in the governorate of as-Suwayda.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. **Papers of the United Nations** (this folder's README: nobody waits for one). Ask for each by its number, and until it is there:

   | Paper | What rests on it | What the page tells without it |
   |---|---|---|
   | A/HRC/50/68 (2022), the human rights office on civilian deaths | `Finding of the UN human rights office`; the first half of sentence 2 of section 4 | sentence 2 without its first half: no number of the dead is printed from a summary. The refugees and the displaced are counted in the harvest, `modern/population/unhcr-syr/`, `unhcr-odp-syr/` and `idmc-idp-syr/`: a number, its counter, its day and a link |
   | A/HRC/20/CRP.1, A/HRC/21/50, A/HRC/34/64, A/HRC/58/66, the Commission of Inquiry | `Finding of the UN Commission of Inquiry on Syria` on the page of the war; sentence 5 | sentence 5 is left out. An open study that prints a finding with its document number carries the account; both are named. Without one the page has the academic view and the positions of the states |
   | the findings of the Organisation for the Prohibition of Chemical Weapons, by document | its label; the sentences on Ghouta and on chemical weapons | the day, the place and that people died of a nerve agent, as an open study states it with the document; the study is named |
   | A/HRC/58/66 and A/HRC/61/62 | the page on December 2024 | sentence 6, the academic view and the dated statements of the authorities |
   | A/HRC/59/CRP.4 | who killed, and how many, on the coast in March 2025 | the place, the days, the finding of the official inquiry under `Official position of Syria`, and an own account of Alawites. The core says that the UN's report was not read, and prints no number as the museum's own |
   | A/HRC/61/CRP.7 | the same for Suwayda in July 2025 | the same, with an own account of Druze. **Each of the two pages names three accounts beside the UN's: one may stand open, and with two gaps the page waits** (“A framed page”, step 4) |
   | UNESCO on Palmyra in 2015 | the source of sentence 4 | a source of S-50c that states the destruction, named in the place of `<document>` |

   The closing part of the page names each paper that was not read.
6. Read the pages that already touch these years: `/course/the-republic/`, the five lands, and the towns whose accounts S-20 to S-24 wrote. Each has at most two dated sentences and the link, and nothing that this order does not have.
7. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap, or let the page wait. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
8. Two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **The seven sentences** of section 4 of the frames are written as they stand there. Only `<number>`, `<date>`, `<document>` and `<finding>` are filled, each from a document that was read; a sentence whose paper is missing is left out or cut as the table of papers says. **Sentence 3 is used word for word, both halves, as the founder decided it.** `check own-voice` lets exactly this sentence pass and nothing shorter: no half of it, no other wording and no other use of its last word. It is copied from the frames and not retyped; behind it stands the source that names the forces of the states. Everywhere else the words “terrorist”, “regime”, “revolution” and “martyr” are refused on every page by the check `own-voice`, so `left_to_others` does not repeat them. The page of the war opens with the seventh, as section 2.18 of the information architecture says of kind C; it is copied from the frames, letter by letter.
- **No organisation is named** that the seventh sentence does not allow: “an armed group”, “armed opposition groups”, “Kurdish-led forces in the north-east”, “the forces of <state>”. This holds for those who fought the government, for those who fought for it and for those from neighbouring lands. States are named; no corps or militia of theirs is.
- Section 3 of the frames says which person has no record, and the engine leaves out whom it must. The state is “the transitional authorities in Damascus” or “the Syrian government”. **Where the engine gives an office without a name (its decision E25), the page writes the office and the date.**
- For 2025: “killed, by whom as the UN report states it without a group's name”. “remnants”, “outlaws” and “cleansing” stand with those who use them; “cleansing” in the UN's account only if the UN body uses it.
- The dead are not listed by name. Children are never named. Torture and detention are told by the findings and the numbers, without detail.
- **No picture on any page of this order,** and no map of fronts.
- Every number has its counter, its span and its day, and two counts stand side by side.
- The commit messages, file names and the pull request follow the same rules as the pages.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the check of the hard block stops a word that you hold for harmless: give the number of the entry and the line, change nothing in the list;
- a UN report names a group in the only sentence that states who killed: write “an armed group” or “forces of the government”, and if that hides who is meant, ask;
- a report of 2026 contradicts one of 2025 on a number.
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page and card of this order | the line in `content/reviews/pages.json` holds for the present words; a page that waits has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-war-in-syria-since-2011.md content/en/event/the-fall-of-the-government-on-8-december-2024.md content/en/event/the-killings-on-the-coast-in-march-2025.md content/en/event/the-killings-in-suwayda-in-july-2025.md` | core 400 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its id in `docs/work-orders/QUESTIONS.md` and is passed over |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-52-five.md 5 content/en/event/the-war-in-syria-since-2011.md content/en/event/the-fall-of-the-government-on-8-december-2024.md content/en/event/the-killings-on-the-coast-in-march-2025.md content/en/event/the-killings-in-suwayda-in-july-2025.md` | 0 open, 5 rows for each page: one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a report that finds acts by several sides is told with all of them, and with what it says it could not establish. Test 4: “reasonable grounds to believe” is the UN's measure and stands with its finding. |
| `for p in event/the-war-in-syria-since-2011 event/the-fall-of-the-government-on-8-december-2024 event/the-killings-on-the-coast-in-march-2025 event/the-killings-in-suwayda-in-july-2025; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| `python3 -I docs/work-orders/proof.py since 2011` | 0 events without the flag or a frame |
| `grep -c "signed a published agreement with a state" dist/event/the-war-in-syria-since-2011/index.html` | 1, when the page is published |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
