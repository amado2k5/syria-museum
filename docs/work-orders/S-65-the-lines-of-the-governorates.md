# S-65 · The lines of the fourteen governorates

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-02; S-05; S-09 |
| May run beside | every other order of group B; no other order of this group writes `ingest/unit-lines.json`; it shares `ingest/state.json`, `schema/flags.lock.json` and `ingest/reports/private-lists.json` (“Files that several orders write”) |
| Model | Opus; the reader Sonnet |
| Size | 14 governorates by 16 ages: 224 entries, counted from `units` of `schema/admin.json` and `chapters` of `schema/periods.json`. How many are lines and how many say “none” is what the command of step 2 prints |
| Second reader | yes: every line against its source, and every line on Quneitra, Rif Dimashq, as-Suwayda and Latakia against the frames |

## Goal

A visitor who opens the page of a governorate sees at each of the sixteen ages one sentence on what this museum holds there, with its source, or the plain sentence that it holds nothing yet. No age of a governorate is silent, and nothing is said that no record carries.

## Read

- The engine's contract of `ingest/unit-lines.json`, and the check `places-complete` in `tools/check/launch.ts`: it asks each unit for a line for every age, and without these lines `check:launch` never passes.
- `docs/engineering/05-editorial-frames.md`, section 2; “The note on the Golan”, “A text and its citations” and “Run an import” of this folder's README.

## Inputs

- The records of `data/` after S-09; the accounts that are written already; `schema/admin.json` (the keys: `aleppo`, `idlib`, `latakia`, `tartus`, `hama`, `homs`, `damascus`, `rif-dimashq`, `daraa`, `as-suwayda`, `quneitra`, `raqqa`, `deir-ez-zor`, `al-hasakah`, each with its `record` since S-02); `schema/periods.json`.
- **The file that this order writes,** `ingest/unit-lines.json`: `{"v":1,"lines":{"<unit>":{"<id of the age>":{"line":"…","src":"source/…","at":"<the place in the source>"}}}}`; an age of which the museum holds nothing has `{"none":true}`. Also `docs/work-orders/proof/S-65-reader.md`, and the records that the import changes.
- **Two finished lines.** The first rests on the citation of `content/en/person/zenobia.md`, the second on `idea-history.html` in `MUSEUM_OWN_RAW`. Compare each with it before it goes in:

   ```json
   {"v":1,"lines":{
     "homs":{"period/roman-and-palmyra":{"line":"A column at Palmyra names Septimia Zenobia as queen in an inscription of 271.","src":"source/palmyra-public-inscriptions","at":"PAT 293"}},
     "deir-ez-zor":{"period/roman-and-palmyra":{"line":"In the 250s Roman soldiers at Dura-Europos heaped earth against the western wall of the town.","src":"source/idea-dura-europos","at":"A Brief History"}}
   }}
   ```
- Record class: `place`, the fourteen records of the governorates; the lines come to them by the import, never by hand.

## Steps

1. Branch `wo/S-65-the-lines-of-the-governorates` from `main`. Look that `node .engine/bin/museum.ts --help` names `unit-lines`. If it does not, stop and tell. Look also that each of the fourteen places has `x.unit` with its key: the gate writes it from `record` of `schema/admin.json`. Without it `check:launch` says “has no record” of that governorate.
2. `node .engine/bin/museum.ts unit-lines` prints, for each governorate and each age, the records that the museum holds. Keep the list in `$MUSEUM_WORK/unit-lines.txt`.
3. **One line for each governorate and age that has a record.** One sentence, at most 200 signs, that says what stood, happened, was made or was found **in this governorate in this age**. Take the record with the lowest number of importance; of two, the one with more sources in `src`; of two again, the first by the alphabet. The sentence rests on one place in one source, which was opened: `src` is the id of the source, `at` the item, the page or the article with its revision.
4. A record under a frame gives no line while another record is there. If it is the only one, the line is a dated sentence of the agreed core of its page, once both readers have passed that page; until then the entry is missing, and the pull request names it. The age of the Republic has another record in every governorate.
5. `node .engine/bin/museum.ts unit-lines --fill` writes `{"none":true}` where the museum holds no record. The page then says that this museum holds nothing for this age here yet. Write that entry nowhere by hand, and never where a record exists.
6. The second reader opens the source of every line, one row each in `docs/work-orders/proof/S-65-reader.md`: governorate, age, line, source with its place, and last the answer. Repair.
7. Run the import as the contract says, `flags:lock`, check, build. Open the pages of all fourteen governorates: sixteen ages, each with its line or that sentence.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The sentence tells the governorate and the age, and not the museum: no “best known”, no “important”, no “only”.
- A governorate is a unit of today: a line says “at Apamea”, not “in the governorate of Hama under the Seleucids”.
- A year stands in a line only when the source gives it. The line does not say that the land was empty, poor or without history where the museum holds nothing.
- Quneitra: the words of the row “The Golan” are used to the letter, and no line says what its status is.
- Lines are written once more when records come: S-71 and S-80 run the command again.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only record of a governorate and an age is contested and has no frame;
- the command counts a record to a governorate that the record's own source does not name: it is a repair of the record, and not of the line;
- the unit of the city of Damascus and that of Rif Dimashq each claim one site.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts unit-lines` | names no governorate and age that has a record and no line |
| `python3 -I docs/work-orders/proof.py lines` | “14 governorates by 16 ages”, 0 faults: each line has at most 200 signs, a source that the museum has, and its place; the lines and the “none” are 224 together |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-65-reader.md 1` | one row for each line, 0 open |
| `node .engine/bin/museum.ts check:launch --list` piped to `grep -c -e 'has no line for' -e 'has no record'` | 0 |
| `python3 -I -c "import json,os;print([u['unit'] for u in json.load(open('schema/admin.json'))['units'] if not os.path.exists('dist/'+u['record']+'/index.html')])"`, after the build | `[]` |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the fourteen governorates by the sixteen ages, with “line” or “none” in each field.
