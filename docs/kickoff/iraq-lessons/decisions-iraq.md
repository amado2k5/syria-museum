# Decisions made while gathering the Iraq material

Kept by Claude Code (Opus 5.5), from 26 December 2026. Each judgement is written down so the founder and the builder can
audit it. Turkey's record (`docs/kickoff/turkey-lessons/decisions-turkey.md`) still holds where nothing here differs.

1. **Scope** (founder): today's Iraq in every era; neighbouring lands only where the story passes through them. The
   check lists are filtered to the land (`land` block of `scripts/countries/iraq.json`): 37 core states whose citizens,
   works and participants count as Iraq's; 19 empires centred elsewhere (Achaemenid, Seleucid, Parthian, Sasanian,
   Rashidun, Umayyad, Buyid, Seljuk, Ilkhanid, Aq Qoyunlu, Safavid, Ottoman and others) kept in the state list only.
2. **Contested history** (founder): labelled perspectives. For 2014–2017 the group is never named; its acts are told
   from UN, academic, official and heritage sources as those of "an armed group".
3. **The hard block covers harvesting.** Every list is screened with a word-bounded pattern of islam.museum's blocked
   list, plus contextual patterns for lower-case mentions of a group's name after a preposition; the generic phrase
   and Hitti's *The Origins of the Islamic State* stay, as islam.museum's rules say. Arabic labels are checked too.
   Only counts of what was left out are recorded (28 check-list rows on 26 December 2026).
4. **Identifiers come only from tools.** Every Wikidata id in the settings was checked through the Wikidata API.
5. **Wikidata is a source for facts, never for prose.** Iraq's Wikidata is small (44,490 items after the wider pass)
   and most of its villages carry no coordinates: coordinates come from open humanitarian datasets, joined by P-code
   or by name inside the admin unit, never by name alone.
6. **Chatbot answers are leads, not facts.** Gemini returned Python lists; they were parsed as data with `ast`, never
   run. Every row is verified by the resolution helper before anything is harvested.
7. **robots.txt first; no bot check bypassed.** GeoNames' dump host and Geofabrik's extracts are not used (their
   robots.txt disallows them).
8. **Licences.** Downloads for reuse only under public domain, CC0, PDM, CC BY, CC BY-SA, US government works and
   official texts where Iraqi law leaves them unprotected. The data helper read the law on WIPO Lex: Law No. 3 of 1971,
   article 6, leaves collections of official texts (laws, regulations, agreements, court rulings) outside protection;
   CPA Order 83 of 2004 rewords that article to protect original compilations, without an explicit exclusion. Iraqi
   official texts are therefore classed `official`, with that caveat on each manifest line; texts issued after 2004 are
   an open question for the founder (founder-decisions, "Still open"). Copyrighted books: read only. The Copernicus
   elevation tiles have their own class, `copernicus` (free for any use, with the DLR and Airbus credit).
9. **The Iraqi Jewish Archive** states no rights and asks AI systems not to train on it: read and cite, no bulk
   download.
10. **No pictures of prophets or Companions** (Egypt's rule): objects keep their record and text with no image,
    including Shi'i devotional images of 'Ali, Hasan and Husayn. No photographs of the dead from the modern period.
11. **OCR is queued behind Turkey's**, which is queued behind Morocco's: two Apple Vision workers at most on the Mac
    (`logs/run-ocr-after-turkey.sh`).
12. **Hosts shared with Turkey's running jobs wait for them** (archive.org, Wikimedia Commons), so no host gets two
    harvests at once.
13. **Gazetteer coordinates.** 7,136 of the 7,950 Wikidata places had no coordinates. The data helper joined 2,687
    of them to OCHA (CC BY-IGO) and HOT OpenStreetMap (ODbL) place lists, never by name across the country: Wikidata's
    chain of parent units is resolved to OCHA P-codes, and a name must be unique inside the deepest unit; every joined
    point lies inside its unit's polygon (`index/gazetteer/iraq-coordinates-joined.jsonl`, each point with its source,
    unit level and match type). 1,488 points come from OpenStreetMap and carry ODbL's share-alike: the builder either
    publishes the place layer under ODbL with credit, or uses only the 1,199 OCHA points; recorded as open.
14. **Not taken.** UNESCO's World Heritage files (its terms forbid bulk download; listed only); IOM DTM and WorldPop
    (non-commercial or unclear licences); Hugging Face, EAMENA and CAMEL datasets behind accounts; Soviet maps and the
    private Baghdad map (unclear copyright); DVIDS pictures of detainees, casualties and combat; one Zenodo record and
    the UN reports whose titles name a blocked group.
15. **Books.** 536 Internet Archive items chosen by hand (`scripts/countries/iraq-books.json`, reasons in
    `sources-raw/iraq-books-curation-notes.md`), each checked on archive.org's metadata. Status by catalogue date:
    before 1931 is `pd`; UK Crown publications of 1945 or earlier are `crown-expired` (Crown copyright of 50 years ran
    out before 1996, so the United States did not restore it); undated or later items are `read-only` until a title
    page shows otherwise. 400 ACO volumes ranked out of 3,335 matches (`aco/_selection.jsonl`). The ACO selection needs
    the aco-karms clone, kept at `books-public-domain/aco/_aco-karms-clone/` (not in git).
16. **Corpora.** Oracc's project zips state CC0 and are kept for reuse, except `epsd2-literary.zip`: its metadata says
    CC0, but Oracc's page says the ETCSL-derived data is CC BY-NC-SA, so it is reclassified `read-only`. CDLI states no
    open licence: its catalogue and transliterations are read and cited, never republished. ETCSL (CC BY-NC-SA) is
    listed only. eBL's Zenodo dataset is CC BY 4.0. Sefaria: open-licensed versions only (157 of 340).
17. **One robots.txt slip.** The books helper sent one request to Zenodo's `/api/records/10018951` to read a licence;
    Zenodo's robots.txt disallows `/api`. The files came from allowed `/records/…/files/` paths. Recorded so that no
    later script repeats it: read Zenodo licences from the record page.
18. **Sites that shut out Claude by name.** vHMML's robots.txt disallows ClaudeBot from the whole site and signals
    `ai-train=no`; the resolution helper had saved its CC BY 4.0 metadata dumps through the path open to all agents.
    Our client identifies as `islam.museum research`, but the site's intent is plain, so the files were deleted and
    vHMML is link-only. The Iraqi Jewish Archive disallows ClaudeBot too: read and cite by link only. Rule for the
    builder: where a site names ClaudeBot in a Disallow, do not harvest it under another name.
19. **Bot checks left alone.** The Qatar Digital Library, the Library of Congress, Gallica, HathiTrust's reader and
    others answered with bot checks: cited by link only. Europeana's API needs a key (founder's choice).
20. **Wikimedia Commons through its API.** Commons' `robots.txt` disallows `/w/` for crawlers, with a comment that
    friendly bots are welcome on article pages "but not dynamically-generated pages". Wikimedia's API rules (the
    User-Agent policy and API etiquette) govern programmatic clients of `/w/api.php`: an identified agent, one request
    at a time, the `maxlag` parameter. The Commons harvests of Egypt, Morocco, Turkey and Iraq use the API that way and
    never crawl pages. Kept, and recorded for the founder to overrule.
21. **Museum images behind robots.** The Smithsonian's image host (`ids.si.edu`) disallows all agents, and the
    Rijksmuseum, the ANS, the British Museum and the Louvre name ClaudeBot: Iraq took records only, no images. (Turkey's
    groundwork took 350 Smithsonian images from `ids.si.edu`; that is reported to the founder separately.)
