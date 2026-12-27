# S-60 · The maps

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-02, which wrote `ingest/maps.json` and the outline; E-09, the tools; E-15, the moving map |
| May run beside | every other order of group B after S-02; it changes no record, and shares `site/templates/tools.ts`, `site/strings/en.json` and `site/promises.json` (“Files that several orders write”) |
| Model | Sonnet; the second reader Opus |
| Size | frame of the land `[33.5, 30.7, 44.5, 38.9]`, zooms 4 to 12, two archives, together about 17 million bytes by the estimate of the contract. Measured on 26 December 2026: 79 Copernicus tiles, 9 of ESA WorldCover, 6 files of Natural Earth, 4 of geoBoundaries, and the extract of OpenStreetMap, 233,893,940 bytes |
| Second reader | yes: the land at zooms 6, 9 and 12 in both themes at four places, and the page by keyboard, with a screen reader, with two fingers, without scripts and without the archives (step 11) |

## Goal

Every page of a place shows where it lies, and the map shows the land in limestone: neutral stone, soft relief, the farmland of the olives, grey-green water, its five lands and their places. The note on the Golan stands beside every map.

## Read

- The engine's `contracts/maps.md`, whole: section 2.5 for the extract, 3.2 for the credits, 4.1 for the colours, 5 for borders, 6 for the files, **6a** for the page, the points, the address and the words, **6b** for the way of the archives, 9 for the settings. This order names what Syria writes and does not repeat the rest.
- The engine's order E-15, steps 6 to 12, and `site/reference/pages.ts`, the page `/map/` of the test museum: the pattern of the code, not of the look.
- `docs/engineering/03-information-architecture.md`, section 2.23; `docs/engineering/05-editorial-frames.md`, the rows “The Golan” and “The Sanjak of Alexandretta”; “The note on the Golan” of this folder's README.
- The engine's `docs/runbook.md`: “The media release is public” and “R2 writes are shared”.

## Inputs

- **Raw files, read-only:** `$MUSEUM_RAW/land/` (heights and land cover); `$MUSEUM_RAW/places/natural-earth/`; `$MUSEUM_RAW/places/admin-divisions/geoBoundaries-SYR-ADM1-all.zip` (2017, United Nations, CC BY 3.0 IGO); the extract `/Volumes/LaCie/country-museums/osm/extracts/syria.osm.pbf`, of which step 2 makes a copy.
- **The slice's own drawing is the still map and stays:** `site/static/drawing.svg`, drawn on the page by `country(store)` of `site/templates/drawing.ts`. So `build-locator.py` is not run and there is no `site/static/map-syria.svg`. `map.frame` of `museum.json`, `[35.4, 32.2, 42.5, 37.4]`, is the first view; it stays, and so does `map.known`.
- **What the slice has and this order replaces:** `mapPage` in `site/templates/tools.ts`, which writes `/search/map.json`; `site/scripts/map.js`, which reads it; the entry `map` under `scripted` in `site/check-pages.json`; `"atlas": false` in `site/promises.json`.
- **The colours are decided:** `site/map-styles.json` is in the museum, and section 12 of `docs/engineering/04-design-system.md` explains it. It is final (decision E30 of the engine): no order changes it.
- **Example:** the page of the test museum, above; a row of `pairs`: `{"shape":"Lattakia","place":"place/latakia-governorate"}`; a point: `[34.5504,38.2698,"place/palmyra","Palmyra","east",1,80,"تدمر","ar"]`.
- **Files that this order writes:** `ingest/maps.json`; `derived/tiles/tiles.json` (in git, this path and no other); `schema/geo/water.json`; `schema/geo/units-1.json`, made again by the tool; `derived/geo/overlays/governorates-2017.json`; `mapPage` and the page of the colophon in `site/templates/tools.ts`; `site/templates/map-points.ts`, new, with `groups` and `cut`; `site/scripts/map-address.js`, new; `site/scripts/map.js`, deleted; the four custom properties in `site/styles/parts.css`; `site/strings/en.json`; `site/check-pages.json`; `site/promises.json`; `docs/work-orders/proof/S-60-looks.md` and `S-60-reader.md`. **Not written by the museum:** the index, the files of points and the scripts of the moving map; the kit makes them. The two archives are not in git.

## Steps

