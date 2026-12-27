# Two Stones: decisions

The decisions of the museum of Syria, each with what was decided, why, and how to reverse it. The shared engine's
decisions (E1 and following) are in `docs/decisions.md` of `amado2k5/museum-engine`. Phase B adds its own decisions
below these, with the next number.

The decisions below are of 26 December 2026, unless one names another day.

## D1 · The idea: Two Stones

**Decided.** A wall in ablaq: courses of pale limestone and dark basalt. The light course tells; the dark course
shows the evidence. The header says The wall, Places, Alphabets, Crafts, People. The move words are Tell, Show.

**Why.** The walls of Damascus, Homs and Hama are built in courses of pale limestone and dark basalt. The museum
uses the two stones for two kinds of speech: the light course tells, the dark course shows the evidence. Egypt's
museum is entered through a timeline and a room, and Morocco's through its own; a third museum of the same build
would be one site in another colour.

**To reverse.** The idea cannot be changed without a new concept, journeys and architecture. Change `01-concept.md`
first.

## D2 · One page for each thing

**Decided.** The classes that stand at this museum's own addresses: `period` at `/course/<slug>/`; `story` at
`/gate/<slug>/`; `topic:script` at `/script/<slug>/`. The class address answers with a permanent redirect. Every
other class keeps `/<class>/<slug>/`.

**Why.** Engine decision E16. Two pages for one age or one land would drift apart, and links from sister museums use
the class address.

**To reverse.** Remove the class from `standsFor` in `site/museum.ts` and from `site/design.json`; the engine then
writes the redirects the other way.

## D3 · Words and addresses that are this museum's own

**Decided.** Lists by name stand under `/az/`, the page that ties two records is `/pair/`, and the field in the
header says "Name a place". The caption that says where a thing is kept: "Shown at <holder>, <city>", "Stored at
<holder>, <city>", "At <holder>, <city>". After the comparison the header word "Ages" became "The wall", and the
field became "Name a place", because another museum had "Find a place". After the check against Egypt and Morocco
the pairs are **gates** in the wall, at `/gate/<slug>/`: Morocco's museum has doors.

**Why.** The eight museums were compared pair by pair (`09-eight-designs-compared.md` in the engine). A word that
two museums share makes them one site.

**To reverse.** Change the word in `03-information-architecture.md` and in `site/design.json`, and add a row to the
redirect table for an address that was published.

## D4 · Typefaces

**Decided.** Reading: Cardo. Interface: Work Sans. Arabic script: IBM Plex Sans Arabic, Aref Ruqaa. The reading face
sets every name.

**Why.** Cardo was drawn for classicists and epigraphers. Work Sans sets the evidence, so that a visitor sees at
once which course speaks. Two Arabic faces follow the two stones. The choice rests on measured coverage
(`docs/engineering/notes/font-lab.md` in the engine), and no sister uses these faces in these roles.

**To reverse.** Change the face in `site/design.json`, run the lab's script for it, and let `check fonts` read the
built pages.

## D5 · Colour

**Decided.** Light ground `#DFDCD4`, dark ground `#574A3F`; links `#1D6746` and `#74CFA4`. After the comparison the
limestone was made greyer (`#DFDCD4`), away from Indonesia, Yemen and Turkey. Gold on basalt has its own lighter value,
and so has a visited link. On 27 December 2026 the two dark grounds were set apart: D14.

**Why.** Each colour is measured on the surface it stands on and meets WCAG 2.2 AA; the table is in
`04-design-system.md`. The colours are those of materials of this land, named in the concept.

**To reverse.** Change the value in `site/design.json`; the contrast check and the comparison with the sisters must
pass again.

## D6 · Motion

**Decided.** The museum has one movement: the courses of the other kind fold away (240 ms). Nothing else moves, and
with reduced motion nothing moves.

**Why.** A movement here says how the museum is travelled. More movement would be decoration, and would cost
visitors on slow devices.

**To reverse.** Remove the movement from `site/design.json`; every page already works without it.

## D7 · The quiet page

**Decided.** Only a page of painful history is quiet (the kinds A, B and C of the frames). The page of a people or a
faith is not: it has the green, the pair of Tell and Show, and the way on to the next pair. The courses lose the
green and the gold. Links are text of the page's colour with a line under it. The switch does not act: every course
stands. The accounts stand one above the other at every width, in light courses of equal type, each followed by its
dark course of sources. The way back leads to the town or the age that the visitor came from. What the sources agree
on comes first, then the accounts in the order of the frames.

