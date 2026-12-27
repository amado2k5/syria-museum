# S-05 · Objects from the open collections

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-04; E-13 |
| May run beside | S-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026, in records of holders: `met` 1,327, `rijksmuseum` 444 files, `princeton` 239 and 11 for reading only, `berlin-muenzkabinett` 158, `cleveland` 140, `aic` 183, `mia` 117, `wellcome` 85, `walters` 45, `smithsonian` 10, `nga` 9, `penn-museum` 1 file. Records estimated: 1,000 to 1,800 |
| Second reader | yes: 100 objects chosen as every n-th, each against its holder's page; every sentence about where an object came from |

## Goal

The things of this land that stand in open collections abroad have their page, each as half of a pair: the thing, and the place where it was found. Each page says who keeps the thing and how it came there, in the holder's words.

## Read

- The engine's `contracts/objects.md`, whole: sections 4 (where an object comes from), 8 (what is left out) and 11 (settings for Syria).
- `docs/engineering/03-information-architecture.md`, sections 2.14 and 2.16; `docs/engineering/05-editorial-frames.md`, the row on the finds abroad.
- `/Volumes/LaCie/syria-museum-raw/sources-raw/decisions.md`, numbers 7, 10, 18 and 23: what the ground work leaves out and why.

## Inputs

- Manifest sources of the size row; all are `cc0` or `pd` but `berlin-muenzkabinett` (records `cc-by-sa`, pictures public domain).
- Record classes: `object`, `media`, `holder`. Example, `ingest/selected/palmyra.json`: `object/funerary-relief-01-25-6`, with `["found_at","place/palmyra"]` and `["held_by","holder/metropolitan-museum-of-art"]`, and its picture `media/met-322372`.
- **Files that this order writes:** `ingest/objects.json`, one step `objects` in `ingest/order.json`, `schema/former.json`, `ingest/selected/palmyra.json`, `content/home-pairs.json`, `site/check-pages.json`, the `:: see` lines of `content/en/story/three-years.md`.
- Not to be touched: `object/column-inscription-for-zenobia-pat-293`: it stands at Palmyra and no holder's importer makes it.

## Steps

1. Read the state and count the lines by source.
2. Write `ingest/objects.json`: `v` 1; `holders` ["met","cleveland","princeton","rijksmuseum","berlin-muenzkabinett","walters","aic","mia","nga","smithsonian","wellcome"]; `units` ["nmah","chndm","saam","fsg"]; `penn-museum` and the unit `nmnhanthro` stay off. The cap of 12 coins for each mint and period leaves about 35 coins of Berlin in 7 groups.
3. `home`: "syria", "syrian", "syrië", "damascus", "damaskus", "palmyra", "palmyrene", "aleppo", "dura-europos", "tell halaf", "tell brak", "arslan tash", "tell mozan", and, after the plan has shown that it lists them, "raqqa", "emesa", "homs", "hama", "ugarit", "ras shamra", "mari", "ebla", "bosra", "apamea". `elsewhere`: "egypt*", "iran*", "persia*", "iraq*", "turkey", "anatolia*", "greece", "italy", "france", "germany", "england", "netherlands", "india", "china".
4. “Syria” in the record of a holder is often the wide region of the art trade, today's Lebanon, Palestine and Turkey among it. The rule of the contract stands: “Syria or Egypt” gives an object without an edge to a place, with the holder's words in the fact “place of origin”. “Eastern Mediterranean” alone, and “Syro-Palestinian”, give no record of this museum.
5. `places`: rows `{ "word", "name", "id", "line" }`; `line` is the path of the file in which the item stands, and `name` its label there. Palmyra Q5747, Damascus Q3766, Aleppo Q41183, Raqqa Q283368, Ugarit Q191369 and Mari Q244762 stand in `wikidata/entities/part-00000.jsonl.gz`, Dura-Europos Q464266 in `part-00001.jsonl.gz`, Tell Brak Q978443 and Arslan Tash Q1254502 in `part-00002.jsonl.gz`, Tell Halaf Q2142541 in `part-00003.jsonl.gz` (found on 26 December 2026). The Met names Tell Brak for 25 things, Arslan Tash for 20 and Palmyra for 21. Q204541 has the label “Palmyra” too and is a titular see: do not take it. A further word that the plan lists more than five times is added in the same way: `zgrep -l '"title": "Q41183"' "$MUSEUM_RAW"/wikidata/entities/*.gz` finds the file of an item, with the space after the colon. **The country itself has a row too:** `{ "word": "syria", "name": "Syria", "id": "Q858", "line": "wikidata/entities/part-00000.jsonl.gz" }` (read there on 27 December 2026). Without it a thing of which the holder says only “Syria” has no edge to a place.
   **Words beside a place.** The importer makes an edge only from a statement of which it knows every word, and lists the others (“places not joined”). In a plan of 27 December 2026 these words took the edge from 133 things. Look at each in the list, and then add to `beside` (other names, and parts of a place): "dimashq", "ḩalab", "ḩimş", "ḥimṣ", "hadatu", "guzana", "urkesh", "latakia", "laodicea", "synagogue", "souk", "souq", "suq"; and to `home` (places of Syria without a row): "attarouthi", "tell minis", "tell ahmar", "rusapha", "rakka", "al-masmiyah", "wadi barada", "al kiswah", "al-zabadani", "ain al-fijah", "burraq", "burak", "qalamun", "quteife". Do not add “Akhmim”, which lies in Egypt, nor “Ammân”, which lies in Jordan.
