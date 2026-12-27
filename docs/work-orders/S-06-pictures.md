# S-06 · Pictures

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-05; E-14 |
| May run beside | S-07 and S-08; all three write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet for the import; Opus for every look |
| Size | Measured on 26 December 2026: pictures in the harvest: `met` 1,326, `princeton` 239, `berlin-muenzkabinett` 158, `cleveland` 135, `wellcome` 82, `gertrude-bell` 65, `nasa` 41; `wikimedia-commons` has no line yet |
| Second reader | yes: an independent reader for every picture that waited and that a look let pass, and for a sample of 300 pictures that the rule let pass; two readers where the rule asks for two |

## Goal

Pages have pictures with their maker, licence and a description for people who cannot see them. Before anything is uploaded, every picture that could show a prophet, a Companion, the dead, the wounded or a living private person has been looked at.

## Read

- The engine's `contracts/commons.md`, whole; `contracts/objects.md`, section 7; `docs/runbook.md`, step 3.
- The code of E-14 that reads the files of this order: `tools/media/look.ts` for the looking copies, `ingest/alt.json` for the words of a picture.
- `docs/engineering/03-information-architecture.md`, section 2.0; `docs/engineering/05-editorial-frames.md`, section 6, the row on pictures; `docs/engineering/decisions.md`, D10.
- “The look at a picture” and “Run an import” of this folder's README.

## Inputs

- Manifest sources of the size row, kind `image`; `gertrude-bell` is `cc-by-sa`: a picture under it keeps its licence and its credit.
- Record class: `media`. Example, `ingest/selected/palmyra.json`: `media/met-322372` with `label`, `desc`, `["depicts", …]`, `credit`, `page`. `schema/media-review/slice.json` and `content/reviews/media.json` are there.
- **Examples:** `{"path":"<path of the manifest line>","label":"Palmyra, the Great Colonnade, April 1900","credit":"<maker>, <year>, <holder>"}` for a row of `labels` in `ingest/commons.json`; `["media/met-322372","Funerary relief of a bearded man, from the front","A pale limestone bust of a man with short curled hair and a short beard. A cloak lies in folds over both shoulders."]` for a row of `ingest/alt.json`.
- Work folder: `$MUSEUM_WORK/media`. No picture goes into git.

## Steps

1. Read the state. If Commons has no line yet, do the pictures of the holders and send the request; the sets come with S-80.
2. Write `ingest/commons.json`: `v` 1; `sources` ["wikimedia-commons","nasa","esa","gertrude-bell"]; `group_a_sets` []; `leave_out_sets` with every set of films, sounds, stamps, coats of arms and flags of armed groups that the ground work names; `not_the_country` ["syria planum"] (a plain on Mars); `depicts` empty; `labels` as step 5 says. `dvids` is not named: the ground work's decision 11 refuses pictures of the war.
3. Add the steps `media` after the objects, plan, import.
4. Look at every picture that waits, as “The look at a picture” says. **Two lists, one for each road by which a picture comes:**
   - **The pictures of the holders:** `node docs/work-orders/waiting.mjs met` prints each record that waits after the import, with the reason and the object, by the engine's own rule; the same with `princeton`, `cleveland`, `berlin`, `wellcome`. Their copies to look at: `node .engine/tools/media/derive.ts --all met`.
   - **Wikimedia Commons and Gertrude Bell:** `ingest/reports/commons-queue.jsonl` lists the pictures that have no record yet, and `node .engine/tools/media/look.ts` makes the copies.

   Whatever the rule lets pass, a reader also looks at every picture of a religious subject with a human figure (icons, manuscripts, church silver, the finds of Dura-Europos), at every picture of human remains, at every picture from 1900 or later with people in it, and at every picture of a ruined building: these are the first rows of the second reader's table (step 10).
5. **Maps and early photographs.** Each map that draws a border gets a row in `labels`: the label has the year, the credit the maker and the year, and the words “Its borders are those of its maker and its year.” The note on the Golan is printed by the page. The 101 scans of the Perry-Castañeda collection are maps of this kind. A photograph of 1860, 1925 or 1945 that shows damage goes to S-50a and stands nowhere else.
6. Write the alt text of each picture that is the first of a record of importance 1 or 2 into `ingest/alt.json`, rows `["media/<id>", "<title of the file>", "<alt text>"]` (never into `data/`): what is seen, in 20 to 160 signs, without a judgment. The four pictures of the slice keep the words of their `desc`, cut to that length.
7. Import again. `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `node .engine/tools/media/share.ts`, `node .engine/tools/media/pack.ts --family cards`. **The slice's own tool `tools/pack-cards.ts` did the last step because the engine could not. The engine puts the cards into packs itself now, so delete `tools/pack-cards.ts` in this order,** and look with `grep -rn pack-cards . --include="*.md" --include="*.json" --include="*.yml"` that nothing calls it. Then `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
8. In `schema/picture-links.json` take away each entry under `none` whose record has a picture now; the check `media` finds one that is forgotten. The entries for Zenobia and for the finds of Dura-Europos stay.
9. Write `docs/work-orders/pictures-to-delete.md`: the files that must not be in the bucket, by file name and reason, for the founder. If there is none, the file says so with the day. It names no person.
10. Second reader: every picture that waited and that a look let pass, and 300 that the rule let pass. Repair, and run step 7 again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No flag of `schema/flags.lock.json` is removed. A look is a line in `content/reviews/media.json`, and the engine's rule reads it.
- A picture that waits is not shown. Nobody shortens the wait by changing the words of a record.
- No upload. The founder starts the media workflow.
- No picture of destruction as decoration, and no pair “before and after”. A picture of a damaged building stands only on the page that tells of the damage (S-50c), with its date and its maker.
- No picture from a place of detention, whatever its licence.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the rule and your eyes disagree: write the picture's id and what is seen;
- a licence template that no list of the engine knows;
- a photograph of a village or a street shows a person who can be known and may be alive.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check depiction` and `check licences` | both pass |
| `python3 -I docs/work-orders/proof.py pictures` | 0 waiting pictures without a row in `docs/work-orders/QUESTIONS.md` (a picture that waits for an answer has its row there, with its id); 0 rows of `ingest/alt.json` without its three parts; 0 first pictures of importance 1 and 2 without a row |
| `grep -c '20[0-9][0-9]-[01][0-9]-[0-3][0-9]' docs/work-orders/pictures-to-delete.md` | 1 or more: the day |
| `ls tools` | `engine.mjs` and no `pack-cards.ts` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-06-reader.md 300` | 300 rows or more, and one for every picture that waited and passed; 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures by source: lines, passed, refused, waiting, by reason as a number; the size of the packs.
