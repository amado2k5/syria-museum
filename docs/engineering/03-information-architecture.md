# Two Stones: the information architecture

26 December 2026. This document fixes every page type of syria.islam.museum, every address and the navigation. It
follows from `01-concept.md`, which is the law, from `05-editorial-frames.md` and from `02-journeys.md`. The names
of functions are those of `site/kit/` in `amado2k5/museum-engine`. A builder can make every page from this document;
how the pages look is in `04-design-system.md`.

Words used here:

- **Light course:** a full-width course that tells. Its visible label is "Told".
- **Dark course:** a full-width course that shows. Its visible label is "Shown".
- **Joint line:** the line above the title that names the place and the age of the page.
- **Last pair:** the two gates "By place" and "By age" that end every page except a quiet page.

## 1. The tree of addresses

**One page per thing.** Some records have their page inside a structure of this museum. Such a record has one page,
at the museum's own address. Its class address answers with a permanent redirect to that page, with the same slug,
so a link from a sister museum or from the registry still works.

| Own address | Stands for | The class address that redirects to it |
|---|---|---|
| `/course/<slug>/`, an age | the class `period` | `/period/<slug>/` |
| `/gate/<slug>/`, a story or exhibit | the class `story` | `/story/<slug>/` |
| `/script/<slug>/`, an alphabet | topics of the kind `script` | `/topic/<slug>/` |

Every other class keeps its page at `/<class>/<slug>/`. A topic of any other kind, a craft among them, keeps
`/topic/<slug>/`. The class `media` has no page.

```
/                                   the two gates (home)

/course/                            The wall: the ages, the oldest first
/course/<slug>/                     one age: the north and the south, then the coast, the Orontes, the east
/course/<slug>/<land>/              everything of one land in one age; further pages at <n>/
/place/                             Places: find a place, or go down from the five lands
/script/                            Alphabets: the rail, and every writing system
/script/<slug>/                     one alphabet
/topic/                             Crafts, then the other subjects
/person/                            People: persons and communities
/gate/                              Gates: every story and exhibit
/gate/<slug>/                       one gate, always a pair

/period/<slug>/                     redirects to /course/<slug>/
/story/<slug>/                      redirects to /gate/<slug>/
/topic/<slug>/                      a craft or a subject; for a script, redirects to /script/<slug>/
/area/<slug>/                       a land: north, south, coast, orontes, east
/place/<slug>/                      a governorate, a district, a city, a town, a village, an ancient place
/object/<slug>/                     an object beside the place it comes from
/person/<slug>/                     a person
/state/<slug>/                      a state or dynasty
/monument/<slug>/                   a monument or site
/event/<slug>/                      an event
/work/<slug>/                       a work
/group/<slug>/                      a people, a community, an institution
/route/<slug>/                      a road or crossing
/holder/<slug>/                     a museum or library, and what it holds from this land
/source/<slug>/                     a source
/<class>/<slug>/<connection>/       the full list of a long group of connections; further pages at <n>/

/az/                                Lists A to Z: one list for each class
/az/<class>/                        one class, with the alphabet rail
/az/<class>/<letter>/               one letter; further pages at <n>/
/az/<class>/kind/<kind>/            one kind of record; further pages at <n>/
/search/                            the search
/map/                               the map
/pair/                              how two records are tied (the graph)

/about/                             This museum
/about/volunteer/                   Volunteer
/about/donate/                      Donate
/about/method/                      How this museum knows
/about/sources/                     Sources and licences
/about/data/                        Open data
/about/api/                         Open API, and MCP for AI
/about/cite/                        Naming a page as a source
/about/access/                      Ways to read
/about/privacy/                     Nothing is collected
/about/colophon/                    Colophon

/404.html                           the page for a wrong address
/sitemap.xml  /sitemaps/pages-<nn>.xml  /robots.txt  /llms.txt
/data/index.json                    the open data, with one file for each class beside it
```

- **The bare addresses.** `/period/` redirects to `/course/`, and `/story/` to `/gate/`. The other bare class
  addresses that have no page (`/object/`, `/state/`, `/monument/`, `/event/`, `/work/`, `/group/`, `/route/`,
  `/holder/`, `/source/`) redirect to the list of their class. `/area/` redirects to `/place/`, where the five lands
  stand.
- **`classIndex`** in `site/museum.ts` is: `period` to `/course/`, `story` to `/gate/`, `area` to `/place/`, and
  every other class to `/az/<class>/`.
- **Inside the museum** every link goes straight to the final address. A redirect is only for links from outside.
- **A record below the floor** has no page. Its address leads to its row in the A to Z list.
- **A framed page that no second reader has read** is not published. Its address shows nothing at all until then: it
  answers as a wrong address does (2.18, 2.25).

## 2. The page types

### 2.0 Overview

| No. | Page type | Address | Main source of data | Card with picture | Family |
|---|---|---|---|---|---|
| 1 | The two gates | `/` | `rowOf`, `figure` | no | `home` |
| 2 | The wall | `/course/` | `chapterView` | no | `ages` |
| 3 | An age | `/course/<slug>/` | `chapterView`, `crossingView` | yes | `course` |
| 4 | A land in an age | `/course/<slug>/<land>/` | `crossingView`, `listView` | no | `course-land` |
| 5 | Places | `/place/` | `areaView` | no | `places` |
| 6 | A land | `/area/<slug>/` | `areaView` | yes | `land` |
| 7 | A place | `/place/<slug>/` | `recordView`, `nearOf` | yes | `place` |
| 8 | Alphabets | `/script/` | `listView` | no | `alphabets` |
| 9 | An alphabet | `/script/<slug>/` | `recordView` | yes | `alphabet` |
| 10 | Crafts | `/topic/` | `listView` | no | `crafts` |
| 11 | A craft or subject | `/topic/<slug>/` | `recordView` | yes | `topic` |
| 12 | People | `/person/` | `listView`, `azView` | no | `people` |
| 13 | Gates | `/gate/` | `listView` | no | `gates` |
| 14 | A gate | `/gate/<slug>/` | `store.stories`, `figure` | yes | `gate` |
| 15 | An object | `/object/<slug>/` | `recordView` | yes | `object` |
| 16 | A record in courses | seven classes | `recordView` | yes | `record` |
| 17 | A holder | `/holder/<slug>/` | `recordView`, `connections` | yes | `holder` |
| 18 | A source | `/source/<slug>/` | `recordView` | no | `source` |
| 19 | A quiet page | any record address | `recordView` | never | `quiet` |
| 20 | A long connection | `/<class>/<slug>/<connection>/` | `connections`, `listView` | no | `connection` |
| 21 | Search | `/search/` | the search files | no | `search` |
| 22 | The map | `/map/` | `areaView` | no | `map` |
| 23 | A pair | `/pair/` | the graph service | no | `pair` |
| 24 | Lists A to Z | `/az/`, `/az/<class>/` | `azView` | no | `az` |
| 25 | One letter or one kind | `/az/<class>/<letter>/` and `kind/` | `azView`, `listView` | no | `letter` |
| 26 | About the museum | `/about/…` | `sourceRows`, `holdings` | no | `about` |
| 27 | A wrong address | `/404.html` | none | no | none |

