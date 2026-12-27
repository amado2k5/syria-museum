# S-15 · Age 6: Assyrian, Babylonian and Persian rule

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 6 to 14 accounts; the check lists name no person who died in this age, so most accounts are of places, inscriptions and objects. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Assyrian, Babylonian and Persian rule” at `/course/assyrian-babylonian-and-persian-rule/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is an age of which the land's own voice is hard to hear, because those who wrote about it ruled from elsewhere.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/assyrian-babylonian-and-persian-rule` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Oracc `atae-durkatlimmu`, `atae-guzana`, `atae-tilbarsip` and `atae-burmarina` (`cc0`), legal texts and letters of people who lived here; the article of the battle of Carchemish; Cooke 1903 for the Aramaic stones of Neirab, `textbookofnorths00cookuoft`; the Met's 44 things of these years; Herodotus on the fifth satrapy in a free translation, by book and chapter. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/assyrian-babylonian-and-persian-rule.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-15-assyrian-babylonian-and-persian-rule` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: provinces, governors, roads and tribute; people moved by order of the kings, by the numbers that the kings give; Aramaic as the language of offices
   - The north: Til Barsip and its painted palace; the priests of Neirab on their stones
   - The south: Damascus as the seat of a province
   - The coast: Arwad and its ships under the Persians; Amrit and its temple in the water
   - The Orontes: Hama after 720 BCE; Riblah in the Bible's account, given as that
   - The east: Dur-Katlimmu on the Khabur, and what its tablets say of buying a house or a slave
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Dūr-Katlimmu Q487614, Til Barsip Q176458, Amrit Q290054, Arwad Q377802, Assyrian Empire Q41137, Battle of Carchemish Q633560, Tell el Fakhariya Q1149666, Tell Halaf Q2142541, Arslan Tash Q1254502. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/assyrian-babylonian-and-persian-rule/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/assyrian-babylonian-and-persian-rule/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The kings' boasts are the kings'. The museum says “the king's inscription says”.
- “Deported” is a word of this age's texts and may be used for it, with the number and who gives it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a land has no record of this age at all: write the plain sentence, and name the land in the pull request;
- a sentence would rest on the Bible alone: say so in the sentence.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/assyrian-babylonian-and-persian-rule.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/assyrian-babylonian-and-persian-rule.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/assyrian-babylonian-and-persian-rule.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-15`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-15`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/assyrian-babylonian-and-persian-rule/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
