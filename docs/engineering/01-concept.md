# Two Stones: the concept

26 December 2026. This is the first design document of syria.islam.museum. It fixes the idea, the parts and the rules.
The charter of the eight museums is `docs/engineering/07-eight-designs.md` in `amado2k5/museum-engine`; this museum
must stay apart from the other seven and from Egypt and Morocco as that charter says.

## 1. The idea

Syria is built of two stones. The south, around Damascus and the Hauran, builds in black basalt. The north, around
Aleppo and the limestone hills, builds in white limestone. Where the two meet, builders laid them in turns, one dark
course and one light. That masonry is called *ablaq*, and it is the face of the houses, mosques, khans and baths of
Damascus, Homs, Hama and Aleppo.

**This museum is laid the same way: in pairs.** Every page is built in courses. A light course **tells**: it is the
story in plain words. The dark course under it **shows**: the object, the inscription, the document, the source that
the telling stands on. A visitor can read only the light courses, only the dark ones, or both.

The pair is also the way in. Every subject has **two doors**: the north and the south in each age; a script and its
reading; an object and the place it comes from. On a contested page the labelled perspectives stand one above the
other in blocks of equal type. Their order is fixed, and the page says that it means nothing about their weight.

## 2. Who comes, and what the first minute gives them

| Visitor | First minute |
|---|---|
| Someone looking for their own town or village | Types its name. Its page opens with two doors: what is told of it, and what was found there. |
| A child | Light courses only: a story in short sentences, with one picture between each two. |
| A student or a teacher | An age, with the north and the south side by side, and the sources numbered under each course. |
| A scholar | Dark courses only: the evidence of a page, with holders, identifiers, editions and licences. |
| A traveller | A place: what stands, what is lost, and what is kept elsewhere. |
| A family that left | Their town and their community's own strand, told in full, with its label and its own sources. |

## 3. The parts

| Part | Address | What it is |
|---|---|---|
| The two doors (home) | `/` | Two doors side by side: "By place" and "By age". Under them the field "Name a place", and three pairs chosen for this edition, each an object and its place. |
| An age | `/course/<slug>/` | One course of the wall of time: the north and the south side by side, then the coast, the Orontes and the east. |
| A place | `/place/<slug>/` | Told, and shown: its names, its ages, what stands, what was found, what is kept elsewhere. |
| A door | `/door/<slug>/` | A story or an exhibit. It is always a pair: two things that explain each other. |
| An object | `/object/<slug>/` | The object beside the place it comes from. |
| A person, a state, a monument, an event, a work, a group | `/<class>/<slug>/` | Record pages in courses. |
| An alphabet | `/script/<slug>/` | One writing system, with its letters and texts as text, each beside its reading. |
| A craft | `/topic/<slug>/` | Inlay, glass, silk and brocade, soap, steel, mosaic: the makers, the places, the objects. |

Header words: **The wall**, **Places**, **Alphabets**, **Crafts**, **People**, the switch **Tell / Show / Both**, and
the search field. The footer has this museum's own words: "How this museum knows", "Sources and licences", "Open
data".

## 4. Time: the courses

The wall of time is laid as a wall is built: the first course is the oldest, and it stands first on the page. Every
course has the same height and is divided into the five lands (north, south, coast, Orontes, east), each a stone.
These are working dates for the design. The binding dates and their sources
are set in `schema/periods.json` by work order; no page states a date from this table.

| Course | Working span | Among others |
|---|---|---|
| The first villages | about 10,000 to 3500 BCE | Abu Hureyra, Tell Aswad |
| The first cities | about 3500 to 2000 BCE | Ebla, Mari, Tell Brak |
| The Amorite kingdoms | about 2000 to 1600 BCE | Yamhad at Aleppo, Qatna, Mari |
| Ugarit and the great powers | about 1600 to 1200 BCE | the alphabet of Ugarit, Mitanni, the Hittites, Egypt |
| Aramaean and Neo-Hittite kingdoms | about 1200 to 732 BCE | Aram-Damascus, Hamath, Arpad, Arwad |
| Assyrian, Babylonian and Persian rule | 732 to 333 BCE | |
| The Seleucid kingdom | 333 to 64 BCE | |
| Roman, and Palmyra | 64 BCE to 330 CE | Bosra, Apamea, Dura-Europos |
| Late Roman and Byzantine | 330 to 634 | the limestone villages of the north, the Ghassanids |
| The coming of Muslim rule and the Umayyad caliphate at Damascus | 634 to 750 | |
| Abbasids, Hamdanids, Fatimids and Seljuks | 750 to 1098 | |
| Crusaders, Zengids and Ayyubids | 1098 to 1260 | the castles of the coast and of the Ismailis |
| Mamluk | 1260 to 1516 | |
| Ottoman | 1516 to 1918 | |
| Faisal's kingdom and the French Mandate | 1918 to 1946 | the states of the Mandate |
| The Republic | 1946 to today | |

Each course page has two columns that stand side by side from 768 px and one above the other, in alternating bands,
below that and on a phone held sideways: **the north** (Aleppo, the limestone hills, Idlib) and **the south**
(Damascus, the Hauran, the mountain of the Druze, the Golan). Under them come the coast and its mountains, the
Orontes with Homs and Hama, and the east: the steppe with Palmyra, the Euphrates and the Jazira. No land is left out
of a course: where little is known, the course says so.

