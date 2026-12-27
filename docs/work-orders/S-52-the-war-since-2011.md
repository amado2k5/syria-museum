# S-52 · The war since 2011, December 2024, and the killings of 2025

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/templates/record.ts` (`CARDS` alone), `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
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
   - Left to those who use them: the name of the group that led the offensive; the name of its leader, in any office.

3. **The row “The killings on the coast in March 2025 and in Suwayda in July 2025”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and C.
   - The agreed core is taken from: UN reports; the findings of the official inquiry; counts with who counted.
   - Perspectives, in this order: Findings of UN bodies; Official position of Syria; Alawite and Druze accounts; Academic debate.
   - The museum's own words: killed, by whom as the UN report states it without a group's name.
   - Left to those who use them: "remnants"; "outlaws"; "cleansing" unless a UN body uses the word.

- **Sources, by whose account they carry:** **UN:** the reports of the Commission of Inquiry by symbol: A/HRC/20/CRP.1, A/HRC/21/50, A/HRC/34/64, A/HRC/58/66; on the coast A/HRC/59/CRP.4 of August 2025; on Suwayda A/HRC/61/CRP.7 of March 2026, and A/HRC/61/62; the human rights office on civilian deaths, A/HRC/50/68 of 2022, whose estimate runs from March 2011 to March 2021; the refugee agency's counts, with the day; the findings of the Organisation for the Prohibition of Chemical Weapons, by document. None of these is in the harvest: they are on the README's list, and a number is printed only from the document itself. **States:** dated statements to the Security Council, by the number of the meeting. **Syria since December 2024:** its statements and the report of its own inquiries, dated. **Scholars:** open studies whose title names no blocked organisation. **Communities:** each through a published book, body or statement of its own; most are missing, and the page says so. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json`, its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards and their lines in `CARDS`; `content/reviews/pages.json`; `schema/record-fixes.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/the-war-since-2011.json` with the step `{ "name": "the-war-since-2011", "run": "selected", "stage": "library", "list": "the-war-since-2011" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-52-the-war-since-2011` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-war-in-syria-since-2011`, “The war in Syria since 2011” (Q178810): the example page of kind C | C | `Finding of the UN Commission of Inquiry on Syria`, `Finding of the UN human rights office`, `Finding of the Organisation for the Prohibition of Chemical Weapons`; `Academic consensus` or `Academic debate`; `Official position of Syria` before and since December 2024, each dated; `Official position of Russia`, `Official position of Iran`, `Official position of Turkey`, `Official position of Israel`, `Official position of the United States`; the own accounts of the communities, each that has a source | `period/the-republic` |
   | `event/the-fall-of-the-government-on-8-december-2024`, “The fall of the government of Bashar al-Assad on 8 December 2024” (Q131401087) | C | `Finding of the UN Commission of Inquiry on Syria`; `Academic debate`; `Official position of Syria`, dated; the accounts of each community | `place/damascus` |
   | `event/the-killings-on-the-coast-in-march-2025`, “The killings on the coast in March 2025” (Q133187598) | C | `Finding of the UN Commission of Inquiry on Syria`; `Official position of Syria`, with the findings of its inquiry; Alawite; `Academic debate` | `area/coast` |
   | `event/the-killings-in-suwayda-in-july-2025`, “The killings in Suwayda in July 2025” (Q135319143) | C | `Finding of the UN Commission of Inquiry on Syria`; `Official position of Syria`, with the findings of its inquiry; Druze; `Academic debate` | `area/south` |

   Where S-04 or S-02 made the record under another id, that id stands, and the title above goes into `label` through `schema/record-fixes.json`: the label of the data is not the museum's.

   Write the page of the war first: **it is the example of kind C,** the choice that section 7 of the frames leaves to phase A. Its core has dated facts and UN figures only: March 2011, the sieges, chemical weapons and Ghouta in August 2013, the east from 2014 to 2019, the states that took part, those who left and those displaced inside, the earthquake of February 2023, December 2024.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, as “The readings of a tension card” says, and place each by a line of `CARDS` in `site/templates/record.ts` (record id to card; a record carries one card):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `what-to-call-the-years-since-2011.json`, “What to call the years since 2011” | `Official position of Syria`, dated, before and since December 2024; `Finding of the UN Commission of Inquiry on Syria`; the own accounts; `Academic debate`. Each reading gives the word that its holder uses, and where | `event/the-war-in-syria-since-2011` |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-war-in-syria-since-2011` | `start` 2011 |
   | `event/the-fall-of-the-government-on-8-december-2024` | `start` 8 December 2024, and `["occurred_at","place/damascus"]` |
   | `event/the-killings-on-the-coast-in-march-2025` | `start` March 2025, and `tie`: “People were killed in the governorates of Latakia and Tartus.” |
   | `event/the-killings-in-suwayda-in-july-2025` | `start` July 2025, and `tie`: “People were killed in the governorate of as-Suwayda.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Read the pages that already touch these years: `/course/the-republic/`, the five lands, and the towns whose accounts S-20 to S-24 wrote. Each has at most two dated sentences and the link, and nothing that this order does not have.
6. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
7. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **The seven sentences** of section 4 of the frames are written as they stand there. Only `<number>`, `<date>`, `<document>` and `<finding>` are filled, each from a document that was read. The page of the war opens with the seventh, as section 2.18 of the information architecture says of kind C; it is copied from the frames, letter by letter.
- **No organisation is named** that the seventh sentence does not allow: “an armed group”, “armed opposition groups”, “Kurdish-led forces in the north-east”, “the forces of <state>”. This holds for those who fought the government, for those who fought for it and for those from neighbouring lands. States are named; no corps or militia of theirs is.
- The group that led the offensive of 2024 and its leader are not named, in any office. The state is “the transitional authorities in Damascus” or “the Syrian government”; **the head of state since 2025 is named by office only.**
- For 2025: “killed, by whom as the UN report states it without a group's name”. “remnants”, “outlaws” and “cleansing” stand with those who use them; “cleansing” in the UN's account only if the UN body uses it.
- The dead are not listed by name. Children are never named. Torture and detention are told by the findings and the numbers, without detail.
- **No picture on any page of this order,** and no map of fronts.
- Every number has its counter, its span and its day, and two counts stand side by side.
- The commit messages, file names and the pull request follow the same rules as the pages.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the check of the hard block stops a word that you hold for harmless: give the number of the entry and the line, change nothing in the list;
- a UN report names a group in the only sentence that states who killed: write “an armed group” or “forces of the government”, and if that hides who is meant, ask;
- a page would have one account alone;
- a report of 2026 contradicts one of 2025 on a number.
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-war-in-syria-since-2011.md content/en/event/the-fall-of-the-government-on-8-december-2024.md content/en/event/the-killings-on-the-coast-in-march-2025.md content/en/event/the-killings-in-suwayda-in-july-2025.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-52-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a report that finds acts by several sides is told with all of them, and with what it says it could not establish. Test 4: “reasonable grounds to believe” is the UN's measure and stands with its finding. |
| `for p in event/the-war-in-syria-since-2011 event/the-fall-of-the-government-on-8-december-2024 event/the-killings-on-the-coast-in-march-2025 event/the-killings-in-suwayda-in-july-2025; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| `python3 -I docs/work-orders/proof.py since 2011` | 0 events without the flag or a frame |
| `grep -c "signed a published agreement with a state" dist/event/the-war-in-syria-since-2011/index.html` | 1, when the page is published |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
