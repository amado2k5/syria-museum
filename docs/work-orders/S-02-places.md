# S-02 · Places: the gazetteer

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-01; E-01; E-09, for the outline |
| May run beside | S-09a; no other: S-03 to S-08 read what it makes |
| Model | Sonnet |
| Size | Measured on 26 December 2026 in `index/wikidata/compact.jsonl.gz` (36,888 items): 15,185 items with a position inside the fourteen governorates: the south 4,189, the north 3,711, the east 2,884, the Orontes 2,879, the coast 1,522. `contracts/places.md`, section 8, expects 1,433 records under rule A |
| Second reader | no |

## Goal

The museum has the towns, villages, rivers, mountains and ancient sites of Syria, each with its position, its governorate, its land and its names in its own scripts. A visitor who types the name of a home town, in Arabic or in Latin letters, finds it.

## Read

- The engine's `contracts/places.md`, whole: rules, the rows for Syria, settings (section 8), report (section 9).
- `docs/engineering/03-information-architecture.md`, sections 2.6 to 2.8 and 4; `docs/engineering/01-concept.md`, sections 5 and 6.
- “Read the state first”, “Run an import” and “The note on the Golan” of this folder's README.
- The names that the founder decided: `docs/kickoff/founder-decisions.md` (read only).

## Inputs

- Manifest source `wikidata`: 68 paths `entities` and 9 more, all `cc0`; `pleiades` 4; `al-thurayya` 1; `hdx`, `places/hdx/ocha-populated-places-2020/syr_humanitarian_locations_20200816.xlsx`; `geoboundaries`, first to third level (14, 61 and 272 units of 2017).
- The check lists `index/must-not-miss/places-top-1000.json` (1,000 rows) and `buildings-and-sites-top-800.json` (767 rows).
- Record class made: `place`. Example, `ingest/selected/palmyra.json`: `{"id":"place/palmyra","kind":"ancient-city","label":"Palmyra","imp":1,"names":[{"t":"تدمر","lang":"ar","s":0},…],"geo":[34.550381,38.269791],"geop":"approx","rel":[["in_area","area/east",{"s":2}],…]}`.
- **Files that this order writes:** `ingest/maps.json` with `frame`, `units` and `pairs`, and by the engine's tool `schema/geo/units-1.json`; `ingest/places.json`; rows of `schema/wikidata-types.json`, `schema/admin.json`, `schema/areas.json` and `schema/record-fixes.json`; its step in `ingest/order.json`; `ingest/reports/places-by-hand.md`; `data/place/` by the import.
- Not to be touched: the ids `place/palmyra` and `place/dura-europos`, which the importer must join and not make twice.

## Steps