"Yes" means: the record's own card, when `recordView` gives one and the record has no caution flag. "No" means the
museum's own card, `/share.jpg`.

### 2.1 Rules that hold on every page

They are written once here and not repeated below.

**The frame of a page.** In order: the skip link, the header, `<main>`, the footer. `head()` writes the head.

**The switch.** The switch is three radio buttons in the header. "Both" is chosen when a page opens, unless the
visitor's device has kept another choice. The styles act on the checked button. In **Tell**, the dark courses are
folded away, but one picture, with its caption and credit, stays between each two light courses. In **Show**, the
light courses are folded away. These parts are never folded, in any state: the joint line, the title block, the source
list, the line "How to cite this page" and the last pair. So a note number always leads to a row that can be seen.

**The rule for making pairs.** An account is cut at its headings. Each part of it is one light course. The dark
course under it holds, in this order: the next picture of the record that has not been used; then a line "This
stands on", with the names and numbers of the sources that the part cites, each a link to its row. A part with no
picture has a dark course with the sources only.

**The source list.** It is the last dark course before the last pair. `sourceLine()` writes its rows. The heading is
"Sources". Under it stands "How to cite this page".

**The last pair.** Two gates side by side.

| Gate | Leads to, the first that exists |
|---|---|
| By place | the place of the page; else its land; else `/place/` |
| By age | the age of the page, at its land when it has one; else the age; else `/course/` |

On the page of a place, "By place" leads to the unit that holds it, and on the page of an age, "By age" leads to
`/course/`. Under the pair stands one small line, "Beside it in the list", with the record before and after, when
`recordView` gives `way`.

**The way back.** From every page a visitor can go back to the town or the age that they came from. "By place" and "By
age" do this where a page has one place and one age. A page that several towns or ages lead to, such as the page of a
community, has the line "Back to" above the last pair, with each of these towns and ages as a link. A long line ends
with "See all <n>". The build reads them from the ties between the records, so no script is needed. On a quiet page
the way back stands in place of the last pair (2.18).

**The title pattern** is `<title> · Two Stones`, made by `head()`. The home page has "Two Stones" alone. Each type
below gives only its `<title>`.

**The description** of a record page is `description` of `recordView`. Other pages say below where theirs comes
from.

**Pictures.** `figure()` writes every picture, always with the record passed as `of`. So a prophet or a Companion is
never shown, and the notice stands in the picture's place. Human remains stand behind a notice and a blurred
preview. A small picture in a list comes from `thumb()` alone, which gives none for a hidden or veiled picture. No
photograph of the dead, the wounded or the detained enters the records at all.

**The preview card.** `card` is passed to `head()` only when the record is not under a frame and has none of the
flags `human-remains`, `prophet-depiction`, `no-depiction`, `image-withheld`, `contested`. When it is not passed,
`image` is also taken out of `jsonLd`.

**Without scripts.** Every page is whole. The notes below name only what differs.

**Parts that a script fills.** Only three pages have them: search, the map and the pair page. All other pages are
the same with and without scripts, except the theme switch and the memory of the switch Tell / Show / Both.

**The tension card** stands on any page, ordinary or quiet, where one fact is read in two ways: on the page of
Zenobia, for example. It gives the question, what is agreed, what is open, and the labelled readings with their
sources, each of the same size. No reading is marked as right. Its place is after the account.

**An empty part** is left out with its heading. Where a visitor would look for it, one sentence stands in its place.
The sentences are given below.

### 2.2 The two gates: the home page

- **Address:** `/`. **For:** the two ways in.
- **Blocks:**
  1. The title "Two Stones" and the line "The history of Syria, told and shown."
  2. Two gates side by side. **By place** leads to `/place/`. **By age** leads to `/course/`. Each has one sentence.
  3. The field **Name a place**, a form that opens `/search/`, with the button "Find". The script puts
     `#q=<words>&in=place` behind the address.
  4. One sentence on the switch: "A light course tells. The dark course under it shows what the telling stands on."
  5. Three pairs. Each is one object with its figure, and beside it the place it comes from with one sentence.
  6. Two lines of links: to the gates, `/gate/`, and to the map, `/map/`.
  7. One dark course, "What this museum holds": the number of records, places and objects, read from the data.
  8. The last pair. On this page only, its two gates name one age and one place, those of the first of the three
     pairs, so that it does not repeat block 2.
- **Data:** the list of three pairs, `content/home-pairs.json`, each an object id. The place is read from
  `found_at`. `rowOf` and `figure` give the rest.
- **Fields needed:** `label`, `desc`, `img`, `found_at`, `chapter`.
- **Without scripts:** the same. The form opens `/search/` as in 2.22.
- **Description:** the line of block 1. **Card:** the museum's own.
- **Pictures:** an object under a frame, with a caution flag or without an open picture cannot be one of the three.
  The build stops if the list names one.

### 2.3 The wall

- **Address:** `/course/`. **For:** the whole of time on one page.
- **Blocks:**
  1. The title "The wall" and one sentence: "The wall is laid as a wall is built. The first course is the oldest."
  2. A link "Go to the newest course", which leads to the last course on the page.
  3. The courses, the oldest first, as an ordered list. **Every course has the same height,** however long its age and
     however much the museum holds of it. Each has the name of the age and its years, and one short sentence. It is
     divided into five stones of equal size in a fixed order: the north, the south, the coast, the Orontes, the east.
     Each stone has the name of its land and the number of its records. It leads to that land's part of the age,
     `/course/<age>/#<land>`.
  4. The last pair. "By age" leads to the first course.
- **The switch** leaves the wall whole: no course and no stone is folded here.
- **Data:** `store.chapters`; `chapterYears` for the years; `chapterView` (`areas`) for the numbers.
- **Fields needed:** the period's `label`, `start`, `end`, `desc`; `area`, `chapter` of the records.
- **On a phone** the five stones still stand in one row, each at least 44 px high.
- **An empty age:** "This museum holds little of this age yet." The course stays in the wall.
- **Title:** "The wall". **Description:** from the museum's strings file. **Card:** the museum's own.

### 2.4 An age: one course of the wall

- **Address:** `/course/<slug>/`. It stands for the record `period/<slug>`; `/period/<slug>/` redirects to it.
- **For:** one age, with the north and the south side by side. This is the museum's main structure page.
- **Blocks:**
  1. The joint line: "Age: <this age>. Lands: the north, the south, the coast, the Orontes, the east", each land a
     link to its part of the page.
  2. The title, the name line, the years, and one or two sentences.
  3. A light course that tells the age as a whole, and its dark course: the dates of the age with their sources, and
     the states that ruled in it.
  4. **The north and the south,** two columns. In each: Light, the part of the account on that land. Dark, a lead
     figure and the best-known records of the land in this age, in groups by class, with the link "All of the north
     in this age".
  5. **The coast and its mountains.** A light course and its dark course.
  6. **The Orontes, with Homs and Hama.** The same.
  7. **The east:** the steppe with Palmyra, the Euphrates and the Jazira. The same.
  8. **Beyond the border,** where the account has such a part: the neighbouring lands named and linked. A shared
     subject leads to its home museum if that museum is live.
  9. **Gates of this age:** the stories that name this period.
  10. **The courses beside it:** "Lies on: <the earlier age>" and "Carries: <the later age>".
  11. The source list, "How to cite this page", and the last pair.
