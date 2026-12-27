# S-03 · islam.museum's records of this land

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-02, which makes the outline; E-02 |
| May run beside | S-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Haiku |
| Size | 709 records at the commit named below (`contracts/im.md`, section 8); 18 of them have a protected role, 45 may be living, 190 stand in the harvest of Wikidata too |
| Second reader | no |

## Goal

The records of islam.museum that belong to this land stand in this museum too, unchanged, with their flags and a link home. The two museums never contradict each other on a person, a mosque or a battle.

## Read

- The engine's `contracts/im.md`, whole: it decides which records are copied, and how.
- “Run an import” of this folder's README; the engine's `docs/engineering/03-data-and-ingest.md`, section 6a.

## Inputs

- islam.museum at the commit `dd36d8908e15967c3c6641aad2968990a322bd81`, from a clone of your own: `git clone https://github.com/amado2k5/islam-museum.git /Volumes/country-build/work/s-03/islam-museum`, and `export IM_REPO` to it.
- The outline of the country for the step `im`: `schema/geo/units-1.json`, which S-02 made. This order does not change it.
- Record classes: `person`, `place`, `monument`, `event`, `state`, `work`, `topic`, `source`, all with `own: "im"`. The slice has no example of a copied record: see the engine's `contracts/im.md`, section 7.
- Not to be touched: `/Users/ahmedabdelaal/islam-museum`; the repository `amado2k5/islam-museum`.

## Steps

1. Read the state of the harvest. Run `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops, and that is right.
2. Write `ingest/im.json`: `v` 1; `commit` as above; `review` ["published"]; `lived_in` true; `max_records` 5000; `keep` empty; `expect` {"records": 709, "within": 0.15}; `leave_out` with two rows, because the registry gives these two subjects to Egypt and S-04 writes the short record: `["polity/ayyubid-dynasty","Ayyubid dynasty","shared subject state/ayyubids"]` and `["polity/fatimid-caliphate","Fatimid Caliphate","shared subject state/fatimid-caliphate"]`. The other states of the table “The shared subjects” are drafts there and are not copied. If the plan brings one of them after all, it gets its row too.
3. Add the step `im` after `places` in `ingest/order.json`. Plan. Read the counts by class and by the relation that brought each record in. Then import.
4. Read the list of flags in `ingest/reports/im.md`. A Companion, a prophet or a member of the Prophet's household keeps `no-depiction`. Syria has many: Bilal Q493136, Khalid ibn al-Walid Q26918, Mu'awiya Q181154, Ammar ibn Yasir Q1110653, Zaynab bint Ali Q1111208. Look at these five by name.
5. Compare ten copied records, chosen as every seventieth of the report, with their page on islam.museum: label, years, relations, flags.
6. What looks wrong in a copied record goes into `ingest/reports/im-suggestions.md`, by its id. A copied record is never corrected here.
7. Finish “Run an import” from step 5 on.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nothing of `content/` and no picture is copied from islam.museum.
- The report gives one number for the private lists, never an id or a name.
- A person whom the frames describe by office only (section 3 of the frames) has no record here, whatever the source holds.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a copied record stands under a frame of this museum (Siffin, the shrine of Sayyida Zaynab): write its id, the frame and the land, and leave the record as it is;
- a report of this step would have to name a removed biography.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0 numbers of a private list stand in the repository |
| `grep -c dd36d8908e15967c3c6641aad2968990a322bd81 ingest/reports/im.md` | 1 or more; the number of records stands beside it and is within 15% of 709, else the import stops by itself |
| `git -C "$IM_REPO" status --short` | empty |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; flags by kind; the one number of the private lists.
