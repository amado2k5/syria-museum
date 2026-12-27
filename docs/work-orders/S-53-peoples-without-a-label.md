# S-53 · Peoples for whom the museum has no label yet

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | S-09a; S-30a; S-30b; S-30c |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | estimated: 6 to 12 peoples as records, and a page for each that has a published source of its own; the list of step 1 gives both numbers |
| Second reader | yes: the list and its sources; and two fresh readers for every page, neither the writer nor the corrector |

## Goal

A Bedouin, a Chechen or a Dom who looks for their people under “People” finds the name that they use. A people that has spoken in print has its page; for the others the museum says honestly that the page is not written yet.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.12 and 2.18.

## Inputs

- **The frame of this order:**

1. **The row “Each community of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus below it.
   - The museum's own words: the name the community uses for itself: Alawite, Ismaili, Druze (*Muwahhidun*).
   - Left to those who use them: names given by others ("Nusayri", "Assassins").

- The closed list of labels, section 1 of the frames, has 16 communities. The data show more peoples: Bedoui Q180688, Chechens in Syria Q48944982, Greeks in Syria Q5602104, Arameans Q185461, the Dom, and the Greek-speaking people of al-Hamidiyah Q2369490. Eleven tribes of the check list stand in `out` of `schema/states.json` (S-04).
- Sources: the open study and recordings of Domari, `zenodo` in the folder `herin-northern-domari`; the open dialect corpus of Syrian Arabic in `articles/`; the sets on herders and kites; Burckhardt and Musil, `middleeuphratest00musi_0`, outsiders both. An own source is missing for each. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **The decision of 26 December 2026:** a people with a published source of its own gets a label. Schools of law and Sufi orders get none: they stand by name inside the Sunni account.
- Record class: `group`; example in the engine's `fixture/data/group/test-00.jsonl`. Files that this order writes: `ingest/selected/peoples.json`, and at the end of `ingest/order.json` its step `{ "name": "peoples", "run": "selected", "stage": "library", "list": "peoples" }`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it; `ingest/own-manifest.jsonl`; `content/en/group/<slug>.md`; `labels` and `frames` of `schema/perspectives.json`; the line of labels in section 1 of `docs/engineering/05-editorial-frames.md`.

## Steps

1. Branch `wo/S-53-peoples-without-a-label` from `main`. Write the list into `docs/work-orders/proof/S-53-peoples.md`, one row each: every people that a source of the harvest names as living in this land today, with the name that it uses for itself, the source of that name, number and counter where one exists, the page of the source, and last the answer of step 3 with its proof.
2. Make a `group` record for each by “Records by hand”: label, names, places, language, sources, and **`tie`**, the sentence of its source that says where in this land the people live, with that source in `x.s.tie`. Without `tie` or an edge to a place no page is made, and no check says so. The list of communities on `/person/` then prints “Its page is not written yet.” behind the name (S-01 wrote the sentence into the list; look that it is there).
3. For each people answer one question, with the page that proves it: **has it a published source of its own?** That is a book, an article, a site or a recording whose author, or whose named speaker, says that they belong to the people, and which speaks about it. A grammar, a word list or a book by an outsider is none, and a book by a scholar that prints the words of a speaker of the people is one, with the scholar named. The speakers of the Domari recordings count only if a text of theirs speaks about their people and is printed with its translation. Before you open a page of a holder, a state, a body, a community or a scholar on its own host, read the host's `robots.txt` in one command, look at the answer, and fetch the page in a later command: “A text and its citations” of this folder's README says which host is only linked.
4. The second reader checks the list and each answer. Repair.
5. **For each people with yes:** add `The <people> community's own account` to `labels` of `schema/perspectives.json`, and the people's name to the line `The <name> community's own account` in section 1 of `docs/engineering/05-editorial-frames.md`, in the same pull request, so that both lists are one. Write the frame (kind D, own account first, then the academic view) and the page, as S-30a says: 400 to 700 words, five citations. Then `node .engine/bin/museum.ts check frames`: it must pass.
6. Two fresh readers for each page, one after the other; the lines into `content/reviews/pages.json`; build, `addresses:lock`.
7. **For each people with no,** the record and the sentence stay; no row of `frames`, no label and no text is written for it. Ask `ground-work` once for a source of their own, with the list.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A tribe is no state and no rank. A tribe gets a record only when a source beyond a list of names tells of it.
- “Nawar” and “Gypsy” are names given by others.
- One line of a record says where the people live and which language they speak. No origin, no rank, no word of a traveller.
- Nobody is put into a people by their name or their place of birth.
- What a tribe did in the war since 2011 is not on its page.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a group says of itself that it is no people but a branch of another: write both statements and ask;
- Aramean, Assyrian and Syriac bodies each ask for a page of their own: S-30b's page stands, and the question goes to the founder.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-53-peoples.md 6` | 0 open: each has its answer, yes or no, with the page that proves it |
| `grep -c '"id": *"group/' ingest/selected/peoples.json` | the number of rows of that table |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass; no page of this order is unread |
| `for s in <the slugs of this order>; do if ! test -f dist/group/$s/index.html; then echo $s; fi; done`, after the build, with the peoples whose answer is yes | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`; the build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | nothing is outside |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-53-five.md 5 <the texts of this order>` | 0 open, 5 rows for each page: one for each test of “A framed page”, step 13. Test 5: a Domari speaker who is known only through a linguist's recording is given as “recorded by” that linguist, with the place and the year. If no people has a source of its own, the file has one row that says so |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table; the labels that were added; the peoples that wait for a source of their own.
