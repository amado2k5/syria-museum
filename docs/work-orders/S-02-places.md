# S-02 · Places: the gazetteer

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-01; E-01; E-09, for the outline |
| May run beside | nothing: S-03 to S-08 read what it makes |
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
- **Files that this order writes:** `ingest/maps.json` with `v`, `frame`, `units` and `pairs`, and by the engine's tool `schema/geo/units-1.json`; `ingest/places.json`; rows of `schema/wikidata-types.json`, `schema/admin.json` and `schema/record-fixes.json`; its step in `ingest/order.json`; `ingest/reports/places-by-hand.md`; `data/place/` by the import.
- Not to be touched: the ids `place/palmyra` and `place/dura-europos`, which the importer must join and not make twice.

## Steps

1. Read the state of the harvest and count its lines (README).
2. **The outline of the country comes first,** because the tests of this order, S-03 and S-08 read it. Write `ingest/maps.json`: `{"v":1,"frame":[33.5,30.7,44.5,38.9],"units":["places/admin-divisions/geoBoundaries-SYR-ADM1-all.zip"],"pairs":[]}`. The file has the fourteen governorates of 2017 as the United Nations drew them, under CC BY 3.0 IGO, with the Golan inside Quneitra. The file of the level 0 is never used: it cuts the Golan off without a word. `osm` stays out: the extract is still being written, and the outline does not need it. Then `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"` and `uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"`, as the engine's `contracts/maps.md` says. Right result: `schema/geo/units-1.json` with fourteen shapes, its source, licence, credit and year at its head. Commit it.
3. Write `ingest/places.json`: `v` 1; `floor` "A"; `max_records` 6000; `expect` {"records": 1433, "within": 0.15}, or the number of the first plan with the reason in the pull request; `nature_wikipedias` 5; `pleiades_only` true; `join_km` {"pleiades":25,"thurayya":10,"same_name":3}; `units` null; `name_languages` as in step 4; `hold_types` [["Q582706","waits for the frame page"]]; `keep` and `leave_out` with the rows of step 8; `contested` with the rows of step 9.
4. `name_languages`, as the engine's contract has them for Syria: Latin letters `en`, `ku`; Arabic letters `ar`, `ota`; `grc`; `hy`, `hyw`; `he`, `hbo`; `syc`; and `uga`, `phn`, `arc`, `akk`. Labels in the harvest: ar 26,148, hy 2,748, el 2,457, ckb 1,567, ku 1,207, hyw 744, arc 203, ota 20 (`index/wikidata/compact-summary.json`).
5. Write the museum's rows of `schema/wikidata-types.json`, in the shape of the engine's file (`[Q, label, class, kind]`): `["Q12249051","subdistrict of Syria","place","subdistrict"]` (288 items), `["Q2915776","district of Syria","place","district"]` (68), `["Q16127605","populated place in Syria","place","settlement"]` (78 with no other type).
6. **The governorates.** Add `{"kind":"subdistrict","rank":2}` to `levels` of `schema/admin.json`; the other levels and the fourteen `units` stay. The units are short keys; the items are: `aleppo` Q214064, `idlib` Q233218, `damascus` Q2007044, `rif-dimashq` Q232399, `as-suwayda` Q236797, `deir-ez-zor` Q232387, `al-hasakah` Q233914, `daraa` Q1689560, `quneitra` Q219690, `latakia` Q233236, `tartus` Q232382, `homs` Q214094, `hama` Q232355, `raqqa` Q235563. Look in the code of E-01 how a key is tied to an item, and write the Q numbers where that code reads them. After the import each row of `units` gets one key more, `"record":"place/<slug of the governorate>"`, for example `{"unit":"aleppo","kind":"governorate","name":"Aleppo","record":"place/aleppo-governorate"}`; the engine then writes the unit on that place, and `check:launch` finds it. Then write the fourteen `pairs` of `ingest/maps.json`, one row for each shape: `{"shape":"Lattakia","place":"place/latakia-governorate"}`. The names in the file are Damascus, Aleppo, Rural Damascus, Homs, Hama, Lattakia, Idleb, Al-Hasakeh, Deir-ez-Zor, Tartous, Ar-Raqqa, Dar'a, As-Sweida and Quneitra.
7. Add the step `{ "name": "places", "run": "places", "stage": "places" }` to `ingest/order.json`, after `base` and before `palmyra`. Plan, read the plan, then import.
8. **The unit that a source states comes before the outline.** The coast of the outline is rough. By it these places lie in the sea or abroad, and each must have its land: Latakia Q200030, Tartus Q174916, Baniyas Q263922, Jableh Q175923, Amrit Q290054, Ras Ibn Hani Q1438447 (the coast); Ras al-Ayn Q1023330 and al-Darbasiyah Q2419911 (the east). Look at these eight in the result. **Not places of today's Syria,** though the check list has them: Antioch Q200441, İskenderun Q174341 and Carchemish Q283680 (its mound lies on the border, its records with Turkey's museum); they may be neighbours with a `tie`. Shefa-Amr Q2918779 has a wrong statement that puts it into Damascus: a row in `leave_out` with that reason.
9. **The label of a place is the museum's.** A label of the data that takes a side is replaced by the plain name in `schema/record-fixes.json`, with the source that prints it: al-Malikiyah Q2603127, whose Kurdish and Syriac name Derik stands beside the Arabic one as a name in its own tongue; and any label with a slogan. **`contested`,** rows `["Q…","label as it stands in the data","reason"]`: the Golan Heights Q83210; Majdal Shams Q670612 and Ghajar Q1261045 are ordinary towns and are not flagged: their pages carry the note on the Golan.
10. The steppe of Palmyra lies in the governorate of Homs and belongs to the east (`schema/areas.json`, `about`). Look how E-01 lets a record say its own land, and give `area/east` to the places of the district of Tadmur, as the slice did: Palmyra Q5747, Tadmur Q938457, al-Sukhnah Q2053494.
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
| `cat data/place/*.jsonl` piped to `grep -vc '"in_area"'`, and to `wc -l` | the first is at most 2% of the second; each such place is listed in `ingest/reports/places.md` |
| `grep -c '"record"' schema/admin.json` | 14 |
| `cat data/place/*.jsonl` piped to `grep -c Q582706` | 0 |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by land beside the numbers of “Size”; how many places have a name in ar, ku, syc, hy, grc and he.
