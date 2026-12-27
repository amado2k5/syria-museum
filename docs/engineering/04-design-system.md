# Two Stones: the design system

26 December 2026. This document fixes how the museum of Syria looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

A wall in ablaq: courses of pale limestone and dark basalt. The light course tells; the dark course shows the
evidence.

## 1. Colour

- Limestone (`ground`) and basalt (`ground2`) are both grounds in both themes. Each has its own text, link,
  visited and focus colours (the keys that end in `_on_ground2`).
- The two grounds stay clearly apart in both themes: 10.22 to 1 in the light theme, 2.12 to 1 in the dark one. In both the
  telling is the lighter stone, so the sentence "A light course tells" is true at night too. The dark theme is the wall by
  lamplight: limestone in shade, dark enough to rest the eyes, and basalt nearly black.
- Links are the green of the mosaics. On basalt the green is the lighter value.
- Gold (`accent`) is used only for the line under the name on a name plate. On basalt it is the lighter value.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#DFDCD4` | `#574A3F` |
| `ground2` | `#2A2C2F` | `#141618` |
| `ink` | `#23201C` | `#F3EEE3` |
| `ink2` | `#57514A` | `#CBC4B7` |
| `ink_on_ground2` | `#EDE8DC` | `#DDD7CA` |
| `ink2_on_ground2` | `#BDB7AB` | `#B0AA9D` |
| `rule` | `#857C6D` | `#A69E90` |
| `link` | `#1D6746` | `#74CFA4` |
| `link_on_ground2` | `#7FD3AA` | `#7FD3AA` |
| `visited` | `#4F5A2E` | `#C2CC8F` |
| `accent` | `#8F6F1F` | `#D9B45A` |
| `onAccent` | `#FFFFFF` | `#1B1D1F` |
| `focus` | `#1D6746` | `#74CFA4` |
| `focus_on_ground2` | `#7FD3AA` | `#7FD3AA` |
| `visited_on_ground2` | `#C9D39A` | `#C9D39A` |
| `accent_on_ground2` | `#C9A227` | `#C9A227` |
| `focus_on_accent` | `#DFDCD4` | `#574A3F` |

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#23201C` | `#DFDCD4` | 11.84 | 4.5 |
| light | ground | ink2 | `#57514A` | `#DFDCD4` | 5.72 | 4.5 |
| light | ground | link | `#1D6746` | `#DFDCD4` | 4.97 | 4.5 |
| light | ground | visited | `#4F5A2E` | `#DFDCD4` | 5.41 | 4.5 |
| light | ground | rule | `#857C6D` | `#DFDCD4` | 3.00 | 3 |
| light | ground | focus | `#1D6746` | `#DFDCD4` | 4.97 | 3 |
| light | ground | accent | `#8F6F1F` | `#DFDCD4` | 3.44 | 3 |
| light | ground2 | ink | `#EDE8DC` | `#2A2C2F` | 11.45 | 4.5 |
| light | ground2 | ink2 | `#BDB7AB` | `#2A2C2F` | 7.02 | 4.5 |
| light | ground2 | link | `#7FD3AA` | `#2A2C2F` | 7.87 | 4.5 |
| light | ground2 | visited | `#C9D39A` | `#2A2C2F` | 8.85 | 4.5 |
| light | ground2 | focus | `#7FD3AA` | `#2A2C2F` | 7.87 | 3 |
| light | ground2 | mortar | `#857C6D` | `#2A2C2F` | 3.40 | 3 |
| light | ground2 | accent | `#C9A227` | `#2A2C2F` | 5.79 | 3 |
| light | accent | onAccent | `#FFFFFF` | `#8F6F1F` | 4.71 | 4.5 |
| light | accent | focus | `#DFDCD4` | `#8F6F1F` | 3.44 | 3 |
| dark | ground | ink | `#F3EEE3` | `#574A3F` | 7.39 | 4.5 |
| dark | ground | ink2 | `#CBC4B7` | `#574A3F` | 4.93 | 4.5 |
| dark | ground | link | `#74CFA4` | `#574A3F` | 4.56 | 4.5 |
| dark | ground | visited | `#C2CC8F` | `#574A3F` | 5.02 | 4.5 |
| dark | ground | rule | `#A69E90` | `#574A3F` | 3.22 | 3 |
| dark | ground | focus | `#74CFA4` | `#574A3F` | 4.56 | 3 |
| dark | ground | accent | `#D9B45A` | `#574A3F` | 4.33 | 3 |
| dark | ground2 | ink | `#DDD7CA` | `#141618` | 12.65 | 4.5 |
| dark | ground2 | ink2 | `#B0AA9D` | `#141618` | 7.85 | 4.5 |
| dark | ground2 | link | `#7FD3AA` | `#141618` | 10.19 | 4.5 |
| dark | ground2 | visited | `#C9D39A` | `#141618` | 11.46 | 4.5 |
| dark | ground2 | focus | `#7FD3AA` | `#141618` | 10.19 | 3 |
| dark | ground2 | mortar | `#A69E90` | `#141618` | 6.84 | 3 |
| dark | ground2 | accent | `#C9A227` | `#141618` | 7.50 | 3 |
| dark | accent | onAccent | `#1B1D1F` | `#D9B45A` | 8.56 | 4.5 |
| dark | accent | focus | `#574A3F` | `#D9B45A` | 4.33 | 3 |