## 5. The land

- Five lands in words, then the governorates and districts of today, then towns and villages. The founder's decisions
  on the Golan and on names are in `docs/kickoff/founder-decisions.md` and bind every page.
- Neighbouring lands appear where a course crosses today's border: Antioch and its plain, the Lebanese coast, the
  Hauran beyond the border, the upper Euphrates. They are named and linked, and a subject whose home is a sister
  museum gets the link there.
- **Objects held abroad come home as half of a pair.** An object page always has two halves: the object, with its
  holder and the provenance the holder states, and the place it comes from, with what else was found there. The place
  page lists "Kept elsewhere" in its dark course.

## 6. Many scripts on one page: beside its reading

A script never stands alone and never crowds a line. It stands in the dark course, as evidence, with its reading in
Latin letters and the English in the light course beside it. This holds for cuneiform (Ebla, Mari and the Akkadian
tablets of Ugarit), Ugaritic, Phoenician, Aramaic, Palmyrene, Nabataean, Hebrew, Greek, Latin, Syriac, Arabic,
Armenian, Kurdish and Ottoman Turkish. A name in another script is set once on first mention, marked with its
language and direction, and isolated.

**The alphabet rail.** The A–Z index of every list shows, above each Latin letter, the letter it descends from, as
text: *alep* above A, *bet* above B, and so on to *taw*. The index page says in two sentences how the letters
travelled.

## 7. Shape, colour, type and motion

- **Shape.** Alternating full-width courses. Between them runs the joint of the masonry: one line the colour of
  mortar, 2 px. A light course holds text; a dark course
  holds a figure, a quotation or a list of sources. Figures and name plates stand in one fine line,
  as a strip of inlay. No shadows. Controls have a 4-pixel corner.
- **Colour.** Limestone and basalt are both grounds in both themes: in the light theme the telling is on limestone and
  the evidence on basalt; in the dark theme the page is basalt and the evidence is on a paler basalt. Links are the
  green of the mosaics of the Umayyad Mosque. Gold is used only for the fine line of a name plate.
- **Type.** One reading face for the telling and one face of a different build for the evidence, so that a visitor
  sees at once which is which. Arabic in a face for running text, and a *ruq'a* face for short names, since that is
  the everyday hand of the Levant. The measured choice is in `04-design-system.md`.
- **Motion.** One movement: with the switch, the courses of the other kind fold away. It stops for a visitor who asks
  for reduced motion.

## 8. The signature interactions, exactly

1. **Tell / Show / Both.** Three radio buttons in the header. They work without scripts (CSS on the checked state)
   and the choice is kept for the visit when scripts run. "Tell" is never left without its sources: each light course
   keeps its note numbers, and the numbers lead to the dark course. In "Tell" one picture stays between each two
   light courses.
2. **Two doors.** Home, every age and every door page are pairs. From 768 px the halves stand side by side; below that,
   and on a phone held sideways, they alternate in one column. On a contested page the accounts stand one above the
   other at every width, in the order that the frame fixes and the page states.
3. **The alphabet rail,** as in section 6. It is text, so it needs no script. The search field has three designed
   states, which the thin slice tests: results, no result, and search not loaded (a link to the list of places A to
   Z).

## 9. The quiet page

Only a page of painful history (kinds A, B and C of the frames) is quiet: the states of the Mandate, Hama in 1982, the
war since 2011 and the Golan are examples. The courses lose the gold line and the green. The labelled perspectives
(Sunni, Alawite, Druze, Christian, Kurdish, Ismaili, academic, and UN or official sources) stand in equal blocks, one
above the other. **The page of a community is not a quiet page.** It has the full look of the museum: the green, the
pair of Tell and Show, and the way on to the next pair. From every page the way back leads to the town or the age
that the visitor came from. The destruction at Palmyra in 2015 and
every like event is told with "an armed group"; no listed organisation is named, quoted, pictured or linked. The
frames are in `05-editorial-frames.md`, with the exact sentences on the years since 2011 that go to the founder once.

## 10. What this museum never does

No ruins at sunset and no "before and after" pictures of destroyed streets as decoration. No photograph of the dead,
the wounded or the detained. No "cradle" or "crossroads" slogans. No damask pattern as wallpaper. No picture of a
prophet or a Companion: icons, church and synagogue wall paintings that show them keep their record and their text,
and the picture is never shown.

## 11. Choices that wait for the material

- Whether the Orontes lands stand as a third column on wide screens: decided from how many records they have.
- Which crafts get a page at the start: decided from the objects of the first import.
- The Greek and Armenian faces: the ground work holds none yet; the choice is made from the coverage report.

## 12. The thin slice

Palmyra in the time of Zenobia: the place, the state, the queen, a dated inscription in Greek and Palmyrene with its
reading beside it, funerary sculpture with open pictures kept abroad, and one door, "Three years". The
loss of 2015 is told in two sentences with "an armed group". Also search, the map, the graph, the publisher in
plan-only mode and the Worker in the local runtime.
