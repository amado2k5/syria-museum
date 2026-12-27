# S-07 · Roads, pilgrims and railways

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-02; E-12 |
| May run beside | S-03 to S-06; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026: Itiner-e has 294 segments inside Syria; `contracts/routes.md` makes 47 main roads of them and lists 121 secondary ones; 11 routes by hand (the tables of “Steps”) |
| Second reader | no |

## Goal

A visitor can follow a road stop by stop: the caravans of Palmyra, the pilgrims' way from Damascus to Mecca, the post of the sultans, the railways. Each stop has a source that names it on this road.

## Read

- The engine's `contracts/routes.md`, whole: section 3.4 (stops), 6 (a route by hand), 8.1 (the finished example, Palmyra to Soura), 9 (settings).
- `docs/engineering/03-information-architecture.md`, section 2.15, the row `route`; “Records by hand” of this folder's README.

## Inputs

- Record class: `route`. The slice has no example: see `contracts/routes.md`, section 8.1, for `route/palmyra-soura`, and the engine's `fixture/data/route/test-00.jsonl`: `"stops":[{"id":"place/test-town-alpha","s":0},{"t":"Test Milestone","geo":[5,5.2],"s":0},…]`.
- Harvest: `datasets/itiner-e/route-segments-syria.ndjson` (CC BY 4.0); `zenodo` in the folder `via-tariq-medieval-roads`: read its terms first.
- **Files that this order writes:** `ingest/routes.json`; `ingest/selected/routes.json`; two steps in `ingest/order.json`; a row of `schema/sources.json` for a source that has none; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `data/route/` by the import; `site/addresses.lock`.
- Not to be touched: places. A stop without a record stays a named point.

## Steps

