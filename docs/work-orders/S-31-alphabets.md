# S-31 · Alphabets, scripts and the rail

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-08; S-09 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus for the texts; Sonnet for the records and the letter tables |
| Size | 12 new pages of scripts, because Palmyrene is done; 1 rail; 1 card. Counted from the typefaces of the design system, section 2.1, and the inscriptions of S-08 |
| Second reader | yes: the card by two readers; each letter table and each text in a script is compared with its source letter by letter in a second run |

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

1. Branch `wo/S-31-alphabets` from `main`. Write the records by hand where S-04 made none: label, names, `start`, places with their source, and **`tie`** with its source in `x.s.tie`, for example “An inscription in this script stands at Palmyra.” Without `tie` or an edge to a place a topic gets no page, and no check says so.
2. **The slugs:** `cuneiform`, `ugaritic-script`, `phoenician-script`, `aramaic-script`, `greek-script`, `nabataean-script`, `safaitic-script`, `latin-script`, `syriac-script`, `hebrew-script`, `armenian-script`, `arabic-script`; and `palmyrene-script`, which stays as the slice has it.
3. **The text of each script,** 200 to 400 words, five citations: when and where it is first attested in this land; its direction; who wrote in it; five letters with their sound; one real line with its reading and its translation, from an inscription of S-08 or an object of S-05; the older and the younger script beside it, where a source ties them.
4. **The letter tables,** `schema/alphabets/<slug>.json`, in the form of `palmyrene-script.json` (`about`, `source`, `loc`, `lang`, `signs` with `t`, `code`, `name`, `group`), with two new keys for each sign, `sound` and `gave` (the letter that came from it), each only where a source gives it, and one new key for the file, `dir`, `"rtl"` or `"ltr"`. The slice's templates set every script from right to left (`site/templates/landings.ts`, line 185, and `site/templates/record.ts`, line 247): make both read `dir`, and print `sound` and `gave` in the table; add `dir` and the two keys to the Palmyrene file too. Ugaritic, Greek, Latin and Armenian run from left to right. Cuneiform has no table: section 2.10 says that its page is short and carries the home notice.
5. **The rail:** the slice's rail (`rail()` in `site/templates/lists.ts`) prints Latin letters and numbers alone. Make `schema/alphabet-rail.json`, `{"v":1,"source":"source/…","letters":{"a":[{"t":"𐤀","name":"alf","script":"phoenician-script","src":"source/…","loc":"…"}]}}`, and let `rail()` and `/script/` print the ancestor above each letter, as section 6 of the concept says. It gives each Latin letter the letters it descends from, back to Phoenician and to the signs of Ugarit where a source compares them. A letter without a named ancestor keeps “no older letter named”.
6. **The card “Who invented the alphabet”,** `content/tensions/who-invented-the-alphabet.json`. Section 5 of the frames names the tablets of Ugarit, the Phoenician inscriptions, the earlier signs of Sinai and Academic debate. The first three are no labels: what each is, where it was found and how it is dated stands in `agreed`. The readings stand under `Academic debate`, two or more, each with the scholar and the year. The card asks and does not answer. It stands on `/script/`, as section 2.9 says, and is read by two readers.
7. **Typefaces** as the design says: Noto Sans for Cuneiform, Ugaritic, Phoenician, Imperial Aramaic, Palmyrene, Nabataean and Syriac; Cardo for Greek; Noto Serif for Hebrew and Armenian. Safaitic needs Noto Sans Old North Arabian: look whether `check fonts` finds its letters, and else ask. Add each face with its licence file, then `node .engine/bin/museum.ts fonts:subset`. A typeface that the engine renames when it cuts it carries the new name in the colophon (the engine's pull request “points of the slices”).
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
| `ls schema/alphabets/*.json` piped to `wc -l` | 11 or more: every script of the slugs but cuneiform |
| `for p in script/cuneiform script/ugaritic-script script/phoenician-script script/aramaic-script script/greek-script script/nabataean-script script/palmyrene-script script/safaitic-script script/latin-script script/syriac-script script/hebrew-script script/armenian-script script/arabic-script; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py words 200-400 content/en/topic/*-script.md content/en/topic/cuneiform.md` | each 200 to 400 words |
| `grep -c "Who invented the alphabet" dist/script/index.html` | 1 or more |
| `grep -c 'dir="ltr"' dist/script/ugaritic-script/index.html` and `grep -c 𐤀 dist/az/place/index.html` | each 1 or more |
| `node .engine/bin/museum.ts check fonts` and `check second-reader` | both pass |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-31-strings.md 40` | 0 open: each string has its source with a page and both comparisons |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of scripts with words, letters, texts and face; what waits for a source.
