# S-01 · The base lists

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | the thin slice (merged as `75986ed`) |
| May run beside | nothing: every other order of this folder waits for it |
| Model | Sonnet |
| Size | 16 ages, 5 lands, 14 governorates, 21 holders, 42 sources; 71 files of the slice (counted with `ls /Volumes/country-build/work/syria/own` piped to `wc -l`). |
| Second reader | no |

## Goal

The museum has its sixteen ages with their years, its five lands, its holders and its first sources, each row with a source. Every later order files its records under these lists, so a visitor finds the same courses and the same five stones on every page.

## Read

- `docs/engineering/01-concept.md`, sections 4 and 5: the names of the ages and the fixed order of the lands. Its years are working spans; no page takes a year from them.
- `docs/engineering/03-information-architecture.md`, sections 2.3 to 2.7 and 4.
- `schema/periods.json`, `schema/areas.json`, `schema/admin.json`, `schema/holders.json`, `schema/sources.json`, `schema/former.json`: the slice's rows.
- “The engine”, “Work folders” and “Count the harvest” of this folder's README. This order needs no engine order: it runs on the engine at `2bf1a25` or later on `main`.
- The engine's `tools/ingest/lib/chronology.ts` (the shape of `schema/periods.json`), `tools/ingest/base.ts`, `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the code that reads the files of this order; `contracts/objects.md`, section 5: the ids of sources and holders.

## Inputs

- Record classes made by the step `base`: `period`, `area`, `holder`, `source`.
- Example of a period, `schema/periods.json`: the slice's row `{"n":1,"id":"period/roman-and-palmyra","label":"Roman, and Palmyra","start":-63,"end":325,"src":{"start":{"periodo":"p0qwcp6c8mc", …}, …}}`.
- Example of a holder, `schema/holders.json`: `{"id":"holder/cleveland-museum-of-art","label":"The Cleveland Museum of Art","short":"Cleveland","city":"Cleveland","country":"United States","url":"https://www.clevelandart.org/","source":"source/cleveland-open-access"}`.
- Example of a source, `schema/sources.json`: `{"id":"source/wikidata","kind":"dataset","label":"Wikidata","lic":"cc0","url":"https://www.wikidata.org/","publisher":"Wikimedia Foundation", …}`.
- **Files that this order writes:** the lists named above, `schema/states.json`, `schema/caution.json`, `schema/first-rank.json`, `ingest/own-manifest.jsonl` (new), `ingest/selected/palmyra.json`, three texts and their `.cites.json`, `site/strings/en.json`, `site/templates/lists.ts`, `schema/former.json`.
- Not to be touched: `data/` by hand (the step `base` writes it); the harvest; the paths of the ground work in this repository (`scripts/`, `sources-raw/`, `catalogue/`, `manifests/`, `logs/`, `docs/kickoff/`).

## Steps

