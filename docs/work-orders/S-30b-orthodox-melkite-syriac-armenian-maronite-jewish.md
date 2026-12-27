# S-30b · Communities 2: Greek Orthodox and Melkite, Syriac, Armenian, Maronite, Jewish

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-30a, because all three write `ingest/selected/communities.json` |
| May run beside | every other order of group B but S-30a to S-30c: these three run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in section 1 of the frames (16 communities) |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Each community of this order has its page under the name that it uses for itself, with its own account first and the academic view after it at the same size. A member of the community finds a page that was written with their sources and not about them from outside.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.12 and 2.18; `docs/engineering/02-journeys.md`, section 2.7.

## Inputs

- **The frame of this order:**

1. **The row “Each community of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus below it.
   - The museum's own words: the name the community uses for itself: Alawite, Ismaili, Druze (*Muwahhidun*).
   - Left to those who use them: names given by others ("Nusayri", "Assassins").

2. **The row “The Damascus affair of 1840”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Consular reports of 1840; the studies of it; the community's own publications.
   - Perspectives, in this order: Academic consensus; Official positions of the states of the time (dated); the Jewish community's own account.
   - The museum's own words: accused, arrested, tortured, died in prison, released; "the accusation was false".
   - Left to those who use them: "ritual murder" outside the words "the false accusation of"; "affair" as if both sides had a case.

