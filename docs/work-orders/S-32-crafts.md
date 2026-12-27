# S-32 · Crafts

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-05; S-06; S-09 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus |
| Size | 8 to 12 pages of crafts. Measured on 26 December 2026 in the 1,327 records of the Met: 358 of ceramics, 213 of glass, 269 seals, 40 of metal and 25 of silver and copper, 38 textiles and 8 dresses, 31 musical instruments, 26 leaves and books, 20 of jewellery, 19 funerary reliefs, 11 of wood |
| Second reader | no; the second reader of S-05 has read the holders' words |

## Goal

A visitor sees how a thing was made: the furnace, the loom, the wheel, and one real object beside each sentence. A family finds the soap, the brocade or the inlaid box that it knows.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.11; `docs/engineering/01-concept.md`, section 11: which crafts get a page is decided from the objects.
- “A text and its citations”, “Records by hand” and “The look at a picture” of this folder's README; the table of kinds in the pull request of S-05.

## Inputs

- **Sources:** the holders' own texts on each kind of thing; the study of Islamic glass, `articles/pmc/PMC10246801/`; that on calligraphy at Hama and those on houses, `articles/mdpi/`; Russell 1794, `naturalhistoryof01russ`; the Handbook of Syria, `handbksyria`, on industries; Kurd Ali on trades, `books-public-domain/aco/auc_aco000349/` and the volumes beside it; UNESCO's pages on living heritage, a link only, because their host refuses us. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- Record class: `topic`, kinds `craft`, `art-form` and `technology`. The slice has none of these kinds: see `topic/palmyrene-script` for the form of a topic, and the engine's `docs/engineering/02-architecture.md`, section 5.
- **Files that this order writes:** `ingest/selected/crafts.json`, and at the end of `ingest/order.json` its step `{ "name": "crafts", "run": "selected", "stage": "library", "list": "crafts" }`; for a new source `schema/sources.json` and what `ingest base` makes of it; `ingest/reports/private-lists.json`; `schema/record-fixes.json` for edges `example_of`; `content/en/topic/<slug>.md`; `ingest/own-manifest.jsonl`.

## Steps

