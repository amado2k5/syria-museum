# S-19f · Age 16: The Republic

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-50b, S-50c, S-51 and S-52 for the links, which wait until those pages are read |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 60 to 120 accounts. The check list has 676 persons who died in 1946 or later or may be living; the half of importance 2 decides which of them get one. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page and every account of a person who died after 1946 or may be living |

## Goal

The page “The Republic” at `/course/the-republic/` tells this age in the museum's voice, land by land, with its sources, and its best-known people, places of rule, things and events have their accounts. It is the age from 1946 to the present, for a reader who knows it from the news and for one who lived it.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.5 and 2.15.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-republic` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the constitutions of 1950, 1953, 1958, 1962, 1973, 2012 and 2025, `modern/law/constitutions/`, by article, in Arabic; papers of the United Nations by their number, as the README's “A paper of the United Nations” says; Foreign Relations of the United States by document number; the articles on the open houses of Aleppo and on Maaloula, `articles/mdpi/` and `articles/periodica-polytechnica/`; the open sets on population and on the earthquake of 2023, `modern/`; books and films by their own title pages. Paths of the harvest stand below `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/roman-and-palmyra.md` for the voice and the citations (it is short and has no part for each land; this age needs both); `content/en/person/zenobia.md` and `content/en/state/palmyra.md` for an account.
- **Files that this order writes:** `content/en/period/the-republic.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the tension card, if step 6 names one; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/S-19f-the-republic` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the age,** as “An age”, step 2, says: an opening, then the five lands under their headings. It must tell, each with a source:
   - The opening: a parliament, three changes of power in 1949, the union with Egypt from 1958 to 1961, 8 March 1963, the presidents and their years; the Euphrates dam; schools, land reform; writers, singers, film; the wars of 1967 and 1973 by date; the first of the seven sentences of the frames on 2011, and a link; the earthquake of 6 February 2023 with counts and who counted
   - The north: Aleppo, its industry and its singers
   - The south: Damascus; the Golan in one line with the museum's words, and the link
   - The coast: Latakia and Tartus, their harbours
   - The Orontes: Homs and Hama; Hama in 1982 is one dated line and a link
   - The east: the dam and its lake, the villages that it covered and the digs before the water; cotton and oil
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Syria Q858, Syrian United Arab Republic referendum, 1958 Q7663250, Six-Day War Q49077, Yom Kippur War Q49100, United Nations Disengagement Observer Force Q1428532, Euphrates Dam Q372823, Euphrates Lake Q979315, 2023 Turkey–Syria earthquakes Q116691303. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Nizar Qabbani Q382312, Hanna Mina Q950137, Muhammad al-Maghut Q403242, Sabah Fakhri Q984486, Moustapha Akkad Q380471, Khaled Asaad Q20830260, Muhammed Faris Al-Aqidi Q430996, Faris al-Khoury Q671162, Adunis Q380787, Zakaria Tamer Q144624, Ghada al-Samman Q2612563, Uthman Taha Q3395409. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The five stones.** Open `/course/the-republic/north/` and the same for south, coast, orontes and east. Compare ten records of each with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/course/the-republic/`: the five lands stand in the fixed order, each with its records or with “This museum knows little of …”; the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- A land of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- Every sentence on Hama, on the census of 1962, on the Golan and on the years since 2011 belongs to S-50b, S-50c, S-51 and S-52. This page gives the date in one plain line in the frames' words, and links once the page is read.
- The seven sentences of section 4 of the frames are used as they stand there. Where the engine gives an office without a name (its decision E25), the page writes the office and the date.
- No armed group is named. The words are “an armed group”, “armed opposition groups”, “Kurdish-led forces in the north-east”.
- The living: no day of birth, no kin, no private address, no health, no view on the war unless the person published it and the account needs it.
- The age has not ended: “to the present”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a fact of the last ten years has only news reports as its source;
- an account of a writer or an artist cannot be told without the war: tell it by date and in the frames' words, and let the second reader decide;
- a sentence of an account names a group that the check catches: leave the sentence out, and write down the number of the entry alone, without the account.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-republic.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-republic.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/the-republic.md` | the five headings “The north”, “The south”, “The coast”, “The Orontes”, “The east”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts S-19f`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names S-19f`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/course/the-republic/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
