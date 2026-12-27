# S-12 · Age 3: The Amorite kingdoms

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 10 to 20 accounts, from 7 persons and 10 places of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The Amorite kingdoms” at `/course/the-amorite-kingdoms/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of the letters of Mari, in which kings, queens, envoys and gardeners speak.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-amorite-kingdoms` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the letters of Mari as open studies quote them (never a translation that is not free); the articles of Yamhad, Qatna and Mari with their revisions; `articles/` on the storm god of Aleppo, `zenodo` in `aleppo-storm-god-temple`; the Met's 86 seals and things that it calls “Old Syrian”; Kraeling 1918 for old readings alone, `aramisraeloraram00kraeuoft`. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/the-amorite-kingdoms.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-12-the-amorite-kingdoms` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: who the Amorites were by the names in the texts, and what is not known of where they came from
   - The north: Yamhad at Aleppo, its kings and the temple of its storm god; Ebla once more; Emar
   - The south: the names of places near Damascus in the texts of Egypt and Mari, or the plain sentence
   - The coast: Ugarit and its ties to Mari and to Egypt
   - The Orontes: Qatna, its king and its earthen wall
   - The east: Mari under Shamshi-Adad's son and under Zimri-Lim: the palace, the letters, Shibtu who ran the palace, the end by Hammurabi of Babylon; Tell Leilan; Terqa
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Yamhad Q617218, Mari Q244762, Qatna Q630734, Tell Leilan Q588192, Emar Q1196243, Kingdom of Ḫana Q425405, Amorites Q203507. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Zimri–lim Q203969, Shamshi-Adad I Q254523, Yasmah-Adad Q76974, Shibtu Q6644840. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/the-amorite-kingdoms/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/the-amorite-kingdoms/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- “Amorite” names a language and the people who bore its names in the texts. It names no people of today.
- The Hammurabi of Yamhad and the Hammurabi of Babylon are two men: say which.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the years of the kings differ by the chronology (middle, low): name the one that is used, once, in the opening;
- a letter is quoted only from a translation that is not free.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-amorite-kingdoms.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-amorite-kingdoms.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/the-amorite-kingdoms.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-12`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-12`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/the-amorite-kingdoms/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
