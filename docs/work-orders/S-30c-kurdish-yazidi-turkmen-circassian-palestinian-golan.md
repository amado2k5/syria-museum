# S-30c · Communities 3: Kurdish, Yazidi, Turkmen, Circassian, Palestinian, the Druze of the Golan

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09; S-30b, because all three write `ingest/selected/communities.json` |
| May run beside | every other order of group B but S-30a to S-30c: these three run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 6 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in section 1 of the frames (16 communities) |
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
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself: Alawite, Ismaili, Druze (*Muwahhidun*).
   - Left to those who use them: names given by others ("Nusayri", "Assassins").

- **Sources of the communities themselves, and beside them:** For none of the six is an account of their own in the harvest: the list “What the orders need and the harvest lacks” of this folder's README has a row for each, and this order begins with a look at whether they have come. Beside them: UNRWA's counts of Palestinians in the harvest, `modern/population/unrwa-palestine-refugees/`; the open grammar of Domari and the item of each language; the Handbook, `handbksyria`, for places alone. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/topic/the-finds-of-dura-europos.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card and its lines in `content/reviews/pages.json`. It is a page of kind G; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that S-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (S-30a writes it, the other two find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`.

## Steps

1. Branch `wo/S-30c-kurdish-yazidi-turkmen-circassian-palestinian-golan` from `main`. Look in `data/group/` for each community. If S-04 made the record, its id stands. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. A record that S-04 made without any of them gets its edge in `schema/record-fixes.json`. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source |
   |---|---|---|---|
   | Kurdish | `kurds` | Q1792998 | “Kurds live in Afrin, Kobani and al-Hasakah.” |
   | Yazidi | `yazidis` | Q200885 | “Yazidis live in villages near Afrin and in al-Hasakah.” |
   | Turkmen | `turkmens` | Q1290529 | “Turkmens live in villages north of Aleppo.” |
   | Circassian | `circassians` | none | “Circassians settled on the Golan and near Homs in the 1870s.” |
   | Palestinian | `palestinians-in-syria` | none | “Palestinian refugees live in Yarmouk in Damascus.” |
   | Druze of the Golan | `druze-of-the-golan` | none | “Druze live in Majdal Shams and three other villages of the Golan.” |
3. **The records,** for `ingest/selected/communities.json`, letter by letter (“Records by hand” says what you add):

   ```json
   {"id":"group/kurds","kind":"people","label":"Kurds","desc":"A people with a language of its own; in Syria its people live above all in the north and in Damascus.","tie":"Kurds live in Afrin, Kobani and al-Hasakah.","imp":2,"x":{"frame":"community-kurds"}},
   {"id":"group/yazidis","kind":"religious-community","label":"Yazidis","desc":"A community with a faith of its own; in Syria its people live near Afrin and in al-Hasakah.","tie":"Yazidis live in villages near Afrin and in al-Hasakah.","imp":2,"x":{"frame":"community-yazidis"}},
   {"id":"group/turkmens","kind":"people","label":"Turkmens","desc":"A people that speaks Turkish; in Syria its people live north of Aleppo and in other parts of the country.","tie":"Turkmens live in villages north of Aleppo.","imp":2,"x":{"frame":"community-turkmens"}},
   {"id":"group/circassians","kind":"people","label":"Circassians","desc":"A people from the Caucasus that came to Syria in the nineteenth century.","tie":"Circassians settled on the Golan and near Homs in the 1870s.","imp":2,"x":{"frame":"community-circassians"}},
   {"id":"group/palestinians-in-syria","kind":"people","label":"Palestinians in Syria","desc":"Palestinians who came to Syria from 1948 on, and their descendants.","tie":"Palestinian refugees live in Yarmouk in Damascus.","imp":2,"x":{"frame":"community-palestinians-in-syria"}},
   {"id":"group/druze-of-the-golan","kind":"community","label":"Druze of the Golan","desc":"The Druze of Majdal Shams, Buqata, Mas'ada and Ein Qiniyye on the Golan.","tie":"Druze live in Majdal Shams and three other villages of the Golan.","imp":2,"x":{"frame":"community-druze-of-the-golan"}}
   ```
4. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The kind D has no `order`: the community's account first, then the academic one.

   ```json
   "group/kurds":{"frame":"community-kurds","kind":"D","labels":["Kurdish's own account","Academic debate"],"left_to_others":["infiltrators","separatists"],"way_out":"area/north"},
   "group/yazidis":{"frame":"community-yazidis","kind":"D","labels":["Yazidi's own account","Academic debate"],"left_to_others":["heretics","sect"],"way_out":"area/north"},
   "group/turkmens":{"frame":"community-turkmens","kind":"D","labels":["Turkmen's own account","Academic debate"],"left_to_others":["separatists","minority"],"way_out":"area/north"},
   "group/circassians":{"frame":"community-circassians","kind":"D","labels":["Circassian's own account","Academic debate"],"left_to_others":["separatists","minority"],"way_out":"place/homs"},
   "group/palestinians-in-syria":{"frame":"community-palestinians-in-syria","kind":"D","labels":["Palestinian's own account","Academic debate"],"left_to_others":["infiltrators","guests"],"way_out":"place/damascus"},
   "group/druze-of-the-golan":{"frame":"community-druze-of-the-golan","kind":"D","labels":["The Druze of the Golan's own account","Academic debate"],"left_to_others":["liberated","annexed","disputed"],"way_out":"area/south"}
   ```

   `Academic debate` becomes `Academic consensus` when three scholars or more were read who agree.
5. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested, what they made); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; then the academic account; the names that others gave, with who used them; the way out. The accounts stand one above the other at every width.
6. **When no source of the community's own is in the harvest or on an open page,** the page has the agreed facts and one account, and by “A framed page”, step 4, it is not published. Look first in this order: the harvest; a church, council, institute or society of the community that has a public page (read its host's `robots.txt` in one command, look at the answer, and fetch the page in a later command; a host that refuses us is named by a link, and nothing is taken from it); a printed book by a member with a free text. Send what is missing to `ground-work`. The list of communities on `/person/` then prints “Its page is not written yet.” behind the name: S-01 wrote that sentence into the list, and this order only looks that it is there. **Papers of the United Nations** (this folder's README): the document numbers of the General Assembly and of the force on the Golan are asked for and not waited for. Without them the page on the Druze of the Golan rests on an own source and a study, and its closing part names the paper that is missing. The numbers of Palestinians come from the set of UNRWA in the harvest, `modern/population/unrwa-palestine-refugees/`: a number with its day and a link, nothing copied.
7. Two fresh readers for each page, one after the other. Repair, read again, and write the lines. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”.
- Living members are not named as examples, unless they have a record of their own.
- No total of a community is printed without its counter and its year; where two differ, both stand. No count of a faith in today's Syria is official: say so when an estimate is given.
- What members of the community suffered or did after 2011 belongs to S-52: one dated line, and the link once that page is read.
- Kurdish names of towns stand beside the Arabic ones in Kurdish letters. The census of 1962 belongs to S-50b.
- The attack on Yazidis in Iraq in August 2014 belongs to the museum of Iraq: one dated line in the words of the UN body that found it, and the link. The museum's words are “an armed group”.
- “Devil worshippers” is a slur: it stands nowhere, also not to say that it is wrong.
- **The Druze of the Golan** have a page of their own because section 1 of the frames names them. Its words on the land's status are those of S-51, taken letter by letter, and it is not finished before S-51's page of the Golan has its readers. That some hold and others refused an Israeli passport is told by numbers with their counter.
- Palestinians: when they came, by UNRWA's records; their status by the Syrian law of 1956 with its number, read in a source; Yarmouk after 2012 by UNRWA's counts; a paper of the United Nations is cited only when it has come.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an own account comes from a party or a force that took part in the war: write a row for `museum` into `docs/work-orders/QUESTIONS.md`, with the number of the entry if the check prints one and never a name, and leave the source;
- two own accounts of one community contradict each other on a fact that can be counted.

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/{kurds,yazidis,turkmens,circassians,palestinians-in-syria,druze-of-the-golan}.md` | 6 files, or fewer with one row each in `docs/work-orders/QUESTIONS.md`; where S-04 made the record, its id |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-30c-five.md 30` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: a law or a decree is tied to an event only by a source that ties them. |
| `for p in group/kurds group/yazidis group/turkmens group/circassians group/palestinians-in-syria group/druze-of-the-golan; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where S-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `grep -o 'Its page is not written yet' dist/person/index.html` piped to `wc -l` | as many as the fourth row prints, and the communities of the later orders; the communities stand from A to Z. This count alone proves nothing: it is also right when every page is missing |
| `grep -c "The Golan, which Israel has held since June 1967" dist/group/druze-of-the-golan/index.html` | 1 or more, when the page is published |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
