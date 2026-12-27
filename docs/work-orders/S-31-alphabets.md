# S-31 · Alphabets, scripts and the rail

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-08; S-09 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus for the texts; Sonnet for the records and the letter tables |
| Size | 12 new pages of scripts, because Palmyrene is done; 4 short records; 1 rail; 1 card. Counted from the typefaces of the design system, section 2.1, and the inscriptions of S-08 |
| Second reader | yes: the card by two readers (named as “A framed page”, step 10, says); each letter table and each text in a script is compared with its source letter by letter in a second run |

## Goal

A visitor follows a letter from the clay of Ugarit to the Latin A on this page, and reads a real line in every script that was written in this land.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.9 and 2.10; `docs/engineering/01-concept.md`, section 6; `docs/engineering/04-design-system.md`, section 2.1.
- `docs/engineering/05-editorial-frames.md`, section 5, the row on the alphabet; “The readings of a tension card”, “A text and its citations” and “Records by hand” of this folder's README.
- The slice's own page of a script: `content/en/topic/palmyrene-script.md`, `schema/alphabets/palmyrene-script.json`; `site/templates/lists.ts`, `site/templates/landings.ts` and `site/templates/record.ts`.

## Inputs

- **The writing systems, in the order of their age here,** from section 6 of the concept: cuneiform (Sumerian, Eblaite, Akkadian Q35518, Hurrian Q35740); the alphabet of Ugarit (Ugaritic Q36928); Phoenician; Imperial Aramaic; Greek; Nabataean; Palmyrene (done); Safaitic; Latin; Syriac (its alphabet Q26567) in its three hands; Hebrew; Armenian; Arabic, with its Kufic beginnings and the letters that Ottoman Turkish and Kurdish add. That is 13. The Q numbers are languages of the harvest; a script without an item is made by hand.
- **Sources:** Oracc (`aemw-ugarit`, `dcclt-ebla`, `cc0`); the table of the tablets of Ugarit (`zenodo` 12820382); the table of Palmyra (`zenodo` 18934260); Cooke 1903, `textbookofnorths00cookuoft`, for Phoenician, Aramaic, Nabataean and Palmyrene with plates; the Corpus, `CorpusInscriptionumSemiticarumII1`; Littmann, `semiticinscripti00littuoft`, for Safaitic; Heidelberg (`edh`) for Greek and Latin; Syriaca.org and the Syriac grammar `books-public-domain/aco/aub_aco001381/` (1913); the Unicode charts and names (`unicode`, 17 paths) for the letters and their names; the wordlists of Western Neo-Aramaic Q34226 and of Syrian Arabic only as far as an open set has them. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- Record class: `topic`, kind `script`. Example: `topic/palmyrene-script`.
- **Files that this order writes:** `ingest/selected/scripts.json` and its step; `schema/alphabets/<slug>.json`; `schema/alphabet-rail.json`; `content/en/topic/<slug>.md`; `content/tensions/who-invented-the-alphabet.json`; typefaces in `site/fonts/`; `site/templates/lists.ts`, `landings.ts` and `record.ts` with their strings; `ingest/own-manifest.jsonl`; `docs/work-orders/proof/S-31-strings.md`.

## Steps