1. Branch `wo/S-60-maps` from `main`. Look that `.engine/tools/maps/build-basemap.py` (E-09), `.engine/site/kit/atlas.ts` and `.engine/tools/maps/release-tiles.mjs` (both E-15) are there. If one is not, stop and tell. Count the harvest for the map's sources.
2. **Copy the extract to the Mac's own disk** and check its hash there, because the build reads it many times and the drive is shared:

   ```sh
   mkdir -p /Volumes/country-build/work/maps/osm /Volumes/country-build/work/maps/syria/tiles
   cp /Volumes/LaCie/country-museums/osm/extracts/syria.osm.pbf /Volumes/country-build/work/maps/osm/
   (cd /Volumes/country-build/work/maps/osm && grep ' syria.osm.pbf$' /Volumes/LaCie/country-museums/osm/extracts/SHA256SUMS | shasum -a 256 -c -)
   ```

   Right result: `syria.osm.pbf: OK`. The copy is deleted when the archives are accepted.
3. **Extend `ingest/maps.json`,** which S-02 began. `frame`, `units` and `pairs` stay as they are. The other keys are those of the contract, section 9, and no other, because an unknown key stops the tools:

   - `zooms` `[4, 12]`; `detail_tiles` `6000`;
   - `osm`: `{"path":"/Volumes/country-build/work/maps/osm/syria.osm.pbf","sha256":"<the hash of step 2>","planet":"2026-12-21"}`;
   - `notes`: one sentence, the first and only one: “The Golan, which Israel has held since June 1967. The UN's term is “the occupied Syrian Golan”.”;
   - `no_points`: `["kind:arsenal","kind:prison","kind:cemetery","kind:necropolis","kind:tomb","kind:tumulus","kind:cave-site","kind:archaeological-site","kind:settlement-site","flag:human-remains"]`. An unguarded site is shown by the town or the ancient city that it belongs to; its own page and the lists keep it;
   - `overlays`, one row with seven keys: `name` `governorates-2017`, the name of its file; `label` “Governorates of Syria, 2017, United Nations”, the words for the visitor; `from` the file of the level 1; `date` 2017; `frame` “05-editorial-frames.md, section 2, The Golan”, in exactly this form, because the tools read the section and the row and stop when one is not there; `asked_in` “2.23”; `note` the sentence above.
4. **Borders.** The land has none, and the page opens without any: the overlay is off until a visitor turns it on, with its source and its year in its name. Its lines come from the file of the United Nations, which shows the Golan inside Quneitra. **No line comes from OpenStreetMap,** which draws who controls the ground; the tools stop at such an overlay. The file of the level 0 of geoBoundaries is never used: it cuts the Golan off without a word. **No line of the Golan (1949, 1967, 1974) and no line of the Sanjak of Alexandretta before 1939 is drawn until question 3 of the README is answered.** Then, and on every map without exception, the note stands beside it as text, linked to the page of the Golan once that is read, and is seen without a click at every size.

4a. **The notes on printed maps,** `schema/map-notes.json` (contract, section 7b). A scan of a printed map that shows land with a disputed border, or whose date is doubtful, waits in the import until this file has a note for it. The note then stands before the credit of the map on every page. An engine without `schema/disputed-borders.json` does not know the file: stop and tell. The file is `{ "notes": [ … ] }`, and its rows are:

   - **a disputed land,** `{ "land": "<id>", "note": "…" }`: one or two sentences in the words of its row in section 2 of `docs/engineering/05-editorial-frames.md`, without a verdict and without a word that the row does not carry:

     | `land` | The row of the frames | Scans that show it |
     |---|---|---|
     | `golan` | “The Golan” | 37 |
     | `hatay` | “The Sanjak of Alexandretta, 1936 to 1939” | 40 |

   - `cyprus` (2 scans) and `palestine` (2 scans) have no row in these frames, so they get no note and their maps wait. Name them in the hand-back;
   - **a doubtful date,** `{ "map": "<local_path of its line>", "note": "…" }`, for each such map that a page or a list of the museum uses: the date that is printed on the map itself, or the one in the record of its holder, and the note says which of the two. Open the map or the record; nobody guesses a year. When both are silent, the note says that. A row for a map takes the place of the notes on lands: when the map also shows a land of the table, the note says both.

   Counted on 27 December 2026: 75 scans pass the rule of the maker; 41 of them wait for a land and 10 for their date (`syria-jog-250k` 6, `tpc-500k` 4). A map without its note stays out, and the hand-back says how many. The import reads the file by itself.

5. **One known pair for each land.** Before a tile is built, prove that no source has its columns exchanged:

   | Land | The pair |
   |---|---|
   | the north | Azaz Q277674 north of Aleppo Q41183 |
   | the south | Damascus Q3766 north of Daraa Q238217 |
   | the coast | Latakia Q200030 north of Tartus Q174916 |
   | the Orontes | Hama Q173545 north of Homs Q131301 |
   | the east | Deir ez-Zor Q239097 east of Raqqa Q283368 |
