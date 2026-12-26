# Decisions of the Syria ground work

Each judgement made while gathering Syria's material, with its reason, so the founder and the architect can check it.
Written by Claude Code (Opus 5.5) from 26 December 2026. Iraq's decisions (`docs/kickoff/iraq-lessons/decisions-iraq.md`)
still hold where nothing here replaces them.

1. **Scope** (founder, 26 December 2026): today's Syria in every era. The Golan is part of today's Syria in
   international law (UN Security Council resolution 497 of 1981); its history since 1967 is told as labelled
   perspectives. Hatay (Alexandretta), transferred to Turkey in 1939, is Turkey's today: Syria's museum tells the
   transfer and its claim, turkey.islam.museum tells the province. Lebanon was part of the same Ottoman provinces and
   of the French Mandate: its history appears only where Syria's passes through it.
2. **Contested history** (founder): labelled perspectives (Sunni, Alawite, Druze, Christian, Kurdish, Ismaili,
   academic). Hama 1982 and the war since 2011 come from UN and academic sources.
3. **The hard block.** Many blocked organisations fought in Syria after 2011, and some of the people who lead the
   state since December 2024 once led one of them. State facts (offices, dates) are recorded from official, UN and
   academic sources; the group is never named; a sentence that cannot be written without it says "an armed group" or
   is left out. The must-not-miss lists dropped 32 rows for naming a blocked group. Every helper screens English and
   Arabic.
4. **Identifiers from tools, never from memory.** Every Wikidata id in `scripts/countries/syria.json` was checked
   with the Wikidata API before use.
5. **Shared material is reused, not downloaded again.** Penn's collection CSV, Oracc, the CDLI catalogue, the ACO
   clone, Syriaca.org, EDH, Itiner-e and the Pleiades dumps are already in Iraq's and Turkey's folders; helpers filter
   those copies and record that in the manifests.
6. **One download per host, machine-wide.** Syria's archive.org and Commons runs wait behind Iraq's waiters, which
   wait behind Turkey's.
7. **Sites that name ClaudeBot in robots.txt are not harvested under another name** (Iraq's decision, carried over).
   The survey found the same at UNESCO, HMML, Penn's website, the British Museum, the Smithsonian's Cultural Rescue
   site, MédiHAL (HAL's media host, where Ifpo's photo library sits) and the Pleiades website (the Pleiades dumps come
   from atlantides.org, which has no robots.txt). Persée, the Aleppo Codex site and HAL's search API bar every agent.
8. **Two etiquette slips by the survey helper**, recorded as they happened: a first probe fetched ten home pages
   before reading their robots.txt (only the status line was kept); and one count query went to HAL's `/search/`
   path, which its robots.txt disallows, before the file was read (the Ifpo licence counts come from it). Neither is
   repeated; the brief already said robots.txt first.
9. **Copyright law.** Legislative Decree No. 62 of 2013 (read on Arabic Wikisource by the survey helper): life plus 50
   years; article 4(a)(3) leaves laws, decisions and all official documents unprotected. To be checked against the
   gazette or WIPO Lex before official texts are classed `official`.
10. **The ANS is not harvested for Syria** (museums helper): numismatics.org disallows ClaudeBot for the whole site;
    `ans.py` refuses to run for Syria. Iraq's 1,728 ANS records were withdrawn for the same reason (Iraq decision 22,
    amado2k5/iraq-museum PR 2). robots.txt is read host by host (Iraq decision 23): `ikmk.smb.museum` and
    `collections.penn.museum` are used, `www.smb.museum` and `www.penn.museum` are not.
11. **War and suffering in pictures.** Commons files about the war's dead, wounded, detainees, prisons, massacres,
    refugees and displaced people are dropped (English, French and Arabic screen); DVIDS is refused for Syria
    because almost all its Syria pictures show military operations or detainees; modern health studies of refugees and
    war-affected people are removed from the articles (privacy).
12. **The Dura-Europos synagogue and house-church paintings** depict prophets and Jesus: their records are kept with
    `image_withheld: "depicts-prophet-or-companion"`, no image.
13. **Held back for the founder:** two Security Council resolutions on heritage and antiquities trafficking that are
    framed on blocked organisations (listed by symbol in the data report, not downloaded); three resolutions, two
    DataCite titles and one map dropped by the hard block (counts only).
14. **Non-matches kept:** the town of Dabiq (wd:Q128731) and the battle of Marj Dabiq (1516) are listed non-matches of
    islam.museum's hard block and stay; so do the legal word for a maxim and the Talabani family name.
15. **Official texts.** Syria's copyright law, Legislative Decree No. 62 of 2013 (read on WIPO Lex by the data
    helper), article 4(a)(3), leaves laws, treaties, rulings, administrative decisions and other official documents
    unprotected; the term of protection is life plus 50 years. The constitutions taken from fixed Arabic Wikisource
    revisions are classed accordingly; the founder may confirm.
16. **Shared material copied, not fetched again:** maps, land tiles, FRUS tables of contents and USGS files were copied
    from Iraq's and Turkey's folders after a size and SHA-256 check; the Met and Cleveland harvests are seeded from the
    copies already on the drive before any network request; Penn is read from Iraq's CSV (`PENN_CSV`).
17. **An etiquette slip, recorded** (source-resolution helper): about 12 batched calls went to Wikisource's
    `/w/api.php`, which robots.txt disallows, before the helper noticed `wikisource.py`'s note. It was not repeated:
    every later request used `/wiki/` and `?action=raw`. The pages fetched are public domain or CC BY-SA and are kept.
18. **Robots read for ClaudeBot as well as our own agent, on every URL of every list,** before launch. 26 rows whose
    hosts bar ClaudeBot by name (Edinburgh DataShare, UCL Discovery, DPLA, Paris Musées, UNESCO's World Heritage site,
    vHMML, the ANS, the British Museum) are link-only; Persée, e-manuscripta and the Aleppo Codex site disallow every
    agent; e-rara admits only named crawlers; 20 rows behind bot checks (the Library of Congress, the Qatar Digital
    Library, Gallica, Yale) were rejected and never bypassed.
19. **Copyright law closed (decision 9):** read in the WIPO Lex Arabic text of Decree 62/2013: article 4(a)(3) excludes
    laws, agreements and all official documents; 4(b) protects original compilations of them; article 19 sets life
    plus 50 years; 23(b) gives databases 15 years; article 104 repeals Law 12/2001.
20. **Over the 2 GB limit, left for the builder or the founder:** two Ingholt Archive figshare items (CC BY 4.0),
    14959386 (4.19 GB) and 14980284 (2.62 GB).
21. **Who's On First files and one UNOSAT file withdrawn (26 December 2026).** Their hosts, `data.geocode.earth` and `unosat-maps.web.cern.ch`, close their files to every agent. The lines are marked `withdrawn`, the files are in `_withdrawn/robots-closed-hosts/`.
22. **Licence lines corrected after the building session read them (26 December 2026).** OpenArabicPE and Wikisource: CC BY-SA (class `cc-by-sa`). Copernicus: class `copernicus` with the full notice, one degree around the country included. PubMed Central: the exact version from each article's XML. A corrected line carries the time of its correction in `timestamp_utc` and the time of the download in `fetched_utc`.
