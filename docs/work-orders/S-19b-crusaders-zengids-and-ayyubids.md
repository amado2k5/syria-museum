# S-19b · Age 12: Crusaders, Zengids and Ayyubids

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 45 to 75 accounts, from 92 persons of the check list, 16 castles and mosques and 9 battles. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every sentence about the taking of a city |

## Goal

The page “Crusaders, Zengids and Ayyubids” at `/course/crusaders-zengids-and-ayyubids/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age of the great castles, and of the hospital that Nur al-Din founded at Damascus.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/crusaders-zengids-and-ayyubids` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Usama ibn Munqidh in Hitti's translation, `arabsyriangentle00usma`; Ibn al-Qalanisi in Gibb's, `in.ernet.dli.2015.323690`; the Recueil des historiens des croisades, `recueildeshistor01acad` and the next four; Baha al-Din on Saladin, `lifesaladin00condgoog`; van Berchem's journey, `MIFAO37`; the article on the mosque and waterwheels of Hama, `articles/mdpi/`; the volumes on Aleppo of the harvest. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/crusaders-zengids-and-ayyubids.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-19b-crusaders-zengids-and-ayyubids` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: who held the coast and who the cities of the interior; treaties and trade between them as well as battles
   - The north: Zengi and Nur al-Din at Aleppo; its citadel under al-Zahir Ghazi; the women who founded schools, Dayfa Khatun among them; the earthquake of 1138 or 1170
   - The south: Damascus under the Burids; the siege of 1148; Nur al-Din's hospital; Ibn 'Asakir's book of the city; Saladin's tomb; Ibn 'Arabi
   - The coast: Tartus, Margat, Saladin's castle, Arwad to the end
   - The Orontes: Crac des Chevaliers; Shaizar and Usama; the castles of the Ismailis, with a link to S-54b
   - The east: Raqqa and its ware; Ja'bar, where Zengi was killed; Rahba
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Zengid dynasty Q189545, Ayyubid dynasty Q180114, Burid dynasty Q2294218, County of Tripoli Q272033, Krak des Chevaliers Q177549, Citadel of Salah Ed-Din Q277531, Margat Q906516, Citadel of Aleppo Q206231, Citadel of Damascus Q206246, Nur al-Din Bimaristan Q632127, Great Mosque of al-Nuri Q3397423, Al-Firdaws Madrasa Q4702401, Qal'at Ja'bar Q1857888, Cathedral of Our Lady of Tortosa Q1749276, Battle of Ager Sanguinis Q622184, Siege of Damascus Q382967, Battle of Inab Q1328380, Battle of Harim Q2034912, 1170 Syria earthquake Q55600341, Battle of Ain Jalut Q244356. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Saladin Q8581, Nur ad-Din Q312973, Imad ad-Din Zengi Q189550, Usama ibn Munqidh Q451427, Ibn al-Qalanisi Q1356575, Ibn Asakir Q565665, Ibn Arabi Q46420, Shihab al-Din Suhrawardi Q282883, Yaqut al-Hamawi Q316364, Ismat ad-Din Khatun Q6084969, Al-Kamil Q293464, Al-Adil I Q285133. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/crusaders-zengids-and-ayyubids/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/crusaders-zengids-and-ayyubids/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- “Crusader” is the word of later historians and may be used; “Franks” is the word of the Arabic writers of the time and stands as theirs. “Infidel” and “holy war” stand only in a quotation.
- The castles of the Ismailis and their leader Rashid al-Din Sinan belong to S-54b. “Assassins” stands nowhere in the museum's voice.
- Suhrawardi's death at Aleppo: who ordered it and on what charge, with the source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the count of the killed at a city comes from one side alone: give it as that side's;
- the earthquakes of 1138, 1157 and 1170 are mixed in a source.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/crusaders-zengids-and-ayyubids.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/crusaders-zengids-and-ayyubids.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/crusaders-zengids-and-ayyubids.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-19b`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-19b`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/crusaders-zengids-and-ayyubids/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