- **Sources of the communities themselves, and beside them:** Greek Orthodox and Melkite: `books-public-domain/aco/aub_aco000353/` (1903), `aub_aco001311` (1911), `nyu_aco001004` (1907), `nyu_aco001698` (1926); the journey of the patriarch Macarius by his son Paul, `travelsmacarius01pauluoft`. Syriac: Benni 1871, `traditionofsyria00bennuoft`, a bishop on his own church; `aub_aco000557` (1909), `aub_aco001635` (Homs 1943, citation only), `columbia_aco000894` (Mosul 1905); beside them Syriaca.org. Maronite: `aub_aco000377` to `aub_aco000379` (1900) and `aub_aco000422`. Armenian: no account of their own is in the harvest; the Armenian prelacy of Aleppo and the book of a member are the first to be looked for. Jewish: a letter and a memoir of the community of Damascus in 1840, printed in `persecutionjews00jewsgoog`, for that year alone; an account of the whole community is missing; beside them the item of the Aleppo Codex. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card and its lines in `content/reviews/pages.json`. It is a page of kind G; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that S-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (S-30a writes it, the other two find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`.

## Steps

1. Branch `wo/S-30b-orthodox-melkite-syriac-armenian-maronite-jewish` from `main`. Look in `data/group/` for each community. If S-04 made the record, its id stands. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. A record that S-04 made without any of them gets its edge in `schema/record-fixes.json`. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source |
   |---|---|---|---|
   | Greek Orthodox and Melkite | `greek-orthodox-and-melkite` | none for the people; Q323301 and Q1239092 are the two patriarchates | “The Greek Orthodox patriarch of Antioch has his seat in Damascus.” |
   | Syriac | `syriac-christians` | none for the people; Q210540 is the Syriac Orthodox Church, Q625826 “Assyrians in Syria” | “Syriac Christians live in Sadad, Homs and al-Hasakah.” |
   | Armenian | `armenians` | Q683045 | “Armenians live in Aleppo.” |
   | Maronite | `maronites` | Q18639954 | “Maronites live in Aleppo.” |
   | Jewish | `syrian-jews` | Q1840268 | “Jews lived in Aleppo and Damascus.” |
3. **The records,** for `ingest/selected/communities.json`, letter by letter (“Records by hand” says what you add):

   ```json
   {"id":"group/greek-orthodox-and-melkite","kind":"religious-community","label":"Greek Orthodox and Melkite Christians","desc":"Christians of two churches with the Byzantine rite; both have a patriarch of Antioch with a seat in Damascus.","tie":"The Greek Orthodox patriarch of Antioch has his seat in Damascus.","imp":2,"x":{"frame":"community-greek-orthodox-and-melkite"}},
   {"id":"group/syriac-christians","kind":"religious-community","label":"Syriac Christians","desc":"Christians whose churches pray in Syriac.","tie":"Syriac Christians live in Sadad, Homs and al-Hasakah.","imp":2,"x":{"frame":"community-syriac-christians"}},
   {"id":"group/armenians","kind":"people","label":"Armenians","desc":"A people with a language and an alphabet of its own; in Syria many live in Aleppo.","tie":"Armenians live in Aleppo.","imp":2,"x":{"frame":"community-armenians"}},
   {"id":"group/maronites","kind":"religious-community","label":"Maronites","desc":"Christians of the Maronite church, whose tradition begins in the valley of the Orontes.","tie":"Maronites live in Aleppo.","imp":2,"x":{"frame":"community-maronites"}},
   {"id":"group/syrian-jews","kind":"religious-community","label":"Jews of Syria","desc":"The Jewish community of Aleppo, Damascus and al-Qamishli, most of whom have left the country.","tie":"Jews lived in Aleppo and Damascus.","imp":2,"x":{"frame":"community-syrian-jews"}}
   ```
4. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The kind D has no `order`: the community's account first, then the academic one.

   ```json
   "group/greek-orthodox-and-melkite":{"frame":"community-greek-orthodox-and-melkite","kind":"D","labels":["Greek Orthodox and Melkite's own account","Academic debate"],"left_to_others":["schismatic","sect"],"way_out":"place/damascus"},
   "group/syriac-christians":{"frame":"community-syriac-christians","kind":"D","labels":["Syriac's own account","Academic debate"],"left_to_others":["Monophysite","Jacobite","Nestorian","schismatic"],"way_out":"area/east"},
   "group/armenians":{"frame":"community-armenians","kind":"D","labels":["Armenian's own account","Academic debate"],"left_to_others":["Monophysite","schismatic"],"way_out":"place/aleppo"},
   "group/maronites":{"frame":"community-maronites","kind":"D","labels":["Maronite's own account","Academic debate"],"left_to_others":["schismatic","sect"],"way_out":"place/aleppo"},
   "group/syrian-jews":{"frame":"community-syrian-jews","kind":"D","labels":["Jewish's own account","Academic debate"],"left_to_others":["heretics","sect"],"way_out":"place/aleppo"}
   ```

   `Academic debate` becomes `Academic consensus` when three scholars or more were read who agree.
5. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested, what they made); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; then the academic account; the names that others gave, with who used them; the way out. The accounts stand one above the other at every width.
6. **When no source of the community's own is in the harvest or on an open page,** the page has the agreed facts and one account, and by “A framed page”, step 4, it is not published. Look first in this order: the harvest; a church, council, institute or society of the community that has a public page (read its host's `robots.txt` in one command, look at the answer, and fetch the page in a later command; a host that refuses us is named by a link, and nothing is taken from it); a printed book by a member with a free text. Send what is missing to `ground-work`. The list of communities on `/person/` then prints “Its page is not written yet.” behind the name: S-01 wrote that sentence into the list, and this order only looks that it is there.
7. Two fresh readers for each page, one after the other. Repair, read again, and write the lines. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”.
- Living members are not named as examples, unless they have a record of their own.
- No total of a community is printed without its counter and its year; where two differ, both stand. No count of a faith in today's Syria is official: say so when an estimate is given.
- What members of the community suffered or did after 2011 belongs to S-52: one dated line, and the link once that page is read.
- The two patriarchates are told on one page in two parts of the same size, because the label joins them; each has its own account.
- “Syriac”, “Assyrian”, “Aramean” and “Chaldean” are names that people use for themselves: each stands with the body that uses it, and none is put above another.
- “Monophysite”, “Jacobite”, “Nestorian” and “schismatic” are names given by others.
- The deportees of 1915 belong to S-50a, in the same words as Turkey's museum: one dated line and the link.
- **The Damascus affair of 1840** has its own page, `event/` as S-04 made it (Q1158270), under a frame of kind A that this order writes, letter by letter:

   ```json
   "event/<slug>":{"frame":"damascus-in-1840","kind":"A","order":"modern","labels":["Academic consensus","Official position of Austria","Official position of France","Official position of the Ottoman Empire","Official position of the United Kingdom","Jewish's own account"],"left_to_others":["ritual murder"],"way_out":"place/damascus"}
   ```

   The four states are those of 1840: each label stands only when the page has read a statement of that state of the time, with its date, and is taken out of the row if not. A consul's report is one when the source prints it. Through `schema/record-fixes.json` the record gets the label “The Damascus affair of 1840”, the kind `persecution`, the flag `contested`, `x.frame` “damascus-in-1840” and the `desc` “In 1840 Jews of Damascus were falsely accused, arrested and tortured, and some died in prison.” The core uses the words of the row: accused, arrested, tortured, died in prison, released; “the accusation was false”. The row allows the name of the charge after “the false accusation of” alone; the check knows no exception and refuses it in the museum's words, so the core says “the false accusation” and the name stands inside an account. “Affair” stands in the title and nowhere as if both sides had a case. A monk and his servant vanished; Jews of the city were falsely accused and tortured, and some died; they were released after appeals from abroad. The charge is called false in the museum's voice, because every study says so. No detail of the charge is told. The page has two readers like the others.
- The Jews of Aleppo in December 1947 and the departure until the 1990s: dated, with counts and who counted.
- The Aleppo Codex: where it was kept, what burned, how it came to Jerusalem by the accounts of more than one witness. No word “rescued” or “stolen” in the museum's voice.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a state of 1840 is known only through what another state reports of it;
- a community has two bodies with two histories and one source.

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/{greek-orthodox-and-melkite,syriac-christians,armenians,maronites,syrian-jews}.md` | 5 files, or fewer with one row each in `docs/work-orders/QUESTIONS.md`; where S-04 made the record, its id |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-30b-five.md 25` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every church, council or author whom the page's sources name as a party has its account or stands among what the page says it lacks. |
| `for p in group/greek-orthodox-and-melkite group/syriac-christians group/armenians group/maronites group/syrian-jews; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where S-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `grep -o 'Its page is not written yet' dist/person/index.html` piped to `wc -l` | as many as the fourth row prints, and the communities of the later orders; the communities stand from A to Z. This count alone proves nothing: it is also right when every page is missing |
| `ls content/en/event/*.md` and `check second-reader` | the page on the affair of 1840 is there with both readers' line, or has a row in `docs/work-orders/QUESTIONS.md` |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