1. Branch `wo/S-31-alphabets` from `main`. Write the records by hand into `ingest/selected/scripts.json`, letter by letter (“Records by hand” says what you add; `start` and the places come with their source):

   ```json
   {"id":"topic/ugaritic-alphabet","kind":"script","label":"Ugaritic alphabet","desc":"The alphabet of thirty signs that was written on clay at Ugarit.","tie":"Tablets with this alphabet were found at Ras Shamra.","imp":2},
   {"id":"topic/phoenician-alphabet","kind":"script","label":"Phoenician alphabet","desc":"The alphabet of twenty-two letters of the cities on the coast.","tie":"Inscriptions in this alphabet were found on the coast of Syria.","imp":2},
   {"id":"topic/aramaic-alphabet","kind":"script","label":"Aramaic alphabet","desc":"The alphabet in which Aramaic was written from the first millennium BCE.","tie":"Aramaean kings of Syria set up inscriptions in this alphabet.","imp":2},
   {"id":"topic/greek-alphabet","kind":"script","label":"Greek alphabet","desc":"The alphabet in which Greek is written.","tie":"Greek inscriptions stand in the towns and villages of Syria.","imp":2},
   {"id":"topic/nabataean-alphabet","kind":"script","label":"Nabataean alphabet","desc":"The alphabet of the Nabataean kingdom.","tie":"Nabataean inscriptions stand at Bosra and in the Hauran.","imp":2},
   {"id":"topic/safaitic-script","kind":"script","label":"Safaitic","desc":"The script in which people of the steppe wrote on basalt stones.","tie":"Safaitic inscriptions stand on the stones of the Safa, east of the Hauran.","imp":2},
   {"id":"topic/latin-alphabet","kind":"script","label":"Latin alphabet","desc":"The alphabet in which Latin is written, and today Kurdish in Syria.","tie":"Latin inscriptions of the Roman army were found in Syria.","imp":2},
   {"id":"topic/hebrew-alphabet","kind":"script","label":"Hebrew alphabet","desc":"The square letters in which Hebrew is written.","tie":"Hebrew letters stand on objects from the synagogues of Syria.","imp":2},
   {"id":"topic/armenian-alphabet","kind":"script","label":"Armenian alphabet","desc":"The alphabet in which Armenian is written.","tie":"Armenian inscriptions stand in the churches of Aleppo.","imp":2},
   {"id":"topic/syriac","kind":"script","label":"Syriac","desc":"The letters in which Syriac is written, in its three hands.","tie":"Syriac inscriptions stand on churches of the north of Syria.","imp":2,"own":"turkey"},
   {"id":"topic/arabic-script","kind":"script","label":"Arabic script and its hands","desc":"The letters in which Arabic is written, and the hands of its scribes.","tie":"Early Arabic inscriptions were found in the north and the south of Syria.","imp":2,"own":"im"},
   {"id":"topic/cuneiform","kind":"script","label":"Cuneiform","desc":"The signs that scribes pressed into clay with a reed, in many languages.","tie":"Archives of cuneiform tablets were found at Ebla, Mari and Ugarit.","imp":2,"own":"iraq"},
   {"id":"topic/carian","kind":"script","label":"Carian","desc":"The alphabet of Caria in the south-west of Anatolia.","tie":"Scholars compare its letters with those of the Phoenician alphabet.","imp":3,"own":"turkey"},
   {"id":"topic/lycian","kind":"script","label":"Lycian","desc":"The alphabet of Lycia on the south coast of Anatolia.","tie":"Scholars compare its letters with those of the Phoenician alphabet.","imp":3,"own":"turkey"},
   {"id":"topic/lydian","kind":"script","label":"Lydian","desc":"The alphabet of Lydia in the west of Anatolia.","tie":"Scholars compare its letters with those of the Phoenician alphabet.","imp":3,"own":"turkey"},
   {"id":"topic/anatolian-hieroglyphs","kind":"script","label":"Anatolian hieroglyphs","desc":"The picture signs in which Luwian was written in Anatolia and the north of Syria.","tie":"Inscriptions in these signs were found at Hama and Aleppo.","imp":3,"own":"turkey"}
   ```

   Ten of them are shared subjects: the id is that of the registry (“The shared subjects”), and seven carry `own`. If an import made a record of a script (the Syriac alphabet Q26567, for example), its item goes into `leave_out` of `ingest/wikidata.json`, so that no script has two records.
