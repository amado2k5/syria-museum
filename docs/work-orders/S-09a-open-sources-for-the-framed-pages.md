# S-09a · Open sources for the framed pages

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-01 |
| May run beside | every other order of group A: it reads the harvest and the web, and changes no record. It shares `ingest/own-manifest.jsonl` (“Files that several orders write”) |
| Model | Opus |
| Size | 33 pages with 51 needed accounts that are not in hand; at most 20 minutes a page, so 11 hours at the most. Counted from the tables of the orders by `proof.py sources` |
| Second reader | yes: a fresh Sonnet opens every fifth row |

## Goal

Every page under a frame gets its accounts from texts that anyone can open. Whoever writes such a page finds a list that says which text speaks for whom, where it stands, and what it says; and what nobody could find is known before the writing begins.

## Read

- “Where an open source is looked for”, “A framed page” (steps 1, 4, 14 and 16), “A text and its citations”, “A paper of the United Nations” and “Work folders” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, sections 1, 2 and 3.
- The table “Each account has its document” in S-30a, S-30b, S-30c, S-50a, S-50b, S-50c, S-51, S-52, S-54a, S-54b and S-55. Nothing else of these orders is needed.

## Inputs

- The harvest, by its manifests, and `MUSEUM_OWN_RAW` with `ingest/own-manifest.jsonl` of S-01.
- **The count today:** 51 pages; 18 have every needed account in hand, 8 have one gap, 25 would wait. `python3 -I docs/work-orders/proof.py sources` prints it page by page.
- **Files that this order writes:** `docs/work-orders/accounts-found.md` (new), `docs/work-orders/proof/S-09a-reader.md` (new), files in `MUSEUM_OWN_RAW`, lines in `ingest/own-manifest.jsonl`, rows in `schema/closed-sites.json` for a host that refuses us, one row in `docs/work-orders/QUESTIONS.md`.
- **Not to be touched:** `data/`, `content/`, `schema/perspectives.json`, the harvest, and the orders themselves. No page is written here.
- **Example of a row of the first table,** which S-54a has already and which is not copied:

  ```
  | `topic/the-cave-on-mount-qasiyun` | `As Sunni tradition tells it` | needed | Ibn Jubayr, Rihla (1184), printed by Felipe Maíllo Salgado, De la rihla de Ibn Yubayr (2008) | https://journals.openedition.org/beo/126 | all rights reserved: read and cited, no copy | yes: Ibn Jubayr was a Sunni Muslim, and the scholar who prints him is named too (Maíllo Salgado, page 108) | page 110: above the cave the blood of Abel ran down half the mountain, and red traces are left on the stones | 2026-12-26 |
  ```

## Steps

1. Branch `wo/S-09a-open-sources` from `main`. Run `python3 -I docs/work-orders/proof.py sources` and keep its last three lines: they are “before”.
2. Write `docs/work-orders/accounts-found.md` with its title, one sentence on what it is, and two tables under the headings `## Found` and `## Searched for and not found`. The heads, letter by letter, because `proof.py` and eleven orders read them:

   ```
   | Page | Label | Needed or wished | Document | Address | Licence | Whose account, and why | What it says on the subject | Day |
   |---|---|---|---|---|---|---|---|---|

   | Page | Label | Needed or wished | Where it was looked for | Day |
   |---|---|---|---|---|
   ```

   - **Page:** the id between backticks, as step 3 prints it. **Label:** one label between backticks, letter by letter as in the order's table; two labels are two rows. An academic row has the label that the order prints.
   - **Document:** author, title, year; for an article also its journal and number; for a text that another prints, both.
   - **Address:** the page that was opened, or `local_path` for a file of the harvest or of `own/`.
   - **Licence:** as the page itself prints it. Without a word on it: “no licence printed: read and cited, no copy”.
   - **Whose account, and why:** for an own account “yes” and the page that proves that author or publisher belongs to the community (“A framed page”, step 16); for a state the office that speaks; for a scholar the place where they teach or published.
   - **What it says on the subject:** the page or paragraph, then one plain sentence in your own words, 40 words at the most. No quotation, and none of the words that section 2 of the frames leaves to those who use them.
   - **Day:** the day on which you opened it, as `2026-12-26`.
   - No cell holds the sign `|`.