1. Read the state of the harvest and count its lines (README).
2. **The outline of the country comes first,** because the tests of this order, S-03 and S-08 read it. Write `ingest/maps.json`: `{"frame":[33.5,30.7,44.5,38.9],"units":["places/admin-divisions/geoBoundaries-SYR-ADM1-all.zip"],"pairs":[]}`. The file has the fourteen governorates of 2017 as the United Nations drew them, under CC BY 3.0 IGO, with the Golan inside Quneitra. The file of the level 0 is never used: it cuts the Golan off without a word. `osm` stays out here: the outline does not need it, and S-60 adds the key. Then `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"` and `uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"`, as the engine's `contracts/maps.md` says. Right result: `schema/geo/units-1.json` with fourteen shapes, its source, licence, credit and year at its head. Commit it.
3. Write `ingest/places.json`: `v` 1; `floor` "A"; `max_records` 6000; `expect` {"records": 1433, "within": 0.15}, or the number of the first plan with the reason in the pull request; `nature_wikipedias` 5; `pleiades_only` true; `join_km` {"pleiades":25,"thurayya":10,"same_name":3}; `units` null; `name_languages` as in step 4; `hold_types` [["Q582706","waits for the frame page"]]; `keep` and `leave_out` with the rows of step 8; `contested` with the rows of step 9.
4. `name_languages`, as the engine's contract has them for Syria: Latin letters `en`, `ku`; Arabic letters `ar`, `ota`; `grc`; `hy`, `hyw`; `he`, `hbo`; `syc`; and `uga`, `phn`, `arc`, `akk`. Labels in the harvest: ar 26,148, hy 2,748, el 2,457, ckb 1,567, ku 1,207, hyw 744, arc 203, ota 20 (`index/wikidata/compact-summary.json`).
5. Write the museum's rows of `schema/wikidata-types.json`, in the shape of the engine's file (`[Q, label, class, kind]`): `["Q12249051","subdistrict of Syria","place","subdistrict"]` (288 items), `["Q2915776","district of Syria","place","district"]` (68), `["Q16127605","populated place in Syria","place","settlement"]` (78 with no other type).
6. **The governorates.** Add `{"kind":"subdistrict","rank":2}` to `levels` of `schema/admin.json`; the other levels and the fourteen `units` stay. Each row of `units` gets its item, so that the importer can tie the key to a place; it stops at a key without an item. The fourteen rows, letter by letter:

   ```json
   {"unit":"aleppo","kind":"governorate","name":"Aleppo","item":"Q214064"},
   {"unit":"idlib","kind":"governorate","name":"Idlib","item":"Q233218"},
   {"unit":"latakia","kind":"governorate","name":"Latakia","item":"Q233236"},
   {"unit":"tartus","kind":"governorate","name":"Tartus","item":"Q232382"},
   {"unit":"hama","kind":"governorate","name":"Hama","item":"Q232355"},
   {"unit":"homs","kind":"governorate","name":"Homs","item":"Q214094"},
   {"unit":"damascus","kind":"governorate","name":"Damascus","item":"Q2007044"},
   {"unit":"rif-dimashq","kind":"governorate","name":"Rif Dimashq","item":"Q232399"},
   {"unit":"daraa","kind":"governorate","name":"Daraa","item":"Q1689560"},
   {"unit":"as-suwayda","kind":"governorate","name":"As-Suwayda","item":"Q236797"},
   {"unit":"quneitra","kind":"governorate","name":"Quneitra","item":"Q219690"},
   {"unit":"raqqa","kind":"governorate","name":"Raqqa","item":"Q235563"},
   {"unit":"deir-ez-zor","kind":"governorate","name":"Deir ez-Zor","item":"Q232387"},
   {"unit":"al-hasakah","kind":"governorate","name":"Al-Hasakah","item":"Q233914"}
   ```

   After the import each row of `units` gets one key more, `"record":"place/<slug of the governorate>"`, for example `{"unit":"aleppo","kind":"governorate","name":"Aleppo","item":"Q214064","record":"place/aleppo-governorate"}`; the engine then writes the unit on that place, and `check:launch` finds it. Then write the fourteen `pairs` of `ingest/maps.json`, one row for each shape: `{"shape":"Lattakia","place":"place/latakia-governorate"}`. The names in the file are Damascus, Aleppo, Rural Damascus, Homs, Hama, Lattakia, Idleb, Al-Hasakeh, Deir-ez-Zor, Tartous, Ar-Raqqa, Dar'a, As-Sweida and Quneitra.
