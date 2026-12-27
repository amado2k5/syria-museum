# S-54b · Siffin, Mu'awiya, the house of 'Ali, Sayyida Zaynab, and the castles of the Ismailis

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/templates/record.ts` (`CARDS` alone), `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 5 pages and 1 card; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the row, section 5 and section 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The first war among Muslims, the caliph who ruled from Damascus, a shrine that many visit, and the castles of a people whom others gave a bad name are told by the sources of each, with neither praise nor blame.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.18; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “Siffin and the rule of Mu'awiya; the Umayyads and the house of 'Ali; the shrine of Sayyida Zaynab; the castles of the Ismailis”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F.
   - The agreed core is taken from: dated events from the early sources.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; Shi'i, Alawite and Ismaili accounts.
   - The museum's own words: fought, ruled, was buried, is visited.
   - Left to those who use them: words of praise or blame for either side.

- **Sources, by whose account they carry:** **Sunni:** al-Tabari and al-Baladhuri (`originsofislamic01albauoft`, in the queue of the ground work) by volume and page; Ibn Kathir's al-Bidaya, `texts/wikisource/ar/`; the collections of hadith by number; for the castles Ibn al-Athir and Abu al-Fida, `bub_gb_GLIaAAAAYAAJ`. **Shi'i:** Nasr ibn Muzahim on Siffin and al-Mufid, by page; the shrine's own words, dated. **Ismaili:** the Institute of Ismaili Studies, `https://www.iis.ac.uk/scholarly-contributions/salamiyya/`, and its paper on the Ismailis of medieval Syria, open to read; `books-public-domain/aco/columbia_aco000549/` (1955, citation only). **Scholars:** Wellhausen 1902, `dasarabischerei00wellgoog`; Lammens, `LammensYazid`, only as one side of an old debate; an open study of this century for each page; van Berchem on the castles and their inscriptions, `MIFAO37`. **What stands:** the item and article of each place with its revision; islam.museum's records of the Companions, linked and not rewritten. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-finds-of-dura-europos-abroad.json`, its lines in `content/reviews/pages.json`. Two readers have passed it. Its two accounts have 226 and 53 words, so `proof.py views` refuses it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards and their lines in `CARDS`; `content/reviews/pages.json`; `schema/record-fixes.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/siffin-the-umayyads-and-the-castles.json` with the step `{ "name": "siffin-the-umayyads-and-the-castles", "run": "selected", "stage": "library", "list": "siffin-the-umayyads-and-the-castles" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/S-54b-siffin-the-umayyads-and-the-castles` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `event/battle-of-siffin` | “Siffin, 657” (Q735876): the example page of kind F |
   | `person/muawiya-i` | “Mu'awiya ibn Abi Sufyan” (Q181154) |
   | `topic/the-umayyads-and-the-house-of-ali` | “The Umayyads and the house of 'Ali” |
   | `monument/sayyidah-zaynab-mosque` | “The shrine of Sayyida Zaynab” (Q5294275) |
   | `topic/the-castles-of-the-ismailis` | “The castles of the Ismailis” |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "event/battle-of-siffin":{"frame":"siffin","kind":"F","labels":["As Sunni tradition tells it","Academic consensus","As Shi'i tradition tells it"],"left_to_others":["usurper","rebel","rightful"],"way_out":"place/raqqa"},
   "person/muawiya-i":{"frame":"siffin","kind":"F","labels":["As Sunni tradition tells it","Academic consensus","As Shi'i tradition tells it"],"left_to_others":["usurper","rebel","rightful"],"way_out":"monument/umayyad-mosque"},
   "topic/the-umayyads-and-the-house-of-ali":{"frame":"siffin","kind":"F","labels":["As Sunni tradition tells it","Academic consensus","As Shi'i tradition tells it","As Alawite tradition tells it"],"left_to_others":["usurper","rebel","rightful"],"way_out":"period/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus"},
   "monument/sayyidah-zaynab-mosque":{"frame":"sayyida-zaynab","kind":"F","labels":["As Sunni tradition tells it","Academic consensus","As Shi'i tradition tells it"],"left_to_others":["really","proved"],"way_out":"place/damascus"},
   "topic/the-castles-of-the-ismailis":{"frame":"ismaili-castles","kind":"F","labels":["As Sunni tradition tells it","Academic consensus","As Ismaili tradition tells it"],"left_to_others":["Assassins","heretics"],"way_out":"monument/masyaf-castle"}
   ```

   A label without a source of its holder is taken out of the row, and the page says so (“A framed page”, steps 1 and 4).

   **The records.** For a page whose record no import made, this row goes into `ingest/selected/siffin-the-umayyads-and-the-castles.json`; “Records by hand” says what you add. For one that an import made, its label, `desc` and `x.frame` come from here, through `schema/record-fixes.json`:

   ```json
   {"id":"event/battle-of-siffin","kind":"battle","label":"Siffin, 657","desc":"The battle on the Euphrates between the armies of 'Ali and of Mu'awiya in 657.","tie":"The two armies met on the Euphrates, west of Raqqa.","imp":2,"x":{"frame":"siffin"}},
   {"id":"person/muawiya-i","kind":"person","label":"Mu'awiya ibn Abi Sufyan","desc":"The governor of Syria who became caliph in 661 and ruled from Damascus.","tie":"He ruled from Damascus.","imp":2,"x":{"frame":"siffin"}},
   {"id":"topic/the-umayyads-and-the-house-of-ali","kind":"history","label":"The Umayyads and the house of 'Ali","desc":"What is told of the Umayyad caliphs and the house of 'Ali.","tie":"The Umayyad caliphs had their seat at Damascus.","imp":2,"x":{"frame":"siffin"}},
   {"id":"monument/sayyidah-zaynab-mosque","kind":"shrine","label":"The shrine of Sayyida Zaynab","desc":"The shrine south of Damascus that is visited as the grave of Sayyida Zaynab.","tie":"The shrine stands south of Damascus.","imp":2,"x":{"frame":"sayyida-zaynab"}},
   {"id":"topic/the-castles-of-the-ismailis","kind":"history","label":"The castles of the Ismailis","desc":"The castles that the Ismailis held in the mountains of the coast in the twelfth and thirteenth centuries.","tie":"Masyaf, al-Qadmus and al-Kahf lie in the mountains of the coast.","imp":2,"x":{"frame":"ismaili-castles"}}
   ```

   Where S-04 or S-02 made the record under another id, that id stands here and in `frames`: look by the Q number.

   Write Siffin first, and let both readers finish it before the next page begins. The page of a person or of a monument under a frame is its account: S-19 and S-19b write none for it.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, as “The readings of a tension card” says, and place each by a line of `CARDS` in `site/templates/record.ts` (record id to card; a record carries one card):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `the-umayyads-praised-and-blamed.json`, “The Umayyads, praised and blamed” | `As Sunni tradition tells it`; `Academic consensus`; `As Shi'i tradition tells it` | `topic/the-umayyads-and-the-house-of-ali` |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/battle-of-siffin` | `start` 657, and `tie`: “The two armies met on the Euphrates, west of Raqqa.” |
   | `person/muawiya-i` | `tie`: “He ruled from Damascus.” |
   | `topic/the-umayyads-and-the-house-of-ali` | `tie`: “The Umayyad caliphs had their seat at Damascus.” |
   | `monument/sayyidah-zaynab-mosque` | `tie`: “The shrine stands south of Damascus.” |
   | `topic/the-castles-of-the-ismailis` | `tie`: “Masyaf, al-Qadmus and al-Kahf lie in the mountains of the coast.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “fought, ruled, was buried, is visited”. No word of praise or blame for either side stands in the museum's voice.
- “May God be pleased with them” and curses stand in no sentence of the museum. The Sunni account may say in its own words how it speaks of the Companions, and the Shi'i account how it speaks of 'Ali and of Mu'awiya.
- No picture and no description of the face of a Companion or of the Prophet's household.
- Where Zaynab is buried is told of Damascus, of Cairo and of Medina: each with who holds it. The museum gives none of them as the answer.
- The attacks on the shrine and its quarter after 2011 belong to S-52: one dated line.
- “Assassins” is a name given by others: it stands once on the page of the castles, in the academic account with who used it. The killings that chronicles ascribe to the Ismailis stand with the chronicle, its writer's side and his century. Rashid al-Din Sinan is told by date and office.
- A place on the Euphrates near Raqqa is shown as Siffin; the graves of 'Ammar and Uwais there and the mosque destroyed in 2014 have one dated sentence each.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a Sunni and a Shi'i source agree on a fact that a third denies;
- the Alawite account of 'Ali is known only through a book that the community did not publish;
- a ruling of a scholar would enter as the museum's word.
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 5 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/battle-of-siffin.md content/en/person/muawiya-i.md content/en/topic/the-umayyads-and-the-house-of-ali.md content/en/monument/sayyidah-zaynab-mosque.md content/en/topic/the-castles-of-the-ismailis.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-54b-five.md 25` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: a chronicle of the tenth century that gives a report “it is said” is not told as a fact. |
| `for p in event/battle-of-siffin person/muawiya-i topic/the-umayyads-and-the-house-of-ali monument/sayyidah-zaynab-mosque topic/the-castles-of-the-ismailis; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