2. **Which get a page of 200 to 400 words:** `ugaritic-alphabet`, `phoenician-alphabet`, `aramaic-alphabet`, `greek-alphabet`, `nabataean-alphabet`, `safaitic-script`, `latin-alphabet`, `syriac`, `hebrew-alphabet`, `armenian-alphabet`, `arabic-script` and `cuneiform`; `palmyrene-script` stays as the slice has it. The home museum of `syriac`, `arabic-script` and `cuneiform` writes the whole subject: this page tells only what was written in this land, and says where the whole is told. `carian`, `lycian`, `lydian` and `anatolian-hieroglyphs` have the short record alone: no text and no letter table.
3. **The text of each script,** 200 to 400 words, five citations: when and where it is first attested in this land; its direction; who wrote in it; five letters with their sound; one real line with its reading and its translation, from an inscription of S-08 or an object of S-05; the older and the younger script beside it, where a source ties them.
4. **The letter tables,** `schema/alphabets/<slug>.json`, in the form of `palmyrene-script.json` (`about`, `source`, `loc`, `lang`, `signs` with `t`, `code`, `name`, `group`), with two new keys for each sign, `sound` and `gave` (the letter that came from it), each only where a source gives it, and one new key for the file, `dir`, `"rtl"` or `"ltr"`. The slice's templates set every script from right to left (`site/templates/landings.ts`, line 185, and `site/templates/record.ts`, line 247): make both read `dir`, and print `sound` and `gave` in the table; add `dir` and the two keys to the Palmyrene file too. Ugaritic, Greek, Latin and Armenian run from left to right. Cuneiform has no table: section 2.10 says that its page is short and carries the home notice.
5. **The rail:** the slice's rail (`rail()` in `site/templates/lists.ts`) prints Latin letters and numbers alone. Make `schema/alphabet-rail.json`, `{"v":1,"source":"source/…","letters":{"a":[{"t":"𐤀","name":"alf","script":"phoenician-alphabet","src":"source/…","loc":"…"}]}}`, and let `rail()` and `/script/` print the ancestor above each letter, as section 6 of the concept says. It gives each Latin letter the letters it descends from, back to Phoenician and to the signs of Ugarit where a source compares them. A letter without a named ancestor keeps “no older letter named”.
6. **The card “Who invented the alphabet”,** `content/tensions/who-invented-the-alphabet.json`. Section 5 of the frames names the tablets of Ugarit, the Phoenician inscriptions, the earlier signs of Sinai and Academic debate. The first three are no labels: what each is, where it was found and how it is dated stands in `agreed`. The readings stand under `Academic debate`, two or more, each with the scholar and the year. The card asks and does not answer. It stands on `/script/`, as section 2.9 says, and is read by two readers.
7. **Typefaces** as the design says: Noto Sans for Cuneiform, Ugaritic, Phoenician, Imperial Aramaic, Palmyrene, Nabataean and Syriac; Cardo for Greek; Noto Serif for Hebrew and Armenian. Safaitic needs Noto Sans Old North Arabian: look after a build whether `check:built fonts` finds its letters, and else ask. Add each face with its licence file, then `node .engine/bin/museum.ts fonts:subset`. A typeface that the engine renames when it cuts it carries the new name in the colophon.
8. Compare every string in a script with its source, letter by letter, in a second run after an hour or on another day; write each into `docs/work-orders/proof/S-31-strings.md`: page, string, reading, source with page, first comparison, second comparison.
9. Build; look at `/script/` and every page at 390 and 1440 pixels: no letter is cut, no box stands for a letter, and each text runs in its own direction.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No letter, reading or translation comes from memory. A line without a source's page is left out.
- “The first alphabet” stands with who says it and of which finds.
- The text of the Qur'an is never typed; a Kufic page is shown as an object with its holder's words, or an inscription on a stone with its edition.
- Hebrew words of a Torah case or a lamp are given as the holder reads them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a typeface lacks a letter that a source prints;
- two editions read one letter differently;
- the engine's drawing of the rail cannot show two ancestors of one letter.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py shared S-31` | the ten shared scripts have their records, with the right `own`; 0 faults |
| `ls schema/alphabets/*.json` piped to `wc -l` | 11 or more: every script of the slugs but cuneiform |
| `for p in script/cuneiform script/ugaritic-alphabet script/phoenician-alphabet script/aramaic-alphabet script/greek-alphabet script/nabataean-alphabet script/palmyrene-script script/safaitic-script script/latin-alphabet script/syriac script/hebrew-alphabet script/armenian-alphabet script/arabic-script script/carian script/lycian script/lydian script/anatolian-hieroglyphs; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py words 200-400 content/en/topic/*-script.md content/en/topic/*-alphabet.md content/en/topic/syriac.md content/en/topic/cuneiform.md` | each 200 to 400 words |
| `grep -c "Who invented the alphabet" dist/script/index.html` | 1 or more |
| `grep -c 'dir="ltr"' dist/script/ugaritic-alphabet/index.html` and `grep -c 𐤀 dist/az/place/index.html` | each 1 or more |
| `node .engine/bin/museum.ts check:built fonts`, after the build, and `node .engine/bin/museum.ts check second-reader` | both pass |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-31-strings.md 40` | 0 open: each string has its source with a page and both comparisons |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of scripts with words, letters, texts and face; what waits for a source.
