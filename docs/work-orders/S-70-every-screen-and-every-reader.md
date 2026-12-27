# S-70 · Every screen and every reader

| | |
|---|---|
| Museum | Two Stones, the museum of Syria (`amado2k5/syria-museum`) |
| Needs | all of group B: S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-18, S-19, S-19a, S-19b, S-19c, S-19d, S-19e, S-19f; S-20, S-21, S-22, S-23, S-24; S-30a, S-30b, S-30c, S-31, S-32; S-40, S-40a, S-40b, S-40c; S-50a, S-50b, S-50c, S-51, S-52, S-53, S-54a, S-54b, S-55; S-60, S-61, S-62, S-63, S-64, S-65 |
| May run beside | nothing: it reads and repairs the whole site |
| Model | Sonnet; Opus for what a screen reader hears |
| Size | seven screens by two themes by 27 pages: 378 looks, and the whole site by `check:browser` |
| Second reader | no |

## Goal

The museum can be read on a small phone in the sun, on a school projector, on a TV from three metres, with a keyboard, by a screen reader, on a slow line, and without scripts, in every script that it shows.

## Read

- `docs/engineering/03-information-architecture.md`, section 5; `docs/engineering/04-design-system.md`; `docs/engineering/02-journeys.md`, section 3.
- The engine's `docs/engineering/01-pitfalls.md`.

## Inputs

- The built site: `npm run build` then `node .engine/bin/museum.ts serve`; `site/check-pages.json`.
- Screens: 390×844, 844×390, 740×360, 768×1024, 1280×720, 1440×900, 1920×1080; themes “Limestone page” and “Basalt page”.
- **Example** of a row of the table of looks: `| /course/roman-and-palmyra/ | 740×360 | Basalt page | the figure is higher than the screen | repaired in site/styles/ |`.
- Record classes: none is changed. **Files that this order writes:** `site/check-pages.json`, `docs/work-orders/proof/S-70-looks.md` and `S-70-journeys.md`; repairs stand in `site/styles/`, `site/templates/` and `site/strings/en.json`.

## Steps

1. Branch `wo/S-70-every-screen-and-every-reader` from `main`. Choose for each of the 24 page types of the information architecture (sections 2.2 to 2.25) one real page, and three more: the longest text, the page with the most names, the page with the longest word. Add them to `site/check-pages.json`.
2. Look at each at the seven screens in both themes, one row for each look in `docs/work-orders/proof/S-70-looks.md`: nothing is cut, nothing lies on something else, no line runs beside the screen; told and shown follow each other in turns on a phone; Syriac, Arabic and cuneiform are whole above and below their line; a name of a right-to-left script does not turn its neighbour.
3. With the keyboard alone: skip link, header, the switch Tell, Show, Both, the field, the notes, the wall's eighty stones, the map's list, the theme switch in the footer. The focus is always seen, also from three metres.
4. The outline that a screen reader gets: one first heading, headings in order, “Told” and “Shown” spoken, each foreign string with its language, each picture with its text, each stone with the name of its land and age.
5. Without scripts: the eight journeys of `docs/engineering/02-journeys.md` can be walked, one row for each in `docs/work-orders/proof/S-70-journeys.md`. On a slow line (1.5 megabits, 300 milliseconds): the text stands before the pictures and nothing jumps.
6. The quiet pages: no switch, no gold line, no folding, no picture in a list, the accounts one above the other at every width, the way back at the end.
7. With reduced motion, with 200% text, and printed: the page keeps its text and its sources.
8. Repair in the museum's theme. A fault of the engine is written into the pull request and as a row for `engine` in `docs/work-orders/QUESTIONS.md`, with the page, the screen and what is seen. No issue is opened in another repository.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A page that waits for an answer of the founder, or an order that is held by one, does not hold this order: list it in the pull request, and look at it when it comes.
- A check is never weakened, no page is taken out of `site/check-pages.json`, and no text is shortened to fit.
- A repair of a colour keeps the contrast that the design system states.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a repair would change a decision of `docs/engineering/decisions.md`.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-70-looks.md 378` | 378 rows (27 pages, 7 screens, 2 themes): page, screen, theme, what is seen, and last “right” or its repair; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/S-70-journeys.md 8` | the eight journeys without scripts, and last what was repaired; 0 open |
| `npm run check:browser` | passes on all pages of `site/check-pages.json` |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: the faults by kind; the rows for the engine in `docs/work-orders/QUESTIONS.md`.
