# S-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-03; E-03 |
| May run beside | S-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 27 December 2026 in `index/must-not-miss/summary.json`: 70 states and dynasties, 41 keys with rulers, 1,175 ruler rows, 1,466 persons, 619 events, 67 works. Expected from `contracts/wikidata.md`: 10,348 records, among them 6,406 persons, 1,385 monuments, 925 events, 493 works, 501 topics, 388 groups, 116 states |
| Second reader | yes: the whole join report, the dropped names, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each part of this land, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a king of Mari to a city, a father, a battle or a building.

## Read

- The engine's `contracts/wikidata.md`, whole; `docs/engineering/03-data-and-ingest.md`, sections 6a and 7; `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the shapes of `schema/states.json` and `schema/caution.json`.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 3: which events and persons stand under a frame or have no record.
- “Run an import” and “Records by hand” of this folder's README.

## Inputs

- Manifest source `wikidata`, 77 paths; the compact file and the six lists of `index/must-not-miss/`. A ruler row with `linked_by` was found only in the words of a page: it is a lead, checked against a source before a page calls the person a ruler (queens are often wives, some “rulers” were governors); a key `region:<id>` stands for a name that a state shares with a region.
- Schema files to write: `schema/rulers.json`, `schema/states.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/living.json` (the slice's `born_from` 1916 stays), `schema/first-rank.json`, `schema/picture-links.json`; the slice's rows stay in each. New: `schema/own-voice.json`, and rows of `schema/record-fixes.json`.
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `topic`, `holder`. Example of a person and of a state, `ingest/selected/palmyra.json`: `{"id":"person/vaballathus","kind":"person","label":"Vaballathus","imp":2,…,"end":{"y":273,"p":"year","s":0},…}` and `{"id":"state/palmyra","kind":"kingdom","label":"Palmyra under Odaenathus and Zenobia","imp":1,…}`.
- The slice has no example of the classes `event`, `group`, `monument` and `work`. See the engine's `docs/engineering/02-architecture.md`, section 5, and its made-up records in `fixture/data/event/test-00.jsonl`, `fixture/data/group/test-00.jsonl`, `fixture/data/monument/test-00.jsonl` and `fixture/data/work/test-00.jsonl`.
- **Also written:** `ingest/selected/shared.json`; `ingest/wikidata.json`; two steps in `ingest/order.json`; `docs/work-orders/proof/S-04-must-not-miss.md` and `S-04-reader.md`.
- Not to be touched: records with `own: "im"`; the ids `person/zenobia`, `person/odaenathus`, `person/vaballathus` and `state/palmyra`, which the importer must join.

## Steps

1. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. **The shared subjects first** (the table in this folder's README). Write `ingest/selected/shared.json` with these 30 records, letter by letter, and its step `{ "name": "shared", "run": "selected", "stage": "im", "list": "shared" }` behind `im` in `ingest/order.json`, so that the step `wikidata` joins them and makes none of them again:

   ```json
   {"id":"event/campaign-of-alexander-the-great","kind":"expedition","label":"The campaign of Alexander the Great","desc":"The march of Alexander of Macedon against the Persian king, from 334 to 323 BCE.","tie":"Alexander passed through Syria after the battle of Issus in 333 BCE.","imp":3},
   {"id":"person/alexander-the-great","kind":"person","label":"Alexander the Great","desc":"The king of Macedon who ended the rule of the Persian kings; he lived from 356 to 323 BCE.","tie":"Syria came under his rule after the battle of Issus in 333 BCE.","imp":3},
   {"id":"state/abbasid-caliphate","kind":"caliphate","label":"Abbasid Caliphate","desc":"The caliphs of the house of al-Abbas, who ruled from Iraq from 750.","tie":"Abbasid caliphs ruled Syria through governors after 750.","imp":3,"own":"iraq","ext":{"wikidata":{"id":"Q12536","line":"<path>"}}},
   {"id":"state/achaemenid-empire","kind":"empire","label":"Achaemenid Empire","desc":"The empire of the Persian kings from Cyrus to Darius III.","tie":"Syria was a province of the Persian kings until 333 BCE.","imp":3},
   {"id":"state/akkad","kind":"empire","label":"Akkad","desc":"The kingdom of Sargon of Akkad and his heirs in the third millennium BCE.","tie":"A king of Akkad had a building at Tell Brak in the Jazira.","imp":3,"own":"iraq"},
   {"id":"state/anatolian-beyliks","kind":"principality","label":"Anatolian beyliks","desc":"The principalities of Anatolia between the Seljuks of Rum and the Ottomans.","tie":"Princes of the beyliks north of Aleppo dealt with the Mamluk governors there.","imp":3,"own":"turkey"},
   {"id":"state/aramaean-kingdoms","kind":"kingdom","label":"Aramaean kingdoms","desc":"The small kingdoms of Aramaic-speaking rulers in the first centuries of the first millennium BCE.","tie":"Aramaean kings ruled at Damascus, Hama and Arpad.","imp":3},
   {"id":"state/assyria","kind":"empire","label":"Assyria","desc":"The kingdom of Ashur on the Tigris, and the empire that grew from it.","tie":"The Assyrian kings took Damascus in 732 BCE and ruled Syria through governors.","imp":3,"own":"iraq","ext":{"wikidata":{"id":"Q41137","line":"<path>"}}},
   {"id":"state/ayyubids","kind":"sultanate","label":"Ayyubids","desc":"The house of Saladin, whose members ruled in Egypt, Syria and beyond.","tie":"Ayyubid princes ruled at Damascus, Aleppo, Hama and Homs.","imp":3,"own":"egypt","ext":{"wikidata":{"id":"Q63135869","line":"<path>"}}},
   {"id":"state/babylon","kind":"kingdom","label":"Babylon","desc":"The kingdoms that were ruled from the city of Babylon.","tie":"Nebuchadnezzar II of Babylon ruled Syria after the Assyrian kings.","imp":3,"own":"iraq"},
   {"id":"state/byzantine-empire","kind":"empire","label":"Byzantine Empire","desc":"The Roman Empire that was ruled from Constantinople.","tie":"Syria was ruled from Constantinople until the seventh century.","imp":3,"own":"turkey","ext":{"wikidata":{"id":"Q12544","line":"<path>"}}},
   {"id":"state/fatimid-caliphate","kind":"caliphate","label":"Fatimid Caliphate","desc":"The caliphs of the Fatimid house, who ruled from Cairo after 973.","tie":"Fatimid governors sat at Damascus in the tenth and eleventh centuries.","imp":3,"own":"egypt"},
   {"id":"state/ghassanids","kind":"client-kingdom","label":"Ghassanids","desc":"The Arab house of Jafna, allies of the emperors at Constantinople in the sixth century.","tie":"The Ghassanids had their camps and buildings in the Hauran and the Golan.","imp":3},
   {"id":"state/great-seljuks","kind":"sultanate","label":"Great Seljuks","desc":"The Turkish sultans who ruled Iran, Iraq and lands beside them from the eleventh century.","tie":"Seljuk princes ruled at Aleppo and Damascus at the end of the eleventh century.","imp":3},
   {"id":"state/hittite-kingdom","kind":"empire","label":"Hittite kingdom","desc":"The kingdom that was ruled from Hattusa in Anatolia in the second millennium BCE.","tie":"A Hittite king took Aleppo, and his heirs ruled the north of Syria from Carchemish.","imp":3,"own":"turkey"},
   {"id":"state/ilkhanate","kind":"empire","label":"Ilkhanate","desc":"The state of the Mongol ruler Hulagu and his heirs in Iran and Iraq.","tie":"Armies of the Ilkhans came into Syria several times between 1260 and 1303.","imp":3},
   {"id":"state/jalayirids","kind":"sultanate","label":"Jalayirids","desc":"The rulers of Baghdad and Tabriz after the Ilkhans.","tie":"A Jalayirid ruler found shelter in Syria when Timur took Baghdad.","imp":3},
   {"id":"state/mamluk-sultanate","kind":"sultanate","label":"Mamluk Sultanate","desc":"The sultans who ruled Egypt and Syria from Cairo from 1250 to 1517.","tie":"Mamluk governors sat at Damascus, Aleppo and Hama.","imp":3,"own":"egypt","ext":{"wikidata":{"id":"Q282428","line":"<path>"}}},
   {"id":"state/muhammad-ali-dynasty","kind":"dynasty","label":"Muhammad 'Ali dynasty","desc":"The house of Muhammad 'Ali, which ruled Egypt from 1805.","tie":"Ibrahim Pasha, a son of Muhammad 'Ali, governed Syria from 1832 to 1840.","imp":3,"own":"egypt","ext":{"wikidata":{"id":"Q142913","line":"<path>"}}},
   {"id":"state/ottoman-empire","kind":"empire","label":"Ottoman Empire","desc":"The empire of the house of Osman, which ruled from Istanbul after 1453.","tie":"Syria belonged to the Ottoman Empire from 1516 to 1918.","imp":3,"own":"turkey"},
   {"id":"state/parthian-empire","kind":"empire","label":"Parthian Empire","desc":"The empire of the Arsacid kings in Iran and Mesopotamia.","tie":"Dura-Europos on the Euphrates was under Parthian kings for more than two centuries.","imp":3,"own":"iraq"},
   {"id":"state/rashidun-caliphate","kind":"caliphate","label":"Rashidun Caliphate","desc":"The rule of the first four caliphs after the Prophet Muhammad, from 632 to 661.","tie":"Syria came under the caliphs of Medina in the 630s.","imp":3,"own":"im"},
   {"id":"state/roman-empire","kind":"empire","label":"Roman Empire","desc":"The empire that was ruled from Rome.","tie":"Syria was a Roman province from 64 BCE.","imp":3,"ext":{"wikidata":{"id":"Q2277","line":"<path>"}}},
   {"id":"state/safavids","kind":"empire","label":"Safavids","desc":"The shahs of the Safavid house, who ruled Iran from 1501.","tie":"Merchants of Aleppo bought silk that came from the Safavid lands.","imp":3},
   {"id":"state/sasanian-empire","kind":"empire","label":"Sasanian Empire","desc":"The empire of the Sasanian kings in Iran and Iraq from the third to the seventh century.","tie":"A Sasanian army took Dura-Europos in the middle of the 250s.","imp":3,"own":"iraq"},
   {"id":"state/seleucid-empire","kind":"empire","label":"Seleucid Empire","desc":"The kingdom of Seleucus, a general of Alexander, and of his heirs.","tie":"The Seleucid kings founded Apamea, Latakia and other towns of Syria.","imp":3,"own":"turkey","ext":{"wikidata":{"id":"Q93180","line":"<path>"}}},
   {"id":"state/seljuks-of-rum","kind":"sultanate","label":"Seljuks of Rum","desc":"The Seljuk sultans who ruled Anatolia from Konya.","tie":"Sultans of Rum and the rulers of Aleppo fought and dealt with each other.","imp":3,"own":"turkey"},
   {"id":"state/sumer","kind":"city-state","label":"Sumer","desc":"The city-states of the south of Mesopotamia, where cuneiform was first written.","tie":"Scribes at Ebla and Mari wrote Sumerian words on their tablets.","imp":3,"own":"iraq","ext":{"wikidata":{"id":"Q35355","line":"<path>"}}},
   {"id":"state/timurids","kind":"empire","label":"Timurids","desc":"The house of Timur, who ruled from Samarkand.","tie":"Timur took Aleppo and Damascus in 1400 and 1401.","imp":3},
   {"id":"state/ur","kind":"kingdom","label":"Ur","desc":"The kings of the Third Dynasty of Ur at the end of the third millennium BCE.","tie":"A daughter of a ruler of Mari was married to a prince of Ur.","imp":3,"own":"iraq"}
   ```

   What you add to each: `names` in Arabic, `start` and `end` where a source gives them, `src` with the article of the English Wikipedia and its revision, or a better source, and the marks `s` (“Records by hand”). `<path>` is the file of the item in the harvest: `zgrep -l '"title": "Q12536"' "$MUSEUM_RAW"/wikidata/entities/*.gz`. A record without `ext` has no item in the harvest: no number is typed for it. Each `tie` is read in a source before it goes in.
3. **`schema/states.json`: every state, dynasty and era of the harvest stands in one of five lists.** `line`, `dynasties` and `eras` have rows `[record id, Q number, label]`; `others` has rows `[record id, Q number, label, what ties it to this land]`; `out` has rows `[Q number, label, reason]`. A label is the English label of the item, letter by letter, or the run stops; an item without one has the empty text `""` there, and its Arabic name goes into the reason. There are no years in the file: they come from the item. **The record id of a shared subject is that of the table “The shared subjects”;** any other is `state/` and the English label in small letters with hyphens. So these rows have an id that differs from their label: `state/assyria`, `state/seleucid-empire`, `state/palmyra` (Palmyrene Empire), `state/ayyubids`, `state/mamluk-sultanate`, `state/french-mandate-for-syria`, `state/hamdanids`, `state/zengids`; and these as they sound: `state/yamhad`, `state/mitanni`, `state/aram-damascus`, `state/umayyad-caliphate`, `state/abbasid-caliphate`, `state/ugarit`, `state/mari`, `state/ebla`.
   - `line`, the states that ruled this land or the greater part of it, in this order: Yamhad Q617218, Mitanni Q178665, Aram-Damascus Q625649, Assyrian Empire Q41137, Seleucid Empire Q93180, Palmyrene Empire Q877875, Umayyad Caliphate Q8575586, Abbasid Caliphate Q12536, Ayyubid Sultanate Q63135869, Mamluk Sultanate of Egypt Q282428, Arab Kingdom of Syria Q146600, French Mandate for Syria and the Lebanon Q139708, Syria Q858.
   - `dynasties`: Hamdanid dynasty Q837187, Ikhshidid dynasty Q828665, Mirdasid dynasty Q3175929, Burid dynasty Q2294218, Zengid dynasty Q189545, Hashemites Q1774915.
   - `eras`: none; the list stays empty.
   - `others`, with the tie: four shared subjects whose records come from the list `shared`, Byzantine Empire Q12544 (`state/byzantine-empire`), Sumer Q35355 (`state/sumer`), Roman Empire Q2277 (`state/roman-empire`), Muhammad Ali dynasty Q142913 (`state/muhammad-ali-dynasty`), each with the `tie` of that list; Ugarit Q191369 (its mound, Ras Shamra, lies on the coast of Latakia), Mari Q244762 (on the Euphrates near Abu Kamal), Ebla Q5743 (its mound lies in Idlib), Abarsal Q21075369 (named in a treaty with Ebla), Kingdom of Ḫana Q425405 (at Terqa on the Euphrates), Amurru kingdom Q481766 (between the coast and the Orontes), Carchemish Q283680 (its lands reached into the north), Bit Adini Q878717 (at Til Barsip on the Euphrates), Bit Agusi Q11909456 (at Arpad in the north), Geshur Q2669839 (east of the Lake of Tiberias), Barga Q11908188 (in the north), Subartu Q2096441 (a land of the Jazira in the tablets), Kingdom of Jerusalem Q55502 and County of Tripoli Q272033 (each held a part of the coast), Lordship of Gibelet Q9713085 (a fief of Tripoli), Nabhan family Q123615508 (ruled in the steppe under the sultans), Abbasid Caliphate of Cairo Q5740166 (its caliphs named the sultans who ruled here); and the states of the Mandate, whose rows S-50a tells: State of Damascus Q146562, State of Aleppo Q146872, Alawite Territory Q25432445, Alawite State Q130802, Jabal Druze Q146740, Syrian Federation Q12183911, State of Syria Q146880, Syrian Republic under French mandate Q108868568, independent First Syrian Republic Q108868572, Second Syrian Republic Q146885, Independent State of Raqqa Q123592443. Each tie is a sentence that the item or its article states; one that you cannot read there is a question.
   - `out`: Mesopotamia Q11767 (a region, no state), Golan Heights Q83210 (S-51 tells it as a place), Israeli-occupied territories Q575187 (no state of this land), Bashan Q612952 (a region of the Bible, no state); and three families that the museum tells with their state, so that no subject has two records: Ayyubid dynasty Q180114 (told by `state/ayyubids`), Umayyad dynasty Q45646 (told by `state/umayyad-caliphate`), Seleucid dynasty Q705904 (told by `state/seleucid-empire`).
4. **More rows of `out`.** The check list calls eleven tribes (`Q133311`) and five families (`Q8436`) states or dynasties: Malekshahi Kurdish tribe Q5686295, Brûkan Q6926109, Bûgon Q6928797, Qasimlû Q7022851, Qerçor Q7028067, Qiliçan Q7029664, Tirkan Q7065648, Shayban Q11908102, المشاهدة Q12193211, Al Janabiyoon Q104900495, البوجابر(قبيلة) Q139907464; Azma Q6534555, Torinî Q7066974, Mnayarji Q10586946, famille Saadé Q48773602, Al-Muhammad (Al-Jarba) Q136512359. Each gets the reason “a tribe, no state” or “a family, no state”. Q21084392, “Ullis”, a kingdom that only the Catalan Wikipedia tells of, probably in today's Lebanon, stays out: its row is `["Q21084392","","a kingdom outside this land, known from one article alone"]`, with an empty label because the item has no English one; the answered row stands in `docs/work-orders/QUESTIONS.md`. After the plan the importer names every state that stands in no list: put each into one, but for this one.
5. **The flag `contested` comes from two lists,** `contested` of `ingest/places.json` for places and `contested` of `ingest/wikidata.json` for persons, events and all others with rows `["Q…","label as it stands in the data","reason"]`. The label is copied from the data by the program that you use, not retyped, and it is not the museum's word. A record made by hand has `"flags":["contested"]` in its list. `schema/caution.json` flags nobody: it stays as S-01 wrote it. A flagged record has no page until its frame is written and read. The rule: every event, person and state that section 2 of the frames names, **every event that began in 2011 or later**, and every event of the class attack, assassination or armed conflict from 1976 to 1982 that the import brings; these are found by class and date, and no order lists them by number. The subjects of the framed pages, given here in the museum's words with the order that tells them:
   - S-50a: the Great Syrian Revolt Q1968718, the rising at Hama in 1925 Q11514810, the shelling of 1945 (in the data “Levant Crisis”) Q42955668, the camps at Deir ez-Zor in 1915 and 1916 Q2038729. The events of 1860 in Damascus and the famine have no item in the harvest.
   - S-50b: Hama in February 1982 Q730878; the census of 1962 has no item.
   - S-51: the Golan Heights Law Q2667243, the Sanjak of Alexandretta Q1657225.
   - S-52: the war since 2011 Q178810, the events of 8 December 2024 Q131401087, the coast in March 2025 Q133187598, Suwayda in 2025 Q135319143, and every other event of these years, taken from `events-top-800.json` by its date.
   - S-54b: the battle of Siffin Q735876 and Mu'awiya I Q181154.
   - S-54a: Nabi Habeel Q2622376 and the conversion of Paul Q901397.
   - S-55: the synagogue of Dura-Europos Q1577089.
   - S-30b: the affair of 1840 at Damascus Q1158270.

   A row for a person, an event or a state whose item got no record is taken out again after the plan, without a word about it. A row for an item that the harvest lacks can stop the run: look first with `zgrep -c '"id": "Q…"' "$MUSEUM_RAW"/index/wikidata/compact.jsonl.gz`. A person who only took part in such an event is not flagged: the frame stands on the event. The presidents before December 2024 keep their pages with their offices and years; every sentence on Hama and on the war stands on the framed pages alone.
6. **What counts as rule, and three more lists.**
   - `schema/rulers.json`, `offices`, rows `{"id":"topic/<slug>","wikidata":"Q…","label":"<label of the item>","of":["state/…"]}`. These offices are rule, and no other: King of Assyria Q28124026 of `state/assyria`; Seleucid ruler Q28089939 of `state/seleucid-empire`; Umayyad Caliph Q67497236 of `state/umayyad-caliphate`; Sultan of Egypt Q4115925 of `state/ayyubids` and `state/mamluk-sultanate`; Emir of Hama Q104162055 of `state/ayyubids`; President of the Syrian Federation Q62960265, President of the State of Syria Q64841617, President of the Syrian Republic under French mandate Q112072879 and President of Syria Q648464, each of its own state in `others` or `line`. `generic_offices`, which count only when the statement names the state (P1001): king Q12097 and Amir Q166382. `jurisdictions`: every row of `line`, `dynasties` and `others` of `schema/states.json`. A governor, a vizier, a minister, a speaker, an ambassador or a bishop held an office and did not rule. The rows of the slice stay. The numbers were read on 26 December 2026 in `index/must-not-miss/rulers-by-state.json`.
   - `schema/values.json`: the plan prints each occupation, office and title that no list holds, and the run stops until each stands in one. `known`: a plain name of an occupation, an office or a title. `as`: the same thing in other words, when the data use a word of the engine's `schema/own-voice.json` or an abbreviation. `out`, with a reason: a crime, a belief, a party, a judgment, a private matter, or a thing that is no occupation at all. Whoever is in doubt writes it into `out`.
   - `schema/names-guard.json`: `salt` stays “syria”. Read the aliases that the plan would keep for persons born in 1850 or later. A word that insults goes into `insults` (a milder one into `slurs`) as the hash that `wordHash` of the engine's `tools/ingest/lib/names-guard.ts` gives, never as the word. A name that has nothing in common with the label but is right goes into `reviewed` with the source that has it; a wrong one into `wrong`.
7. **The words that the engine refuses in a label** (“Settled names that hold a refused word” of the README). Write the museum's `schema/own-voice.json`, sorted by name, with the official names that this import brings, each letter for letter as its record has it:

   | Name | Item | Why |
   |---|---|---|
   | Arab Liberation Movement | Q4783206 | the party of 1952, by its own name |
   | Armenian Evangelical Martyrs' Church | Q4793181 | the church at Aleppo, by its own name |
   | Forty Martyrs Cathedral | Q5472979 | the Armenian cathedral at Aleppo |
   | Forty Martyrs Cathedral, Homs | Q57727499 | the Greek Orthodox cathedral at Homs |
   | Holy Martyrs' church | Q96509651 | the church, by its own name |
   | Martyrs' Day | Q4119970 | the day of 6 May, in memory of the men who were hanged in 1916 |
   | Popular Front for Change and Liberation | Q2484744 | the alliance of parties in the parliament of 2012 |

   A row whose record did not come is left out. A holiday or a monument of the years since December 2024 gets a row only with the decree that names it. Then `node .engine/tools/check/own-voice.ts` prints the other labels. Each gets plain words in `labels` of `schema/record-fixes.json`, with the source that gives the day:

   | The kind of label | Plain words |
   |---|---|
   | the changes of government by officers, 1949 to 1970 | “Army officers take power in Damascus, 30 March 1949”; “Army officers end the union with Egypt, 28 September 1961”; “Army officers take power in Damascus, 8 March 1963” |
   | campaigns of the Mongols, of Byzantium, of Palmyra, of France | who marched where and when: “French troops in Egypt and Syria, 1798 to 1801”; “Palmyrene troops enter Egypt, 270” |
   | a rising | “The rising of the Druze of the Hauran, 1909 to 1910”; “The rising at Hama, October 1925” |
   | a war since 2011 | not here: its record is `contested` and waits for S-52 |

   Compare each day with the source before it is written. The command runs again until it prints none.
8. `schema/first-rank.json`: `person`, `event` and `monument` get the slug of every person, event and monument that step 3 of S-10 to S-19f lists, that has a record after the first plan, and whose item has 25 sitelinks or more in `index/wikidata/compact.jsonl.gz`; `zenobia` stays. The engine gives importance 1 to these alone. For each write the entry under `none` of `schema/picture-links.json` (“No picture is imported yet; order S-06 brings the pictures.”) until S-06 has its picture. The reason that stands there for Zenobia stays.
9. Write `ingest/wikidata.json`: `v` 1; `max_records` 20000; `aliases` {"en":8,"other":4}; `imp` [40,10]; `person_needs` ["enwiki","arwiki","office"]; `living_needs` ["must-not-miss","imp-1","imp-2"]; `patterns` true; `keep` empty; `leave_out` empty: no person ever stands in it, because the repository would then show who was left out and why; `contested` with the rows of step 5. The 80 elections and cabinets of the harvest go into `skip`, as the contract says. The 270 inscriptions that come as works stay works.
10. Add the step `wikidata` after `shared`. Plan, read, import, as “Run an import” says. The contract counted 8,982 items without a type that makes a record: they are not repaired one by one.
11. The offices of today are not the museum's subject: a holder of a present office is kept only by the test of the living (the contract counted 673 kept and 1,859 not). The report counts them; do not lift the test. Section 3 of the frames says which person has no record, and the engine leaves out whom it must: no order looks for them, lists them or explains it.
12. Read `ingest/reports/joins.md` whole, and the list “the test of must-not-miss” of `ingest/reports/wikidata.md`. Write `docs/work-orders/proof/S-04-must-not-miss.md`: one row for each state, person, event and work of the lists **that has a record**: Q number, label, class, and last the record. Under the table stands one line, “Rows of the lists without a record: <number>”, one number for all classes together, without a class, a reason or a name. Nobody can read in this repository who was left out. A state or a work that is missing and that this land needs, such as a kingdom or a book, gets its row in `docs/work-orders/QUESTIONS.md`; a person or an event does not. The sample of the second reader goes into `docs/work-orders/proof/S-04-reader.md`.
13. **Persons of other lands.** The check list holds persons whose tie to Syria is thin, among them emperors, prophets and Companions. A person of another land gets a short record with `tie` (section 5d of the engine's architecture), read in the source that `x.s.tie` names. A person without a tie, an age, an area or an edge to a place gets no page by itself (“Records by hand”), so nothing is done about one for whom no source states a tie. The prophets and the Companions come from islam.museum (S-03), not from here.
14. Second reader, then repair, then the end of “Run an import”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No label is changed to take a side out of it or to put one in. The plain words say who did what, where and when.
- The engine leaves out whom it must. The report says a number, and nobody writes a name, a number of an item or a reason beside it.
- An event of the kinds `massacre`, `expulsion`, `famine` or `persecution` has a record and no text until its frame's order writes it.
- The label of an event uses the museum's words: “The war in Syria since 2011”, “Hama, February 1982”, “The fall of the government of Bashar al-Assad on 8 December 2024”. A word of the engine's method, section 5, never stands in a label, whatever the data call the event.
- The coups of 1949 to 1970 are events with a date and an office. They stand under no frame; their words are “took power”, “was removed”, “was exiled”.
- Relations of kin of persons who may be living are dropped.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- the plan would make a record that section 3 or 6 of the frames forbids: stop before the import, and write only that sentence and the number of such records. Which ones they are goes to the lead in your closing message, never into the repository.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py shared S-04` | every shared subject of this order has its record, with the right `own`; 0 faults |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-04-must-not-miss.md 1000` | 1,000 rows or more, each with its record in the last cell; 0 open; the line with the one number stands under the table |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-04-reader.md 200` | 200 rows, 0 open; every fault is repaired in the settings |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the two lists without the flag; it prints how many rows have no record, and names none: take those rows out |
| `python3 -I docs/work-orders/proof.py since 2011` | every event that began in 2011 or later has the flag `contested`; 0 without it |
| `node .engine/bin/museum.ts private:check --on <today>` and `check safety` | 0; passes |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |
| `node .engine/tools/check/own-voice.ts` | no label waits for a decision but those of records with the flag `contested` |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard, the hard block and the odd-facts pass dropped, as numbers; the one number of the private lists; the one number of rows without a record.