## 2. Type

| Role | Face | Use |
|---|---|---|
| Reading | Cardo | All running text, and every name of a person, a place or a thing, wherever it stands |
| Interface | Work Sans | The museum's own words, labels and figures |
| Arabic script | IBM Plex Sans Arabic; Aref Ruqaa | As the table of scripts says |

All faces are under the SIL Open Font License. The measured coverage is in the engine's
`docs/engineering/notes/font-lab.md`. Font files are files of this repository, split by Unicode range and cut to the
characters that the records use. No page fetches a font from another host.

| Step | Size at 18 px base | Use |
|---|---|---|
| -1 | 15 px | notes, captions, the colophon or foot |
| 0 | 18 px | running text |
| 1 | 21.5 px | lead sentence, headings inside a block |
| 2 | 26 px | heading of a block |
| 3 | 31 px | heading of a page on a phone |
| 4 | 37.5 px | heading of a page |
| 5 | 45 px | the name of the museum on the home page |

- Scale 1.2. Line height 1.6 for running text, 1.2 for headings. Measure 64 characters at most.
- Interface text is 15 px at the least. Headings have weight 700; running text 400.
- Sizes are set in `rem`, so a visitor's own text size is kept. Text can be enlarged to 200 % without loss, and the
  page reflows at 320 px width without sideways scrolling.
- Figures in tables and counts have equal width (`font-variant-numeric: tabular-nums`).
- A string in another script is one element with `lang` and `dir`. Inside a line of another direction it is
  isolated (`<bdi>` or `dir` on its own element). Arabic text in parentheses inside a Latin line is wrapped in the
  isolates U+2066 and U+2069 by the engine, so that the parentheses do not turn.
- The first screen preloads two font files at most: the reading face in weight 400 and the interface face, each
  for the basic Latin range. Every other range loads when a page uses it, with `font-display: swap` and a fallback
  of matched width so that lines do not jump.

### 2.1 Scripts

| Script or language | Face |
|---|---|
| Cuneiform (Ebla, Mari, the Akkadian tablets of Ugarit) | Noto Sans Cuneiform |
| Ugaritic | Noto Sans Ugaritic |
| Phoenician | Noto Sans Phoenician |
| Aramaic | Noto Sans Imperial Aramaic |
| Palmyrene | Noto Sans Palmyrene |
| Nabataean | Noto Sans Nabataean |
| Greek | Cardo |
| Syriac | Noto Sans Syriac |
| Hebrew | Noto Serif Hebrew |
| Armenian | Noto Serif Armenian |
| Arabic in the light course | IBM Plex Sans Arabic |
| Arabic names in the dark course | Aref Ruqaa |
| Ottoman Turkish | IBM Plex Sans Arabic if `check fonts` passes it; otherwise the thin slice names a face |
| Kurdish in Latin letters | Cardo |

The files that are cut from IBM Plex Sans Arabic are served, and named in the styles, as "Two Stones Arabic": its licence
reserves the name for uncut files.

These faces are chosen from measured coverage of their character maps; joining and shaping are tested in the thin
slice's browser check. That check uses a real name from the records for each script, and the check `fonts` then
holds the face for every built page. A script that Unicode does not hold is shown as a picture of the object, with
its reading as text. Search finds a name with and without its marks; the folds for this museum are in
`schema/search.json`.

### 2.2 Large screens

Running text (step 0) grows with the width of the screen, and every other size grows with it. The numbers are
`type.steps` in `site/design.json`.

| Step | Up to 1599 px | From 1600 px | From 1920 px | From 2560 px | From 3840 px |
|---|---|---|---|---|---|
| -1 | 15 px | 16.5 px | 17.5 px | 24 px | 34 px |
| 0 | 18 px | 19.5 px | 21 px | 29 px | 41 px |
| 1 | 21.5 px | 23.5 px | 25 px | 35 px | 49 px |
| 2 | 26 px | 28 px | 30 px | 42 px | 59 px |
| 3 | 31 px | 33.5 px | 36.5 px | 50 px | 71 px |
| 4 | 37.5 px | 40.5 px | 43.5 px | 60 px | 85 px |
| 5 | 45 px | 48.5 px | 52.5 px | 72 px | 102 px |
| interface, at the least | 15 px | 16.5 px | 17.5 px | 24 px | 34 px |