1. Branch `wo/S-01-base-lists` from `main`. Get the engine as “The engine” of the README says.
2. **The files of the slice get their manifest.** 71 files lie in `/Volumes/country-build/work/syria/own/`, and the museum has no `ingest/own-manifest.jsonl`. Write it: one line for each file whose name does not begin with `robots` or `wipo-robots`, and that a source of `schema/sources.json` rests on, in the shape that the engine's `docs/engineering/03-data-and-ingest.md` gives: `source`, `local_path`, `source_url`, `license`, `license_class`, `sha256`, `file_size_bytes`, `timestamp_utc`. The address stands in the file itself or in the source's `url`; a file whose address you cannot prove gets no line and is named in the pull request. Fetch nothing.
3. **Write the sixteen rows of `chapters`** in `schema/periods.json`, `n` 1 to 16, letter by letter as they stand here. Every year, line and note is final; nothing is added from memory. Each was read on 26 December 2026 in the source that its `note` names. The step `base` prints the note behind the names of the two limits. The last age has `"end":null`: a missing `end` gives the record an end without a year.

   ```json
   {"n":1,"id":"period/the-first-villages","label":"The first villages","long":"The age in which people settled in villages of round and then square houses, began to grow grain and keep animals, and learned to make pots.","start":-10000,"end":-3500,"src":{"start":{"periodo":"p0m64tdbthk","label":"Neolithic","authority":"EAMENA Database, 2021","note":"The source gives 10,000 to 5000 BCE. The article “Tell Abu Hureyra” of the English Wikipedia (revision 1391548337) says that people lived there from 13,300 to 7,800 years ago, so its first houses are older than this limit."},"end":{"periodo":"p08m57h5ftx","label":"Late Chalcolithic","authority":"British Museum, thesaurus of periods","note":"The source gives 4500 to 3500 BCE; its last year is taken."}}}
   {"n":2,"id":"period/the-first-cities","label":"The first cities","long":"The age in which the first cities stood on the Euphrates, in the Jazira and at Ebla, and scribes wrote on clay.","start":-3500,"end":-2000,"src":{"start":{"periodo":"p0f65r2d3xw","label":"EB I","authority":"Life in Biblical Israel, 2001, page xxiii","note":"The source gives 3500 to 3100 BCE for the Levant; its first year is taken."},"end":{"periodo":"p0m64tdz5dr","label":"Early Bronze Age, 4","authority":"EAMENA Database, 2021","note":"The source ends the Early Bronze Age at about 2000 BCE."}}}
   {"n":3,"id":"period/the-amorite-kingdoms","label":"The Amorite kingdoms","long":"The age in which kings with Amorite names ruled at Aleppo, Qatna and Mari, and wrote letters to one another.","start":-2000,"end":-1600,"src":{"start":{"periodo":"p0m64tddkc2","label":"Middle Bronze Age 1","authority":"EAMENA Database, 2021","note":"The source begins it at about 2000 BCE."},"end":{"periodo":"p0m64tdb3v4","label":"Middle Bronze Age 2","authority":"EAMENA Database, 2021","note":"The source ends it at about 1600 BCE."}}}
   {"n":4,"id":"period/ugarit-and-the-great-powers","label":"Ugarit and the great powers","long":"The age in which Egypt, Mitanni and the Hittites strove for this land, and Ugarit on the coast wrote in an alphabet of its own.","start":-1600,"end":-1200,"src":{"start":{"periodo":"p0m64tdftbr","label":"Late Bronze Age 1","authority":"EAMENA Database, 2021","note":"The source begins it at about 1600 BCE."},"end":{"periodo":"p0m64tdbnfp","label":"Late Bronze Age 2","authority":"EAMENA Database, 2021","note":"The source ends it at about 1200 BCE."}}}
   {"n":5,"id":"period/aramaean-and-neo-hittite-kingdoms","label":"Aramaean and Neo-Hittite kingdoms","long":"The age in which small kingdoms ruled at Damascus, Hama, Arpad and Arwad, and wrote in Aramaic, in Phoenician and in Luwian signs.","start":-1200,"end":-732,"src":{"start":{"periodo":"p0m64tdjvxq","label":"Iron Age, Early","authority":"EAMENA Database, 2021","note":"The source begins it at about 1200 BCE."},"end":{"wikidata":"Q625649","label":"Aram-Damascus","note":"The article “Aram-Damascus” of the English Wikipedia (revision 1393386058) says that the kingdom lasted until 732 BCE; Wikidata gives 734 BCE."}}}
   {"n":6,"id":"period/assyrian-babylonian-and-persian-rule","label":"Assyrian, Babylonian and Persian rule","long":"The age in which the kings of Assyria, of Babylon and of Persia ruled this land one after another.","start":-732,"end":-333,"src":{"start":{"wikidata":"Q625649","label":"Aram-Damascus","note":"The article “Aram-Damascus” of the English Wikipedia (revision 1393386058) says that the kingdom lasted until 732 BCE; Wikidata gives 734 BCE."},"end":{"wikidata":"Q201526","label":"Battle of Issus","note":"The battle was fought in November 333 BCE (English Wikipedia, revision 1388950864). After it Syria passed from the Persian king to Alexander; the Seleucid kings came later, from 312 BCE by Wikidata."}}}
   {"n":7,"id":"period/the-seleucid-kingdom","label":"The Seleucid kingdom","long":"The age in which Alexander and then the Seleucid kings ruled, and founded Apamea, Latakia, Dura-Europos and other towns.","start":-333,"end":-63,"src":{"start":{"wikidata":"Q201526","label":"Battle of Issus","note":"The battle was fought in November 333 BCE (English Wikipedia, revision 1388950864). After it Syria passed from the Persian king to Alexander; the Seleucid kings came later, from 312 BCE by Wikidata."},"end":{"periodo":"p0qwcp6c8mc","label":"Roman","authority":"Suzanne Richard (ed.), Near Eastern Archaeology: A Reader, 2003, page 83","note":"The source gives 63 BCE to 325 CE for Israel, Lebanon, Syria and Jordan"}}}
   … the slice's row of `period/roman-and-palmyra`, unchanged but for `"n":8` …
   {"n":9,"id":"period/late-roman-and-byzantine","label":"Late Roman and Byzantine","long":"The age in which emperors at Constantinople ruled this land, and the limestone villages of the north built their churches.","start":325,"end":634,"src":{"start":{"periodo":"p0qwcp6m5m9","label":"Byzantine","authority":"Suzanne Richard (ed.), Near Eastern Archaeology: A Reader, 2003, page 83","note":"The source gives 325 to 636 CE; its first year is taken."},"end":{"wikidata":"Q639827","label":"Siege of Damascus (634)","note":"The article “Siege of Damascus (634)” of the English Wikipedia (revision 1388955813) gives 21 August to 19 September 634. Other historians put the fall of the city in September 635, among them Ross Burns (2007)."}}}
   {"n":10,"id":"period/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus","label":"The coming of Muslim rule and the Umayyad caliphate at Damascus","long":"The age in which Muslim rule came to this land, and Damascus became the seat of the Umayyad caliphs.","start":634,"end":750,"src":{"start":{"wikidata":"Q639827","label":"Siege of Damascus (634)","note":"The article “Siege of Damascus (634)” of the English Wikipedia (revision 1388955813) gives 21 August to 19 September 634. Other historians put the fall of the city in September 635, among them Ross Burns (2007)."},"end":{"wikidata":"Q289492","label":"Battle of the Zab","note":"The battle was fought on 25 January 750; the article “Umayyad Caliphate” of the English Wikipedia (revision 1392474484) ends the caliphate at Damascus with it."}}}
   {"n":11,"id":"period/abbasids-hamdanids-fatimids-and-seljuks","label":"Abbasids, Hamdanids, Fatimids and Seljuks","long":"The age in which the caliphs at Baghdad ruled, and then the Hamdanids at Aleppo, the Fatimids at Damascus and the Seljuks.","start":750,"end":1098,"src":{"start":{"wikidata":"Q289492","label":"Battle of the Zab","note":"The battle was fought on 25 January 750; the article “Umayyad Caliphate” of the English Wikipedia (revision 1392474484) ends the caliphate at Damascus with it."},"end":{"wikidata":"Q2503775","label":"Siege of Ma'arra","note":"The siege was laid in November and December 1098 (English Wikipedia, revision 1384921933). The north had seen the armies of the crusade a year earlier, and Damascus was never taken by them."}}}
   {"n":12,"id":"period/crusaders-zengids-and-ayyubids","label":"Crusaders, Zengids and Ayyubids","long":"The age in which crusaders held the coast, and Nur al-Din, Saladin and his heirs ruled from Aleppo and Damascus.","start":1098,"end":1260,"src":{"start":{"wikidata":"Q2503775","label":"Siege of Ma'arra","note":"The siege was laid in November and December 1098 (English Wikipedia, revision 1384921933). The north had seen the armies of the crusade a year earlier, and Damascus was never taken by them."},"end":{"wikidata":"Q244356","label":"Battle of Ain Jalut","note":"The battle was fought on 3 September 1260 (English Wikipedia, revision 1388326070)."}}}
   {"n":13,"id":"period/mamluk","label":"Mamluk","long":"The age in which the Mamluk sultans at Cairo ruled this land through governors at Damascus, Aleppo, Hama and Tripoli.","start":1260,"end":1516,"src":{"start":{"wikidata":"Q244356","label":"Battle of Ain Jalut","note":"The battle was fought on 3 September 1260 (English Wikipedia, revision 1388326070)."},"end":{"wikidata":"Q971248","label":"Battle of Marj Dabiq","note":"The battle was fought on 24 August 1516, north of Aleppo (English Wikipedia, revision 1385422931)."}}}
   {"n":14,"id":"period/ottoman","label":"Ottoman","long":"The age in which this land belonged to the Ottoman Empire, with governors at Aleppo and Damascus.","start":1516,"end":1918,"src":{"start":{"wikidata":"Q971248","label":"Battle of Marj Dabiq","note":"The battle was fought on 24 August 1516, north of Aleppo (English Wikipedia, revision 1385422931)."},"end":{"wikidata":"Q5037002","label":"Capture of Damascus","note":"Damascus was taken on 1 October 1918 (English Wikipedia, revision 1370608530)."}}}
   {"n":15,"id":"period/faisals-kingdom-and-the-french-mandate","label":"Faisal's kingdom and the French Mandate","long":"The age in which an Arab kingdom stood at Damascus for some months, and France then ruled under a mandate of the League of Nations.","start":1918,"end":1946,"src":{"start":{"wikidata":"Q5037002","label":"Capture of Damascus","note":"Damascus was taken on 1 October 1918 (English Wikipedia, revision 1370608530)."},"end":{"wikidata":"Q4118788","label":"Evacuation Day","note":"The last French soldiers left on 17 April 1946 (English Wikipedia, revision 1392652298)."}}}
   {"n":16,"id":"period/the-republic","label":"The Republic","long":"The age of the independent state, from 17 April 1946 to the present.","start":1946,"end":null,"src":{"start":{"wikidata":"Q4118788","label":"Evacuation Day","note":"The last French soldiers left on 17 April 1946 (English Wikipedia, revision 1392652298)."}}}
   ```