1. Branch `wo/S-32-crafts` from `main`. **Choose by count:** a craft gets a page when the museum holds ten objects of it or more after S-05, of which two or more have a place in Syria. Write the count of each into the pull request.
2. **The crafts to count,** with their slugs: glass (`glassmaking`), pottery and tiles (`ceramics`), seals (`seal-cutting`), metal with inlay (`metalwork`), silver (`silverwork`), silk and brocade (`weaving`), embroidery and dress (`embroidery`), carved and inlaid wood (`woodwork`), instruments (`instrument-making`), the book and its script (`bookmaking`), funerary sculpture (`stone-carving`), jewellery (`jewellery`), and two for which no holder has a thing but a source tells: the soap of Aleppo (`soap-of-aleppo`) and the waterwheels of Hama (`waterwheels`, kind `technology`). These two get a page by their sources, without a count.
3. Write into `ingest/selected/crafts.json` the row of each craft that gets a page, letter by letter (“Records by hand” says what you add; each `tie` is read in a source first):

   ```json
   {"id":"topic/glassmaking","kind":"craft","label":"Glassmaking","desc":"How glass was melted, blown and painted.","tie":"Glass was made at Raqqa and Damascus.","imp":2},
   {"id":"topic/ceramics","kind":"craft","label":"Pottery and tiles","desc":"How clay was formed, glazed and fired.","tie":"Kilns with glazed pottery were found at Raqqa.","imp":2},
   {"id":"topic/seal-cutting","kind":"craft","label":"Seal cutting","desc":"How small pictures were cut into stone to be pressed into clay.","tie":"Cylinder seals were found at Mari and Tell Brak.","imp":2},
   {"id":"topic/metalwork","kind":"craft","label":"Metalwork with inlay","desc":"How brass was cut and filled with silver and gold.","tie":"Makers signed their inlaid brass with the word “of Damascus”.","imp":2},
   {"id":"topic/silverwork","kind":"craft","label":"Silverwork","desc":"How silver was cast, beaten and engraved.","tie":"Church silver was found in the villages east of Hama.","imp":2},
   {"id":"topic/weaving","kind":"craft","label":"Silk and brocade","desc":"How silk was spun, dyed and woven with patterns.","tie":"Silk was woven at Damascus and Aleppo.","imp":2},
   {"id":"topic/embroidery","kind":"craft","label":"Embroidery and dress","desc":"How dresses were cut and stitched with patterns.","tie":"Embroidered dresses of the villages of Syria are kept in museums.","imp":2},
   {"id":"topic/woodwork","kind":"craft","label":"Carved and inlaid wood","desc":"How wood was carved, painted and inlaid with bone and shell.","tie":"Rooms with painted wood stood in the houses of Damascus and Aleppo.","imp":2},
   {"id":"topic/instrument-making","kind":"craft","label":"Making of instruments","desc":"How lutes and other instruments were built.","tie":"Lutes were built at Damascus and Aleppo.","imp":2},
   {"id":"topic/bookmaking","kind":"craft","label":"The making of books","desc":"How paper was made, and books were written and bound.","tie":"Paper was made at Damascus.","imp":2},
   {"id":"topic/stone-carving","kind":"art-form","label":"Funerary sculpture","desc":"How the reliefs of the dead were carved in limestone.","tie":"The tombs of Palmyra held such reliefs.","imp":2},
   {"id":"topic/jewellery","kind":"craft","label":"Jewellery","desc":"How gold, silver and stones were worked into ornaments.","tie":"Ornaments were found in the tombs of Syria.","imp":2},
   {"id":"topic/soap-of-aleppo","kind":"craft","label":"The soap of Aleppo","desc":"How soap is boiled from olive oil and laurel oil, cut and dried.","tie":"The soap is boiled at Aleppo.","imp":2},
   {"id":"topic/waterwheels","kind":"technology","label":"The waterwheels of Hama","desc":"How large wooden wheels lifted water from the Orontes.","tie":"The wheels stand on the Orontes at Hama.","imp":2}
   ```

   `made_in` leads to the places that a source names. If the import made a record of one of these from an item, that item goes into `leave_out` of `ingest/wikidata.json`. Tie the objects by `example_of` through a rule on the holder's classification in `ingest/objects.json`, or row by row in `schema/record-fixes.json`.
4. **The text,** 250 to 500 words, five citations from two sources: what is made and of what; how, step by step, as far as a source tells it; where and since when; who made it, with names of makers where an object is signed; what a source of today says of the craft now, with its year.
5. The first picture is an object that passed its look and is tied to a place in Syria.
6. Build; look at `/topic/` and every new page at 390 and 1440 pixels: each craft is a pair, the sentence and the thing.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The holder's doubt stays: “Egypt or Syria” is not “Syrian glass”. Of the 213 things of glass of the Met many have it.
- “Damascus steel”: a name of trade; where the blades and the steel came from is told by a study, with its year.
- No craft is called dying or lost without a source and its year.
- A workshop of today is named only by a public source, and never with an address.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a craft has a page by the count, and no source but holders' labels: ask for one;
- a thing is a work of a living maker.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 250-500` with `content/en/topic/<slug>.md` of each craft that gets a page, by name | each 250 to 500 words |
| `python3 -I docs/work-orders/proof.py cited 5/2` with the texts of this order | 5 citations or more, 2 sources or more in each |
| `for p in topic/glassmaking topic/ceramics topic/seal-cutting topic/metalwork topic/weaving topic/woodwork topic/stone-carving topic/soap-of-aleppo topic/waterwheels; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The other crafts by their count |
| `grep -c "The first crafts are not laid yet" dist/topic/index.html` | 0 |
| `node .engine/bin/museum.ts check depiction` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the count of each craft; the crafts that fell below ten.
