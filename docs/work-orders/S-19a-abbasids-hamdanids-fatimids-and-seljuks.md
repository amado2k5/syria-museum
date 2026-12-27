# S-19a · Age 11: Abbasids, Hamdanids, Fatimids and Seljuks

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 35 to 60 accounts, from 97 persons of the check list, 5 dynasties and 3 battles. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every sentence about a school of Islam or about who was driven out by whom |

## Goal

The page “Abbasids, Hamdanids, Fatimids and Seljuks” at `/course/abbasids-hamdanids-fatimids-and-seljuks/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of Sayf al-Dawla's court at Aleppo and of the blind poet of Ma'arrat al-Nu'man.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/abbasids-hamdanids-fatimids-and-seljuks` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** al-Ma'arri's letters in Margoliouth's edition, `lettersabulalam00agoog`; Mutanabbi and Abu Firas, `mutanabbiundsei00thagoog` and `abfirseinara00abfi`; Ibn al-Adim on Aleppo, `bub_gb_nLu7IoYIdYcC`; Ibn al-Qalanisi, `in.ernet.dli.2015.323690`; the geographers in Le Strange, `palestineundermo00lestuoft`; Nasir-i Khusraw, `sefernamehrelati01nasiuoft`, who saw Aleppo and Ma'arra in 1047; Sarre and Herzfeld on Raqqa, `archaologischere01sarr`; the article on Islamic glass, `articles/pmc/PMC10246801/`; the volumes on Aleppo, `books-public-domain/aco/aub_aco001672/` to `aub_aco001675`. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/abbasids-hamdanids-fatimids-and-seljuks.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-19a-abbasids-hamdanids-fatimids-and-seljuks` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: Damascus is no longer the capital; who sent the governors, and when Aleppo and Damascus went separate ways
   - The north: the Hamdanids and Mirdasids at Aleppo; the Byzantine attack of 962; Ma'arrat al-Nu'man and al-Ma'arri
   - The south: Damascus under the Tulunids, Ikhshidids, Fatimids and Seljuks; the fire of the mosque in 1069
   - The coast: the Byzantine years and the mountain
   - The Orontes: Hama, Homs, Apamea and Shaizar between two empires; Salamiyya, with a link to the Ismaili page of S-30a
   - The east: Raqqa, the caliph Harun's city, and its glass
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Hamdanid dynasty Q837187, Ikhshidid dynasty Q828665, Mirdasid dynasty Q3175929, Raqqa Q283368, Great Mosque of Raqqa Q5599598, Ma'arrat Nu'man Q728226, Shaizar Q1030058, Salamiyah Q75621, Battle of the Orontes Q4872981, Battle of Apamea Q20054768, Siege of Ma'arra Q2503775. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Sayf al-Dawla Q2544585, al-Ma'arri Q277073, Farabi Q160460, Abu Tammam Q1750054, Buhturi Q930082, Abu Firas al-Hamdani Q481409, Abu'l-Hasan al-Uqlidisi Q2383111, Muhammad ibn Tughj al-Ikhshid Q963733, Marwan II Q128371, Abd ar-Rahman I Q29000, Alchabitius Q307201, Al-Tabarani Q2627801. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/abbasids-hamdanids-fatimids-and-seljuks/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/abbasids-hamdanids-fatimids-and-seljuks/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The Fatimids are named by their dynasty and as Ismaili where a source of theirs says so; no word of their enemies is the museum's.
- The siege of Ma'arra: the chronicles of both sides tell that people were killed and of hunger in the army; the museum gives who wrote it and when, without details of the dead.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a poem is wanted and its translation is not free: tell what it says, with the page;
- the first Druze, Alawite or Ismaili communities of these years come up: one dated line, and the link to S-30a.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/abbasids-hamdanids-fatimids-and-seljuks.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/abbasids-hamdanids-fatimids-and-seljuks.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/abbasids-hamdanids-fatimids-and-seljuks.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-19a`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-19a`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/abbasids-hamdanids-fatimids-and-seljuks/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