4. **The other keys of the file,** also final:
   - `first_sure_year` -333. From this year on the limits of the ages are known to the year; the limits before it are conventions of archaeology and print with “c.”.
   - `first_dated_year` -853. The first event of this land that a source dates to the year is the battle of Qarqar, Q849474: the article “Battle of Qarqar” of the English Wikipedia (revision 1390125348) gives 853 BCE. A bare year before it prints with “c.”.
   - `first_days` {"1260":[9,3],"1516":[8,24],"1918":[10,1],"1946":[4,17]}: the days of the notes above.
   - `about`: say in it what these three keys mean here and from which source each comes; that the cut into ages is the museum's own; that a thing older than 10,000 BCE has no course and stands on the page of its land and its place.
   - `words`:

   ```json
   [["pala?eolithic|neolithic|chalcolithic|halaf|ubaid","period/the-first-villages"],["early bronze","period/the-first-cities"],["middle bronze|old babylonian|old syrian|amorite","period/the-amorite-kingdoms"],["late bronze|mitanni|middle assyrian","period/ugarit-and-the-great-powers"],["neo-hittite|syro-hittite|aram(?:a)?ean","period/aramaean-and-neo-hittite-kingdoms"],["neo-assyrian|neo-babylonian|achaemenid","period/assyrian-babylonian-and-persian-rule"],["seleucid|hellenistic","period/the-seleucid-kingdom"],["(?<!late )(?<!eastern )(?<!holy )roman(?!esque)|parthian","period/roman-and-palmyra"],["late roman|eastern roman|byzantine","period/late-roman-and-byzantine"],["umayyad","period/the-coming-of-muslim-rule-and-the-umayyad-caliphate-at-damascus"],["hamdanid|fatimid|tulunid|ikhshidid","period/abbasids-hamdanids-fatimids-and-seljuks"],["ayyubid|zengid|zangid|crusader","period/crusaders-zengids-and-ayyubids"],["mamluk","period/mamluk"],["ottoman","period/ottoman"],["french mandate","period/faisals-kingdom-and-the-french-mandate"],["iron age","period/aramaean-and-neo-hittite-kingdoms","period/assyrian-babylonian-and-persian-rule"],["abbasid|seljuk|seljuq|saljuq","period/abbasids-hamdanids-fatimids-and-seljuks","period/crusaders-zengids-and-ayyubids"]]
   ```

   The last two rows name two ages each, so the date of a thing chooses between them.