- **Data:** `chapterView` for the age, its record, `earlier` and `later`; `crossingView` once for each of the five
  lands; `connections` for the states. The account is `content/en/period/<slug>.md`, with one heading for each land in
  the fixed order. The page prints it whole, before the bands of the lands.
- **Fields needed:** the period's `label`, `names`, `start`, `end`, `desc`, `src`; the account; `area`, `chapter`,
  `imp` of the records.
- **Below 768 px, and on a phone held sideways:** the bands alternate: the north told, the north shown, the south
  told, the south shown.
- **An empty land:** "This museum knows little of the coast in this age." The name of the land changes with the
  part. The part is never left out.
- **Title:** the name of the age. **Card:** the record's, when it has one.
- **An age that holds a framed subject** stays an ordinary page. It gives the subject one sentence with its source
  and a link to the quiet page.

### 2.5 A land in an age

- **Address:** `/course/<slug>/<land>/`. **For:** every record of one land in one age.
- **Blocks:** the joint line, "Age: <age>. Land: <land>"; the title and the number of records; one group for each
  class, each a list of rows; the page numbers; a line of five links to the same age in the other lands; the last
  pair.
- **Data:** `crossingView` for the groups, `listView` for the pages of the list, `rowOf` for each row.
- **Fields needed:** `area`, `chapter`, and the fields of a row.
- **Tell and Show:** each row is a small pair. Light: the name and one sentence. Dark: kind, date, holder and
  number.
- **Empty:** "This museum has no record of the north in this age yet.", with the name of the land.
- **Title:** "<The land> in the age: <age>". **Description:** the number and the land, from a pattern in the strings
  file.

### 2.6 Places

- **Address:** `/place/`. **For:** finding a place by typing, or by going down from the land.
- **Blocks:**
  1. The title "Places" and the field **Name a place**.
  2. Two gates: "By land", which leads to block 3, and "By name, A to Z", which leads to `/az/place/`.
  3. The five lands in words. Each is a pair. Light: one sentence on the land. Dark: its governorates as links, and
     the number of its places.
  4. The drawing of the country with the five lands, the note on the Golan, and the link to `/map/`.
  5. The last pair.
- **Data:** `store.areas`; `areaView` for `units` and totals.
- **Fields needed:** the areas and their units (`schema/areas.json`, `schema/admin.json`).
- **Title:** "Places". **Description:** from the strings file.

### 2.7 A land

- **Address:** `/area/<slug>/`. The page labels the class "land". **For:** one of the five lands through all ages.
- **Blocks:** the joint line; the title and the name line; a light course from the account and its dark course; the
  governorates and districts of the land; "This land in each course", the ages from oldest to newest with the number
  of records, each a link to `/course/<age>/<land>/`; the best-known records by class; the other four lands; the
  source list; the last pair.
- **Data:** `areaView`; `recordView` inside it.
- **Fields needed:** the area's `label`, `desc`, `names`, `src`; the account; `units`.
- **Empty:** "This museum has no account of this land yet." The lists stay.
- **Title:** the name of the land. **Card:** the record's, when it has one.
- **The south** holds the Golan. Its map carries the note, and its text uses the frame's words.

### 2.8 A place

- **Address:** `/place/<slug>/`. **For:** a governorate, district, city, town, village or ancient place, told and
  shown.
- **Blocks:**
  1. The joint line: "Place: <district>, <governorate>, <land>. Ages: <n>", each a link.
  2. The title, the name line, the kind, and one or two sentences.
  3. **Two gates:** "What is told", to block 4, and "What was found", to block 7.
  4. **What is told.** The account in light courses, each with its dark course.
  5. **Its names.** Light: one sentence on the name where a source explains it. Dark: every form of the name, with
     its script, its reading, who used it and its source.
  6. **What stands, and what is lost.** Light: one sentence for each building. Dark: the monuments of the place,
     with "lost" beside those of the kind `lost-building`.
  7. **What was found.** The objects with `found_at` this place that are kept in Syria, or whose keeper no source
     names.
  8. **Kept elsewhere.** The objects found here whose holder lies outside Syria, grouped by holder, each with its
     holder line (2.14) and the holder's number.
  9. **Who and what else.** Persons, peoples of this place, events, works and roads.
  10. **This land in each course.** One row for each age, the oldest first, with a link to `/course/<age>/<land>/`.
  11. **Where it is.** The locator drawing, the position with its doubt, the units it holds, and "Near here".
  12. **In open books,** the pages that print its name; then its identifiers and credit lines.
  13. The source list and the last pair.
- **Data:** `recordView` with `near`; `connections` for blocks 6 to 9; `nearOf`; `figure`; `name`. The template reads
  from the fact `country` of each holder whether it is in Syria, outside Syria or not known.
- **Fields needed:** `names`, `desc`, `geo`, `geop`, `within`, `found_at`, `held_by`, `located_in`, `kind`, `src`.
- **A unit of government** has its units in place of block 7, all of them, as `connections` gives them.
- **Empty:** block 4, "This museum has no account of this place yet."; block 7, "This museum knows of no object
  found here."; block 8 is left out.
- **Title:** `fullTitle`. **Card:** the record's, when it has one.
- **A place where something painful happened** stays ordinary. It gives at most two sentences with their sources and
  a link to the quiet page. The Golan itself is a quiet page.

### 2.9 Alphabets

- **Address:** `/script/`. **For:** how writing was made and carried in this land.
- **Blocks:** the title; two sentences on how the letters travelled; the alphabet rail in full, each Latin letter
  with the letter it descends from; the writing systems in the order of their age here, cuneiform and
  Hebrew among them, each a pair (Light: one
  sentence. Dark: one short text with its reading); the tension card "Who invented the alphabet"; the last pair.
- **Data:** the records of the class `topic` and kind `script`, through `listView`; the rail from
  `schema/alphabet-rail.json`.
- **Fields needed:** `label`, `desc`, `start`, one sample text with `t`, `lang`, reading, English and source.
- **The rail** is text. A Latin letter for which the source names no older letter shows "no older letter named".
- **Title:** "Alphabets". **Description:** from the strings file.

### 2.10 An alphabet

- **Address:** `/script/<slug>/`. It stands for a `topic` record of the kind `script`; its `/topic/<slug>/`
  redirects here.
