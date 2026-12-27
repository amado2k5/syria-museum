# S-50b · The census of 1962, and Hama in February 1982

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/templates/record.ts` (`CARDS` alone), `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 2 pages and 1 card; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the two rows, section 5 and section 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Two subjects that many families carry are told with dates, documents and counts, each count with who counted and how, and without a verdict of the museum.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.18; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The census of 1962 in al-Hasakah”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The decree; counts of those who lost citizenship; the decree of 2011.
   - Perspectives, in this order: Academic consensus; Official position of Syria; Kurdish account.
   - The museum's own words: lost citizenship, were registered as foreigners.
   - Left to those who use them: "infiltrators"; "Arab belt" as a judgment.

2. **The row “Hama, February 1982”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Academic studies; reports of human rights bodies; counts, which differ widely, each with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official position of Syria at the time and today; Sunni account; accounts of other communities of the city.
   - The museum's own words: "the army's assault on Hama in February 1982, after armed men took parts of the city".
   - Left to those who use them: "massacre"; "events"; "terrorists"; the name of any armed organisation.

- **Sources, by whose account they carry:** **The census:** decree 93 of 23 August 1962 and decree 49 of 7 April 2011, each with number and day to be read in a text (both missing: the README's list); the state's own words to the UN, `un/crc-c-sr-361-1997-syria.pdf` (its delegation before a committee, 17 January 1997), and the reports of the UN's rapporteurs of 2010, `un/a-hrc-17-25-add3-right-to-health-syria-2010-fr.pdf` and `un/a-hrc-16-49-add2-right-to-food-syria-2010-fr.pdf`, all below `$MUSEUM_RAW/sources-raw/read-only/` and read and cited only; the count of a Syrian group that documents rights, `https://stj-sy.org/en/745/`, after its robots.txt: **no** own account of the Kurds, a count with its counter; a Kurdish author or body with a published account: **yes** (missing). Numbers heard of so far: about 120,000 people who lost citizenship in 1962, and more than half a million who were at some time without it until 2011. They come from summaries: read who counted, and print none that you have not read in its source. **Hama:** reports of human rights bodies of 1983 and 2006 and academic studies (all missing); `un/a-42-202-s-18771-letter-1987.pdf` is a letter of Israel to the United Nations, of 31 March 1987, that speaks of Hama: it is no statement of Syria and no count, and is not used; Foreign Relations and other published papers of states by document number; the state's statements of February 1982 as newspapers of those days printed them; statements of the authorities since December 2024, dated. The Sunni account is a published book or testimony of people of the city: **yes**, when the author says that they belong to them; a report of a rights body from outside: **no**. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 26 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come” is not in hand: the title was written from catalogues and from knowledge, or a text was opened that says too little; ask `ground-work` for a book once, and compare title page and year before you cite it. A text that does not say what the page needs counts as missing too. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (S-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-census-of-1962-in-al-hasakah` | `Academic consensus` | needed | Malak Benslama-Dabdoub, Colonial Legacies in Syrian Nationality Law and the Risk of Statelessness (Statelessness and Citizenship Review 3, 2021), pages 26 to 28, `https://statelessnessandcitizenshipreview.com/index.php/journal/article/view/245`, open to read: the census of 5 October 1962, Legislative Decree 93 and a count of 120,000. For the counts, with who counted, Human Rights Watch, Syria: The Silenced Kurds (October 1996). Two more scholars, or the label is `Academic debate`. Also, when it can be read: Jordi Tejel, Syria's Kurds (London 2009); Harriet Allsopp, The Kurds of Syria (London 2014) | opened on 26 December 2026 |
  | `the-census-of-1962-in-al-hasakah` | `Official position of Syria` | needed | the delegation of Syria before the Committee on the Rights of the Child, 17 January 1997, CRC/C/SR.361, paragraph 34, below `$MUSEUM_RAW/sources-raw/read-only/un/` | harvest |
  | `the-census-of-1962-in-al-hasakah` | `The Kurdish community's own account` | needed | Ismet Chériff Vanly, The Kurds in Syria and Lebanon, in P. G. Kreyenbroek and S. Sperl (eds), The Kurds: A Contemporary Overview (London 1992), from page 143 | has to come |
  | `hama-february-1982` | `Academic consensus` | needed | an open study, which is still to be found (S-09a). Eric Geoffroy, Soufisme, réformisme et pouvoir en Syrie contemporaine (Égypte/Monde arabe 29, 1997), `https://journals.openedition.org/ema/253`, was opened and says one sentence on it. Also, when it can be read: Patrick Seale, Asad: The Struggle for the Middle East (London 1988); Nikolaos van Dam, The Struggle for Power in Syria; Salwa Ismail, The Rule of Violence (Cambridge 2018); for a count Amnesty International's report to the government, MDE 24/004/1983, November 1983 | has to come |
  | `hama-february-1982` | `Official position of Syria` | needed | none known: neither a statement of February 1982 nor one of today was found with its date and address | missing |
  | `hama-february-1982` | `The Sunni community's own account` | needed | none known: a book or a testimony by a person of the city that names itself so | missing |
  | `hama-february-1982` | `The Greek Orthodox and Melkite communities' own account` | wished | none known; the label goes out of the row and the closing part names it | missing |

  **What is not in hand today,** by `proof.py sources`. **Waits today, a warning and no decision,** because S-09a and step 1 look first: `hama-february-1982`: without `Academic consensus`, `Official position of Syria`, `The Sunni community's own account`, and with no account in hand. Look at: journals and theses on the city and on the years 1976 to 1982; the government's words in the newspapers of February 1982 and in the state's news agency; statements of the authorities on each anniversary since 2025; memoirs of people of Hama. **One gap:** `the-census-of-1962-in-al-hasakah`: `The Kurdish community's own account` is the one gap. Look at: Kurdish institutes, associations and newspapers, and reports that Kurds of Syria without papers wrote or signed. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json`, its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards and their lines in `CARDS`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-census-of-1962-and-hama-1982.json` with the step `{ "name": "the-census-of-1962-and-hama-1982", "run": "selected", "stage": "library", "list": "the-census-of-1962-and-hama-1982" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-50b-the-census-of-1962-and-hama-1982` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “has to come” or “missing”: first in `docs/work-orders/accounts-found.md`, where S-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that S-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `event/the-census-of-1962-in-al-hasakah` | “The census of 1962 in al-Hasakah”: the example page of kind A |
   | `event/hama-february-1982` | “Hama, February 1982” (Q730878) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "event/the-census-of-1962-in-al-hasakah":{"frame":"census-of-1962","kind":"A","order":"modern","labels":["Academic consensus","Official position of Syria","The Kurdish community's own account"],"left_to_others":["infiltrators","Arab belt"],"way_out":"area/east"},
   "event/hama-february-1982":{"frame":"hama-1982","kind":"A","order":"modern","labels":["Academic consensus","Official position of Syria","The Sunni community's own account","The Greek Orthodox and Melkite communities' own account"],"left_to_others":["massacre","events","terrorists"],"way_out":"place/hama"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and nothing of it is committed but its record.

   **The records.** Label, `desc`, `tie` and frame of each:

   ```json
   {"id":"event/the-census-of-1962-in-al-hasakah","kind":"census","label":"The census of 1962 in al-Hasakah","desc":"The count of the people of al-Hasakah in one day of 1962, after which many lost their citizenship.","imp":2,"flags":["contested"],"x":{"frame":"census-of-1962"}},
   {"id":"event/hama-february-1982","kind":"military-operation","label":"Hama, February 1982","desc":"The army's assault on Hama in February 1982, after armed men took parts of the city.","imp":2,"flags":["contested"],"x":{"frame":"hama-1982"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-census-of-1962-and-hama-1982.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where S-04 has not written it, and the kind stays as the import has it.

   Where S-04 or S-02 made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   Write the census first, and let both readers finish it before Hama begins.
3. **Write these cards** in `content/tensions/`, each in the shape that “The readings of a tension card” prints, its accounts in the order of the framed page of the same subject, and place each by a line of `CARDS` in `site/templates/record.ts` (record id to card; a record carries one card):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `how-many-died-at-hama-in-1982.json`, “How many died at Hama in 1982” | each count with who counted and how, in `agreed`; the readings under `Academic debate` and then `Official position of Syria`, as far as each has a source | `event/hama-february-1982` |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-census-of-1962-in-al-hasakah` | `start` 5 October 1962, once a source gives the day; `["occurred_at","place/al-hasakah-governorate"]`, with the id that S-02 gave |
   | `event/hama-february-1982` | `start` February 1982, and `["occurred_at","place/hama"]` |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. **Papers of the United Nations** (this folder's README: nobody waits for one). Ask for each by its number, and until it is there:

   | Paper | What rests on it | What the page tells without it |
   |---|---|---|
   | the committee's record CRC/C/SR.361 (1997) and the reports A/HRC/16/49/Add.2 and A/HRC/17/25/Add.3 (2010), which are in the harvest, to read and to cite | what the page on the census says of people without citizenship | nothing is missing: name the paper and its paragraph. A decree whose text has not come is told as one of these papers or a study gives it, and the closing part says that this museum has not read the decree. Hama rests on no paper of the United Nations |

   The closing part of the page names each paper that was not read.
6. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap, or let the page wait. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
7. Two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “lost citizenship, were registered as foreigners”. “Arab belt” and “infiltrators” stand with those who use them; the resettlement of the 1970s has its own dates and its own source.
- The words for Hama are those of the row, to the letter: “the army's assault on Hama in February 1982, after armed men took parts of the city”. The movement is “an Islamist movement” and is not named: the founder decided it. Nothing on the page, the card, the citations or the commit message names it.
- The years before, 1976 to 1982, with the killings at Aleppo in 1979 and Hama in 1981 and the prison at Tadmur in 1980, are told in the core in dated sentences with who killed whom as the source states it, and no organisation.
- No commander is named unless a source of the state or a court names that person's part; the president in office is named, with the office.
- No picture on either page.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- every count of Hama that you can read goes back to one report: say so, and ask before the card is written;
- a witness is alive and the book gives the name: use “a woman of the city”, and ask;
- an account of the city comes from the movement itself.
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page and card of this order | the line in `content/reviews/pages.json` holds for the present words; a page that waits has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-census-of-1962-in-al-hasakah.md content/en/event/hama-february-1982.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its id in `docs/work-orders/QUESTIONS.md` and is passed over |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-50b-five.md 5 content/en/event/the-census-of-1962-in-al-hasakah.md content/en/event/hama-february-1982.md` | 0 open, 5 rows for each page: one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every body that counted is named with its number, and the page lists the counts that it knows only through another book. |
| `for p in event/the-census-of-1962-in-al-hasakah event/hama-february-1982; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| `grep -c "an Islamist movement" dist/event/hama-february-1982/index.html` | 1 or more, when the page is published |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
