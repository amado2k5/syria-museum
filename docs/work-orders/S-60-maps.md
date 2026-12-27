# S-60 · The maps

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-02; E-09; the extract of OpenStreetMap in the harvest, for the moving map alone |
| May run beside | every order of groups A and B after S-02; it changes no record |
| Model | Sonnet |
| Size | frame `[33.5, 30.7, 44.5, 38.9]`, the edge of `contracts/maps.md`, zooms 4 to 12; the number of tiles comes from the plan of the builder. Measured on 26 December 2026: 79 Copernicus tiles, 9 of ESA WorldCover, 6 files of Natural Earth, 4 of geoBoundaries; no line for OpenStreetMap |
| Second reader | no |

## Goal

Every page of a place shows where it lies, and the map shows the land with its rivers, mountains and steppe, its five lands and their places. The note on the Golan stands beside every map.

## Read

- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word, and section 9 the settings.
- `docs/engineering/03-information-architecture.md`, section 2.23; `docs/engineering/04-design-system.md`, the map; `docs/engineering/05-editorial-frames.md`, the rows “The Golan” and “The Sanjak of Alexandretta”.
- “The note on the Golan” of this folder's README; the engine's `docs/runbook.md`: the tile budget.

## Inputs

- `$MUSEUM_RAW/osm/extracts/syria.osm.pbf` when it has come; `$MUSEUM_RAW/land/` (heights and land cover); `$MUSEUM_RAW/places/natural-earth/`; `$MUSEUM_RAW/places/admin-divisions/geoBoundaries-SYR-ADM1-all.zip` (2017, United Nations, CC BY 3.0 IGO). “Count the harvest” first; a layer without a line is asked for, and the map is built without it.
- The slice's drawing: `site/static/drawing.svg`, made by `tools/drawing.py` from Natural Earth, with its data in `site/data/drawing.json`; `site/scripts/map.js`; `mapPage` in `site/templates/tools.ts`. The frame of `museum.json` is `[35.4, 32.2, 42.5, 37.4]`; `map.known` holds the pair Dura-Europos and Palmyra, which the check `positions` reads: it stays.
- **Example:** the settings and the overlay of `contracts/maps.md`, section 9; a row of `pairs`: `{"shape":"Lattakia","place":"place/latakia-governorate"}`.
- **Files that this order writes:** `ingest/maps.json`; `site/map-styles.json`; the drawing, if its frame changes; one file of points for each of the five lands, as section 2.23 says; `site/templates/tools.ts` and `site/strings/en.json` for the words of the overlay; `derived/` (not in git).

## Steps

1. Branch `wo/S-60-maps` from `main`. Count the harvest for the map's sources.
2. Write `ingest/maps.json` as `contracts/maps.md`, section 9, says: the frame above; `zooms` [4, 12]; the heights, the land cover and the rivers; `osm` the extract, or without it; `pairs`, one row for each of the fourteen shapes. The names in the file are Damascus, Aleppo, Rural Damascus, Homs, Hama, Lattakia, Idleb, Al-Hasakeh, Deir-ez-Zor, Tartous, Ar-Raqqa, Dar'a, As-Sweida and Quneitra; `place` is the record that S-02 made of each. `overlays` one: “Governorates of Syria, 2017, United Nations”, off at first; `notes`: the note on the Golan.
3. **Borders.** The page opens without any boundary. The overlay of the governorates has its source and its year in its name and in the legend, and shows the Golan inside Quneitra, as the United Nations drew it. The file ADM0 of geoBoundaries is never used: it cuts the Golan off without a word. **No line of the Golan (1949, 1967, 1974) and no line of the Sanjak of Alexandretta before 1939 is drawn until question 3 of the README is answered.** Then, and on every map without exception, the note stands beside it as text, linked to the page of the Golan once that is read, and is seen without a click at every size.
4. The disputed areas of Natural Earth have words of their own: none of them is printed.
5. Names on the map: from the records, in Latin letters and in Arabic. Neighbours have their plain names; Hatay has the frames' words where it is named. Contested names follow `contested` of `ingest/places.json`.
6. **One known pair for each land.** Before a tile is built, prove that no source has its columns exchanged:

   | Land | The pair |
   |---|---|
   | the north | Azaz Q277674 north of Aleppo Q41183 |
   | the south | Damascus Q3766 north of Daraa Q238217 |
   | the coast | Latakia Q200030 north of Tartus Q174916 |
   | the Orontes | Hama Q173545 north of Homs Q131301 |
   | the east | Deir ez-Zor Q239097 east of Raqqa Q283368 |
7. Build in three steps, and read the output of each before the next: `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"` names the files that may be used and the credits; `uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out derived/tiles`; `node .engine/tools/maps/tile-list.mjs --from derived/tiles --out derived/tiles.json`. The first two came with E-09: look in the engine that you have for their present names. `$MUSEUM_WORK/report.json` then has the tiles and bytes by zoom, the credit line and the Class A operations of an upload: compare them with “R2 writes are shared” of the runbook.
8. The locator: a small drawing of the same frame with one point stands on every record with a position; its caption has the note. Set the whole credit line on every map, from the layers that were drawn.
9. Look at `/map/`, a place, a road and a land at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/S-60-looks.md` (page, width, theme, scripts, the note is seen, and last what was found). The states of section 2.23 have their exact words.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- No checkpoint, base, front line, camp or closed military place gets a point, and no site that was looted after 2011 gets a position finer than its settlement.
- The 101 scans of old maps are objects, not layers. “Orontes” and “the north” are lands of this museum and get no outline on the map.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources draw the coast, a river or the lake of the dam differently, and it is seen;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask.

## Done when

| Command | Result |
|---|---|
| `ls -l site/static/drawing.svg` | at most 60,000 bytes, or as many as the slice's has |
| `python3 -I docs/work-orders/proof.py lies S-60` | five pairs, all right |
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']))"` | 14 |
| the line `credit` of `$MUSEUM_WORK/report.json`, by `grep -cF` in `dist/map/index.html` | 1 or more: the words of `contracts/maps.md`, section 3.2, for the layers that were drawn |
| `grep -c "The Golan, which Israel has held since June 1967" dist/map/index.html`, and `grep -rl drawing.svg dist --include=index.html` piped to `xargs grep -L "The Golan, which Israel has held since June 1967"` | 1 or more; and nothing: every page with a map carries the note |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-60-looks.md 48` | 0 open; the note is seen in each |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn and those that wait.