- **Blocks:**
  1. The joint line: the place where it was first written, where a source says so, and its age.
  2. The title, the name line, one or two sentences.
  3. The account, in pairs.
  4. **The letters.** A table: the letter as text, its name, its sound in Latin letters, and the letter that came
     from it.
  5. **Texts in it, each beside its reading.** Dark: the text, with its language and direction marked. Light: the
     reading in Latin letters and the English. Each names its object.
  6. **Where it was written:** the places. **Who wrote in it:** the peoples and states.
  7. The older and the younger alphabet beside it, where a source ties them.
  8. The source list and the last pair.
- **Data:** `recordView`; `connections`; `name` for every string. The letters stand in
  `schema/alphabets/<slug>.json`, each with its source.
- **Fields needed:** `names`, `desc`, `start`, `rel`; the texts of the objects: script, language, reading, English,
  source.
- **A writing system that is not an alphabet,** cuneiform for example (Ebla, Mari, the Akkadian tablets of Ugarit),
  has block 4 only as far as a source lists its signs. Its home is a sister, so the page is short and carries the
  home notice.
- **Empty:** block 5, "This museum prints no text in these letters yet."
- **Title:** the name of the alphabet. **Card:** the record's, when it has one.

### 2.11 Crafts, and a craft or subject

**Crafts** stands at `/topic/`. Blocks: the title; the crafts, each a pair (Light: the craft in one sentence. Dark:
one object made by it); then "Other subjects" with the link to `/az/topic/`; the last pair. Data: `listView` over
the topics of the kinds `craft`, `art-form` and `technology`; `thumb` and `rowOf`. Empty: "The first crafts are not
laid yet." Title: "Crafts".

**A craft** stands at `/topic/<slug>/`. Blocks: the joint line; the title and name line; the account in pairs; **The
makers;** **The places;** **The objects,** each with its holder; the tools and materials where a record names them;
the source list; the last pair. Data: `recordView`, `connections`, `figure`. Fields needed: `desc`, `names`,
`made_in`, `made_of`, `example_of`, `held_by`, `src`. Empty group: left out. Title: the name of the craft. Card: the
record's.

**Any other subject** has the same page. The headings of its groups come from `connections`. A subject flagged
`no-depiction` has no picture, and one sentence says that the museum shows none.

### 2.12 People

- **Address:** `/person/`. **For:** the way to persons and to communities.
- **Blocks:** the title; two gates, "Persons" and "Communities"; the persons of the first importance, by age, each
  with one sentence; the link to `/az/person/`; the communities in the order of the alphabet, with the sentence "The
  order is that of the alphabet."; the link to `/az/group/`; the last pair.
- **Data:** `azView` for the best known; `listView` over the groups of the kinds `people`, `community` and
  `religious-community`.
- **Fields needed:** `label`, `desc`, `start`, `end`, `chapter`, `imp`, `kind`.
- **Pictures:** none stands beside a community. A person who is never shown has a row with no picture and no empty
  frame.
- **Title:** "People". **Description:** from the strings file.

### 2.13 Gates, and a gate

**Gates** stands at `/gate/`. Blocks: the title and one sentence; every gate as a row that names its two things; the
last pair. Data: `listView` over the class `story`. Empty: "No gate is open yet." Title: "Gates".

**A gate** stands at `/gate/<slug>/`. It stands for the record `story/<slug>`; `/story/<slug>/` redirects to it. It
is the museum's form of a story or an exhibit, and it is always a pair.

- **Blocks:**
  1. The joint line, the title and the one line of the story.
  2. The opening, one light course over the whole width.
  3. **The two halves,** side by side. Each half has its heading, its light course and its dark course with the
     figure, the place, the age and the records to go on to.
  4. **What the one says of the other.** The further parts of the story, each a light course with its dark course.
  5. Where a part holds labelled accounts, they stand in equal blocks under the sentence on order.
  6. The line that says who wrote the text and when.
  7. The source list and the last pair.
- **Data:** `store.stories` for the text. The first two parts of the file are the two halves. `figure`, `cites` and
  `sourceRows` give the rest. The text is passed to the search with this address.
- **Fields needed:** `title`, `line`, `kind`; for each part a title, a text, and a picture, place, period or records
  to see.
- **The build stops** when a gate has fewer than two parts or when one of the first two names no picture, place or
  record.
- **Below 768 px, and on a phone held sideways:** the first thing told, the first thing shown, the second told, the
  second shown.
- **Title:** the title of the story. **Description:** its one line. **Card:** the story's, by `cardOf`.

### 2.14 An object

- **Address:** `/object/<slug>/`. **For:** the object, brought home as half of a pair.
- **Blocks:**
  1. The joint line: the place where it was found, and its age.
  2. The title, the kind, the date, the holder line and the holder's number. **The holder line** is "Shown at
     <holder>, <city>" for a thing on display and "Stored at <holder>, <city>" for one that is not, where the holder
     says which. Where the holder does not say, it is "At <holder>, <city>".
  3. **Two halves side by side.** The object: its figure, one or two sentences, material and size. The place it
     comes from: its name, one sentence, the locator drawing, and what else was found there.
  4. **What is written on it,** for an object with a text. Dark: the text in its script. Light: the reading in Latin
     letters and the English.
  5. The account, in pairs.
  6. **How it came to its keeper.** The provenance in the holder's words, under the label "Holder's statement", each
     step with its date and source.
  7. Its further connections; the pages of open books; its identifiers.
  8. The source list and the last pair.
- **Data:** `recordView` for `kept`, `dates`, `facts`, `pictures`, `groups`; `connections` of the find-place for
  what else was found; `figure`; `credit`.
- **Fields needed:** `found_at`, `made_in`, `held_by`, `made_of`, `facts` with the number and the provenance,
  `start`, `img`, the text fields of 2.10.
- **No find-place:** the second half says "The holder names no place where it was found." It then gives the land, or
  the place where it was made, if a source does.
- **An icon or a wall painting that shows a prophet or a Companion:** `figure()` puts the notice in the picture's
  place: "The museum does not show pictures of prophets or of the Companions. The object is described here, and its
  holder shows it." The text stays whole.
- **An object that is or shows human remains:** the text stands first. A picture appears only after a review, behind
  the notice. The page has no card with a picture.
- **Title:** `fullTitle`, which adds the holder and the number where names repeat.

### 2.15 A record in courses: seven classes

Persons, states, monuments, events, works, groups and roads share one page. **Addresses:** `/person/`, `/state/`,
`/monument/`, `/event/`, `/work/`, `/group/` and `/route/`, each with `<slug>/`.

- **Blocks:**
  1. The joint line.
  2. The title, the name line, the kind and the dates, one or two sentences. For a thing from elsewhere, the line
     that ties it to Syria.
  3. The home notice, for a record that another museum owns.
  4. The first dark course: the lead figure, and the facts with their sources.
  5. The account, in pairs.
  6. The groups of connections. Light: one sentence for each record. Dark: kind, date and holder. A group that is
     longer than the page shows ends with "See all <n>".
  7. The pages of open books; the identifiers; the credit lines.
  8. The source list and the last pair.
