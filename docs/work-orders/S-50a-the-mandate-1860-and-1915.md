# S-50a · The states of the Mandate, the revolt and the shelling; 1860, the famine and 1915

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 6 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the two rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The making and unmaking of the states, the revolt, the shelled city, the killings of 1860, the hunger and the deported people of 1915 are told by documents and dates, with who counted, and each side says in its own words what it holds.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.18; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The states of the Mandate, 1920 to 1936; the revolt of 1925 to 1927; the shelling of Damascus in 1925 and 1945”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and B.
   - The agreed core is taken from: The Mandate's decrees; League of Nations records; counts with who counted.
   - Perspectives, in this order: Finding of the League's commission; Academic consensus; Official positions of France and Syria; Alawite, Druze, Christian and Sunni accounts.
   - The museum's own words: divided, joined, shelled, exiled.
   - Left to those who use them: "pacification"; "bandits"; "separatism"; "minorities policy" as a judgment.

2. **The row “The events of 1860 in Damascus; the famine of 1915 to 1918; the deportees of 1915 at Deir ez-Zor”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Consular and Ottoman records; counts with who counted.
   - Perspectives, in this order: Academic consensus; accounts of the communities concerned.
   - The museum's own words: killed, burned, starved; for 1915, the same words as Turkey's museum: "the deportations and killings of 1915".
   - Left to those who use them: "massacre" and "genocide" stand under the label of who uses them.