6. **Build, one command after the other,** and read the output of each before the next:

   ```sh
   node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"
   uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out /Volumes/country-build/work/maps/syria/tiles
   uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"
   node .engine/tools/maps/tile-list.mjs --from /Volumes/country-build/work/maps/syria/tiles --out derived/tiles/tiles.json
   ```

   The first names the files that may be used and the credits, and stops when something is held, missing or in a wrong colour; the second makes `light-<yyyymmdd>.pmtiles` and `dark-<yyyymmdd>.pmtiles`; the third `schema/geo/water.json`, the outline and the overlay; the fourth the list with `credit`, name, hash and size. `$MUSEUM_WORK/report.json` then has the tiles and bytes by zoom and the Class A operations of an upload: 2 by the contract. After the third command `git diff schema/geo/units-1.json` is empty: S-02 made the same file. An archive never changes under its name: a new build has a new day.
7. **The page.** `mapPage` calls `mapPart(ctx, o)` of `#engine/site/kit/atlas.ts` and puts `part` into the page, `scripts` at the end of the body and `styles` into the head. The map stands in a course on `ground` and no longer in the dark course of the slice, because the land fades into `ground`. Title, lede, sources and the last pair stay. The options:

   - `still`: `country(store)`, the slice's drawing with its text for people who do not see it;
   - `lists`: the slice's list of the five lands, each with **all** its places as links. The slice cuts each land at 40 (`mine.slice(0, 40)` in `site/templates/tools.ts`): the cut goes, because the contract wants the lists whole and a rough place stands nowhere else on the page. A place whose position is rough stands here and says so on its page. **The moving map shows no sign for a rough position,** no open ring and no paler point: a place without a sure position is no point;
   - `groups`, from `site/templates/map-points.ts`, in this order: `north`, `south`, `coast`, `orontes`, `east`, each with the label of its record in `data/area/`;
   - `cut`, from the same file, a pure function: `group` is the land of the record; `file` the same word, and when the build stops because a file is above 100,000 bytes, the land and its governorate, `east-homs`; `step` 1, 2, 3 for the importance 1, 2, 3; `rank` 80, 60, 40 for the same. A record without a land gives `null`;
   - `address`: `map-address.js`.

   The kit alone decides what a sure position is (`geop` is `exact`, and none of the three flags), leaves out `no_points`, writes `/map/index.json`, `/map/first.json` and a file for each land, and counts what it left out. Take these counts into the hand-back.
8. **The address.** `site/scripts/map-address.js` exports `readAddress(hash, index)`: for the slug of a land that stands in `index.groups` it gives `{ group }`, for anything else `null`. So `/map/#east` opens a land as in the slice, and `/map/#8/34.5522/38.2695` a view, which the kit reads itself. **There is no `?` in an address of the map:** it would reach the server. The slice's choice of a land (`<select id="land">`) goes: the switches of the kit do the same.
9. **The words and the look.**

   - The twenty strings of the contract, section 6a, in `site/strings/en.json`, in the voice of this museum. Three keys of the slice have another meaning there: the heading “The five lands and their places” moves from `map.list` to `map.five`; `map.none` and `map.whole` get the kit's meaning. `map.lands`, `map.all`, `map.one`, `map.many`, `map.failed` go. The words are those of section 2.23: `map.off` “The moving map did not load. The drawing and the list of lands are complete without it.”; `map.none`, which speaks of a view and not of a land: “No place with a sure position lies in this view. The list below names them all.”
   - `site/styles/parts.css`, for `.map-part`: `--map-text: var(--fg)`; `--map-face: var(--face)`; `--map-size: 0.8125rem`; `--map-room: clamp(20rem, 70vh, 44rem)`. The colours of the points come from `site/map-styles.json`.
   - The page of the colophon links to `/assets/vendor/licences.txt`, “The licences of the programs that draw the map”.
   - **Names** come with the points, from the records; the picture of the land holds none. The disputed areas of Natural Earth have words of their own: none of them is printed. Hatay has the frames' words where it is named. Contested names follow `contested` of `ingest/places.json`.
10. **The checks and the promise.**

   - `site/check-pages.json`: the family `map` stays `/map/`. The entry with `"fills": "map"` under `scripted` becomes `{ "fills": "map", "page": "/map/#8/34.5522/38.2695", "service": "map", "ready": "#map-part[data-answered]", "region": "#map-part", "empty": "/map/#10/34.6/34.4" }`; the second view is the open sea.
   - `site/promises.json`: `"atlas": { "page": "/map/", "index": "/map/index.json" }` in place of `false`; the line `/search/map.json` goes out of `search`, because nobody writes that file any more; `about` becomes “What Two Stones promises its visitors, for the smoke test. The map has its page, its index and its land; the page of ties reads one file beside the names index.” No other line changes.
   - Look at `/map/`, a place, a road and a land at 390, 768 and 1440 pixels, in both themes, with and without scripts, with `node .engine/bin/museum.ts serve --tiles /Volumes/country-build/work/maps/syria/tiles`: one row for each of the 48 looks in `docs/work-orders/proof/S-60-looks.md` (page, width, theme, scripts, the note is seen, and last what was found). On a place, a road and a land the still map with one point stands as in the slice, its caption has the note, and no script of the map is there.
