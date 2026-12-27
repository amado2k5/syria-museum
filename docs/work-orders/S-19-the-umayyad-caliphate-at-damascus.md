# S-19 · Age 10: The coming of Muslim rule and the Umayyad caliphate at Damascus

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-54b for the links, which wait until those pages are read |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 60 to 110 accounts: the check list has 225 persons who died in these years, most of them known from the whole Muslim world; the half of importance 2 decides which of them get one. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every account of a Companion, of a caliph and of a battle of these years |

## Goal

The page “The coming of Muslim rule and the Umayyad caliphate at Damascus” at `/course/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age in which Damascus was the seat of a caliph, and the mosque that still stands was built.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** al-Baladhuri in Hitti's English, printed in 1916 (`originsofislamic01albauoft`, in the queue of the ground work: count its line first); until it comes, the Arabic text; Ibn Kathir on the taking of Damascus, `texts/wikisource/ar/`; Wellhausen 1902, `dasarabischerei00wellgoog`; Lammens, `LammensYazid`, for facts and never for his judgments; Michael the Syrian, `chroniquedemiche01mich`; the early mosques of Open Context, `early-islamic-mosques`; the article on the mosque with its revision; Unicode and the coins for the first Arabic money. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-19-the-umayyad-caliphate-at-damascus` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: Muslim armies and Byzantine garrisons, the treaties as later writers give them; that Christians and Jews stayed and most people spoke Aramaic and then Arabic; who ruled from 661
   - The north: Aleppo and Qinnasrin; the frontier with Byzantium
   - The south: Damascus: how the city was taken, by more than one account; the mosque of al-Walid, who built it, what stood there; Jabiyah
   - The coast: the first ships; Arwad
   - The Orontes: Homs as an army's district; Khalid ibn al-Walid
   - The east: the palaces of the steppe, Qasr al-Hayr al-Sharqi and al-Gharbi; Resafa under Hisham; Raqqa
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Umayyad Caliphate Q8575586, Umayyad dynasty Q45646, Umayyad Mosque Q183562, Qasr al-Hayr al-Sharqi Q1149473, Qasr al-Hayr al-Gharbi Q2277692, Jabiyah Q3607443, Battle of Bosra Q2756897, Siege of Damascus Q639827, Siege of Emesa Q3625476, Battle of Yarmouk Q194226, Siege of Aleppo Q2563208, Battle of Marj al-Rahit Q2281774, Battle of the Zab Q289492, Qubbat al-Khazna Q7269646. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Abd al-Malik ibn Marwan Q36788, Al-Walid I Q284003, Umar II Q298403, Hisham ibn Abd al-Malik Q128332, Sulayman ibn Abd al-Malik Q284233, Yazid I Q217442, John of Damascus Q51884, Al-Akhtal al-Taghlibi Q2385789, Ibn Shihab al-Zuhri Q3791575, Khalid ibn al-Walid Q26918. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension card** “The Umayyads, praised and blamed” is written by S-54b and stands on this page once it has its line. This order writes none.
7. Build, and look at `/course/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The title of the age is the frames' plain wording. “Conquest”, “liberation” and “opening” stand with those who use them; the museum says “was taken”, “came under Muslim rule”.
- Siffin, Mu'awiya's rule, Karbala and the house of 'Ali, and the shrine of Sayyida Zaynab belong to S-54b: one dated line, and the link once those pages are read. A caliph's account gives his years, buildings and laws.
- No picture and no description of the face of a Companion or of a member of the Prophet's household.
- “May God be pleased with him” and the like stand in no sentence of the museum; a quotation keeps its words.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two chronicles give the taking of a city by treaty and by force: both stand, each with its writer and his century;
- a judgment on a caliph's faith would enter his account.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-19`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-19`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