- **Data:** `recordView`, `connections`, `figure`, `name`, `hijri`, `cites`, `honorific`.
- **Fields needed:** `label`, `kind`, `src`, and as many of `names`, `desc`, `tie`, `start`, `end`, `facts`, `rel`,
  `img` as the sources give.

| Class | What differs |
|---|---|
| `person` | Born, died, offices, family. A prophet or a Companion has none. |
| `state` | Rulers in order, capitals, what it built in Syria. Most are shared subjects with a home notice. |
| `monument` | The two halves of block 4: the figure, and the locator drawing with "Near here". Says what is lost. |
| `event` | The date and place come first. An event under a frame of kind A, B or C has the quiet page. |
| `work` | Author, language, where a copy is kept. A text is quoted beside its reading. |
| `group` | A community has this page in the full look of the museum, its own account first (2.18, kind D). So has an institution, without the labelled accounts. |
| `route` | The stops in order (`stops`), each a place, from one end to the other. |

- **Empty account:** "This museum has no account of this yet. What follows is what its sources record."
- **Title:** `fullTitle`.

### 2.16 A holder, and what it holds from this land

- **Address:** `/holder/<slug>/`. **For:** a museum or library, in Syria or abroad, and what it keeps from this
  land.
- **Blocks:** the joint line, which gives the holder's city; the title and one sentence; **What it holds from this
  land:** the number, then the best-known objects, each beside the place it comes from, with the link to the full
  list; the places these objects come from; **How they came there:** what the holder states, under "Holder's
  statement"; the licence of its pictures and data; the link to the holder's own site; the source list; the last
  pair, where "By place" leads to the place most of its objects come from.
- **Data:** `recordView`; the group `i-held_by-object` of `connections`; the full list at
  `/holder/<slug>/i-held-by-object/` through `listView`, with `from` set, so that each row gives only the holder's
  number.
- **Fields needed:** `label`, the facts `city` and `country`, `page`, `held_by` and `found_at` of the objects.
- **Empty:** "This museum has no record of an object from Syria kept here."
- **Title:** `fullTitle`. **Card:** the record's, when it has one.
- **Words:** "excavated", "divided", "exported", "looted", "returned", as the sources state. The words "gift",
  "rescued" and "saved" are never the museum's own.

### 2.17 A source

- **Address:** `/source/<slug>/`. **For:** what a statement stands on.
- **Blocks:** the joint line, with the words "Source"; the title in its own language and in English; author, year,
  publisher, kind; the licence; the link to the scan or the site; the records that are about it or tied to it; the
  last pair.
- **Data:** `recordView`; `licenceOf` for the licence; `connections`.
- **Fields needed:** `label`, `kind`, `facts` (author, year, publisher, volumes), `page`.
- **Tell and Show:** the whole page is one dark course under a title block. In **Tell** it stays, because a source
  page has nothing else.
- **A source whose title or address names a listed organisation** does not exist in the records.
- **Title:** `fullTitle`. **Card:** the museum's own.

### 2.18 A quiet page

- **Address:** that of the record. Most are at `/event/<slug>/`; the Golan is at `/place/<slug>/`. **For:** a page of
  painful history, which is a subject under a frame of kind A, B or C. A subject of two kinds is quiet when one of
  them is A, B or C. The page of a community is never a quiet page.
- **Mark:** `data-tone="quiet"` on `<html>`. The list of framed records is `frames` in `schema/perspectives.json`: the
  record, its kind of frame and the labels in their order.
- **Blocks:**
  1. The header, with one sentence in the place of the switch: "On this page, telling and evidence stand together."
  2. The joint line, the title, the date, the place.
  3. The agreed core, in short numbered paragraphs. Every figure has who counted it, when, and the range.
  4. The sentence: "The order of these accounts is fixed and says nothing about their weight."
  5. The labelled perspectives, in equal blocks of the same width and type, one above the other at every width, in the
     order of the frame. Each is followed by its dark course of sources.
  6. The tension card or cards.
  7. What can be shown: a map, a document, a memorial, a building.
  8. The source list and "How to cite this page". Here stands "A second reader read this page", with the words that
     this reader is an AI model.
  9. The way back: "Back to <the town>" and "Back to <the age>", for each town and age that leads to this page. So it
     leads to where the visitor came from. None of these links leads to another quiet page.
- **What it does not have:** the gold line, the green, the folding, small pictures in lists, a card with a picture,
  and the last pair. Links are underlined text in the colour of the text.

| Kind | What differs from the blocks above |
|---|---|
| A, a painful event | After block 6: how it is remembered. |
| B, a contested land | Block 3 is the status as the UN and each side state it. The map carries the note. |
| C, the war | Block 3 has dated facts and UN figures only. It opens with sentence 7 of the frames, section 4. |

**Framed pages that are not quiet.** A page under a frame of kind D, E, F or G keeps the page type of its class and the
full look of the museum: the green, the pair of Tell and Show, and the last pair. Its account is the labelled
accounts, under the sentence of block 4.

| Kind | What its accounts are |
|---|---|
| D, a community | The community's own account stands first and "Academic consensus" below it. Then its places. |
| E, belief and history | Each account under its label. No picture of a prophet. |
| F, difference inside Islam | Sunni sources first, then the academic view, then the others. |
| G, collections and remains | What the holder states stands in the agreed core; then the academic view, the official position, the communities. Remains only in words. |

- **Data:** `recordView` for the title, dates and sources; `figure`, `cites`, `sourceLine`. The agreed core and the
  perspectives are parts of the account, `content/en/<class>/<slug>.md`, each under a label of
  `schema/perspectives.json`. The tension card is `content/tensions/<slug>.json`.
- **Fields needed:** those of the record; its line in `content/reviews/pages.json`, without which the page is not
  published.
- **A framed page that no second reader has read,** of any kind from A to G, is not published. Its address shows
  nothing at all until then: no title, no date and no sentence in its place. No link leads to it. Its name in a list
  or in a sentence is plain text.
- **At every width** the accounts stand one above the other in the same order. They are never set in columns.
- **Title:** the plain title. **Description:** the first sentence of the agreed core. **Card:** never one with a
  picture.

### 2.19 A long connection

- **Address:** `/<class>/<slug>/<connection>/`, as `connections` gives it in `url`. For an age, a gate or an
  alphabet it stands under the museum's own address.
- **Blocks:** the joint line, which leads back to the record; the title "<record>: <connection>"; the number; the
  rows; the page numbers; the last pair of the record.
- **Data:** `connections` and `listView`, with `from` and `cert`. It exists only where a group is longer than the
  page shows, so it is never empty.
- **Description:** from a pattern in the strings file.

### 2.20 Lists A to Z

- **Address:** `/az/`, `/az/<class>/`, `/az/<class>/<letter>/`, `/az/<class>/kind/<kind>/`. **For:** finding any
  record by name, without a script.
- **`/az/`:** the title "Lists A to Z"; two sentences on how the letters travelled, with the link to Alphabets; one
  row for each class that has a list, with its number; the last pair.