11. **The second reader,** with the real archives, by the same command. One row for each of the 29 looks in `docs/work-orders/proof/S-60-reader.md` (what, zoom or way, theme, and last “right” or what was found).

   **24 looks at the land:** zooms 6, 9 and 12 in both themes at four places, by changing the first number of the address:

   | Place | View |
   |---|---|
   | the Euphrates at Deir ez-Zor, a great river | `#9/35.34/40.14` |
   | Mount Hermon, a mountain | `#9/33.42/35.86` |
   | Aleppo, a town | `#9/36.20/37.16` |
   | the Golan, a disputed place | `#9/33.00/35.80` |

   Right is: no line of a border, no name in the picture, no seam between two tiles or two sources; the river lies in its bed, and the note is seen beside the Golan.

   **5 looks at the page:**

   | Way | Right is |
   |---|---|
   | by keyboard alone | the map, its seven buttons, the switches and the list are reached in the order of the page; Escape closes the card; nothing holds the focus |
   | with a screen reader | the map has its name, the status is spoken, and the list gives the places of the view with their links |
   | with two fingers, on a phone or its simulator | two fingers move and zoom the map, and one finger scrolls the page over it |
   | without scripts | the drawing, the note, the credit and the five lists are complete, and no empty room is left |
   | without the archives (`serve` without `--tiles`) | the drawing stays and the status says the words of `map.off` |
12. **The archives are handed over, not uploaded** (contract, section 6b). Run `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/syria/tiles`. It compares the two files with `derived/tiles/tiles.json` and prints the commands for the founder; it uploads nothing. Its output goes into the hand-back, with this line: “For the founder: attach the two archives to the release `media-packs` with these commands, then start the workflow Media.” A file on a public release is public at once, so nobody else does it, and no builder looks for a way to.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- The tools read rivers, canals, water and the coast from OpenStreetMap, and no name, road, building, border or military object.
- No checkpoint, base, front line or camp gets a point, and S-02 leaves such items out before this order sees them.
- The 101 scans of old maps are objects, not layers. “Orontes” and “the north” are lands of this museum and get no outline on the map.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources draw the coast, a river or the lake of the dam differently, and it is seen;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask;
- a colour of the style looks wrong: say where, and change nothing;
- the kit asks for an option, a string or a key that this order does not name.

## Done when

| Command | Result |
|---|---|
| `git diff --stat origin/main -- site/map-styles.json`, and `node .engine/bin/museum.ts check map-styles` | the first prints nothing; the second passes |
| `git status --short site/static/drawing.svg` | prints nothing: the still map is that of the slice |
| `python3 -I docs/work-orders/proof.py lies S-60` | five pairs, all right |
| `node -e 'import("./.engine/tools/ingest/lib/map-notes.ts").then((m) => console.log(m.mapRules().notes.length))'` | 2 or more: the notes on printed maps are read, and no row has a fault |
| `python3 -I -c "import json;d=json.load(open('ingest/maps.json'));print(sorted(d),len(d['pairs']),len(d['overlays']),len(d['notes']),d['osm']['planet'])"` | the nine keys of the contract, section 9, and then 14, 1, 1 and 2026-12-21 |
| `git ls-files derived/tiles schema/geo derived/geo` | `derived/tiles/tiles.json`, `derived/geo/overlays/governorates-2017.json`, `schema/geo/units-1.json` and `schema/geo/water.json`, and no `.pmtiles` |
| `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/syria/tiles` | both archives have the bytes and the hash of the list; it prints the founder's commands |
| `npm run build`, then `node .engine/bin/museum.ts check:built map` | passes: the note, the whole credit, both archives, every file of points at most 100,000 bytes, every point with its page, and the scripts of the page at most 75,000 bytes compressed |
| `grep -c '"place/palmyra"' dist/map/first.json` | 1 |
| `grep -rlE "search/map.json|map/[?]" site dist` | prints nothing |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes |
| `grep -rl drawing.svg dist --include=index.html` piped to `xargs grep -L "The Golan, which Israel has held since June 1967"` | prints nothing: every page with a map carries the note |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-60-looks.md 48` | 0 open: land, points, note and credit are seen in both themes, and without scripts the drawing and the list of lands are complete |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-60-reader.md 29` | 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |
| `npm run check:browser` | passes, with the four states of the map |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that were drawn; how many places are points and how many were left out, by the kit's reasons, as numbers; the output of `release-tiles.mjs` with the line for the founder.