- A projector that shows 1280 × 720 gets the same layout as a laptop, with the body size one step up: 19.5 px, the
  size from 1600 px. The style sheet knows it by a page area of exactly 1280 by 720 px, so a window of exactly that
  size gets it too.
- The columns are set in `rem` and grow with the text, so a line keeps its number of letters.

## 3. Shape and space

- Courses run from edge to edge. Between two courses is the joint of the masonry: one line, 2 px, in the colour of
  mortar (`rule`).
- The wall of time is laid as a wall is built: the first course is the oldest and stands first on the page. Every
  course has the same height and is divided into five stones, one for each land: north, south, coast, Orontes, east.
  On a phone the five stones stay in one row, each at least 44 px high.
- A light course holds text in Cardo. A dark course holds a figure, a quotation or a list of sources, with its
  words in Work Sans.
- A figure stands in its course without a frame. A name plate has one line of 1 px in gold under the name.
- No shadows. Controls have a 4 px corner.

- Corners: controls 4 px, panels 0 px, figures 0 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: the joint of the masonry between two courses: one line 2 px high in the colour of mortar (`rule`).
  Textures are drawn in CSS or SVG by the build. No texture is a photograph, and none lies behind text.
- Layout: courses. Text column 44 rem at most. Margin: none; a pair stands in two columns on a screen at least 768
  px wide and 480 px high, and in one column on every other screen, a phone held sideways included.

- The emblem is `site/static/emblem.svg`. It stands on its own tile, so one drawing serves both themes, and it is never
  drawn again in another colour. It has 32 px before the name in the header and in the menu, 48 px in the footer, and on
  About, Volunteer and Donate 6 rem on a phone and 9 rem on a wider screen. `tools/static.mjs` makes the icons and the
  preview card from it.