3. **Search, page by page,** in this order of the table and for the accounts of its third column. A clock stands beside you: 20 minutes a page, and then the next one, also when nothing was found. The way and its rules are “Where an open source is looked for” of the README; the last column says where to look besides.

   | Page | Order | Needed, and not in hand | Look also at |
   |---|---|---|---|
   | `event/great-syrian-revolt` | S-50a | `Official position of France` | the ministry's reports to the League for 1925 and 1926, the Journal officiel, the debates of the French chamber of December 1925 |
   | `event/the-events-of-1860-in-damascus` | S-50a | `The Greek Orthodox and Melkite communities' own account` | Mishaqa's Arabic text and other eyewitnesses of the Christian quarter that are out of copyright; the magazines of the two patriarchates |
   | `event/the-famine-of-1915-to-1918` | S-50a | `Academic consensus`, `The Greek Orthodox and Melkite communities' own account` | for scholars the online encyclopedia of the war of 1914 to 1918 (its article on food in the Ottoman Empire), and theses; memoirs of the war years by people of Damascus, Homs and Aleppo, the papers of the Greek Orthodox patriarchate, the newspapers of 1915 to 1918 |
   | `event/deir-ez-zor-camps` | S-50a | `The Armenian community's own account` | Armenian survivors whose books are out of copyright, Balakian's Armenian text of 1922 among them, and the collections of testimonies that Armenian institutes keep open |
   | `event/the-census-of-1962-in-al-hasakah` | S-50b | `The Kurdish community's own account` | Kurdish institutes, associations and newspapers, and reports that Kurds of Syria without papers wrote or signed |
   | `event/hama-february-1982` | S-50b | `Academic consensus`, `Official position of Syria`, `The Sunni community's own account` | journals and theses on the city and on the years 1976 to 1982; the government's words in the newspapers of February 1982 and in the state's news agency; statements of the authorities on each anniversary since 2025; memoirs of people of Hama |
   | `topic/the-destruction-at-palmyra` | S-50c | a second account of the row | a dated report of the Directorate-General of Antiquities and Museums, April 2016 and April 2017, on its own site and in the state's news agency |
   | `topic/the-damage-to-aleppo` | S-50c | `Official position of Syria` | a dated report of the Directorate-General of Antiquities and Museums, from May 2017 on, on its own site and in the state's news agency |
   | `topic/the-damage-to-bosra-the-limestone-villages-and-the-crac` | S-50c | `Official position of Syria` | the yearly reports of the Directorate-General of Antiquities and Museums on the damage, 2013 to 2018, on its own site and in the state's news agency |
   | `place/golan-heights` | S-51 | `The Druze of the Golan's own account` | associations of the five villages, their centres for law and for human rights, and what they print of the document of 25 March 1981 |
   | `topic/the-sanjak-of-alexandretta` | S-51 | `Official position of Syria`, `The Armenian community's own account` | the notes of the Syrian government and the debates of its chamber of 1936 to 1939; for the Armenians the prelacy of Aleppo, the associations of the villages of Musa Dagh and Kessab, and theses |
   | `event/the-fall-of-the-government-on-8-december-2024` | S-52 | `Academic debate` | journals and institutes of 2025 and 2026 |
   | `event/the-killings-on-the-coast-in-march-2025` | S-52 | `Academic debate`, `The Alawite community's own account` | the councils and the religious leaders of the Alawites by their own offices, each with the question whether it took part in the fighting; for scholars, journals and institutes of 2025 and 2026 |
   | `event/the-killings-in-suwayda-in-july-2025` | S-52 | `Academic debate`, `The Druze community's own account` | the religious leaders of the Druze by their own offices, families and associations of Suwayda, and Druze bodies abroad, each with the question whether it took part in the fighting; for scholars, journals and institutes of 2025 and 2026 |
   | `topic/the-head-of-john-the-baptist` | S-54a | `As Sunni tradition tells it` | Arabic geographers and travellers out of copyright: al-Muqaddasi, Ibn Jubayr, Ibn Battuta (`voyagestextearab01ibnb`) |
   | `topic/abraham-at-aleppo` | S-54a | `As Jewish tradition tells it` | Benisch 1856 and Benjamin of Tudela (Adler 1907), both out of copyright |
   | `event/conversion-of-paul-the-apostle` | S-54a | `Academic consensus` | studies on Paul and Damascus in open journals and in OAPEN |
   | `monument/nabi-habeel-mosque` | S-54a | `Academic consensus`, `As Sunni tradition tells it` | Arabic geographers and travellers on the Barada valley; studies on the shrines between Damascus and al-Zabadani; the ministry of endowments |
   | `event/battle-of-siffin` | S-54b | `As Sunni tradition tells it`, `As Shi'i tradition tells it` | for the Sunni account Wikisource in Arabic, the volumes of Ibn Kathir and al-Tabari on the years 36 and 37; for the Shi'i account Nasr ibn Muzahim and the letters to Mu'awiya in Nahj al-balagha, in a text out of copyright |
   | `person/muawiya-i` | S-54b | `As Sunni tradition tells it`, `As Shi'i tradition tells it` | the same works as for the battle, on the years 40 to 60 |
   | `topic/the-umayyads-and-the-house-of-ali` | S-54b | `As Sunni tradition tells it`, `As Shi'i tradition tells it` | the same works as for the battle, on the years 36 to 61 |
   | `monument/sayyidah-zaynab-mosque` | S-54b | `As Sunni tradition tells it` | Ibn Jubayr in Wright's Arabic text or in a translation out of copyright, on the villages near Damascus |
   | `topic/human-remains-from-the-tombs-of-palmyra` | S-55 | `Academic debate`, `Official position of Syria` | the catalogues of the museums that hold them, open studies of the bones and mummies, and theses on the tombs |
   | `group/sunni-muslims` | S-30a | `The Sunni community's own account` | Wikisource in Arabic for al-Nawawi and Ibn 'Asakir; the ministry of endowments and the councils of fatwa |
   | `group/armenians` | S-30b | `The Armenian community's own account` | the prelacy of Aleppo, Armenian newspapers and schools of Aleppo, and the bulletins of Armenian associations |
   | `group/syrian-jews` | S-30b | `The Jewish community's own account`, `Academic debate` | the associations and synagogues of the communities from Aleppo and Damascus, their magazines and memoirs; for scholars, open journals of Jewish studies and theses |
   | `1840`, the affair of that year | S-30b | `Academic consensus`, `Official position of the Ottoman Empire`, `Official position of France`, `The Jewish community's own account` | the letters of 1840 in `persecutionjews00jewsgoog`; the firman in the edition of Loewe (1890); Le Moniteur universel of 3 June 1840; for scholars, journals of Jewish studies and of Ottoman history |
   | `group/kurds` | S-30c | `The Kurdish community's own account` | Kurdish institutes and associations, and books and newspapers by Kurds of Syria |
   | `group/yazidis` | S-30c | `The Yazidi community's own account`, `Academic debate` | associations of Yazidis of Afrin and al-Hasakah, and Yazidi houses in Europe with people from Syria |
   | `group/turkmens` | S-30c | `The Turkmen community's own account`, `Academic debate` | associations and newspapers of the Turkmens of Syria, and theses on their villages |
   | `group/circassians` | S-30c | `The Circassian community's own account`, `Academic debate` | the Circassian charitable association of Damascus and Circassian bodies abroad, and theses on the villages of the Golan |
   | `group/palestinians-in-syria` | S-30c | `The Palestinian community's own account` | first Salamah and Heide-Jørgensen 2016: whether an author or a speaker by name says that they are a Palestinian of Syria; then associations and archives of the camps |
   | `group/druze-of-the-golan` | S-30c | `The Druze of the Golan's own account` | as for the Golan |

   **Begin with the leads:** `/Volumes/country-build/work/design/leads/syria-chatgpt.md`. ChatGPT and Gemini named them on 27 December 2026; nobody has opened them. A lead is no source: titles, authors and addresses can be wrong. Each one passes the same test as every other text.

   **Then the rows that already count as in hand,** in every framed order of this folder, files of the harvest included: open each one, and write into `## Found` with page or paragraph what it says on the subject. A document that does not speak of its subject, that nobody can read, or that speaks for somebody else counts as missing from then on, and is looked for like the others. An official position never rests on a text that is silent on the matter. One study alone is no consensus.