**Why.** Painful history is not a place for the museum's ornament. The order with the agreed facts first is the
editorial method's (section 4).

**To reverse.** Not to be reversed without the founder.

## D8 · Names of armed parties

**Decided.** The group that led the offensive of 2024 is never named. Where the engine gives an office without a name
(its decision E25), the page writes the office and the date. "The government of Bashar al-Assad", "armed opposition
groups" and "Kurdish-led forces in the north-east" are the museum's words. The movement that led the uprising at Hama
in 1982 is "an Islamist movement" and is not named. The founder decided both on 26 December 2026.

**Why.** islam.museum's hard block, and the naming test of the editorial method (section 6). The founder decided the
open names on 26 December 2026; `05-editorial-frames.md` records each one.

**To reverse.** A decision of the founder; then one line in `05-editorial-frames.md`.

## D9 · Plain words in titles

**Decided.** The age from 634 to 750 is "The coming of Muslim rule and the Umayyad caliphate at Damascus". For Hama
the frames say "after armed men took parts of the city". Nothing on a page depends on the day of the build: the home
page shows three pairs "chosen for this edition".

**Why.** The editorial method (section 5) leaves words that carry a judgment to those who use them, also in the
title of an age or of a page.

**To reverse.** Not to be reversed; a title may change to another plain wording.

## D10 · Pictures of human remains

**Decided.** A picture of human remains stands behind a notice with a blurred preview, as the engine provides, and
is never a preview card.

**Why.** The founder's rule for all museums.

**To reverse.** Not to be reversed without the founder.

## D11 · What the review of 26 December 2026 changed

**Decided.** The page of a people or a faith is not a quiet page. The wall of time begins with its oldest course,
and all courses have the same height, because a stack of unequal bands is Turkey's section. Two columns begin at 768
px of width on a screen at least 480 px high. The accounts on a quiet page stand one above the other. The fine
double line went, because it is Pakistan's; the joint of the masonry is one line of 2 px. Cuneiform and Hebrew have
faces.

**Why.** Two readers with no stake read the eight designs, and the lead ruled on each finding. The changes that
touch what two museums shared are in `09-eight-designs-compared.md` in the engine.

**To reverse.** Each point is reversed like the decision it belongs to. A change that parted two museums needs the
comparison to pass again.

## D12 · Grounds that are this museum's own

**Decided.** The limestone ground is `#DFDCD4`. It was `#E9E4D8`, which stood near the papyrus ground of Egypt's
museum and the ground of Morocco's.

**Why.** The check of the designs against each other (`fingerprint`) now measures grounds and second grounds of the
eight museums and of Egypt and Morocco with one measure (CIEDE2000), and no two of the same role may stand nearer
than 3.5. The values that stood nearer were moved, each inside its own material. Every colour on them still meets
AA.

**To reverse.** Change `ground` in `site/design.json`, run the contrast check, and run the fingerprint check in the
engine against the other seven.

## D13 · The label of an own account names the community

**Decided.** The label is "The Kurdish community's own account", and so for every community. Two communities in one
label take the plural: "The Greek Orthodox and Melkite communities' own account". It was "The Kurdish community's own account".

**Why.** "Kurdish's" is no good English, as two readers wrote on 27 December 2026. Turkey, Iraq and Indonesia already
write it this way, and the form of the engine, `{0}'s own account`, allows it.

**To reverse.** Change the labels in `schema/perspectives.json`, in the texts, in `05-editorial-frames.md` and in the
work orders, all at once.

## D14 · Two stones at night too

**Decided.** In the dark theme the telling stands on warm limestone in shade (`ground`, `#574A3F`) and the evidence on
basalt that is nearly black (`ground2`, `#141618`). Their contrast is 2.12 to 1; before it was 1.24 to 1 (`#212325` and
`#303336`). The colours of text, line, focus and gold follow; the link stays `#74CFA4`.

**Why.** A fresh reader found on 27 December 2026 that the two stones nearly became one at night. The paler stone was
also the one that shows, against the sentence "A light course tells". The limestone can be no lighter: the green of the
links needs 4.5 to 1 on it, and has 4.56.