- **`/az/<class>/`:** the title; the alphabet rail, where each letter leads to its page and gives its number; the
  records of the first importance; the kinds, where there is more than one; the last pair.
- **A letter or a kind:** the title; the rail; the rows; the page numbers; the last pair.
- **Data:** `azView`; `listView` with 100 rows on a page, which the redirect of a record without a page counts on;
  `rowOf`, `thumb`.
- **Fields needed:** `label`, `sort`, and the fields of a row.
- **The classes:** place, object, person, group, state, monument, event, work, topic, route, holder and source. The
  five lands stand on `/place/`. Ages stand on `/course/` and gates on `/gate/`. Alphabets stand in the list of
  subjects and lead to `/script/<slug>/`.
- **Empty:** "This museum has no record of this kind yet."
- **Title:** "<Class>, A to Z"; "<Class>: <letter>, page <n>".

### 2.21 A pair

- **Address:** `/pair/`. **For:** the question "how are these two tied?", answered by the graph.
- **Blocks:** the title "A pair"; one sentence, "Name two things, and this page shows how the records tie them.";
  two fields side by side and the button "Show the tie"; the answer; "Pairs to start with", a list of links to
  gates; how many records the graph covers; the last pair.
- **Data:** the graph service, question `path`, with `from` and `to` in the address. The fields use the search files
  to turn a name into a record.
- **Without scripts:** the fields are not shown. The sentence is "This part needs a script. Every record page lists
  what it is tied to." The list of gates stays.

| State | The exact words |
|---|---|
| An answer | "<First> and <second> are tied like this:" and then the chain, each step a link and a word |
| An empty answer | "These two are not tied in this museum's records." |
| The service away | "The connections service is resting. Every record page lists what it is tied to." |

- **Title:** "A pair". **Description:** the sentence above. **Card:** the museum's own.
- **A framed record** can be named here. The answer gives its plain title and no picture.

### 2.22 Search

- **Address:** `/search/`, with `#q=<words>` and, for places only, `&in=place`.
- **Blocks:** the title "Search"; the field and the button "Find"; the line for the state; the answers, in groups:
  names, similar spellings, texts; then "Lists A to Z" with every list; the last pair.
- **Data:** the names index, the text index and the guides that the build writes; `search-keys.js` and
  `search-text.js` of the engine. The words stand in the museum's strings file under the engine's keys.
- **An answer** gives the name, the other name that matched, the kind and the district or holder. Each answer opens
  the record's one page.

- **An answer:** "<n> results for “<words>”", or "1 result for “<words>”".
- **An answer in similar names only:** "No name is written “<words>”. These names are written in a similar way".
- **An empty answer:** "Nothing found for “<words>”", then "Try another spelling or fewer letters. The lists A to Z
  below hold every record." With `in=place`: "No place found for “<words>”", then the link "Search the whole museum
  for “<words>”".
- **The service away:** "The search did not load. Every place stands in the list of places, A to Z.", with the link
  to `/az/place/`.
- **Too few letters:** "Type two letters or more."
- **Spellings that are one.** `schema/search.json` holds them for the names of this museum:
  - Arabic with and without vowel marks; the forms of alif and hamza; ta marbuta and ha; alif maqsura and ya. Ottoman
    Turkish and Kurdish letters and the Arabic letters that stand for them in older spelling.
  - Syriac and Hebrew with and without vowel signs; the final forms of Hebrew letters; Greek with and without accents
    and breathings; Armenian, small and capital.
  - Arabic names in Latin letters with and without dots, macrons and the signs for hamza and ʿayn; with and without
    "al-", also where its l is written as the letter that follows. French spellings of the Mandate beside the English
    ones, with and without accents.
  - Kurdish in Latin letters with and without its signs: ç, ê, î, ş, û. Akkadian and Ugaritic in Latin letters with and
    without theirs.

  The list grows from the names in the data. The thin slice proves it with a list of questions, each a spelling and the
  record it must find.
- **Without scripts:** "The search needs a script, and the script is off in this browser, so the word you typed was
  not looked up. The lists from A to Z below hold every record."
- **Title:** "Search". **Description:** from the strings file. **Card:** the museum's own.
- **Pictures:** none in the answers.

### 2.23 The map

- **Address:** `/map/`, with `#<land>` for one land. **For:** seeing where the places are.
- **Blocks:** the title "Map"; the note on the Golan; the drawing of the country, over which the moving map comes
  when scripts run; the choice of a land; the list of the five lands, each with its governorates; the sources of the
  map; the last pair.
- **The note on every map:** "The Golan, which Israel has held since June 1967. The UN's term is “the occupied
  Syrian Golan”." It links to the Golan's page. The note stands as text beside the map, not only inside it.
- **Data:** `areaView` for the list; one file of points for each land; the tiles of the engine. Boundaries are off
  when the page opens. Each has its source and date.
- **The moving map** is the engine's part of order E-15: `site/kit/atlas.ts` prints its element, and
  `site/scripts/atlas.js` fills it, with the colours of `site/map-styles.json` (`04-design-system.md`, section 12).
  The still map and the lists stand first, and the page is complete with them. The script lays the moving map over the
  still one only when the tiles, the index and the points are there. Nothing is asked of another host.
- **Its files.** The index is `/map/index.json`: `{ "frame", "tiles": { "light", "dark" }, "first", "files": [{
  "file", "box", "group" }], "groups", "notes", "credits" }`. A point is `[lat, lon, id, name, group, step 1 to 3,
  rank 0 to 99, name in its own script or null, its language or null]`. There is one file for each of the five lands.
  No file is above 100 KB. The files hold only records with a sure position, and none that `no_points` of
  `ingest/maps.json` names.
- **Its address** is `#<zoom>/<lat>/<lon>`. A function of the museum reads its own form, `#<land>`.
- **Lines and credit.** The picture of the land holds no border. Overlays are off at first, each with its source and
  date. The museum's sentence on borders and the full credit stand under the map and are always visible.
- **Without scripts:** the drawing and the list of lands. Nothing asks for a script.

| State | The exact words |
|---|---|
| An answer | "<n> places of <the land> are on the map." |
| An empty answer | "No place with a sure position lies in this view. The list below names them all." |
| The map away | "The moving map did not load. The drawing and the list of lands are complete without it." |

- **Title:** "Map". **Card:** the museum's own.
- **The locator** is a small drawing of the same frame with one point. It stands on every record with a position and
  needs no script. Its caption carries the same note on the Golan, on every page.

### 2.24 The pages about the museum

All are one light course after another, each with a dark course that gives the evidence: the file, the rule or the
number.