6. **One thing, one record.** Four objects of the slice were made by hand and the importers make them again: `object/altar-95-28` is number 322265 of the Met, `object/funerary-relief-98-19-3` number 322268, `object/funerary-relief-01-25-6` number 322372, and `object/cloth-of-twill-weave-1938-410` number 117795 of Cleveland. In the run that brings them, take the four and their four `media` out of `ingest/selected/palmyra.json`; **after the import** look at `former` of `schema/former.json`: the import writes these rows by holder and accession number, `"object/altar-95-28": "object/met-322265"`, `"object/funerary-relief-98-19-3": "object/met-322268"`, `"object/funerary-relief-01-25-6": "object/met-322372"` and `"object/cloth-of-twill-weave-1938-410": "object/cleveland-117795"`. Write by hand only one that is missing, and none before the import. Put the new ids into `content/home-pairs.json`, `site/check-pages.json` (`object` and `also`), `:: see` of the first gate, and every text that names one (`grep -rl altar-95-28 content site ingest`). Each new record keeps the edge `found_at` of the old one: look at it, and add it in `schema/record-fixes.json` if the importer had no place.
7. **One step for all holders**, after `wikidata` in `ingest/order.json`: `{"name": "objects", "run": "objects", "stage": "objects"}`. It runs them in the order of `holders`; a step for each holder does not exist. Then follow the eleven steps of the engine's `contracts/objects.md`, section 12.1, in their order: plan, compare with the counts, import, the looks at the pictures, and the import again until it ends with exit 0. If the pinned engine has no section 12.1, its version is too old: stop and ask.
8. Read the list “things from graves” and the flags. The busts of Palmyra come from tombs and are no human remains. A mummy, a bone, hair or cloth from a body is a record in words, without a picture.
9. Read the ten objects with the longest provenance, and every object from Dura-Europos, Ugarit, Mari and Tell Halaf. The museum repeats the holder's words: “excavated”, “purchased”, “gift of”. It never calls a thing a gift or a find of its own accord. An object that came onto the market after 2011, or whose record gives no way before 1970, goes with its number into `docs/work-orders/proof/S-05-provenance.md` for S-55.
10. **Count what S-32 builds on:** a table in the pull request with the objects by kind and by age, for the kinds that are a craft: glass, ceramics, textiles, metalwork, woodwork, jewellery, manuscripts, reliefs.
11. Second reader, repair, then the end of “Run an import”. The pictures wait for S-06.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No picture is copied from the Rijksmuseum or the Smithsonian; Princeton's 11 records for reading only are links.
- The American Numismatic Society, Yale, Harvard and the British Museum are links only: their hosts refuse us (`schema/closed-sites.json` and the ground work's decisions).
- The paintings of the synagogue of Dura-Europos have a record in words and no picture, whoever holds the photograph.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record calls a thing human remains and shows it;
- a holder states that a thing was asked back, seized or returned: note it for S-55 and go on;
- a Torah case, a Qur'an leaf or a vessel for the Eucharist is described by its holder in words that its community would not use.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py count "ingest/objects-*" object least=800 most=2200` | at least 800 and at most 2,200 records of the importers of holders, with the number of each holder. The records of S-08 are not among them |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-05-reader.md 100` | 100 rows, 0 open: object, sentence on its provenance, the holder's words, and last the answer |
| `python3 -I docs/work-orders/proof.py count "ingest/objects-*" object lacks=held_by most=0` | 0 of them are without a holder |
| `grep -rl -e altar-95-28 -e funerary-relief-98-19-3 -e funerary-relief-01-25-6 -e cloth-of-twill-weave data content site ingest schema` | `schema/former.json` and `site/addresses.lock`, nothing else |
| `node .engine/bin/museum.ts check addresses` | passes |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by holder: lines, records, `home`, `both`, `elsewhere`, `neither`, with a place, without a place; the table of step 10.