**What it asks of others.** The engine holds a copy of `site/design.json` and compares the museums with it. The copy
changes with it, and the museum moves to the release that has it. `background` in `site/map-styles.json` still has the
former dark ground: the file is final by decision E30 of the engine, so the lead changes it and its copy together,
before the land is drawn.

**To reverse.** Change the values in `site/design.json`, run `node tools/tokens.mjs`, and let the contrast check and the
comparison with the sisters pass again.

## D15 · An emblem, a letter-box, and two ways to take part

**Decided.** On 27 December 2026 the founder asked for an emblem of the museum's own, an address for letters, a page
for volunteers and a page of the ways to give. The emblem stands in the header, the menu, the footer, the browser tab,
the preview card, and large on About, Volunteer and Donate. Volunteer, Shop and Donate stand in a dark course on top of
the header, in the menu "Parts" on a phone, and in the footer. The address is `syria@islam.museum`. `/about/` now has a
link in the footer.

**Why.** The five header words name parts of the museum, and these three ways do not. A course of their own keeps
the two apart, and the header words that the museums are compared by stay as they are. The Volunteer page is laid in
pairs: what is wanted is told, and the count that proves it is shown. It sends nobody to a place, because a visit or a
photograph can be dangerous in Syria. The ways to give and the address stand outside the pairs, because "Tell" would
fold them away.

**To reverse.** Take `HELP` and the emblem out of `site/templates/shell.ts`, and the calls of `volunteerPage` and
`donatePage` out of `site/museum.ts`. The two addresses were published, so give each a row in the redirect table that
leads to `/about/`, and write `site/addresses.lock` anew. The former sign and icons are in git, at the commit before.

## D16 · The base lists (order S-01)

**Decided.** On 27 December 2026 the museum got its sixteen ages, 21 holders and the sources of the order, letter by letter as
the order prints them. Three source ids took the form of the engine's contract (`source/met`, `source/cleveland`,
`source/princeton`), and `former.json` leads the old addresses on. No person and no event is left out by a word of a
description. A community without a page ends with “Its page is not written yet.” in the lists (`site/templates/lists.ts`).

**Where the order could not be followed.** The order was written before later sources came. Two rows would fail the check
`closed` and are not there: `source/pleiades` and the closed host `un.org` (`docs/work-orders/QUESTIONS.md`). The museum
so has 75 sources. The new names need “ü”, so the typefaces were cut anew (`museum fonts:subset`).

**The museum's own manifest.** `ingest/own-manifest.jsonl` has 12 files of the first records. Fourteen other files of that
folder have no line, because no source of `schema/sources.json` rests on them: `arabnews.html`, `duraya.html`,
`duraya.html.txt`, `idea-home.html`, `idea-search-synagogue.html`, `libna.html`, `libna.html.txt`, `media.html`,
`media.html.txt`, `national.html`, `r.txt`, `tna.html`, `tna.html.txt`, `wipo-sy.html`.

**To reverse.** Take the rows out of the files of `schema/`, run the import again, and lead the three addresses back in
`former.json`.

## D17 · The dark map stands on the ground of the page

**Decided** by the lead, Claude Opus 5.6, on 27 December 2026: the dark `background` of `site/map-styles.json` is the ground of the page, `#574A3F`,
and the other dark colours of the land were chosen again for it. The land is limestone in shade, a little darker than the page; the water stays a deep
grey-green; rivers, canals and the coast are lighter than both. The light theme is unchanged.

**Why.** Decision D14 made the dark ground warm, and the file still faded into the former one, `#212325`. With the ground alone changed the land would be a
nearly black patch on a brown page. A place has at least 3.1 to 1 against every layer, a name in `ink` at least 5.0 to 1, and the check
`map-styles` of the engine passes.

**To reverse.** Take the dark theme of `site/map-styles.json` from the commit before, with D14: the two belong together.

## D18 · No record rests on a source that is a link only

**Decided.** On 27 December 2026 the row of the Princeton University Art Museum in `schema/holders.json` rests on
`source/wikidata`: its number, address and town were read there for order S-01. The engine's next version refuses a record
that rests on `source/princeton`, which is a link only. The source stays, for the citations.

**Why the holder stays.** The importer of order S-05 asks for this id. The item Q2603905 itself is not in the harvest.

**To reverse.** Give the row another source that may be used, and run the step `base`.