1. Write `ingest/routes.json`: `{ "v": 1, "near_km": 2, "gap_km": 2, "min_stops": 2, "to": {} }`. Import the 47 main roads. Their names are ancient pairs (“Palmyra – Soura”); the importer leaves `desc` empty.
2. **Write the 47 sentences,** one for each road, that say it in the towns of today, for example “The road ran from Palmyra north to the Euphrates at Sura, east of today's Raqqa.” Each is read from the two ends of the record and their places, and stands in `ingest/routes.json` where the contract says.
3. **The three shared roads** (the table in this folder's README) go into `ingest/selected/routes.json` with these rows, letter by letter; `src`, `names` and the stops are added:

   ```json
   {"id":"route/frankincense-route","kind":"caravan-route","label":"Frankincense route","desc":"The roads on which incense went from the south of Arabia to the lands on the Mediterranean.","tie":"The road from Arabia reached Bosra and Damascus.","imp":3,"own":"yemen"},
   {"id":"route/silk-roads","kind":"caravan-route","label":"Silk Roads","desc":"The roads and sea ways between China, Central Asia and the Mediterranean.","tie":"Silk from China was found in the tombs of Palmyra.","imp":3},
   {"id":"route/damascus-pilgrim-road","kind":"pilgrim-route","label":"The pilgrim road from Damascus","desc":"The road of the yearly caravan of pilgrims from Damascus to Mecca.","tie":"The pilgrims' road to Mecca set out from Damascus.","imp":3}
   ```

   The pilgrims' road has its stops from step 4. The frankincense route and the Silk Roads are short: two stops or more in this land, as a source names them, and no line on the map.
4. Write these nine by hand into the same list, each with `id`, `kind`, `label`, `desc` and `tie` as the table has them, each with three stops or more, each stop with the source that names it on this road, in the source's order:

   | `id`, `kind` | `label` | `desc` | `tie` | Where its stops are read first |
   |---|---|---|---|---|
   | `route/caravans-of-palmyra`, `caravan-route` | The caravans of Palmyra | The road of the merchants of Palmyra to the Euphrates and the Gulf. | The caravans set out from Palmyra. | the inscriptions of caravans in the table of Palmyra (`zenodo` 18934260) and Musil, `palmyrenatopogra00musi` |
   | `route/damascus-pilgrim-road`, `pilgrim-route` | as above | as above | as above | Damascus, al-Kiswah, Muzayrib, Daraa and on to the south: Burckhardt `b22017355`, Ibn Battuta `voyagestextearab01ibnb` |
   | `route/pilgrim-road-aleppo-to-damascus`, `pilgrim-route` | The pilgrim road from Aleppo | The road on which pilgrims from the north came to Damascus. | Pilgrims went from Aleppo by Hama and Homs to Damascus. | Ibn Jubayr or Ibn Battuta, by the page |
   | `route/post-of-the-mamluk-sultans`, `road` | The post of the Mamluk sultans | The stations between Damascus and Aleppo where the riders of the post changed horses. | The post rode from Damascus to Aleppo. | Gaudefroy-Demombynes, `lasyrielpoquedes0000gaud` |
   | `route/ibn-battuta-in-syria-1326`, `road` | Ibn Battuta in Syria, 1326 | The way that Ibn Battuta tells of his journey through Syria. | He came through Hama and Aleppo to Damascus. | `voyagestextearab01ibnb`, volume 1, by its pages |
   | `route/gertrude-bell-1905`, `road` | Gertrude Bell in Syria, 1905 | The way that Gertrude Bell tells of her journey through Syria. | She rode through the Hauran to Damascus and on to Aleppo. | “The Desert and the Sown”, `syriadesertsownw00belluoft`, by its chapters |
   | `route/strata-diocletiana`, `roman-road` | Strata Diocletiana | The Roman road along the edge of the steppe, with forts beside it. | The road ran by Palmyra to the Euphrates. | its article (Q2422562) and Itiner-e |
   | `route/hejaz-railway-in-syria`, `railway` | The Hejaz railway in Syria | The railway from Damascus to the south, of which the first part opened in 1903. | The line begins at Damascus. | its article and a study with an open licence; the stations in their order |
   | `route/baghdad-railway-in-syria`, `railway` | The Baghdad railway in Syria | The railway that passed Aleppo on its way to the east. | The line passes Aleppo and Jarabulus. | the Handbook of Syria, `handbksyria`, by its page |
5. None of the books was in the harvest: “A book that is queued” of this folder's README says how its pages are read. A road that cannot be written so waits: name it in the pull request.
6. A line on the map is drawn only where a source has the line. Else the stops are points.
7. **Each road carries `tie`,** the sentence that binds it to this land, with its source in `x.s.tie`, for example “The pilgrims' road to Mecca set out from Damascus.” A stop alone does not bind it: without `tie`, an area or an edge to a place the road gets no page, and no check says so. The account belongs to the order of the land in which most of its stops lie.
8. Add the steps to `ingest/order.json`: the importer `routes` and the list `routes`, both of the stage `routes`, behind the last step of an earlier stage that is there (the engine's order: base, places, im, wikidata, objects, media, routes, library) and before `library`. Import, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No name and no distance comes from al-Thurayya: it gives lines without names.
- “Sea Lane” and “River” of Itiner-e are lines that a computer drew. They make no road.
- No road of flight, no front line, no checkpoint and no corridor of the years since 2011 is a route.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a road crosses the Golan: give its stops with the note on the Golan, and ask before a line is drawn;
- two sources give the stations of a road in another order.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py shared S-07` | the three shared roads have their records, with the right `own`; 0 faults |
| `python3 -I docs/work-orders/proof.py count ingest/routes route least=47 most=47` | 47 records of Itiner-e, or the number of the plan with the reason in the pull request |
| `python3 -I docs/work-orders/proof.py count ingest/selected-routes route least=7 most=11` | at least 7 and at most 11 by hand (nine, and the two short ones) |
| `for r in caravans-of-palmyra damascus-pilgrim-road pilgrim-road-aleppo-to-damascus post-of-the-mamluk-sultans ibn-battuta-in-syria-1326 gertrude-bell-1905 strata-diocletiana hejaz-railway-in-syria baghdad-railway-in-syria; do if ! test -f dist/route/$r/index.html; then echo $r; fi; done`, after the build | prints only the roads that wait for a book, each named in the pull request |
| `python3 -I docs/work-orders/proof.py road ingest/selected/routes.json` | each road has three stops or more, each stop its `s`, and the distances show no jump back that the source does not tell |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the roads by hand: stops, stops with a record, sources; the roads that wait and the book that each needs.