- **Sources, by whose account they carry:** **League:** the Mandate, `modern/un/league-mandate-syria-lebanon-1922-A_70-EN.pdf`; the minutes of the Permanent Mandates Commission on the revolt and the shelling (missing: the README's list). **France:** the reports to the League, `rapportsurlasitu01fran` and `rapportsurlasitu02fran`; Catroux, `lemandatfranai00catr`. **Syria:** the constitution of 1930 with the High Commissioner's decree 3111, `modern/law/constitutions/`; the Syrian book on the Mandate, `books-public-domain/aco/nyu_aco001732/` to `nyu_aco001734` (Aleppo 1958, citation only). **United States records on 1925 and 1945:** `frus`, by document number. **Druze:** `aub_aco001687` (1927) and `nyu_aco001355` (1926), if their title pages show who speaks. **1860:** Mishaqa, a Melkite of Damascus who lived through it, in a free text; the consular papers in `lelibanetlexpd00roch`; Lenormant, `histoiredesmass00lenogoog`; Churchill, `druzesmaronitesu00churuoft`. **The famine:** an open study with its counts (missing). **1915:** the records and studies that Turkey's museum cites, so that both say the same. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json`, its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `schema/record-fixes.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/the-mandate-1860-and-1915.json` with the step `{ "name": "the-mandate-1860-and-1915", "run": "selected", "stage": "library", "list": "the-mandate-1860-and-1915" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-50a-the-mandate-1860-and-1915` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `topic/the-states-of-the-mandate` | “The states of the Mandate, 1920 to 1936” |
   | `event/great-syrian-revolt` | “The revolt of 1925 to 1927” (Q1968718) |
   | `event/the-shelling-of-damascus-in-1925-and-1945` | “The shelling of Damascus in 1925 and 1945” (for 1945: Q42955668) |
   | `event/the-events-of-1860-in-damascus` | “The events of 1860 in Damascus” |
   | `event/the-famine-of-1915-to-1918` | “The famine of 1915 to 1918” |
   | `event/deir-ez-zor-camps` | “The deportees of 1915 at Deir ez-Zor” (Q2038729) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "topic/the-states-of-the-mandate":{"frame":"states-of-the-mandate","kind":"B","labels":["Finding of the League of Nations","Academic consensus","Official position of France","Official position of Syria","Alawite's own account","Druze's own account","Greek Orthodox and Melkite's own account","Sunni's own account"],"left_to_others":["bandits","separatism","minorities policy"],"way_out":"period/faisals-kingdom-and-the-french-mandate"},
   "event/great-syrian-revolt":{"frame":"states-of-the-mandate","kind":"A","order":"modern","labels":["Finding of the League of Nations","Academic consensus","Official position of France","Official position of Syria","Alawite's own account","Druze's own account","Greek Orthodox and Melkite's own account","Sunni's own account"],"left_to_others":["bandits","separatism","minorities policy"],"way_out":"area/south"},
   "event/the-shelling-of-damascus-in-1925-and-1945":{"frame":"states-of-the-mandate","kind":"A","order":"modern","labels":["Finding of the League of Nations","Academic consensus","Official position of France","Official position of Syria","Alawite's own account","Druze's own account","Greek Orthodox and Melkite's own account","Sunni's own account"],"left_to_others":["bandits","separatism","minorities policy"],"way_out":"place/damascus"},
   "event/the-events-of-1860-in-damascus":{"frame":"damascus-in-1860","kind":"A","order":"modern","labels":["Academic consensus","Greek Orthodox and Melkite's own account","Maronite's own account","Sunni's own account","Druze's own account"],"left_to_others":["massacre","genocide"],"way_out":"place/damascus"},
   "event/the-famine-of-1915-to-1918":{"frame":"famine-of-1915","kind":"A","order":"modern","labels":["Academic consensus","Greek Orthodox and Melkite's own account","Maronite's own account","Sunni's own account"],"left_to_others":["massacre","genocide"],"way_out":"period/ottoman"},
   "event/deir-ez-zor-camps":{"frame":"deportees-of-1915","kind":"A","order":"modern","labels":["Academic consensus","Official position of Turkey","Armenian's own account","Syriac's own account"],"left_to_others":["massacre","genocide"],"way_out":"place/deir-ez-zor"}
   ```

   A label without a source of its holder is taken out of the row, and the page says so (“A framed page”, steps 1 and 4).

   **The records.** For a page whose record no import made, this row goes into `ingest/selected/the-mandate-1860-and-1915.json`; “Records by hand” says what you add. For one that an import made, its label, `desc` and `x.frame` come from here, through `schema/record-fixes.json`:

   ```json
   {"id":"topic/the-states-of-the-mandate","kind":"political","label":"The states of the Mandate, 1920 to 1936","desc":"The states into which France divided Syria under the Mandate, from 1920 to 1936.","tie":"France divided Syria into states under the Mandate.","imp":2,"flags":["contested"],"x":{"frame":"states-of-the-mandate"}},
   {"id":"event/great-syrian-revolt","kind":"revolt","label":"The revolt of 1925 to 1927","desc":"The revolt against the French Mandate that began in the Hauran in 1925 and ended in 1927.","imp":2,"flags":["contested"],"x":{"frame":"states-of-the-mandate"}},
   {"id":"event/the-shelling-of-damascus-in-1925-and-1945","kind":"bombardment","label":"The shelling of Damascus in 1925 and 1945","desc":"The shelling of Damascus by French forces in October 1925 and in May 1945.","imp":2,"flags":["contested"],"x":{"frame":"states-of-the-mandate"}},
   {"id":"event/the-events-of-1860-in-damascus","kind":"event","label":"The events of 1860 in Damascus","desc":"The killing of Christians of Damascus and the burning of their quarter in July 1860.","imp":2,"flags":["contested"],"x":{"frame":"damascus-in-1860"}},
   {"id":"event/the-famine-of-1915-to-1918","kind":"famine","label":"The famine of 1915 to 1918","desc":"The hunger in Syria and Lebanon during the First World War.","tie":"People in Syria starved in these years.","imp":2,"flags":["contested"],"x":{"frame":"famine-of-1915"}},
   {"id":"event/deir-ez-zor-camps","kind":"expulsion","label":"The deportees of 1915 at Deir ez-Zor","desc":"The camps at Deir ez-Zor to which people were deported in 1915 and 1916.","imp":2,"flags":["contested"],"x":{"frame":"deportees-of-1915"}}
   ```

   Where S-04 or S-02 made the record under another id, that id stands here and in `frames`: look by the Q number.

   The page on the states has one paragraph for each decree with its number and day. Write the page on the states first.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-states-of-the-mandate` | `tie`: “France divided Syria into states under the Mandate.” |
   | `event/great-syrian-revolt` | `start` 1925, `end` 1927 |
   | `event/the-shelling-of-damascus-in-1925-and-1945` | `start` 1925, `end` 1945, and `["occurred_at","place/damascus"]` |
   | `event/the-events-of-1860-in-damascus` | `start` 1860, and `["occurred_at","place/damascus"]` |
   | `event/the-famine-of-1915-to-1918` | `start` 1915, `end` 1918, and `tie`: “People in Syria starved in these years.” |
   | `event/deir-ez-zor-camps` | `start` 1915, and `["occurred_at","place/deir-ez-zor"]` |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- Divided, joined, shelled, exiled; killed, burned, starved. For 1915 the words are Turkey's museum's, to the letter: “the deportations and killings of 1915”. Look at the page of that museum before writing; if it is not there yet, use the row and ask.
- “massacre” and “genocide” stand under the label of who uses them; the row says so.
- Amir Abdelkader's part in 1860 is told by more than one source, with what each says.
- The Druze, the Alawites and the Christians are never one voice: say which body, which year, which town.
- Photographs of the shelled quarter of 1925 may be shown as documents, with maker and day, only when they passed the look and show no dead.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the count of the dead of 1860 or 1925 has a consul alone as its source;
- a petition of 1936 is known in two versions that differ (the one on the Alawite state is one): neither is quoted before you ask;
- the wording of Turkey's museum on 1915 differs from the row.
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 6 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-states-of-the-mandate.md content/en/event/great-syrian-revolt.md content/en/event/the-shelling-of-damascus-in-1925-and-1945.md content/en/event/the-events-of-1860-in-damascus.md content/en/event/the-famine-of-1915-to-1918.md content/en/event/deir-ez-zor-camps.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-50a-five.md 30` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: a decree of the High Commissioner is tied to a rising only by a source that ties them. |
| `for p in topic/the-states-of-the-mandate event/great-syrian-revolt event/the-shelling-of-damascus-in-1925-and-1945 event/the-events-of-1860-in-damascus event/the-famine-of-1915-to-1918 event/deir-ez-zor-camps; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