- The lintel, one dark course on top of the header, holds Volunteer, Shop and Donate, 44 px high.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/course/<slug>/`, `/gate/<slug>/`, `/script/<slug>/`.
- A class whose page stands at an own address: `period` at `/course/<slug>/`; `story` at `/gate/<slug>/`; `topic:script` at `/script/<slug>/`. The class address redirects to it (engine decision E16).
- Lists by name stand under `/az/`, and the page that ties two records is `/pair/`.
- The header: The wall, Places, Alphabets, Crafts, People. The field in it says "Name a place". The move words:
  Tell, Show.
- The caption that says where a thing is kept: "Shown at <holder>, <city>" for a thing on display and "Stored at
  <holder>, <city>" for a thing in store, where the holder says which; otherwise "At <holder>, <city>". It never has
  "From here." before it.
- The footer has this museum's own words: "How this museum knows", "Sources and licences", "Open data".

## 4. Motion

| Move | Time | Curve | What moves |
|---|---|---|---|
| fold | 240 ms | `ease-in-out` | the courses of the other kind fold away |

- These are the only movements of the museum. Nothing moves by itself: no carousel, no parallax, no film that starts
  alone.
- With `prefers-reduced-motion: reduce`, every movement is replaced by an immediate change.
- A movement never carries meaning alone: the page that it leads to has its own address and its own heading.

## 5. Each screen

| Screen | What changes |
|---|---|
| Phone, upright (320 to 430 wide) | Courses stack: tell, show, tell, show. The switch Tell / Show / Both is three radio buttons on the second line of the header, 44 px high. |
| Phone, on its side (740 × 360, 844 × 390) | One column, as on the upright phone: tell, show, tell, show. A figure is never higher than the screen. |
| Tablet (768 to 1024) | Two columns, tell on the left and show on the right, from 768 px of width on a screen at least 480 px high. |
| Laptop (1280 to 1440) | A pair in two columns: 60 % light, 40 % dark. |
| Projector (1280 × 720) | The same layout as the laptop, with the body size one step up: 19.5 px. |
| Wide screen (1600) | As the laptop, base size 19.5 px. |
| Large screen (1920) | As the laptop, the pair 88 rem wide at most, base size 21 px. |
| TV and projector (2560, 3840) | Base size 29 px and 41 px. The switch is the first stop of the remote. |

- This design is drawn for these sizes, and the thin slice tests it at them: 320 × 568, 360 × 740, 390 × 844,
  430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1600 × 900,
  1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 1600 px up the base size grows by the steps of section 2.2, because a large screen is read from further away.
- Nothing depends on a pointer: every control can be reached and used with the keys of a keyboard or a remote,
  in the order of the page.
- A phone on its side has little height. No bar stays fixed that takes more than 48 px of it.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed. On a block of the `accent` colour it takes `focus_on_accent`. It has 3 to 1 on every ground (section 1.1).
- A control is at least 44 by 44 px. A link in running text is exempt, as WCAG allows.
- A part that a script fills has three designed states: an answer, an empty answer, and the service away. The words
  of each are in `03-information-architecture.md`. In the third state the page gives a plain link that does the
  same work without the service.
- Every page is complete without scripts. A script may add a movement or a filter; it never adds content.
- No state is shown by colour alone: the current place has words ("you are here") or `aria-current`, and a mark.

## 7. A slow connection

- The text of a page is in its HTML. Style sheets, fonts and pictures come after it and never hold it back.
- Every picture has its width and height in the HTML, loads lazily below the first screen, and has a text
  alternative. A page is useful before any picture has arrived.
- The budgets for style sheets and scripts are in `museum.json`, and the built check holds them.
- The browser check loads pages over a slow connection (150 ms for each request, pictures half a second late) and
  fails when the page jumps while it arrives.

## 8. The quiet page

A page about painful history carries `data-tone="quiet"`. On it:

- Only a page of painful history is quiet (the kinds A, B and C of the frames). The page of a people or a faith is
  not: it has the green, the pair of Tell and Show, and the way on to the next pair.
- The courses lose the green and the gold. Links are text of the page's colour with a line under it.
- The switch does not act: every course stands.
- The accounts stand one above the other at every width, in light courses of equal type, each followed by its dark
  course of sources.
- The way back leads to the town or the age that the visitor came from.

- It never has a preview card with a picture. It uses the museum's text card.

## 9. The preview card

`/share.jpg`, a JPEG of 1200 by 630 px: Two courses: limestone above with the name in Cardo and the emblem, basalt below with one
gold line. A record with a picture that may be shown uses that picture, cut by the engine. A record under a frame,
or with a caution flag, uses `/share.jpg`.

## 10. What this design does not use

- Nothing that Egypt's or Morocco's museum uses as its voice: their faces, their grounds, their header words, their
  motion.
- No ruin at sunset, no war picture as decoration, no pattern taken from a people as wallpaper.
- No picture of a prophet or a Companion, in any tradition's art. Human remains stand behind a notice with a blurred
  preview.

## 11. What the thin slice proves

- Each face of section 2 with real names, in both themes, at 320 px and at 3840 px.
- Each movement of section 4, with and without reduced motion.
- The contrast table against the rendered page, not only against the tokens.

## 12. The land map

Limestone: the stone is neutral by day and warm in the dark theme, the relief is soft, the farmland is olive, and the water is a grey-green.

The file `site/map-styles.json` holds these colours for both themes. The engine draws the land with them
(order E-09, `tools/maps/build-basemap.py`), and the moving map takes the colour of its places from it
(`03-information-architecture.md`, section 2.23). The file is final, by decision E30 of the engine; no order changes it. The dark colours are those of decision D17.

| What it is | Name in the file | Light | Dark |
|---|---|---|---|
| The ground of the page | `background` | `#DFDCD4` | `#574A3F` |
| Bare land, in shadow | `land.shadow` | `#BDB8AC` | `#362F29` |
| Bare land, flat | `land.flat` | `#D9D5CB` | `#4F453B` |
| Bare land, in the light | `land.light` | `#F0EEE8` | `#6A5D50` |
| Farmland, in shadow | `cultivated.shadow` | `#C3C6AC` | `#363A25` |
| Farmland, flat | `cultivated.flat` | `#D0D3BA` | `#484D31` |
| Farmland, in the light | `cultivated.light` | `#DDE0CA` | `#5B6143` |
| Scrub | `scrub` | `#CDCDB9` | `#4B4937` |
| Built land | `built` | `#B9AFA0` | `#706358` |
| Wetland | `wetland` | `#B7CBBD` | `#38534B` |
| Shallow water | `water_shallow` | `#9DB2B0` | `#2F5552` |
| Deep water | `water_deep` | `#B3C6C5` | `#173B3A` |
| Rivers | `river_line` | `#7E9793` | `#7FA29A` |
| Canals | `canal_line` | `#A3B4B1` | `#66847D` |
| The coast | `coast_line` | `#57514A` | `#A69E90` |
| A place on the map | `point` | `#1D6746` | `#74CFA4` |
| Strength of scrub, a share of 1 | `scrub_strength` | 0.4 | 0.4 |
| Strength of built land, a share of 1 | `built_strength` | 0.8 | 0.8 |
| Strength of the coast, a share of 1 | `coast_strength` | 0.6 | 0.6 |
| Strength of the relief on farmland, a share of 1 | `relief_on_cultivated` | 0.6 | 0.6 |

- A place has at least 3 to 1 against every layer of the land, the shadows included.
- The picture of the land holds no border and no name.
- A name on the map, in `ink`, has at least 5.0 to 1 against every layer of the dark land.
- In the dark theme the land is limestone in shade, near the ground of the page, and the water is darker than the land. Rivers, canals and the coast are lighter than both.