5. `schema/areas.json` and `schema/admin.json` stay as they are. Read them against the concept, section 5: five lands in the order north, south, coast, Orontes, east; fourteen governorates; the steppe of Palmyra lies in the governorate of Homs and belongs to the east.
6. `schema/holders.json`: these 21 rows, and no other. The ids are those of the engine's `contracts/objects.md`, section 5: the importer of S-05 stops when one is missing or differs. `url` is read from the item of Wikidata (P856, “official website”). The two rows of the slice keep `short` and get the new `source`. The Q number of the Münzkabinett is read from the manifest lines of `berlin-muenzkabinett` or left out, never typed from memory.

   | `id` | `label` | `city`, `country` | `wikidata` | `source` |
   |---|---|---|---|---|
   | `holder/metropolitan-museum-of-art` | The Metropolitan Museum of Art | New York, United States | Q160236 | `source/met` |
   | `holder/cleveland-museum-of-art` | The Cleveland Museum of Art | Cleveland, United States | Q657415 | `source/cleveland` |
   | `holder/princeton-university-art-museum` | Princeton University Art Museum | Princeton, United States | Q2603905 | `source/princeton` |
   | `holder/rijksmuseum` | Rijksmuseum | Amsterdam, Netherlands | Q190804 | `source/rijksmuseum` |
   | `holder/muenzkabinett-berlin` | Münzkabinett, Staatliche Museen zu Berlin | Berlin, Germany | look it up: step 6 | `source/berlin-muenzkabinett` |
   | `holder/walters-art-museum` | The Walters Art Museum | Baltimore, United States | Q210081 | `source/walters` |
   | `holder/art-institute-of-chicago` | Art Institute of Chicago | Chicago, United States | Q239303 | `source/aic` |
   | `holder/minneapolis-institute-of-art` | Minneapolis Institute of Art | Minneapolis, United States | Q1700481 | `source/mia` |
   | `holder/national-gallery-of-art` | National Gallery of Art | Washington, United States | Q214867 | `source/nga` |
   | `holder/national-museum-of-american-history` | National Museum of American History | Washington, United States | Q148584 | `source/smithsonian` |
   | `holder/cooper-hewitt` | Cooper Hewitt, Smithsonian Design Museum | New York, United States | Q1129820 | `source/smithsonian` |
   | `holder/smithsonian-american-art-museum` | Smithsonian American Art Museum | Washington, United States | Q1192305 | `source/smithsonian` |
   | `holder/national-museum-of-asian-art` | National Museum of Asian Art | Washington, United States | Q105749808 | `source/smithsonian` |
   | `holder/wellcome-collection` | Wellcome Collection | London, United Kingdom | Q7981191 | `source/wellcome` |
   | `holder/national-museum-of-damascus` | National Museum of Damascus | Damascus, Syria | Q617254 | `source/wikidata` |
   | `holder/national-museum-of-aleppo` | National Museum of Aleppo | Aleppo, Syria | Q1164599 | `source/wikidata` |
   | `holder/raqqa-museum` | Raqqa Museum | Raqqa, Syria | Q1961862 | `source/wikidata` |
   | `holder/deir-ez-zor-museum` | Deir ez-Zor Museum | Deir ez-Zor, Syria | Q1954780 | `source/wikidata` |
   | `holder/national-museum-of-latakia` | National Museum of Latakia | Latakia, Syria | Q6852338 | `source/wikidata` |
   | `holder/idlib-museum` | Idlib Museum | Idlib, Syria | Q12238578 | `source/wikidata` |
   | `holder/homs-museum` | Homs Museum | Homs, Syria | Q6852354 | `source/wikidata` |

   The Penn Museum (`holder/penn-museum`) and the National Museum of Natural History get a row on the day on which an order switches them on (S-80). A museum that only a framed page names, such as the Louvre, gets its row from S-55.
