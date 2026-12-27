# S-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-03; E-03; the engine command `museum private:check` (the engine's pull request “points of the slices”, not merged on 26 December 2026) |
| May run beside | S-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026 in `index/must-not-miss/summary.json`: 70 states and dynasties, 31 of them with rulers, 1,110 ruler rows, 1,463 persons, 647 events, 67 works. Expected from `contracts/wikidata.md`: 10,348 records, among them 6,406 persons, 1,385 monuments, 925 events, 493 works, 501 topics, 388 groups, 116 states |
| Second reader | yes: the whole join report, the dropped names, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each part of this land, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a king of Mari to a city, a father, a battle or a building.

## Read

- The engine's `contracts/wikidata.md`, whole; `docs/engineering/03-data-and-ingest.md`, sections 6a and 7; `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the shapes of `schema/states.json` and `schema/caution.json`.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 3: which events and persons stand under a frame or have no record.
- “Run an import” and “Records by hand” of this folder's README.

## Inputs

- Manifest source `wikidata`, 77 paths; the compact file and the six lists of `index/must-not-miss/`.
- Schema files to write: `schema/rulers.json`, `schema/states.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/living.json` (the slice's `born_from` 1916 stays), `schema/first-rank.json`, `schema/picture-links.json`; the slice's rows stay in each.
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `topic`, `holder`. Example of a person and of a state, `ingest/selected/palmyra.json`: `{"id":"person/vaballathus","kind":"person","label":"Vaballathus","imp":2,…,"end":{"y":273,"p":"year","s":0},…}` and `{"id":"state/palmyra","kind":"kingdom","label":"Palmyra under Odaenathus and Zenobia","imp":1,…}`.
- The slice has no example of the classes `event`, `group`, `monument` and `work`. See the engine's `docs/engineering/02-architecture.md`, section 5, and its made-up records in `fixture/data/event/test-00.jsonl`, `fixture/data/group/test-00.jsonl`, `fixture/data/monument/test-00.jsonl` and `fixture/data/work/test-00.jsonl`.
- Not to be touched: records with `own: "im"`; the ids `person/zenobia`, `person/odaenathus`, `person/vaballathus` and `state/palmyra`, which the importer must join.

## Steps

1. `node .engine/bin/museum.ts private:check`. An import without the lists stops.
2. **`schema/states.json`: every state, dynasty and era of the harvest stands in one of five lists.** `line`, `dynasties` and `eras` have rows `[record id, Q number, label]`; `others` has rows `[record id, Q number, label, what ties it to this land]`; `out` has rows `[Q number, label, reason]`. A label is the label of the item, letter by letter, or the run stops. There are no years in the file: they come from the item. The record id is `state/` and the English label in small letters with hyphens; the slice's `state/palmyra` stays.
   - `line`, the states that ruled this land or the greater part of it, in this order: Yamhad Q617218, Mitanni Q178665, Aram-Damascus Q625649, Assyrian Empire Q41137, Seleucid Empire Q93180, Palmyrene Empire Q877875, Umayyad Caliphate Q8575586, Abbasid Caliphate Q12536, Ayyubid Sultanate Q63135869, Mamluk Sultanate of Egypt Q282428, Arab Kingdom of Syria Q146600, French Mandate for Syria and the Lebanon Q139708, Syria Q858.
   - `dynasties`: Seleucid dynasty Q705904, Umayyad dynasty Q45646, Hamdanid dynasty Q837187, Ikhshidid dynasty Q828665, Mirdasid dynasty Q3175929, Burid dynasty Q2294218, Zengid dynasty Q189545, Ayyubid dynasty Q180114, Hashemites Q1774915.
   - `eras`: none; the list stays empty.
   - `others`, with the tie: Ugarit Q191369 (its mound, Ras Shamra, lies on the coast of Latakia), Mari Q244762 (on the Euphrates near Abu Kamal), Ebla Q5743 (its mound lies in Idlib), Abarsal Q21075369 (named in a treaty with Ebla), Kingdom of Ḫana Q425405 (at Terqa on the Euphrates), Amurru kingdom Q481766 (between the coast and the Orontes), Carchemish Q283680 (its lands reached into the north), Bit Adini Q878717 (at Til Barsip on the Euphrates), Bit Agusi Q11909456 (at Arpad in the north), Geshur Q2669839 (east of the Lake of Tiberias), Barga Q11908188 (in the north), Subartu Q2096441 (a land of the Jazira in the tablets), Kingdom of Jerusalem Q55502 and County of Tripoli Q272033 (each held a part of the coast), Lordship of Gibelet Q9713085 (a fief of Tripoli), Nabhan family Q123615508 (ruled in the steppe under the sultans), Abbasid Caliphate of Cairo Q5740166 (its caliphs named the sultans who ruled here); and the states of the Mandate, whose rows S-50a tells: State of Damascus Q146562, State of Aleppo Q146872, Alawite Territory Q25432445, Alawite State Q130802, Jabal Druze Q146740, Syrian Federation Q12183911, State of Syria Q146880, Syrian Republic under French mandate Q108868568, independent First Syrian Republic Q108868572, Second Syrian Republic Q146885, Independent State of Raqqa Q123592443. Each tie is a sentence that the item or its article states; one that you cannot read there is a question.
   - `out`: Mesopotamia Q11767 (a region, no state), Golan Heights Q83210 (S-51 tells it as a place), Israeli-occupied territories Q575187 (no state of this land), Bashan Q612952 (a region of the Bible, no state).
3. **More rows of `out`.** The check list calls eleven tribes (`Q133311`) and five families (`Q8436`) states or dynasties: Malekshahi Kurdish tribe Q5686295, Brûkan Q6926109, Bûgon Q6928797, Qasimlû Q7022851, Qerçor Q7028067, Qiliçan Q7029664, Tirkan Q7065648, Shayban Q11908102, المشاهدة Q12193211, Al Janabiyoon Q104900495, البوجابر(قبيلة) Q139907464; Azma Q6534555, Torinî Q7066974, Mnayarji Q10586946, famille Saadé Q48773602, Al-Muhammad (Al-Jarba) Q136512359. Each gets the reason “a tribe, no state” or “a family, no state”. **Q21084392 has no label in any language,** so no row can be written for it: leave it out; its question stands in `docs/work-orders/QUESTIONS.md`. After the plan the importer names every state that stands in no list: put each into one, but for this one.
4. **The flag `contested` comes from two lists,** `contested` of `ingest/places.json` for places and `contested` of `ingest/wikidata.json` for persons, events and all others (it comes with E-03), with rows `["Q…","label as it stands in the data","reason"]`. The label is copied from the data by the program that you use, not retyped, and it is not the museum's word. A record made by hand has `"flags":["contested"]` in its list. `schema/caution.json` flags nobody: it stays as S-01 wrote it. A flagged record has no page until its frame is written and read. The rule: every event, person and state that section 2 of the frames names, **every event that began in 2011 or later**, and every attack, assassination and party conflict from 1976 to 1982 that the harvest has. At least these, given here in the museum's words with the order that tells them:
   - S-50a: the Great Syrian Revolt Q1968718, the rising at Hama in 1925 Q11514810, the shelling of 1945 (in the data “Levant Crisis”) Q42955668, the camps at Deir ez-Zor in 1915 and 1916 Q2038729. The events of 1860 in Damascus and the famine have no item in the harvest.
   - S-50b: Hama in 1981 Q4579833 and in February 1982 Q730878; Aleppo in 1980 Q7509799; the census of 1962 has no item.
   - S-51: the Golan Heights Law Q2667243, the Sanjak of Alexandretta Q1657225.
   - S-52: the war since 2011 Q178810, the events of 8 December 2024 Q131401087, the coast in March 2025 Q133187598, Suwayda in 2025 Q135319143, and every other event of these years, taken from `events-top-800.json` by its date.
   - S-54b: the battle of Siffin Q735876 and Mu'awiya I Q181154.
   - S-54a: Nabi Habeel Q2622376 and the conversion of Paul Q901397.
   - S-55: the synagogue of Dura-Europos Q1577089.
   - S-30b: the affair of 1840 at Damascus Q1158270.

   A row for an item that the harvest lacks can stop the run: look first with `zgrep -c '"id": "Q…"' "$MUSEUM_RAW"/index/wikidata/compact.jsonl.gz`. A person who only took part in such an event is not flagged: the frame stands on the event. The presidents before December 2024 keep their pages with their offices and years; every sentence on Hama and on the war stands on the framed pages alone.
5. `schema/first-rank.json`: `person`, `event` and `monument` get the slug of every person, event and monument that stands under “Names that must have a page” in S-10 to S-19f and whose item has 25 sitelinks or more in `index/wikidata/compact.jsonl.gz`; `zenobia` stays. The engine gives importance 1 to these alone. For each write the entry under `none` of `schema/picture-links.json` (“No picture is imported yet; order S-06 brings the pictures.”) until S-06 has its picture. The reason that stands there for Zenobia stays.
6. Write `ingest/wikidata.json`: `v` 1; `max_records` 20000; `aliases` {"en":8,"other":4}; `imp` [40,10]; `person_needs` ["enwiki","arwiki","office"]; `living_needs` ["must-not-miss","imp-1","imp-2"]; `patterns` true; `keep` empty; `leave_out` empty at first; `contested` with the rows of step 4. The 80 elections and cabinets of the harvest go into `skip`, as the contract says. The 270 inscriptions that come as works stay works.
7. Add the step `wikidata` after `im`. Plan, read, import, as “Run an import” says. The contract counted 8,982 items without a type that makes a record: they are not repaired one by one.
8. The offices of today are not the museum's subject: a holder of a present office is kept only by the test of the living (the contract counted 673 kept and 1,859 not). The report counts them; do not lift the test. **The head of state since 2025 has no record;** the office may have one.
9. Read `ingest/reports/joins.md` whole, and the list “the test of must-not-miss” of `ingest/reports/wikidata.md`. Write `docs/work-orders/proof/S-04-must-not-miss.md`: each state, person, event and work of the lists with its record, or the reason why it has none. 49 rows of the lists are caught by the hard block: the table names them by the Q number with the reason “hard block” and no label. The sample of the second reader goes into `docs/work-orders/proof/S-04-reader.md`.
10. **Persons of other lands.** The check list holds persons whose tie to Syria is thin, among them emperors, prophets and Companions. A person of another land gets a short record with `tie` (section 5d of the engine's architecture), read in the source that `x.s.tie` names; one for whom no source states a tie goes into `leave_out`. The prophets and the Companions come from islam.museum (S-03), not from here.
11. Second reader, then repair, then the end of “Run an import”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A member or a leader known only as such of an organisation that the hard block covers has no record. The report says a number.
- An event of the kinds `massacre`, `expulsion`, `famine` or `persecution` has a record and no text until its frame's order writes it.
- The label of an event uses the museum's words: “The war in Syria since 2011”, “Hama, February 1982”, “The fall of the government of Bashar al-Assad on 8 December 2024”. A word of the engine's method, section 5, never stands in a label, whatever the data call the event.
- The coups of 1949 to 1970 are events with a date and an office. They stand under no frame; their words are “took power”, “was removed”, “was exiled”.
- Relations of kin of persons who may be living are dropped.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- an item is an armed organisation: write its number, not its name;
- a person of the frames' section 3 would come in with another office or another spelling: write the number of the item.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-04-must-not-miss.md 2247` | one row for each of the 70 states, 1,463 persons, 647 events and 67 works: Q number, label, class, and last the record or the reason; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-04-reader.md 200` | 200 rows, 0 open; every fault is repaired in the settings |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the two lists without the flag; each row without a record is named in the pull request |
| `python3 -I docs/work-orders/proof.py since 2011` | every event that began in 2011 or later has the flag `contested`; 0 without it |
| `node .engine/bin/museum.ts private:check` and `check hard-block` | 0; no hit |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard, the hard block and the odd-facts pass dropped, as numbers; the one number of the private lists.