7. **Palmyra and Dura-Europos** stand in the slice's list by hand, `ingest/selected/palmyra.json`, with `geop` `approx`, and such a place gets no point on the moving map. By the engine's `contracts/places.md`, section 3.3, a settlement or a site is `exact` unless the precision of its item is 0.1 degree or coarser. Look at the precision of Q5747 and Q464266 in the harvest and write `exact` for each that is finer. Then add the step `{ "name": "places", "run": "places", "stage": "places" }` to `ingest/order.json`, after `base` and before `palmyra`. Plan, read the plan, then import.
8. **The unit that a source states comes before the outline.** The coast of the outline is rough. By it these places lie in the sea or abroad, and each must have its land: Latakia Q200030, Tartus Q174916, Baniyas Q263922, Jableh Q175923, Amrit Q290054, Ras Ibn Hani Q1438447 (the coast); Ras al-Ayn Q1023330 and al-Darbasiyah Q2419911 (the east). Look at these eight in the result. **Not places of today's Syria,** though the check list has them: Antioch Q200441, İskenderun Q174341 and Carchemish Q283680 (its mound lies on the border, its records with Turkey's museum); they may be neighbours with a `tie`. Shefa-Amr Q2918779 has a wrong statement that puts it into Damascus: a row in `leave_out` with that reason.
9. **The label of a place is the museum's.** A label of the data that takes a side is replaced by the plain name in `schema/record-fixes.json`, with the source that prints it: al-Malikiyah Q2603127, whose Kurdish and Syriac name Derik stands beside the Arabic one as a name in its own tongue; and any label with a slogan. **`contested`,** rows `["Q…","label as it stands in the data","reason"]`: the Golan Heights Q83210; Majdal Shams Q670612 and Ghajar Q1261045 are ordinary towns and are not flagged: their pages carry the note on the Golan.
10. **The steppe of Palmyra lies in the governorate of Homs and belongs to the east.** So the district of Tadmur, Q4120562, goes by its own Q number into `units` of `area/east` in `schema/areas.json`: `["raqqa","deir-ez-zor","al-hasakah","Q4120562"]`. The nearest unit wins at every level (the engine's `contracts/places.md`, 3.4 and 3.6): a place in the district goes to the east, and the rest of the governorate stays with the Orontes. Look at three in the result: Palmyra Q5747, Tadmur Q938457 and al-Sukhnah Q2053494 have `["in_area","area/east"]`. A single place whose item names only the governorate, and that a source puts into the district, gets a row in `rels` of `schema/record-fixes.json`, with `alone` true and the words of the source: `{"wikidata":"Q…","label":"…","pred":"in_area","target":"area/east","targetLabel":"The east","alone":true,"src":{"id":"source/…","loc":"…"},"says":"…"}`.
11. Check the first 100 rows of `places-top-1000.json` by hand, one row each in the table of `ingest/reports/places-by-hand.md`: Q number, land, position, name in Arabic, and last the record or the reason. Repair by a row in `keep`, `leave_out` or `contested`, never in `data/`.
12. Choose the slugs once. Two places of one name follow section 4 of the information architecture: the title adds the district. A governorate and its town have two records: `place/aleppo` and `place/aleppo-governorate`.
13. Run the import a second time, then the checks, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The 75 items of the type Q582706 are held. They come only with S-51, in the words of its frame.
- No name is written from memory, in any script.
- Names of armed parties never stand in a label, a name or a note. An item of a camp, a checkpoint, a base or a prison is left out.
- The name of a place is its Arabic name in Latin letters as the museum writes it everywhere; the Kurdish, Syriac, Armenian or Turkish name stands with it, not under it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is more than 15% away from `expect.records`;
- a place has two lands by two sources and both state a unit;
- an item of the Golan has another type than Q582706 and would come in with this import.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']))"` | 14 |
| `head -c 600 schema/geo/units-1.json` | names the source, the licence CC BY 3.0 IGO, the credit and the year 2017; the tool printed 14 shapes |
| `python3 -I docs/work-orders/proof.py table ingest/reports/places-by-hand.md 100` | 100 rows or more, 0 open |
| `python3 -I docs/work-orders/proof.py count ingest/places place lacks=in_area most=2%` | at most 2% of the records of this importer have no land; each such place is listed in `ingest/reports/places.md` |
| `python3 -I -c "import json;print(*[sum(k in u for u in json.load(open('schema/admin.json'))['units']) for k in ('item','record')])"` | 14 14 |
| `python3 -I docs/work-orders/proof.py base` | 0 faults: the lands hold the fourteen keys and Q4120562 beside them |
| `python3 -I docs/work-orders/proof.py count ingest/places place has=Q582706 most=0` | 0 records |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by land beside the numbers of “Size”; how many places have a name in ar, ku, syc, hy, grc and he.