7. `schema/sources.json`: 42 rows. Each new row has the licence words as the source's own page prints them (`terms`), read on that page after its robots file.
   - Of the slice's 18 rows 15 stay as they are. **Three ids become those of the contract,** because the museum has one id for one source: `source/met-open-access` → `source/met`, `source/cleveland-open-access` → `source/cleveland`, `source/princeton-art-museum` → `source/princeton`. Change them in `schema/sources.json`, `schema/holders.json`, `ingest/selected/palmyra.json`, `ingest/ledger/`, and in `{cite:…}` of `content/en/topic/the-finds-of-dura-europos.md`, `content/en/topic/palmyrene-script.md` and `content/en/story/three-years.md`, and in `content/tensions/` if a card names one. Then `uv run python .engine/tools/cite/verify.py <the text>` writes each `.cites.json` again.
   - **`main` has published the old addresses,** so `former` of `schema/former.json` gets the three rows `"source/met-open-access":"source/met"`, `"source/cleveland-open-access":"source/cleveland"`, `"source/princeton-art-museum":"source/princeton"`. Without them the check `addresses` says that they lead nowhere.
   - Collections: `source/mia`, `source/nga`, `source/rijksmuseum`, `source/berlin-muenzkabinett`, `source/walters`, `source/aic`, `source/smithsonian`, `source/wellcome`.
   - Places, roads, persons and pictures: `source/pleiades`, `source/al-thurayya`, `source/itiner-e`, `source/syriaca`, `source/ocha-syria`, `source/wikimedia-commons`, `source/gertrude-bell`, `source/nasa`.
   - The map: `source/copernicus-dem`, `source/esa-worldcover`, `source/openstreetmap`, `source/natural-earth`, `source/geoboundaries`, with the credits of the engine's `contracts/maps.md`, section 3.
   - Others: `source/oracc`, `source/zenodo`, `source/islam-museum`.

   Books and articles get their records from S-08.