| Address | Title | What it says |
|---|---|---|
| `/about/` | This museum | What it is, how many records, the address for letters, |
| | | the emblem, and the way to the ten pages below |
| `/about/volunteer/` | Volunteer | What the museum lacks, each telling beside its count; safety; the address for letters |
| `/about/donate/` | Donate | Where the money goes, what a gift does not buy, the seven ways to give |
| `/about/method/` | How this museum knows | How this museum was made: AI agents built it under the direction of the |
| | | founder of islam.museum, and the second reader of a page is an AI model. |
| | | How a record is made, what a note number is, the labels and |
| | | their order, the rule on pictures, what the graph covers |
| `/about/sources/` | Sources and licences | Every collection of data with its licence; the text's licence; pictures |
| `/about/data/` | Open data | The files, their terms and sizes, read from `/data/index.json` |
| `/about/api/` | Open API | the records as JSON, the MCP server for AI, the questions to the graph, the terms. The engine writes the words (`site/kit/api-page.ts`); each heading keeps the id of the engine, because the footer leads to `#mcp`. Beside a telling stands the address it is about |
| `/about/cite/` | Naming a page as a source | The form of a citation, with one page as the example |
| `/about/access/` | Ways to read | The switch, the keyboard, the screen reader, what is known not to work |
| `/about/privacy/` | Nothing is collected | No cookies, no accounts; the script `/.webmcp/bridge.js` of the host; |
| | | what happens with a letter, and with a gift |
| `/about/colophon/` | Colophon | The typefaces with their licences, the engine, who built it, the source code |

- **Data:** `store.byClass` for sources; `holdings` for keepers; `licenceName`, `textLicence`, `dataTermsLine`;
  `repositoryUrl`; `derived/graph-plan.json` for the graph.
- **The method page** also gives sentence 7 of the frames: "This museum names an armed group of the modern period only
  if it became a government, an army or a legal party, or signed a published agreement with a state, and no official
  list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom."
  The way to report an error stands here.
- **Title:** as in the table. **Description:** the first sentence of the page. **Card:** the museum's own.
- **Without scripts:** the same. No part is filled by a script.
- **The address for letters** is `syria@islam.museum`, for questions, comments, concerns, outreach and volunteering.
  It stands on `/about/`, on both new pages, where an error can be reported, on the privacy page, and in the footer.
- **Volunteer.** Each light course tells what is wanted: a missing town, a craft, a reader of an old script, a
  community's own sources, a historian. The dark course shows the count that the build reads. The page asks nobody to
  travel, to enter a dangerous or closed place, or to take a photograph where it is unsafe or forbidden. It takes no
  side in the war.
- **Donate.** The seven ways to give are those of islam.museum (`https://islam.museum/en/support/`), and the money goes
  to the whole family. They stand in a dark course of their own, not in a pair, so that no state of the switch folds
  them away. The same holds for the address for letters. `tests/give.test.ts` holds each address.

### 2.25 A wrong address

- **File:** `/404.html`. **For:** a visitor whose link leads nowhere.
- **Blocks:** the title "No stone here"; "This address leads to no page of the museum."; the field **Name a place**;
  the links "Search the museum" and "Lists A to Z"; the last pair, to `/place/` and `/course/`.
- **Data:** none. The page is not listed by search engines (`index: false`). It has no family in the count of pages;
  the browser check asks for it by its own address.
- **Title:** "No stone here".

## 3. Navigation

### The header

| Order | Word | Address | On a phone |
|---|---|---|---|
| 1 | Two Stones | `/` | stays, first line |
| 2 | The wall | `/course/` | inside "Parts" |
| 3 | Places | `/place/` | inside "Parts" |
| 4 | Alphabets | `/script/` | inside "Parts" |
| 5 | Crafts | `/topic/` | inside "Parts" |
| 6 | People | `/person/` | inside "Parts" |
| 7 | Tell / Show / Both | the switch | stays, second line, full width |
| 8 | the search field | `/search/` | a link "Search", first line |

- **"Parts"** is a `<details>` element that opens the five words in a list. It works without a script. Under them stand
  Volunteer, Shop and Donate, and then the emblem with the way to "This museum".
- **The lintel** is a dark course on top of the header, from 768 px of width on a screen at least 480 px high. It holds
  Volunteer (`/about/volunteer/`), Shop (`https://shop.islam.museum/`) and Donate (`/about/donate/`). These three are
  no parts of the museum, so they do not stand among the five words. On a smaller screen they are inside "Parts".
- **The emblem** stands before the name. It is decoration there: the name is the text of the link.
- The word of the part where the visitor is carries `aria-current`: "page" on the landing page, "true" on a page
  below it. An object, a gate, a holder and a source belong to no header word, and none is marked.
- The header is not fixed. It scrolls away with the page on every screen.
- On a low, wide phone the name, "Parts", the switch and "Search" share one line.

### The move words

| Word | Where | What it does |
|---|---|---|
| Tell, Show, Both | the header | Folds the courses of the other kind, or shows all |
| Back to | above the last pair; the end of a quiet page | Leads to the towns and the ages that lead to this page |
| Change Tell / Show / Both | before the last pair | Goes back up to the switch |
| By place, By age | the home page and the last pair | Opens the place or the age of the page |
| What is told, What was found | the top of a place | Go to that part of the page |
| Lies on, Carries | an age | Go to the earlier and the later age |
| All of <the land> in this age | an age | Opens the full list |
| See all <n> | a group of connections | Opens the full list |

### Where the visitor is

The joint line says it. It names two things and not a chain of pages: the place and the age. A page with only one of
the two names that one. For a place it also names the units that hold it. It is a `<nav>` with the label "Place and
age of this page". It begins with neither the home page nor the class.

### The footer

| Word | Address |
|---|---|
| Volunteer | `/about/volunteer/` |
| Shop | `https://shop.islam.museum/` |
| Donate | `/about/donate/` |
| This museum | `/about/` |
| How this museum knows | `/about/method/` |
| Sources and licences | `/about/sources/` |
| Open data | `/about/data/` |
| Open API, MCP for AI (put in by the engine) | `/about/api/`, `/about/api/#mcp` |
| Naming a page as a source | `/about/cite/` |
| Ways to read | `/about/access/` |
| Nothing is collected | `/about/privacy/` |
| Colophon | `/about/colophon/` |
| Gates | `/gate/` |
| Map | `/map/` |
| A pair | `/pair/` |
| Lists A to Z | `/az/` |

The footer begins with the emblem, the name of the museum and the address for letters.
After these words stand the line of the licences, the theme switch, and the links to islam.museum and to the sister
museums that are live. The list of sisters comes from `family()`; no name is typed.

### Small things with a fixed place

- **The skip link** is the first thing on the page: "Skip to the first course". It leads to `<main>`.
- **The theme switch** is in the footer. Its words are "Basalt page" for the dark theme and "Limestone page" for the
  light one. Without scripts it is not shown, and the page follows the device.
- **A language switch** will stand in the header after the search. English is the only language now, so nothing
  stands there and no space is kept.
- **Links to sister museums** stand only in the footer and in the home notice of a shared subject, and only for a
  sister that is live.

## 4. Names and titles

**The name line** stands under the title. The title is the English name. The line gives, in this order: Arabic; then
the other living scripts and languages of the country, in the order of the alphabet by their English names; then the
ancient names, the oldest first. Each is set once, marked with its language and direction, and isolated by `name()`.
A reading in Latin letters follows each name when a source gives one. The line holds the names of `forms`; every
other form stands in "Its names".