4. **A text counts as found** when all four are true. Otherwise go on searching, and name it in the second table with what it lacks.
   - You opened it and stand at the place that speaks on the subject of the page. A text that says one sentence on it is too little: an account has 100 words or more.
   - Its holder is the holder of the label: a scholar for the academic account; the state itself or its own news agency, with a day, for an official position; a member or a body of the community for an own account. A text of theirs that a scholar prints word for word counts, and the row names both; what a historian or a newspaper reports of them does not.
   - Anyone can open it, without a login and without paying.
   - Neither its title nor its address names an organisation of the hard block, and for the years since 2011 its author did not speak for a force that took part in the fighting.

   Two texts for one account are two rows; more than three are not written down. For the academic account look for three scholars, because fewer make the label `Academic debate`. A wished account gets a row when you meet its text on the way; nobody searches for one.
5. **When the 20 minutes are over and an account is not found,** write its row into the second table: the places by name, in the order in which you went, the words that you searched for and in which languages, and what came nearest. This row is what a page later tells its visitors: “The museum has found no published text of …; it looked in …”. An account that was found has no row there.
6. **Keep what may be kept,** as “Where an open source is looked for” says: a file in `MUSEUM_OWN_RAW` and its line in the manifest, in the shape of the lines of S-01. The name of the file is the slug of the page, a hyphen, and a short word for the text.
7. **The second reader,** a fresh Sonnet that has not seen the search, gets `accounts-found.md` alone and opens the rows 1, 6, 11 and so on of the first table: `python3 -I docs/work-orders/proof.py sources fifth` prints them. For each it writes one row into `docs/work-orders/proof/S-09a-reader.md`: number, page, label, address, what the text says at that place in the reader's own words, and last “right” or what is wrong. It asks four things: does the address open; are author, title, year and licence as printed there; is the text the voice of its holder; does it say what the row says. **One wrong row:** repair it, and the reader opens the four rows after it too. **Three wrong rows or more:** the writer goes through the whole table again, and another fresh reader reads every fifth row, from row 2 on.
8. Run `python3 -I docs/work-orders/proof.py sources` again: its last three lines are now “after”. Write both, before and after, under the title of `accounts-found.md`. Ask `ground-work` once for what is missing (“Ask the ground work”): one row in `docs/work-orders/QUESTIONS.md` that points to the second table and names no page, because `proof.py` takes a page that is named there as one that waits, and only the order of the page may say that.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nobody writes a sentence of a page here, and nobody decides that a page waits: the order of the page does, after its own look.
- A blocked organisation is never written down, not as an author, not as a place where you looked, and not to say that it is blocked: “a source that the hard block stops” is enough, without its address.
- Where the engine gives an office without a name (its decision E25), the page writes the office and the date. A living private person who is no author and no speaker of a body is not named.
- No book is asked for or bought, nobody writes to an author, and no account is made at any site.
- The same text may serve several pages: each page has its own row, with the place that speaks on its own subject.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a text seems right and its author or publisher took part in the fighting since 2011, or you cannot tell;
- two bodies of one community each say that they alone speak for it: write both rows, and ask;
- a state's statement stands only on a host that is closed to us: write the link into the second table, and ask `ground-work` for a print.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py sources` | “no fault”: every needed account that is not in hand by the tables of the orders (51 on 33 pages today) has a row in one of the two tables, every row has all its cells, a known page, a label of its order, and a day. It prints pages, in hand and waiting, before and after |
| `python3 -I docs/work-orders/proof.py sources fifth` | “no fault”: the reader's table has a row for each fifth row, and each ends with its answer |
| `grep -n "whc.unesco.org\|documents.un.org\|persee.fr\|hal.science\|escholarship.org" docs/work-orders/accounts-found.md` | only rows of the second table: nothing was taken from a closed host |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check` | both pass; `ingest/reports/private-lists.json` is committed |

## Hand back

“Hand back, in every order” of this folder's README. Also: the three lines before and after; the accounts found and not found, by label; the hosts that refused us.