8. **The framed page changes, so it is read again.** Step 7 changes citations of `topic/the-finds-of-dura-europos` and perhaps of its card, so their lines in `content/reviews/pages.json` no longer hold (`saw` is the hash of the words). Two fresh readers read what `node .engine/tools/check/second-reader.ts topic/the-finds-of-dura-europos` prints, compare that nothing but the three ids changed, and write both lines again. Until then the build leaves the page out, and that is right.
9. **Write the two lists that the importers read, in the shape of the code.**
   - `schema/states.json`: the slice's row of `line` stays (`["state/palmyra","Q877875","Palmyrene Empire"]`); the other four lists stay empty. S-04 fills them.
   - `schema/caution.json`: this file leaves people **out**; it flags nobody. The slice's patterns would take persons and events of Syria out of the museum by a single word. This museum leaves nobody out by a word, so each is a pattern that matches nothing: `{"about":"This museum leaves no person and no event out by the words of a description. “(?!)” matches nothing. Who is left out by name stands in leave_out of ingest/wikidata.json.","keep":[],"person_desc":"(?!)","person_occupation":"(?!)","event_desc":"(?!)"}`.
10. **One sentence for names without a page.** Add `"page.unwritten": "Its page is not written yet."` to `site/strings/en.json`, and print it in `rowItem` of `site/templates/lists.ts`: a row of the class `group` that has no `url` ends with this sentence, as a `<p class="row-says">`. So the communities on `/person/` and the list `/az/group/` both print it. S-30a to S-30c and S-53 only check it. No community has a record yet: look at it once in a build with one made-up `group` that is taken out again.
11. Send one message to `ground-work` (“Ask the ground work”) with these requests: the extract of OpenStreetMap; the pictures of Wikimedia Commons; the scanned books of `scripts/countries/syria-books.json` in the order in which “A book that is queued” lists them; and the list “What the orders need and the harvest lacks” of this folder's README.
12. **The note of the lands.** `data/area/schema-00.jsonl` says that an area is “a natural and historical region, not an administrative one”, while this museum's lands are made of whole governorates but for the steppe of Palmyra. The sentence stands in the engine, `tools/ingest/base.ts`. If your engine still has it, write a row for `engine` into `docs/work-orders/QUESTIONS.md` that asks for the note from the museum's `schema/areas.json`.
13. Run the step `base` and then the list of the slice: `node .engine/bin/museum.ts ingest --plan`, then `node .engine/bin/museum.ts ingest --on <today>`. Then `npm run check`, `npm run build`, `node .engine/bin/museum.ts addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year is written without its source in `src`. The step `base` writes “c.” for each limit before `first_sure_year`.
- The label of an age is that of the concept, letter by letter.
- The text of each age and its records belong to S-10 to S-19f. Until then an age page says of each land “This museum knows little of the coast in this age.”, with the name of the land.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source that you open states another year than the `note` that names it: write both into the question, and leave the year of this order;
- the engine cannot be fetched (README, “The engine”).

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py base` | 16 ages in order, the last without an end, each touching the next; 14 governorates; at least 21 holders and 42 sources, and the `source` of each holder has its row; the three rows of `former`; three patterns that match nothing; every line of `ingest/own-manifest.jsonl` has its file with the same `sha256` |
| `wc -l data/period/schema-00.jsonl data/area/schema-00.jsonl data/holder/schema-00.jsonl data/source/schema-00.jsonl` | 16, 5, 21 and 42 lines |
| `grep -rl -e met-open-access -e cleveland-open-access -e princeton-art-museum schema ingest content data` | `schema/former.json` and nothing else |
| `node .engine/bin/museum.ts check addresses` and `check second-reader` | both pass |
| `grep -c "Its page is not written yet" site/strings/en.json` and `grep -c page.unwritten site/templates/lists.ts` | 1 and 1 |
| `grep -o 'id="c-[a-z-]*"' dist/course/index.html` piped to `sort -u` and `wc -l` | 16 |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the text of the message of step 11; the files of the slice that got no line in the manifest, each with the reason.