- **After the name line, a name is written in English only.** Another script comes back only as evidence, in a dark
  course, beside its reading.
- **Faces.** The reading face sets every name, also in the header and in lists. The interface face sets only the
  museum's own words and figures. Arabic has a face for running text, and a *ruq'a* face for short names in a dark
  course. An ancient script has its own specimen face. `04-design-system.md` names them.
- **A community** stands under the name it uses for itself, with the other names beside it on first mention where
  the frame allows.
- **A person of early Islam** has the honorific that `honorific()` writes, once on a page.

**Dates.** The engine writes them.

- Years before the Common Era end in "BCE". Years before 1000 end in "CE". Later years stand alone.
- From 622 CE on, the Hijri year stands beside the date: "AH <year> (computed)". A century has none.
- A date that the source gives in another calendar keeps the name of that calendar.
- A regnal year or a year of another era stands beside the date in the words of the source.
- "about", "after" and "before" are said in words. A century stays a century and never becomes a year.
- No page takes a date from the table in section 4 of the concept. The dates of the ages come from
  `schema/periods.json`.

**Slugs.** `slugify()` makes them from the English label: small letters without signs, with hyphens. A slug never
changes. A former one stays as an alias and redirects. A second record of the same name gets a word that tells it
apart, for example its district, never a bare number. The slugs of the five lands are `north`, `south`, `coast`,
`orontes` and `east`. The slug of a period, a story or a script is the same in the class address and in the museum's
own address.

## 5. Each screen

There is one layout rule. Below 768 px wide there is one column. From 768 px there are two. A phone held sideways has
one column too, also where it is wider than 768 px: two columns need a screen at least 480 px high. The accounts of a
quiet page are never in columns.

| Screen | Home page | A record page | An age |
|---|---|---|---|
| Phone upright, 360 to 430 | Gates stacked, then the field | One column, in turns | Told and shown in turns |
| Phone on its side | Gates stacked, then the field | One column, low figures | One column, in turns |
| Tablet | Gates side by side | An object has two halves | North beside south |
| Laptop | The same, wider | The same, wider figures | The same |
| Large TV, 1920 × 1080 | Gates fill the first screen | Larger type, held width | Two columns, larger type |
| Projector, 1280 × 720 | As a laptop | As a laptop | As a laptop |

- **Phone upright:** an age gives the north told, the north shown, the south told, the south shown.
- **Phone on its side** means 740 × 360 and 844 × 390. A figure is never higher than the screen. The header is one
  line.
- **Large TV:** the ring around the control in use is thick enough to see from three metres.
- **Projector:** the labels "Told" and "Shown", the joints and the underlined links carry what weak contrast loses.
- **A table** wider than the screen scrolls inside its own frame and never moves the page.
- **The TV and the projector** are not detected. The styles act on width and height, and the labels "Told" and
  "Shown" stand on every screen.

## 6. Figures the museum states about itself

No number is typed. Each stands in an element with `data-claim`, where the engine can count it.

| Figure on the page | Read from | Name for the check |
|---|---|---|
| "<n> records" on the home page and `/about/` | all records except `media` | `records` |
| "<n> places", "<n> objects", "<n> persons" | the records of the class | `records:<class>` |
| "<n> gates" | the stories | `stories` |
| "<n> collections of data" | sources of the kinds `dataset` and `museum-collection` | `data-sources` |
| "<n> objects kept outside Syria" | `held_by`, and the fact `country` of the holder | new: `objects-abroad` |
| "<n> objects whose keeper no source names" | `holdings()` | new: `objects-unnamed` |
| the counts on `/about/volunteer/` | places by land, crafts, alphabets, groups | `records:<class>:…` |
| "<n>" beside a land in an age | `count` of `chapterView` and `areaView` | none: it counts the list it leads to |
| "<n> from this land" at a holder | the group `i-held_by-object` | none: the same |
| "<n>" beside a letter | `count` of `azView` | none: the same |
| "The graph holds <n> of <n> records" | `derived/graph-plan.json` | new: `graph-loaded` |

The names marked "new" are not in the engine yet. Until they are, those figures are not shown. A holder whose
country no source gives is counted in neither group, and the page says how many there are.

## 7. What waits for the material

- **Whether the Orontes lands stand as a third column on wide screens.** Decided from how many records they have. It
  changes the page of an age (2.4), and there only blocks 4 and 6.
- **Which crafts get a page at the start.** Decided from the objects of the first import. It changes Crafts (2.11)
  and the page of a craft.

The two questions of the frames on names no longer wait. The founder decided them on 26 December 2026
(`05-editorial-frames.md`, section 4): the page on Hama in February 1982 says "an Islamist movement" and names no
organisation, and an office that the engine gives without a name (its decision E25) is written as the office. Both
concern only quiet pages (2.18).

## 8. Choices made in this document

1. The class address of a script, `/topic/<slug>/`, redirects to `/script/<slug>/`. The concept gives alphabets
   their own address, and the engine has no class for them.
2. The land stays a record page at `/area/<slug>/`, because the concept gives the land no address of its own.
3. The landing page of a header word stands at the bare address of its pages, for example `/place/`.
4. `/course/<slug>/<land>/` holds the full list of one land in one age. The concept names no page for it.
5. The slugs of the five lands: `north`, `south`, `coast`, `orontes`, `east`.
6. The A to Z lists stand under `/az/`.
7. `/map/` and `/pair/` are the addresses of the map and of the graph, which the thin slice asks for.
8. Every page ends with the last pair, "By place" and "By age", the two gates of the home page.
9. The joint line, with the place and the age, says where the visitor is.
10. The source list, the title block and the last pair are never folded, so that a note number always leads
    somewhere.
11. The switch opens in "Both". Without scripts it returns to "Both" on each page.
12. The switch does not act on a quiet page. Folding could hide an account, and a quiet page has no signature
    motion.
13. The courses carry the visible labels "Told" and "Shown".
14. "Lies on" and "Carries" are the words for the earlier and the later age.
15. The three pairs of the home page come from a file and change when an editor changes it. No page names a day.
16. A gate takes its two halves from the first two parts of the story file.
17. The words on the phone stand in "Parts". The theme switch stands in the footer.
18. The footer words beyond the concept's three, the title "No stone here" and the line of the home page.
19. The perspectives stand in the order of the museum's frames, as the method says.
20. `schema/perspectives.json`, `schema/alphabet-rail.json`, `schema/alphabets/`, `content/home-pairs.json` and the
    text fields of an object are the museum's own data.
21. Two columns begin at 768 px wide. A screen less than 480 px high keeps one column, because it is a phone held
    sideways.
22. A card with a picture is also refused to a record with the flag `contested`. The engine does not refuse it by
    itself.
23. A story of this museum has the kind `exhibit` only, because every gate is a pair. The other kinds of the engine
    are not used.

**What this document needs from the engine and did not find in it:** the three new names of section 6; and the map
among the services that the browser check knows.
