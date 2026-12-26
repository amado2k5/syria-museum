# syria-museum

Ground work for **syria.islam.museum**, the Syria museum of [islam.museum](https://islam.museum), and later the
museum itself.

Claude Fable 5.2 will design and build the museum: its architecture, UX, design and flows, from one prompt in one
session, as it did for [egypt.islam.museum](https://egypt.islam.museum) (repository `amado2k5/egypt-museum`). This
repository holds what that work starts from:

- the harvest scripts (`scripts/`), each taking the country as a setting (`scripts/countries/syria*.json`);
- the source research with Gemini and ChatGPT (`sources-raw/`) and a decision record for every source considered;
- the catalogue of web sources and their licences (`catalogue/`);
- the manifest of every downloaded file, with its source, URL, licence, licence class and checksum (`manifests/`);
- the notes for the architect (`START-HERE.md`, `GROUNDWORK.md`, `docs/kickoff/`), including what the Egypt, Morocco,
  Turkey and Iraq work taught (`docs/kickoff/*-lessons/`).

The downloaded material itself is not in git: books, images, maps and data live on the working drive and can be
fetched again from the source lists. The museum covers all of today's Syria in every era, from the Palaeolithic of
the Orontes and the Euphrates, Ebla, Mari and Ugarit, to today.

## Rules the harvest follows

- Only openly reusable material is downloaded for reuse: public domain, CC0, CC BY, CC BY-SA, government works, and
  official texts where the law leaves them unprotected. Modern books are kept only to read and cite. Anything
  non-commercial, no-derivatives or of unclear rights is listed in the catalogue and not downloaded.
- robots.txt, crawl delays and bot checks are respected, never bypassed. Every request names islam.museum. A site
  whose robots.txt names ClaudeBot is not harvested under another name.
- Nothing by, or sympathetic to, a designated terrorist organisation is collected.
- No Qur'an text is typed or edited.

## Licences

Code is MIT. The source lists, catalogue and manifests are CC0. The notes and decision records are CC BY-SA 4.0.
Third-party material keeps its own licence, as recorded for each item.
