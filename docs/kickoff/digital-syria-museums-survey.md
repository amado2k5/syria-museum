# Digital museums, archives and heritage projects of Syria: a survey for syria.islam.museum

Checked 26 December 2026. Written for the architect, Claude Fable 5.2. It follows the shape of Iraq's survey (`/Volumes/LaCie/iraq-museum-raw/docs/kickoff/digital-iraq-museums-survey.md`). Scope follows `docs/kickoff/founder-decisions.md`: today's Syria, every era, every people and faith.

**Method.**
- For each project I read `robots.txt` first and parsed it for ClaudeBot and for the general rule. Then I read the home page and, where there was one, a terms, copyright or "about" page. On five hosts I read a third page, a project page: DGAM's museums page (and its sitemap, which was missing), ASOR's reports page, UNITAR's Aleppo page, Ifpo's photo-library page, and Manar al-Athar's copyright page after a 404.
- I called three public APIs: Europeana's search API (demo key), English and Arabic Wikipedia, and Arabic Wikisource (for the copyright law).
- Where a site refused automated reading, I ran web searches instead and marked the fact *second-hand*.
- Nothing was downloaded beyond single HTML pages, robots files and JSON answers. I did not log in, register, fill in a form or pass any bot check. The user agent was `islam.museum research (https://islam.museum)`.
- **Two mistakes of mine, recorded so they are not repeated.**
  1. My first probe script fetched `robots.txt` and the home page in one pass, and my first ClaudeBot check used an awk option that macOS awk ignores. So on ten hosts whose `robots.txt` bars ClaudeBot or all agents, one home-page request went out before I had read the rule: UNESCO's ICH and World Heritage sites, HMML, vHMML, the Aleppo Codex site, the Penn Museum, Pleiades, the British Museum, the Smithsonian's Cultural Rescue site and MédiHAL (media.hal.science). Three of them answered 403 anyway. I used nothing from those pages beyond the status line, and made no further request to them.
  2. I sent one count query to HAL's search API (`api.archives-ouvertes.fr/search/`) before reading that host's `robots.txt`, which disallows `/search/` for every agent. The answer is reported in no. 12a with that caveat. No harvester should use that API path.

**Status labels:**
- *live*: I read it today.
- *bot-refused*: the site answered 403 or 429, or showed a challenge page ("Just a moment", "Security Check", "Vercel Security Checkpoint"). It is probably up, but the details come from search results until someone checks it in a browser.
- *ClaudeBot barred*: `robots.txt` disallows ClaudeBot by name, or disallows every agent. Under the helper brief these are **link-only**: never harvested under any name.
- *did not answer*: a refused connection, a DNS failure, a timeout or a server error today.
- *hijacked* or *parked*: the domain now serves gambling advertising or a hosting company's holding page.
- *second-hand*: I took the fact from a search result, a press report or another site, not from the source itself.
- *unverified*: a claim I could not confirm.
- *general knowledge*: a fact I did not read today. Check it before citing.

**Quotations** are kept short and limited to licence and copyright notices. Arabic and French notices are given in translation.

**Hard-block screening.**
- I screened all 112 pages I fetched with the word-bounded `BLOCKED` pattern of `scripts/must_not_miss.py`, plus an Arabic list and Turkey's conservative extra term. Six pages name a blocked organisation in their body text: the home pages of the Penn Museum, Iconem, the Institute for Digital Archaeology and NEWPALMYRA, the Collart-Palmyre project page (Lausanne) and Ifpo's research blog. Several search-result titles and addresses did too.
- None of these publishers is by or sympathetic to a blocked organisation. This document names none of them. It links no page whose title or address names one. Where a page's body names one, the note says so, so that harvesters screen what they take from it.
- **Left out:** no project I met is by, from or sympathetic to a blocked organisation (count 0). I left out **3** political or war-documentation projects (activist media and archives of one side of the war) because they are neither UN, academic nor heritage work. I did not survey the heritage offices of the de facto authorities in the north and north-east (see §11).

## Key findings

1. **The official sites are new and thin.**
   - **DGAM:** the Directorate-General of Antiquities and Museums rebuilt its site in 2025 as a WordPress site in Arabic, English and French. The notice reads "All Rights Reserved 2025 ©". It has sections on the directorate, the national museums, archaeological sites and news, and no object catalogue, site register or open licence. `robots.txt` is absent (404).
   - **The museums page** says DGAM "manages thousands of archaeological sites and museums". It links a single museum page, the "Syrian National Museum" ([dgam.gov.sy](https://dgam.gov.sy/?page_id=10512&lang=en)).
   - **The old DGAM site's long Arabic site and museum pages** are no longer at their addresses (*unverified*; check the Wayback Machine).
2. **The national library has changed its name.**
   - **The new name:** the al-Assad National Library is now the **National Library of Syria**. Arabic Wikipedia's article is titled "المكتبة الوطنية السورية", and the old title redirects to it (API, today). English Wikipedia's article is "National Library of Syria" (7,530 bytes).
   - **The date:** the rename is reported as 10 December 2024 (*second-hand*; I found no decree).
   - **No website:** I found no library website. The guessed `alassad-library.gov.sy` does not resolve.
   - **The manuscripts:** the Zahiriyya manuscripts, moved into the library in 1984 (*second-hand*), have no online catalogue. Their printed catalogues (*fihris*) are scanned on NYU's Arabic Collections Online (no. 13).
3. **The deepest Syrian documentation is German and French, and some of it is openly licensed.**
   - **Berlin:** the Syrian Heritage Archive Project (SHAP) of the Museum für Islamische Kunst and the German Archaeological Institute (DAI) has over 100,000 images. Reported figures are 119,740 records under the project code SYRHER in iDAI.objects/Arachne and "more than 120,000 data sets" in iDAI.world (*second-hand*). The licence is stated only as "Creative Commons", variant *unverified*.
   - **Ifpo:** the French Institute of the Near East has its photo library on HAL/MédiHAL: 17,927 image records. Of these, **9,921 are under the French state's Licence Ouverte 2.0**, which works like CC BY, and 435 are CC BY-ND. The rest are non-commercial, copyright or no-derivatives (HAL API, see the caveat above). **But media.hal.science disallows ClaudeBot by name**, so under the brief these images are link-only unless Ifpo supplies them another way (§8). Its book series, the Presses de l'Ifpo, is on OpenEdition with rights set book by book.
   - **The Bibliothèques d'Orient:** the BnF's Bibliothèques d'Orient portal describes its documents as "free of copy rights" (no. 15).
4. **Palmyra is the best-served site online, and the most openly licensed:**
   - **NEWPALMYRA:** open 3D models and photographs under open licences, CC0 according to Creative Commons (*second-hand*). Its home page counts 2,985 photos and 8 models.
   - **The Getty:** the Getty Research Institute's online exhibition is CC BY 4.0, except the listed loan images.
   - **The Palmyra Portrait Project** (Aarhus) has an open-data page.
   - **The Collart archives** of the Baalshamin temple in Lausanne: about 3,000 negatives are digitised (*second-hand*).
   - **Iconem's** 3D survey and the **Institute for Digital Archaeology's** replica arch are all rights reserved, or a project rather than data.
5. **The ancient-text corpora are online but closed:**
   - **EbDA** (Ebla Digital Archives, CNR and Ca' Foscari): images "copyright protected and property of" the Italian Archaeological Mission to Syria, "for personal, non-profit use".
   - **The Ras Shamra Tablet Inventory** (Chicago): CC BY-NC-ND 4.0.
   - **Archibab** (Mari letters, Collège de France): no licence shown.

   None of them can feed CC0 data, but all three are citable record by record.
6. **The UN's damage record is the backbone for 2011–2017, and UNESCO now bars ClaudeBot.**
   - **UNITAR-UNOSAT:** the 2014 report on Syria's cultural heritage sites, and the UNESCO and UNITAR study of Aleppo (published about 2018; year unverified). The Aleppo study found more than 10 per cent of the historic buildings of Aleppo destroyed up to December 2016 (UNITAR page, today).
   - **UNESCO's sites bar ClaudeBot:** UNESCO's Emergency Safeguarding of the Syrian Cultural Heritage project (EU-funded, 2014–2018) and its Observatory are on UNESCO sites whose `robots.txt` disallows ClaudeBot. They are link-only.
   - **ASOR's reports:** ASOR's Cultural Heritage Initiatives weekly reports (from 2014) are on asor.org. Their images are CC BY-NC-SA 4.0.
7. **Community heritage is scattered, and some of it has lost its domain.**
   - **Syriac:** Syriac studies have the best open tools: Syriaca.org and the Digital Syriac Corpus, both CC BY 4.0, whose `robots.txt` welcomes AI crawlers.
   - **Jewish heritage:** the record is Diarna (all rights reserved) and the Foundation for Jewish Heritage–ASOR survey of 368 sites in Iraq and Syria. The Aleppo Codex site disallows all crawlers.
   - **Druze heritage:** the Druze Heritage Foundation's domain now redirects to a slot-machine site.
   - **SHIRIN:** the Syrian heritage network SHIRIN's domain now carries Indonesian gambling.
   - **The Thesaurus d'Épigraphie Islamique:** its old domain is a parked hosting page.
8. **Bot walls and AI reservations are common:**
   - **ClaudeBot barred:** UNESCO (both sites), HMML and vHMML, the Penn Museum, the British Museum, the Smithsonian's Cultural Rescue site, MédiHAL and Pleiades' main site bar ClaudeBot by name. Persée and the Aleppo Codex bar every agent. The Louvre bars ClaudeBot from its images.
   - **Challenge pages:** Yale's Art Gallery, Europeana's web front, Gallica, the Qatar Digital Library, HathiTrust, the National Library of Israel, Archnet, the Met and the Library of Congress's JSON API answered with challenge pages.
   - **Pleiades data:** the CC BY Pleiades data copied into Iraq's folder came from **atlantides.org**, whose `robots.txt` is absent. It is not barred, but say so in the licence record.
9. **Syrian universities and the main Syrian-run archives are not reachable from here:**
   - Damascus University and the University of Aleppo timed out.
   - The Ifpo médiathèque catalogue timed out.
   - The best-known private archive, syrianhistory.com (photographs, documents and audio of the 20th-century state), is live, but notes "Haykal Media 2013. All rights reserved."
   - The Damascus History Foundation (founded 2017, *second-hand*) is live and all rights reserved.
10. **No one tells Syria's whole story.**
    - Every project covers one city, one site, one community or one war.
    - No digital museum links Ebla, Ugarit and Mari to Palmyra, Dura and Bosra, to Umayyad Damascus and Hamdanid Aleppo, to the Ottoman vilayets, the Mandate states and today, with every people of the land in the main story.
    - English Wikipedia's "List of museums in Syria" is 2,166 bytes. The Palmyra, Hama, Suwayda, Latakia and Bosra museums have no English article under those titles.

## 1. The projects at a glance

| Row | Project | URL | Owner | Periods | Languages | Licence | Robots for ClaudeBot | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | DGAM (Directorate-General of Antiquities and Museums) | dgam.gov.sy | Ministry of Culture | All | AR/EN/FR | "All Rights Reserved 2025 ©" | no robots.txt (404) | live (rebuilt 2025) |
| 2 | National Museum of Damascus | via dgam.gov.sy | DGAM | Prehistory to Islamic | AR/EN/FR | as DGAM | as DGAM | page live; museum open (second-hand) |
| 3 | Aleppo, Palmyra, Hama, Idlib, Ma'arra, Deir ez-Zor, Suwayda, Tartus, Latakia, Raqqa, Bosra museums | via dgam.gov.sy; no own sites found | DGAM | per museum | AR | — | — | no own websites found |
| 4 | National Library of Syria (formerly al-Assad National Library) | none found | Ministry of Culture | Manuscripts to today | AR | — | — | no website found |
| 5 | Zahiriyya Library | none; catalogues on ACO | (holdings in the National Library) | Mamluk to Ottoman manuscripts | AR | — | — | second-hand |
| 6 | Damascus University; University of Aleppo | damascusuniversity.edu.sy; alepuniv.edu.sy | Ministry of Higher Education | — | AR | — | — | did not answer |
| 7 | syrianhistory.com (Syrian History, online photo museum) | syrianhistory.com | private (Haykal Media) | 1918 to today | AR/EN | "All rights reserved" | robots.txt in a redirect loop | live |
| 8 | Damascus History Foundation | damascus-foundation.org | NGO (2017) | 1860 to late 20th c. | AR/EN | "© Copyright" | allowed | live |
| 9 | Syrian Heritage Archive Project (SHAP) and Syrian Heritage Initiatives | syrian-heritage.org; smb.museum | Museum für Islamische Kunst (SMB), DAI | All | EN/AR/DE | site: not stated; Arachne: "Creative Commons" (variant unverified) | allowed (SMB names ClaudeBot, allows) | live |
| 10 | iDAI.objects / Arachne (SYRHER) | arachne.dainst.org | DAI | All | DE/EN | per record | allowed | live |
| 11 | Aleppo Archive in Exile; Stunde Null | b-tu.de/middle-east-cooperation; arthistoricum.net | BTU Cottbus; SHAP | Old City of Aleppo | EN/DE/AR | per file; publication open access | allowed | live |
| 12 | Aleppo built-heritage damage mapping; Aleppo Heritage Catalogue | smb.museum | MIK Berlin | Aleppo | EN/DE | not read | allowed | second-hand |
| 13 | Arabic Collections Online (Zahiriyya and Damascus catalogues) | dlib.nyu.edu/aco | NYU and partners | Printed books | AR | per item (reported CC BY for PD scans; unverified) | allowed | live |
| 14 | Ifpo (Institut français du Proche-Orient) | ifporient.org | MEAE, CNRS | All | FR/AR/EN | "© 2026. Tous droits réservés" | allowed | live |
| 15 | Ifpo photo library on MédiHAL | media.hal.science (collection IFPOIMAGES) | Ifpo, CCSD | All | FR | per image: 9,921 Licence Ouverte 2.0 of 17,927 | **ClaudeBot barred** on media.hal.science; HAL API `/search/` disallowed for all | live; link-only |
| 16 | Ifpo médiathèque (library catalogue) | mediatheque.ifporient.org | Ifpo | — | FR/AR | — | — | did not answer |
| 17 | Presses de l'Ifpo on OpenEdition | books.openedition.org/ifpo | Ifpo, OpenEdition | All | FR/AR/EN | per book and per chapter | allowed | live |
| 18 | *Syria* journal (since 1920) | journals.openedition.org/syria; persee.fr | Ifpo, CNRS | Prehistory to 7th c. and Islamic | FR/EN | per article | OpenEdition allowed; **Persée bars all agents** | live |
| 19 | Princeton expeditions to Syria (Butler archive) | princeton.edu/~visres; maps.princeton.edu; digi.ub.uni-heidelberg.de | Princeton; Heidelberg UB | 1st–7th c. | EN | photos: written permission; maps: "No Known Copyright"; volumes: digitised, open | allowed | maps and volumes live; photo catalogue site did not resolve |
| 20 | Dura-Europos at Yale | duraeuropos.artgallery.yale.edu; artgallery.yale.edu | Yale University Art Gallery | Hellenistic to 256 CE | EN | "© 2026 Yale University. All rights reserved"; YUAG open access for PD works (second-hand) | site allowed; artgallery.yale.edu bot-refused | live |
| 21 | Ebla Digital Archives (EbDA) | ebda.cnr.it | CNR, Ca' Foscari, MAIS | 3rd mill. BCE | EN/IT | images © MAIS; personal non-profit use | no robots.txt | live |
| 22 | Ras Shamra Tablet Inventory (RSTI) | ochre.lib.uchicago.edu | University of Chicago | Late Bronze Age | EN | CC BY-NC-ND 4.0 | no robots.txt | live |
| 23 | Archibab (Mari and Old Babylonian letters) | archibab.fr | Collège de France | 2nd mill. BCE | FR | not seen | robots answers HTML | live |
| 24 | Mari, Palmyra and other "Grands sites archéologiques" pages | archeologie.culture.gouv.fr | French Ministry of Culture | Bronze Age; Roman | FR/EN/AR | not read | robots answers HTML | live (JavaScript shell) |
| 25 | NEWPALMYRA | newpalmyra.org | community project | Roman Palmyra | EN | open licences; CC0 (second-hand) | no robots.txt | live |
| 26 | Palmyra Portrait Project | projects.au.dk/palmyraportrait | Aarhus University | 1st–3rd c. | EN | open-data page; licence not seen | no robots.txt | live |
| 27 | The Legacy of Ancient Palmyra (Getty) | getty.edu/research/exhibitions_events/exhibitions/palmyra | Getty Research Institute | 18th–20th c. views | EN/AR | CC BY 4.0 except listed loans | allowed | live |
| 28 | Collart-Palmyre (Baalshamin archive) | wp.unil.ch/collart-palmyre | University of Lausanne | Roman Palmyra; 1950s dig | FR | not stated; Tiresias open access (second-hand) | allowed | live; body text names a blocked organisation |
| 29 | Iconem; Institute for Digital Archaeology | iconem.com; digitalarchaeology.org.uk | private; charity | Palmyra, Aleppo, others | EN/FR | "© 2021 Iconem. All rights reserved"; IDA not read | allowed | live; both home pages name a blocked organisation |
| 30 | BnF Bibliothèques d'Orient; Gallica | heritage.bnf.fr/bibliothequesorient; gallica.bnf.fr | BnF and partners | 19th–20th c., Mandate | FR/EN/AR | "documents free of copy rights" (portal); Gallica per item | portal: no robots.txt (404), allowed; Gallica bot-refused | portal live |
| 31 | Fondation Max van Berchem; Thesaurus d'Épigraphie Islamique | maxvanberchem.org; epigraphie-islamique.org | Geneva foundation | Islamic inscriptions | FR/EN | not seen | allowed | foundation live; **TEI domain parked** |
| 32 | Manar al-Athar | manar-al-athar.ox.ac.uk (now manar.arch.ox.ac.uk) | University of Oxford | Late antique and Islamic | EN/AR | free for teaching, research and academic publication, with credit | allowed (crawl-delay 10) | live |
| 33 | Monuments of Syria (Ross Burns) | monumentsofsyria.com | author's site | All | EN/AR | "Copyright © 2026" | allowed | live |
| 34 | Gertrude Bell Archive | gertrudebell.ncl.ac.uk | Newcastle University | 1900–1926 (Syria journeys 1905, 1909, 1911) | EN | credit; high-res with fees (Iraq survey) | allowed | live |
| 35 | Library of Congress (Matson and other photographs) | loc.gov | US government | 1898–1946 | EN | often "no known restrictions" (general knowledge) | allowed (crawl-delay 5); JSON API bot-refused | site live |
| 36 | UNESCO: Emergency Safeguarding of the Syrian Cultural Heritage; Observatory; World Heritage (six Syrian properties) | ich.unesco.org; whc.unesco.org | UNESCO, EU, Flanders | All | EN/FR/AR | UNESCO terms | **ClaudeBot barred**; `ai-train=no` | link-only |
| 37 | UNITAR-UNOSAT damage assessments | unitar.org; unosat.org | UN | 2011–2017 | EN | non-commercial and educational use; substantial reproduction needs written permission | allowed | live |
| 38 | ASOR Cultural Heritage Initiatives | asor.org/chi | ASOR, US State Department | 2014– | EN | "© 2026 ASOR. All rights reserved"; images CC BY-NC-SA 4.0 | allowed | live |
| 39 | Foundation for Jewish Heritage, with ASOR (JCHI) | foundationforjewishheritage.com | UK charity | Jewish sites | EN | "© 2025" | allowed; `ai-input=yes`; crawl-delay 10 | live |
| 40 | Diarna | diarna.org | Digital Heritage Mapping | Jewish sites | EN | "© 2020 … All Rights Reserved" | allowed (crawl-delay 10) | live |
| 41 | Aleppo Codex; Yad Ben-Zvi; National Library of Israel | aleppocodex.org; ybz.org.il; nli.org.il | Ben-Zvi Institute; NLI | 10th c.; 19th–20th c. | HE/EN | per item | **Aleppo Codex bars all agents**; YBZ allowed; NLI bot-refused | live / bot-refused |
| 42 | Syriaca.org; Digital Syriac Corpus | syriaca.org; syriaccorpus.org | Vanderbilt and partners | Late antique to modern | EN/SYR | **CC BY 4.0** (texts PD) | welcomes AI crawlers | live |
| 43 | Beth Mardutho (Syriac Institute) | bethmardutho.org | US non-profit | Syriac | EN/SYR | "©️Beth Mardutho" | allowed | live |
| 44 | Syriac Orthodox Patriarchate (Damascus manuscripts) | syriacpatriarchate.org | Patriarchate | Syriac manuscripts | EN/AR | not stated | allowed | live |
| 45 | HMML / vHMML (Syrian church libraries) | hmml.org; vhmml.org | Saint John's University | Christian manuscripts | EN | no redistribution | **ClaudeBot barred**; `ai-train=no` | link-only |
| 46 | e-ktobe (Syriac manuscripts catalogue) | e-ktobe.org (also mss-syriaques.org) | CNRS-IRHT | Syriac manuscripts | FR | — | — | did not resolve |
| 47 | Armenian Genocide Museum-Institute (Deir ez-Zor deportations); Houshamadyan | genocide-museum.am; houshamadyan.org | Yerevan institute; Berlin association | 1915–1916; Ottoman Armenian life | HY/EN/TR | not seen; Houshamadyan "Copyright" page | allowed / no robots.txt | live |
| 48 | Druze heritage: Druze Heritage Foundation; Druze Studies (Kansas) | druzeheritage.org; druze.ku.edu | UK charity; University of Kansas | Druze | EN/AR | DSJ open access | allowed | **druzeheritage.org hijacked**; KU live |
| 49 | Institute of Ismaili Studies | iis.ac.uk | IIS London | Ismaili history, manuscripts | EN | — | allowed | bot-refused (403) |
| 50 | Kurdish: Institut kurde de Paris; Exeter DAME | institutkurde.org; dame.exeter.ac.uk | Foundation; University of Exeter | Modern | FR/EN/KU | not read | allowed | live |
| 51 | Aga Khan Trust for Culture; Archnet; AKDC@MIT | the.akdn; archnet.org; libraries.mit.edu/akdc | AKDN; MIT | Citadels, souks | EN | Archnet CC BY-NC 4.0 unless noted (second-hand) | AKDN allows ClaudeBot by name; Archnet bot-refused | live / bot-refused |
| 52 | ALIPH; World Monuments Fund; CyArk | aliph-foundation.org; wmf.org; cyark.org | foundations | Restoration | EN/FR/AR | per item; CyArk "All Rights Reserved" | allowed (ALIPH crawl-delay 10) | live |
| 53 | EAMENA | eamena.org | Oxford, Leicester, Durham | All | EN/AR | CC BY 4.0 datasets (second-hand) | allowed | live |
| 54 | Heritage for Peace; APSA; SHIRIN; ARCH International | heritageforpeace.org; apsa2011.com; shirin-international.org; archinternational.org | NGOs | 2011– | EN/AR/ES | not read | — | H4P live; APSA error 522; **SHIRIN hijacked**; ARCH timed out |
| 55 | Smithsonian Cultural Rescue Initiative; Penn Cultural Heritage Center | culturalrescue.si.edu; penn.museum | Smithsonian; Penn | 2011– | EN | — | **ClaudeBot barred** (both) | link-only |
| 56 | Memory and oral history abroad: Syria Oral History (NIOD); Syrian Voices (Oxford, British Library); Refugee Lives (Duke); SHAP's intangible heritage | niod.nl; torch.ox.ac.uk; archives.lib.duke.edu; syrian-heritage.org | academic | 1950s to today | AR/EN/NL | not open | allowed | second-hand |
| 57 | Europeana | api.europeana.eu | Europeana Foundation | All | many | metadata CC0; items per rights | web front bot-refused; API answered | API live |
| 58 | Google Arts & Culture | artsandculture.google.com | Google | Mixed | many | platform terms | allowed | live |
| 59 | Wikipedia (EN/AR) | wikipedia.org | Wikimedia | All | many | CC BY-SA 4.0 | allowed | API live |
| 60 | Gazetteers: Pleiades, Syriaca, iDAI.gazetteer | pleiades.stoa.org; atlantides.org; syriaca.org; gazetteer.dainst.org | ISAW; Vanderbilt; DAI | Ancient and late antique | EN | CC BY (Pleiades, Syriaca) | **Pleiades site bars ClaudeBot**; atlantides.org no robots.txt; iDAI app "Application Blocked" (503) | mixed |

## 2. Project notes

The note numbers here are their own; the table's "Row" numbers are for the table only, and "no. X" in the text means note X. Each note gives: what it is and how big; what it does well; its weaknesses; its licence and `robots.txt`; and what to borrow or link.

### Syrian state bodies and museums

**1. DGAM, the Directorate-General of Antiquities and Museums: [dgam.gov.sy](https://dgam.gov.sy/).**
- **The site:** a 2025 WordPress site in Arabic, English and French. It has sections on the directorate, the national museums, the archaeological sites, news and contact. Its slides open on Palmyra, Ugarit ("where the alphabet was born") and Krak des Chevaliers. The home page calls DGAM "the official body responsible for protecting and preserving cultural heritage" and says it "manages thousands of archaeological sites and museums" (translated from the Arabic home page and quoted from the English museums page).
- **The museums page** ([English](https://dgam.gov.sy/?page_id=10512&lang=en)) names the National Museum of Damascus "which houses the world's oldest written alphabet", the Idlib Museum "with the masterpieces of Ebla", and the museums of Aleppo, Deir ez-Zor, Suwayda and Palmyra. It links only one museum page, the "Syrian National Museum".
- **News items today:** an event for orphaned children at the Damascus museum; an "Exhibition of Recovered Archaeological Treasures"; and a photography exhibition on the wall of the Latakia Museum, "Archaeological Discoveries in Latakia".
- **The museum structure:** a PDF on the site, uploaded August 2025, lists the national and regional museums (*second-hand*, from a search result).
- **Licence and robots:** "All Rights Reserved 2025 ©". `robots.txt` and `wp-sitemap.xml` both return 404.
- **Weaknesses:**
  - no site register;
  - no object records;
  - no publications archive online. The journal *Annales Archéologiques Arabes Syriennes* (AAAS) is not on the site (*general knowledge*; check);
  - the older site's Arabic pages on individual sites and excavation missions are gone (*unverified*).
- **Borrow:** DGAM is the venue and custodian for every museum and site record (`story_roles` of the institution). Its recovered-objects exhibitions are dated events. Its English and French labels are the official forms of site names, beside the Arabic.

**2. The National Museum of Damascus.**
- **History** (*second-hand*): it closed in 2012 and partly reopened in 2018 (Asharq al-Awsat). It was fully open again in January 2025. In November 2025 it was briefly closed while DGAM investigated "the loss of a number of exhibits", and it then reopened (Al Jazeera Arabic, 13 November 2025).
- **The collections** (*general knowledge*):
  - the Ugarit alphabet tablet;
  - the Mari and Ebla objects;
  - the Dura-Europos synagogue, rebuilt inside the museum;
  - the Qasr al-Hayr al-Gharbi façade at the entrance;
  - the Palmyra hypogeum of Yarhai.
- **Wikipedia:** English 17,744 bytes; Arabic "المتحف الوطني بدمشق" 35,499 bytes, twice the English.
- **No website or catalogue of its own.**
- **Borrow:** the museum as a place with its own timeline (founded 1919 and the 1936 building, *general knowledge*; later wings; the 2012 evacuation, the 2018 and 2025 reopenings, the 2025 loss), and the Dura synagogue and Qasr al-Hayr façade as objects whose "where it is now" is the museum itself.

**3. The other national and regional museums.** None has a website of its own that I found. What is online is DGAM's page, Wikipedia and the press.
- **Aleppo National Museum:**
  - Wikipedia: EN 10,800 bytes; AR 12,668.
  - Holdings and fate (*general knowledge*): it holds the Tell Halaf and Mari statues. It was damaged and closed in the war, and partly reopened in 2019 (*second-hand*, unverified).
- **Idlib Museum:**
  - Wikipedia: EN 5,108 bytes; AR 2,536.
  - Holdings: DGAM names its Ebla collection.
- **Ma'arra (Ma'arrat al-Nu'man) Museum of mosaics:** in an Ottoman khan; Arabic Wikipedia 8,058 bytes. A September 2026 report says it is "awaiting restoration" after war damage (The National, *second-hand*). The Smithsonian's Cultural Rescue Initiative worked on protecting its mosaics (*general knowledge*; the Smithsonian site bars ClaudeBot).
- **Palmyra Museum:** no English article under that title; Arabic 6,678 bytes. Damaged in 2015–2016; its funerary busts and statues were evacuated or damaged (*general knowledge*; describe without naming the group).
- **Hama Museum:** no English article; Arabic 6,140.
- **Deir ez-Zor Museum:**
  - Wikipedia: EN 4,384 bytes; AR 10,779.
  - Fate: its collection was flown to Damascus during the war (2018 report, *second-hand*).
- **Suwayda National Museum:** Arabic "متحف السويداء الوطني" 14,881 bytes; no English article under that title. Holdings (*general knowledge*): basalt sculpture of the Hauran, and the Shahba mosaics.
- **Tartus Museum:** housed in the Crusader-era Cathedral of Our Lady of Tortosa. English "Tartus Museum" redirects to the cathedral article (6,802 bytes); Arabic 7,766.
- **Latakia Museum:** Arabic 6,194; DGAM news today.
- **Raqqa Museum:** English 6,504 bytes. Looted and damaged in the war (*general knowledge*).
- **Bosra:** the museum in the citadel; no English article under that title.
- **Museums in historic buildings:** English Wikipedia's category "Museums in Syria" has 12 articles and 4 subcategories (API, today). Among them are the Azm Palaces of Damascus and Hama, Khan As'ad Pasha, Maktab Anbar, Beit Ghazaleh and Beit Junblatt in Aleppo, the Nur al-Din Bimaristan (the Museum of Medicine and Science) and the Khanqah al-Farafira.
- **Borrow:** each museum as a venue record with its building's own history. Wartime evacuation, damage, looting and return are dated events, from DGAM, UNESCO and press sources labelled as such. Arabic Wikipedia is the fuller free narrative, for entity facts only.

### Libraries and archives

**4. The National Library of Syria (formerly the al-Assad National Library), Damascus.**
- **The rename:** renamed after 8 December 2024, reported as 10 December 2024 (*second-hand*: English Wikipedia, citing Monte Carlo Doualiya; I found no decree).
- **Wikipedia:** Arabic Wikipedia has moved its article to "المكتبة الوطنية السورية" (9,502 bytes), and the old title redirects. English "National Library of Syria" is 7,530 bytes.
- **The director:** reported as Saeed Hijazi in July 2025 (*second-hand*).
- **No website:** I found no website and no online catalogue.
- **The Zahiriyya manuscripts:** the library has held them since 1984 (*second-hand*), about 13,000 according to Wikipedia in 2011.
- **Borrow:** the rename is itself a dated event of the 2024 transition. Record both names with their dates; never "correct" older citations that use the old name.

**5. The Zahiriyya Library.**
- **History:** founded in the Zahiriyya madrasa (the mausoleum of Baybars) as the first public library of Damascus in the 1870s–1880s (*general knowledge*). English Wikipedia 14,094 bytes; Arabic 11,746.
- **No online catalogue.** The printed catalogues (the Arab Academy of Damascus *fihris* series, 1947–1984) are scanned on NYU's Arabic Collections Online (no. 13). ISMI lists 15 Zahiriyya scientific codices (*second-hand*; the ISMI site said "currently not available" today).
- **Borrow:** a Damascus manuscript record that cites the printed *fihris* entry (volume, number) is the best one can do until a catalogue exists. Fable can build the manuscript layer of Ayyubid and Mamluk Damascus from it.

**6. Universities and state archives.**
- **Universities:** Damascus University and the University of Aleppo timed out today, twice each.
- **The Historical Documents Centre:** the General Directorate of Historical Documents (Markaz al-Watha'iq al-Tarikhiyya, Damascus) holds the Ottoman sharia-court registers of Damascus, Aleppo and Hama (*general knowledge*). I did not find a website.
- **Use:** cite the published court-register studies (Ifpo's series) rather than the registers.

**7. syrianhistory.com, the Syrian History website: [syrianhistory.com/ar](https://www.syrianhistory.com/ar).**
- **What it is:** "the largest collection of photographs documenting Syrian history" (title, translated). It has photographs, stamps, documents and video. It lists presidents, prime ministers, foreign ministers, first ladies and governments from the Faisali era (1918–1920) to today.
- **Who:** co-founded in 2004 by the historian Sami Moubayed and a web designer (*second-hand*). It reportedly holds over 10,000 items (a Wikipedia mirror, unverified).
- **Licence and robots:** "Haykal Media 2013. All rights reserved." Its `robots.txt` request loops through redirects, so no rule can be read. Treat it as link-only.
- **Borrow:** the office-holder lists are a frame for the modern state's offices, rebuilt from official, UN and academic sources. It is the richest picture archive of the 20th-century state, to link per item.

**8. The Damascus History Foundation: [damascus-foundation.org](https://www.damascus-foundation.org/).**
- **What it is:** an NGO founded in 2017 to preserve the archives of Damascus from 1860 to the late 20th century (*second-hand*). Its site lists documentation programmes, a Damascus history library, a peer-reviewed journal and a prize.
- **Licence and robots:** "© Copyright". `robots.txt` allows all.
- **Borrow:** a partner candidate for Ottoman and Mandate Damascus (§8). Its journal is a citable source family.

### German and European heritage archives

**9. The Syrian Heritage Archive Project (SHAP) and the Syrian Heritage Initiatives: [syrian-heritage.org](https://syrian-heritage.org/).**
- **Who and when:** started in 2013 by the Museum für Islamische Kunst (Staatliche Museen zu Berlin) and the DAI, funded by the German Foreign Office and the Gerda Henkel Foundation (*second-hand*). The DAI page gives 2013–2017; the work continued in "Stunde Null" and the Aleppo projects.
- **The platform** has Aleppo, Stories, Gallery, Map and Contribute sections. Its focuses are the archive itself ("photos, plans, maps and reports"), intangible heritage ("personal memories from Syria") and Aleppo, the last through Stunde Null, the damage mapping and the Aleppo Heritage Catalogue ([about](https://syrian-heritage.org/about-us/)).
- **Size:** over 100,000 images. The figures reported are 119,740 entries under the SYRHER project and "more than 120,000 data sets" (*second-hand*).
- **Spin-offs:** the refugee-guide museum programme Multaka. An SMB online offer on the memory of Aleppo's Bab al-Faraj clock tower. MIK support for rebuilding the Umayyad Mosque of Aleppo (*second-hand*).
- **Licence:** syrian-heritage.org shows only an imprint, privacy and cookie pages. Arachne's SYRHER page says "Licensed under Creative Commons", with the variant *unverified*.
- **Robots:** syrian-heritage.org allows all. smb.museum names ClaudeBot only with ordinary path rules, so it is allowed (crawl-delay 2).
- **Borrow:**
  - **The model:** a war-time archive built from scholars' private photographs, joined to a map and to stories.
  - **The records** are the best pre-2011 picture of the Old Cities of Aleppo and Damascus and of the Dead Cities.
  - **Licence first:** check the licence on single Arachne records before any reuse. If they are NC or ND, link only.

**10. iDAI.objects / Arachne: [arachne.dainst.org](https://arachne.dainst.org/).** The DAI's object and image database, which hosts SYRHER.
- **Robots:** allows all.
- **Borrow:** the stable Arachne ids, as identifiers on place and building records.

**11. The Aleppo Archive in Exile, BTU Cottbus: [page](https://www.b-tu.de/middle-east-cooperation/research/research-projects/aleppo-archive-in-exile).**
- **The plan:** a digital plan of the Old City of Aleppo (2017; second phase 2020), built from the cadastral plan held by SHAP and from the records of the Urban Historical Archive and Documentation Centre for Aleppo (*second-hand*).
- **Downloads:** plan PDFs, with a "References & Copyrights" file.
- **Stunde Null:** produced *Post-Conflict Documentation of a Historic Neighborhood: Suwayqat Ali Area* (arthistoricum.net, 2021, DOI 10.11588/arthistoricum.848; open access, licence *unverified*).
- **Borrow:** the Old City's quarters, streets and monuments as a place layer, from the plan's references. Check its copyright file before reuse.

**12. Ifpo, the Institut français du Proche-Orient: [ifporient.org](https://www.ifporient.org/).**
- **Who:** the heir of the French Institute of Damascus (1922) and the French Institute of Archaeology in Beirut (*general knowledge*). It has branches listed for Aleppo, Amman, Beirut, Damascus, Erbil and Palestine.
- **Licence:** "Ifpo © 2026. Tous droits réservés."
- **Holdings:**
  - **The photo library** is on MédiHAL (no. 12a).
  - **The library catalogue**, mediatheque.ifporient.org, timed out today.
  - **Unpublished images:** an ALIPH-funded project ($44,000, from January 2020) redocuments Ifpo's unpublished aerial and ground images of Syria, which became inaccessible when the Damascus premises closed (*second-hand*).
  - **Saint Simeon:** Ifpo lists a project "Numérisation et accès aux archives de Saint-Syméon" (*second-hand*).
- **12a. The Ifpo photo library on MédiHAL** ([Ifpo page](https://www.ifporient.org/ressources/phototheque-lifpo-medihal/)):
  - **Origin:** Ifpo began depositing images on MédiHAL as "a systematic deposit policy" (translated).
  - **Size and licences:** the HAL collection IFPOIMAGES held **17,927** records today. They break down as:
    - **9,921** under Etalab Licence Ouverte 2.0;
    - 3,648 CC BY-NC-ND 4.0;
    - 2,417 CC BY-NC 4.0;
    - 1,495 copyright;
    - 435 CC BY-ND 4.0;
    - 4 CC BY-NC-SA;
    - 4 CC BY 4.0.

    (One API count; see the method note: HAL's API disallows `/search/`.)
  - **What it holds:** many are Syrian photographs of the 1950s–1960s, for example the Azm Palace in 1950 and Isriye in 1960 (*second-hand*).
  - **For the founder:** the Licence Ouverte is the French state's open licence and requires attribution. It is not on the brief's list of open licences. Whether it may be treated like CC BY is a question for the founder (§8).
  - **Robots:** media.hal.science disallows ClaudeBot by name (`User-agent: ClaudeBot`, `Disallow: /`), and HAL's API disallows `/search/` for every agent. Under the brief, **the photo library is link-only**: no harvest from HAL under any name. The open images can reach the museum only if Ifpo supplies them directly (§8).
- **12b. The Presses de l'Ifpo on OpenEdition: [books.openedition.org/ifpo](https://books.openedition.org/ifpo/).**
  - **What it holds:** the Bibliothèque archéologique et historique and the Publications de l'Institut français de Damas, the series of Sauvaget, Dussaud, Elisséeff and the court-register studies (*general knowledge*).
  - **Rights:** set "for each book and each chapter" (legal page, translated). Many are freely readable in HTML; some are open access under OpenEdition's licence or CC (unverified per book).
  - **Robots:** allows all.
  - **Borrow:** the single best source family for Islamic and Ottoman Syria in French. Cite chapter by chapter; reuse text only where the book's own licence allows.
- **12c. The journal *Syria* (since 1920):**
  - **Where:** on [OpenEdition Journals](https://journals.openedition.org/syria/), "published by Ifpo with the CNRS", and on Persée for older volumes (*general knowledge*).
  - **Robots:** Persée's `robots.txt` disallows every agent, so link only. OpenEdition allows.
  - **Copyright:** volumes from 1920–1930 are US public domain by date, but their authors' death dates decide elsewhere.

**13. Arabic Collections Online, NYU: [aco.dlib.nyu.edu](https://aco.dlib.nyu.edu/).**
- **What it holds:** digitised Arabic printed books from NYU and partners. Among them are the Zahiriyya *fihris* volumes and other Damascus catalogues (*second-hand*).
- **Robots:** allows all.
- **Already on the drive:** Iraq's folder holds a clone of ACO's catalogue (`iraq-museum-raw/books-public-domain/aco/_aco-karms-clone/`). Filter it for Syrian imprints and Damascus subjects, rather than querying NYU again.

**14. The Collart-Palmyre project, University of Lausanne: [wp.unil.ch/collart-palmyre](https://wp.unil.ch/collart-palmyre/).**
- **What it is:** digitisation of Paul Collart's archives of the Baalshamin sanctuary, excavated by the Swiss mission in 1954–1956. The temple was destroyed in 2015 (*general knowledge*).
- **Size:** about 3,000 negatives, and some 8,000 documents in all, digitised by the Swiss Institute for Photographic Conservation. They are public on UNIL's Tiresias database (*second-hand*).
- **Licence:** not stated on the page.
- **Robots:** allows all.
- **Screening:** the page's body text names a blocked organisation. Screen anything taken from it.
- **Borrow:** "the record of a destroyed building" as a pattern. The Baalshamin record should be built from Collart, not from photographs of the destruction.

**15. The BnF Bibliothèques d'Orient and Gallica.**
- **Bibliothèques d'Orient: [heritage.bnf.fr/bibliothequesorient](https://heritage.bnf.fr/bibliothequesorient/en/accueil).**
  - **What it is:** a BnF portal with partner libraries of the Near East.
  - **Rights:** it says its sites "provide access to documents free of copy rights".
  - **Syria content** (*second-hand*): pages on the First World War and the mandates, the Army of the Levant's aerial photographs of Syria and Lebanon, the Agence Rol (negatives 1904–1927 on Gallica), and a 1922 tourism guide by the High Commission.
- **Gallica** answered with a Cloudflare challenge (403). Its reuse conditions (non-commercial reuse free with credit; commercial reuse by licence) are *general knowledge*; check the CGU and each item's rights statement.
- **Borrow:** the Army of the Levant aerial photographs as the Mandate's view of the land. Label them as such: they were taken by the mandatory power.

**16. Fondation Max van Berchem: [maxvanberchem.org](https://maxvanberchem.org/fr/).**
- **What it is:** the Geneva foundation of the epigrapher of the *Corpus Inscriptionum Arabicarum*. Its volumes on northern Syria and Aleppo are by van Berchem with Herzfeld and Sobernheim (*general knowledge*).
- **The Thesaurus d'Épigraphie Islamique** is listed among its publications. Its old domain, epigraphie-islamique.org, today shows a hosting company's holding page ("this domain is already registered"). **Do not link the old domain**; find the TEI's current address (§11).
- **Borrow:** dated Islamic inscriptions (ruler, date, building) are the hardest dating evidence for Ayyubid and Mamluk Syria.

### American archives and programmes

**17. Princeton's archaeological expeditions to Syria (1899–1900, 1904–1905, 1909).**
- **The photographs:** the Howard Crosby Butler Archive in Princeton's Department of Art and Archaeology holds more than 1,500 photographs of the Hauran, the Jabal Sim'an and the Dead Cities (*second-hand*). Publication needs written permission, with the credit line "Name of Collection, Department of Art and Archaeology, Princeton University". The `researchphotographs.princeton.edu` host did not resolve today.
- **The route maps** are on [maps.princeton.edu](https://maps.princeton.edu/). Several are marked "No Known Copyright" (*second-hand*). Robots allow, crawl-delay 10.
- **The published volumes**, *Syria: Publications of the Princeton University Archaeological Expeditions to Syria* (1907–1949), are digitised on [Heidelberg's digi](https://digi.ub.uni-heidelberg.de/) (`syria_div2_sectA_7` and others).
  - Robots allow.
  - Volumes before 1931 are US public domain by date.
  - For the EU rule check each author: Butler died in 1922 (*general knowledge*). Littmann and Prentice died later; check their dates.
- **Borrow:** the Dead Cities and the Hauran in 1900–1909, before the 20th-century villages grew over them. They are the base record for the UNESCO "Ancient Villages of Northern Syria" property.

**18. Dura-Europos at Yale: [duraeuropos.artgallery.yale.edu](https://duraeuropos.artgallery.yale.edu/).**
- **What it is:** "Dura-Europos: Excavating Antiquity", a Yale University Art Gallery site on the Christian building, the Mithraeum and the synagogue. The excavations of the 1920s–1930s were "sponsored by Yale University and the French Academy of Inscriptions and Letters".
- **Licence:** "Copyright © 2026 Yale University. All rights reserved."
- **The archive:** more than 18,000 Dura-Europos and Gerasa images are on Artstor (*second-hand*). Yale's 2011 open-access policy frees images of its public-domain objects (*second-hand*). The gallery's own site (artgallery.yale.edu) was bot-refused.
- **Borrow:** the excavation archive is split between Yale's objects, Damascus's rebuilt synagogue and the site, which was looted after 2011 (*general knowledge*). That split is an "objects and their journeys" story.

**19. ASOR Cultural Heritage Initiatives (CHI): [asor.org/chi](https://www.asor.org/chi/).**
- **What it is:** begun in 2014 under cooperative agreements with the US State Department ([reports page](https://www.asor.org/chi/reports)). It "publishes weekly and monthly reports from our documentation of cultural heritage damage". The early series was called the Syrian Heritage Initiative (SHI), with numbered incident reports (SHI 14-031 and so on). ASOR warns that weekly reports may contain unverified information (*second-hand*).
- **Licence:** "© 2026 ASOR. All rights reserved." Images are under CC BY-NC-SA 4.0. The Terms of Use page has no reuse grant for text.
- **Robots:** allows all.
- **Screening:** the reports name armed groups throughout. Take only dated facts about buildings (damaged, when, how), rewritten, never their attributions in a blocked name.
- **Borrow:** a monument's damage history with dated incident numbers as citations. With the Foundation for Jewish Heritage, ASOR ran the JCHI survey (no. 33).

**20. The Library of Congress.**
- **Robots:** `robots.txt` allows, crawl-delay 5. The `fo=json` search API answered with a Cloudflare challenge.
- **What it holds** (*general knowledge*): the G. Eric and Edith Matson Collection and the American Colony photographs. They include Damascus, Aleppo, Palmyra, Baalbek and the Hauran, 1898–1946, many marked "no known restrictions on publication".
- **Harvest:** a strong open image source if fetched politely through the site's item pages. Check each item's rights line; drop photographs of identifiable modern victims.

**21. The Getty: *The Legacy of Ancient Palmyra*: [about page](https://www.getty.edu/research/exhibitions_events/exhibitions/palmyra/about.html).**
- **What it is:** the Getty Research Institute's first online exhibition (February 2017), later relaunched with a classical Arabic translation as *Return to Palmyra* (*second-hand*). It shows the Institute's prints and photographs: Cassas's drawings engraved in 1799, Wood and Dawkins's *Ruins of Palmyra* (1753), and Louis Vignes's early photographs.
- **Licence:** "Except as noted below, this work is licensed under a Creative Commons Attribution 4.0 International Public License". The listed loan images "are expressly excluded".
- **Robots:** allows all.
- **Borrow:** the CC BY text and images, credited, minus the excluded list. The Getty's Open Content program is the route for the full-resolution images.

### Ancient-text corpora of Syria

**22. EbDA, Ebla Digital Archives: [ebda.cnr.it](https://ebda.cnr.it/index).**
- **What it is:** a digital edition of the Ebla royal archives (Tell Mardikh, mid-3rd millennium BCE), by CNR and Ca' Foscari. It has text browsing by edition and excavation number, word and sign indexes, and a bibliography.
- **Licence:** images are "copyright protected and property of the 'Italian Archaeological Mission to Syria' (MAIS)", "intended for personal, non-profit use of scholars and students". Publication "is strictly prohibited without prior written agreement".
- **Robots:** no `robots.txt`.
- **Borrow:** text ids and facts, cited. No images.

**23. RSTI, the Ras Shamra Tablet Inventory (Chicago, OCHRE): [ochre.lib.uchicago.edu](https://ochre.lib.uchicago.edu/).**
- **What it is:** the digital front end of the Ugarit tablet inventory since the 1929 excavations, with a web map.
- **Licence:** CC BY-NC-ND 4.0.
- **Robots:** no `robots.txt`.
- **Borrow:** tablet numbers (RS numbers) as identifiers; link only for content.

**24. Archibab: [archibab.fr](https://www.archibab.fr/).**
- **What it is:** the Collège de France's database of Old Babylonian archives, including the Mari letters (*general knowledge*; the home page shows only its title).
- **Robots:** `robots.txt` answers HTML.
- **Borrow:** Mari letter references, cited.

**25. Already on the drive:** Oracc, the CDLI catalogue (with Ebla, Mari, Emar and Tuttul tablets), Pleiades, Syriaca and EDH are in Iraq's and Turkey's folders (brief). Filter them for Syria instead of re-harvesting.

### Palmyra

**26. NEWPALMYRA: [newpalmyra.org](https://newpalmyra.org/).**
- **What it is:** "a community project to virtually reconstruct the architecture and cultural heritage of Palmyra, Syria, and share the results under open licenses" ([about](https://newpalmyra.org/about/)).
- **Contents:** models of the Arch, the Lion of al-Lat, the Theatre, the temples of al-Lat, Baalshamin and Bel, the Tetrapylon and the Tower of Elahbel. The home page counts 11 years, 2,985 photos and 8 models.
- **Licence:** CC0 (Creative Commons' 2015 announcement and the project's own pages, *second-hand*).
- **Its founder:** Bassel Khartabil, who documented Palmyra from 2005: detained in 2012, with an execution reported in 2017 (about page).
- **Robots:** no `robots.txt`.
- **Screening:** the home page names a blocked organisation in its text. Screen what is taken.
- **Borrow:** the most open Palmyra source there is. Use the CC0 models and photographs, credited anyway. Give Khartabil a person record, built from sources, as part of the story of the people who documented Syria.

**27. The Palmyra Portrait Project, Aarhus University: [projects.au.dk/palmyraportrait](https://projects.au.dk/palmyraportrait).**
- **What it is:** a corpus of Palmyrene funerary portraits, led by Rubina Raja, with recent monographs (February 2026).
- **Open data:** a SketchUp reconstruction of the Hypogeum of Hairan, overlays of its paintings and Ingholt's 1925 tomb sketch. A licence is not shown on the page.
- **Robots:** no `robots.txt`.
- **Borrow:** Palmyrene funerary busts are objects (brief): records with their museum, findspot at site level and the published catalogue number.

**28. Iconem and the Institute for Digital Archaeology.**
- **[Iconem](https://iconem.com/):** Paris, 3D surveys of Palmyra, Aleppo, Krak and others (*general knowledge*); "© 2021 Iconem. All rights reserved".
- **[The Institute for Digital Archaeology](https://digitalarchaeology.org.uk/):** the replica of Palmyra's Arch shown in London, New York and Geneva in 2016 (*second-hand*). Its robots names ClaudeBot only in a Squarespace default list, which allows.
- **Screening:** both home pages name a blocked organisation.
- **Borrow:** link only.

**29. The French Ministry of Culture's "Grands sites archéologiques": [archeologie.culture.gouv.fr](https://archeologie.culture.gouv.fr/proche-orient/en/mari).** Multimedia sites on Mari (the French mission directed by Parrot, Margueron and Butterlin, until 2010) and Palmyra, with Collart's images credited "UNIL – Fonds Collart" (*second-hand*). The pages are a JavaScript shell; not read. Link only.

### United Nations and international heritage bodies

**30. UNESCO.**
- **Robots:** `ich.unesco.org` and `whc.unesco.org` both disallow ClaudeBot by name and signal `ai-train=no, use=reference`. Link-only.
- **The project and its Observatory** (*second-hand*):
  - **The project:** "Emergency Safeguarding of the Syrian Cultural Heritage" was funded by the EU and co-financed by Flanders (€2.5 million, 2014–2018).
  - **The Observatory:** UNESCO's Beirut office set up the Observatory of Syrian Cultural Heritage in March 2014, to collect information on damage, destruction, looting and the disruption of intangible heritage.
  - **Training:** more than 125 professionals by April 2016.
- **World Heritage:** Syria's six properties (*general knowledge*): Ancient Damascus, Ancient Bosra, Palmyra, Ancient Aleppo, Crac des Chevaliers and Qal'at Salah El-Din, and the Ancient Villages of Northern Syria. All six were put on the List in Danger in 2013.
- **Borrow:** link UNESCO pages as citations. Restate their facts; never copy text.

**31. UNITAR-UNOSAT: [unitar.org/maps](https://unitar.org/maps); [Aleppo page](https://unitar.org/sustainable-development-goals/satellite-analysis-and-applied-research/whs-aleppo).**
- **The 2014 report** reviewed 18 cultural heritage areas and found 290 affected locations: 24 destroyed, 104 severely damaged, 85 moderately damaged and 77 possibly damaged (*second-hand*, UNITAR press release of December 2014).
- **The Aleppo study:** *Five Years of Conflict: The State of Cultural Heritage in the Ancient City of Aleppo*, by UNESCO and UNITAR. It assessed 518 sites (*second-hand*) and found that "more than 10 percent of the historic buildings of Aleppo were destroyed" up to the end of the fighting in December 2016 (page, today). The page calls the joint work "an objective UN assessment … free from political bias and founded on scientific methods".
- **Licence:** UNITAR's legal page allows educational and non-commercial use. "Reproduction or translation of substantial portions" needs "explicit, prior authorization in writing".
- **Robots:** allow. unosat.org has no `robots.txt`.
- **Borrow:** the UN's damage classes (destroyed, severely, moderately, possibly damaged) as the vocabulary of damage events. Cite each building's class to the report; never redraw their maps.

**32. ALIPH, the World Monuments Fund and CyArk.**
- **ALIPH** ([site](https://www.aliph-foundation.org/en), robots crawl-delay 10):
  - **Syria funding:** Syria was to receive $5 million in ALIPH's July 2025 round, including for Palmyra (*second-hand*, The Art Newspaper).
  - **Ifpo:** it funds Ifpo's image project (no. 12).
  - **Anniversary:** ALIPH marked its tenth anniversary in Abu Dhabi on 25 November 2026 (home page).
- **The World Monuments Fund** worked with the Aga Khan Trust on Aleppo's citadel in 2002–2010 (*second-hand*).
- **CyArk:** "All Content © 2026 CyArk & Partners. All Rights Reserved". Its Open Access programme is separate; check for Syrian records.
- **Borrow:** who restored what, when and with whose money, as `story_roles`.

**33. The Foundation for Jewish Heritage, with ASOR (JCHI): [foundationforjewishheritage.com](https://www.foundationforjewishheritage.com/jewish-heritage-of-iraq-and-syria).**
- **The survey:** a page "Jewish Heritage of Iraq and Syria" on its partnership with ASOR to map the sites. The final report ([ASOR PDF](https://www.asor.org/wp-content/uploads/2019/06/JCHI-Final-Report-for-Public-Release_CIRCULATION-DRAFT-FINAL.pdf), not opened) catalogues **368** Jewish built-heritage sites in Iraq and Syria (*second-hand*). A 2020 US State Department report, citing it, gave 62 per cent of Syria's Jewish sites as poor, very bad or beyond repair (*second-hand*).
- **Licence and robots:** "© 2025". `robots.txt` signals `search=yes, ai-input=yes`, crawl-delay 10.
- **Borrow:** the site list and condition classes, at town precision only (§9).

**34. EAMENA: [eamena.org](https://eamena.org/).**
- **Who and how big:** Oxford with Leicester and Durham.
- **Access:** its database hides coordinates in public mode. Its datasets are CC BY 4.0 on Zenodo (*second-hand*, Iraq survey).
- **Robots:** allow.
- **Borrow:** the coordinate policy, as in Iraq.

**35. Syrian heritage NGOs abroad.**
- **[Heritage for Peace](https://www.heritageforpeace.org/):** a Spanish-registered NGO (*general knowledge*). It published the "Damage to Syria's Heritage" newsletters and response summaries. Its project pages include a No Strike List for Aleppo and the protection of the Jabal Zawiya sites (Idlib). No robots.txt; licence not read.
- **APSA, the Association for the Protection of Syrian Archaeology** (apsa2011.com): a heritage documentation network of Syrian archaeologists. It answered Cloudflare error 522 today. Its terms are unread; check its framing before use.
- **SHIRIN, Syrian Heritage in Danger: an International Research Initiative and Network:** its domain shirin-international.org **now serves an Indonesian gambling site**. Do not link it; look for its archived pages.
- **ARCH International** (archinternational.org, Washington DC, 2013, *second-hand*): timed out today.

### The Aga Khan network

**36. The Aga Khan Trust for Culture (AKTC), Archnet and AKDC@MIT.**
- **AKTC in Syria** ([page](https://the.akdn/en/where-we-work/middle-east/syria/cultural-development-syria)):
  - **Citadels:** since 1999, under a memorandum with DGAM, AKTC restored the citadels of Aleppo, Masyaf and Qal'at Salah al-Din. The work was completed in 2008 (*second-hand*).
  - **Souks:** since the war it has rebuilt Aleppo's souks section by section (Souk al-Saqatiyya, Souk al-Mahmas and others; *second-hand*). The page has features titled "The Aleppo souk, crucible of memory" and "A window of hope – Reviving Aleppo's historic souks".
  - **Robots:** `robots.txt` names ClaudeBot and allows it.
- **[Archnet](https://www.archnet.org/):** bot-refused today (Vercel challenge, 429). Its terms (*second-hand*): material "unless otherwise noted" is available "on the terms of" CC BY-NC 4.0, with AKTC-related content possibly under other rights. It has site records for the souk rehabilitations and for Masyaf.
- **AKDC@MIT** ([site](https://libraries.mit.edu/akdc/)) holds photographic collections of Islamic architecture. Its pages mention CC BY-NC. Link per item.
- **Borrow:** Archnet's site records as identifiers and leads. The AKTC projects as dated restoration events on each building.

### Manuscripts, photographs and travellers' archives

**37. HMML / vHMML: [hmml.org](https://hmml.org/).**
- **Robots:** both hosts disallow ClaudeBot by name (`ai-train=no`). Link-only.
- **Holdings** (*second-hand*): Syrian repositories include the Greek Orthodox Patriarchate of Antioch library in Damascus (316 manuscripts in the Reading Room), the Melkite Greek Catholic Patriarchate library, and the Syriac Orthodox Archdioceses of Homs (382 digital surrogates) and Aleppo.
- **Use:** cite HMML project numbers on manuscript records; never harvest.

**38. The Syriac Orthodox Patriarchate's manuscripts: [page](https://syriacpatriarchate.org/st-aphrem-theological-seminary/patriarchal-collection-manuscripts/).**
- **Where the collection is:** in Mardin (about 1,400 manuscripts, digitised by HMML), Charfet in Lebanon (about 2,200, being digitised by the Syriac Catholic Patriarchate) and Damascus (about 500, partly digitised in 2000, with a new project from December 2014; *second-hand* for the Damascus detail).
- **Licence and robots:** not stated; robots allow.
- **Borrow:** the dispersal of one patriarchal library across three countries is a story of its own.

**39. e-ktobe (Syriac manuscript catalogue, CNRS-IRHT).** Neither e-ktobe.org nor mss-syriaques.org resolved today; a 2017 sheet gives a beta at syriac.msscatalog.org (*second-hand*). Open check.

**40. Manar al-Athar, Oxford: [manar-al-athar.ox.ac.uk](https://www.manar-al-athar.ox.ac.uk/).**
- **What it is:** high-resolution, searchable images of the late antique and Islamic Middle East. The site now redirects to manar.arch.ox.ac.uk. It has large Syrian sets; its own example is "Aleppo – Great Mosque".
- **Terms** ([copyright page](https://manar.arch.ox.ac.uk/en/copyright.html)): "Photographs are provided free, downloadable at high resolution, for teaching, research, and publication in educational or academic publications". The credit line "name of the photographer/Manar al-Athar" must be used, and "We do not fill out forms for permissions". "© 2022 - Manar al-Athar Project, University of Oxford."
- **Robots:** allows, crawl-delay 10.
- **For the founder:** this is not a Creative Commons licence and not on the whitelist. Whether islam.museum counts as an "educational … publication" is the founder's call (§8). Until then, link only.

**41. Monuments of Syria, by Ross Burns: [monumentsofsyria.com](https://monumentsofsyria.com/).**
- **What it is:** begun in mid-2011 by the author of *Monuments of Syria* (Arabic title "أوابد سورية"). It has an indexed gazetteer of places, an atlas, a Syria Conflict section and a running "STOP PRESS" log.
- **Licence:** "Copyright © 2026". Robots allow.
- **Borrow:** the place index as a checklist for Fable's site records; cite the book, not the site, where possible.

**42. The Gertrude Bell Archive, Newcastle: [gertrudebell.ncl.ac.uk](https://gertrudebell.ncl.ac.uk/about).**
- **What it is:** "over 10,000 items including correspondence, diaries, photographs", on the UNESCO Memory of the World register since 2017.
- **Syria:** Bell's Syrian journeys of 1905 (*The Desert and the Sown*), 1909 and 1911 photographed the Hauran, the Dead Cities, the Euphrates and Damascus (*general knowledge*).
- **Use:** Bell died in 1926, so Bell's photographs are public domain. The scans carry Newcastle's credit and fee terms (Iraq survey).

**43. Europeana: API (search.json, demo key, today).**

| Query | All results | Openly reusable |
|---|---:|---:|
| Syria OR Syrie OR Syrien OR سوريا | 37,572 | 18,163 |
| Damascus OR Damas OR Damaskus OR دمشق | 47,314 | 6,397 |
| Aleppo OR Alep OR Halab OR حلب | 3,560 | 2,278 |
| Palmyra OR Palmyre OR Tadmor OR تدمر | 2,262 | 880 |
| Homs OR Hama OR Hamah | 1,887 | 852 |
| Krak des Chevaliers OR "Crac des Chevaliers" | 627 | 327 |
| Latakia OR Lattaquié OR Laodicea | 623 | 276 |
| Bosra OR Bostra | 583 | 103 |
| Dura-Europos OR Doura-Europos | 565 | 364 |
| Ugarit OR Ougarit OR "Ras Shamra" | 63 | 12 |

- **What these counts are:** keyword hits. "Damas" also matches surnames and damask cloth, so the Damascus line is inflated. "Palmyra" also matches places in the Americas.
- **Screening:** many open "Syria" items are press photographs since 2011. The hard-block title screen and the no-photographs-of-victims rule apply to every item.
- **Licence:** metadata CC0; each item has its own `edm:rights`.
- **Borrow:** filter `reusability=open`, then keep objects, places, maps and pre-1950 photographs.

**44. Google Arts & Culture** ([site](https://artsandculture.google.com/)): it hosts SHAP's story "The Cultural Landscape of Syria: Preservation and Archiving in Times of War" (*second-hand*). Platform terms; link only.

**45. Wikipedia: coverage and gaps (API, today).**
- **English:**
  - "History of Syria" 128,134 bytes;
  - "Timeline of Syrian history" 10,954;
  - "List of museums in Syria" 2,166; the category "Museums in Syria" has 12 articles and 4 subcategories;
  - "National Museum of Damascus" 17,744; "National Museum of Aleppo" 10,800; "Idlib Museum" 5,108; "Deir ez-Zor Museum" 4,384; "Raqqa Museum" 6,504;
  - "Directorate-General of Antiquities and Museums" 9,268;
  - "National Library of Syria" 7,530; "Zahiriyya Library" 14,094;
  - "Citadel of Damascus" 44,789; "Dura-Europos" 97,962; "Aleppo Codex" 33,299;
  - "Ebla tablets" 10,371; "Ugaritic texts" 11,247;
  - "NEWPALMYRA" 8,267; "Manar al-Athar" 5,828.
  - **No article under these titles:** "Palmyra Museum", "Hama Museum", "Suwayda Museum", "Latakia Museum", "Bosra Museum", "Ma'arra Mosaic Museum", "Archives of Mari", "Syrian Heritage Archive Project".
- **Arabic:**
  - "تاريخ سوريا" 163,059 bytes;
  - "المتحف الوطني بدمشق" 35,499;
  - "متحف السويداء الوطني" 14,881;
  - "متحف حلب الوطني" 12,668;
  - "المكتبة الظاهرية" 11,746;
  - "متحف دير الزور" 10,779;
  - "المكتبة الوطنية السورية" 9,502;
  - "متحف معرة النعمان" 8,058;
  - "متحف طرطوس" 7,766;
  - "متحف تدمر" 6,678;
  - "متحف اللاذقية" 6,194;
  - "متحف حماة" 6,140;
  - "متحف إدلب" 2,536.
  - No article under the title "المديرية العامة للآثار والمتاحف".
- **Use:** Arabic Wikipedia is the fuller free narrative on Syria's museums. It is a source for entity facts only (names, dates, places, from a recorded revision), never for prose.

**46. Gazetteers.**
- **Pleiades:** pleiades.stoa.org now disallows ClaudeBot (and other AI agents) by name, so its site is link-only. The CC BY dumps already in Iraq's folder came from atlantides.org, which has no `robots.txt` today. Filter them for Syria and record their licence and source.
- **Syriaca.org:** CC BY 4.0; its `robots.txt` "welcomes" AI crawlers to the content pages, with only `/search` disallowed. It covers Syriac places and persons.
- **The iDAI.gazetteer** answered "Application Blocked" (503) today.
- **Gap:** no open gazetteer joins Syria's Ottoman *sanjaks* and *kazas*, the Mandate states (Damascus, Aleppo, the Alawite State, Jabal Druze, the Sanjak of Alexandretta) and today's governorates and districts, with Arabic, Kurdish, Syriac, Armenian and Turkish names.

### Community heritage

**47. Syriac and Aramaic heritage.**
- **[Syriaca.org](https://syriaca.org/):**
  - **What it holds:** the Comprehensive Bibliography on Syriac Studies ("over 27,000 publications"), the Syriac Gazetteer and the Syriac Biographical Dictionary.
  - **Licence:** CC BY 4.0.
- **[The Digital Syriac Corpus](https://syriaccorpus.org/):**
  - **What it holds:** TEI texts in classical Syriac.
  - **Licence:** "The TEI XML editions are copyrighted by the encoders and released under CC-BY 4.0. All Syriac base texts are in the public domain."
- **[Beth Mardutho](https://bethmardutho.org/):**
  - **What it holds:** the SEDRA dictionaries, the *Hugoye* journal, Simtho, Qoruyo OCR and a library catalogue.
  - **Licence:** "©️Beth Mardutho".
- **Borrow:**
  - **Syriaca's URIs** as identifiers for Syriac places, persons and works.
  - **Ma'loula:** its Western Aramaic as a living-language record (*general knowledge*; sources to gather).

**48. Armenian heritage.**
- **The Armenian Genocide Museum-Institute** ([genocide-museum.am](https://genocide-museum.am/)): it documents the deportations to Deir ez-Zor and Ras al-Ayn in 1915–1916 (*general knowledge*). Robots allow; licence not read.
- **Deir ez-Zor:** the Armenian memorial church there was destroyed in 2014 (*general knowledge*; describe without naming the group).
- **[Houshamadyan](https://www.houshamadyan.org/home.html)** (Berlin): it reconstructs Ottoman Armenian town and village life, mostly in Anatolia. It is useful for the origins of the Armenians of Aleppo.
- **Gap:** I found no portal of the Armenian community of Aleppo or Damascus.

**49. Jewish heritage of Damascus, Aleppo and Qamishli.**
- **[Diarna](https://diarna.org/):** a geo-museum of Jewish sites; "© 2020 Digital Heritage Mapping. All Rights Reserved". Robots allow, crawl-delay 10.
- **JCHI:** see no. 33.
- **[The Aleppo Codex](http://www.aleppocodex.org/):** the Ben-Zvi Institute's site of the 10th-century codex kept in Aleppo's Great Synagogue until 1947 (*general knowledge*). Its `robots.txt` disallows every agent: link only.
- **[Yad Ben-Zvi](https://ybz.org.il/):** holds photograph collections of Syrian Jewry (*second-hand*, Ynet). Robots allow.
- **The National Library of Israel:** bot-refused.
- **Since 2024:** a "Jewish Heritage in Syria Foundation" is reported as the first Jewish organisation registered in Syria. Synagogues in Damascus and Aleppo are reported as being handed to Jewish custodians (*second-hand*).
- **Borrow:** the Jobar synagogue (destroyed 2014, *general knowledge*), Aleppo's Central Synagogue and the Damascus Jewish quarter as place records with dated events, at town precision for anything not public.

**50. Druze heritage.**
- **The Druze Heritage Foundation, London:** a registered UK charity (Charity Commission no. 1083454, *second-hand*). Its domain druzeheritage.org **now redirects to a slot-machine site**: do not link it.
- **Druze Studies at the University of Kansas** ([druze.ku.edu](https://druze.ku.edu/)): publishes the open-access *Druze Studies Journal* and holds conferences (2025; 2027 call open). Its licence per article is unread.
- **Borrow:** the Druze strand of Jabal al-Arab (Suwayda) from academic sources, labelled in the community's own terms.

**51. Ismaili heritage.** The [Institute of Ismaili Studies](https://www.iis.ac.uk/) answered 403. Its manuscript holdings and its work on Salamiyah and the Nizari castles of the Jabal Bahra (Masyaf, Qadmus, Kahf; *general knowledge*) are to be checked in a browser.

**52. Kurdish heritage.**
- **The [Institut kurde de Paris](https://www.institutkurde.org/)** holds a library and press archive.
- **Exeter's [DAME](https://dame.exeter.ac.uk/en/landing/)** (Digital Archive of the Middle East) has a Kurdish Digital Archive and Kurdistan photo library.
- **Robots:** both allow.
- **What to take:** these cover Kurds across four states. For Syria take only heritage, language and pre-2011 history items, and screen every title with the brief's pattern and Turkey's conservative term.

**53. Alawite, Ismaili, Circassian, Turkmen and Bedouin heritage.** I found no dedicated digital heritage project for the Alawites, the Circassians of the Golan and Damascus, the Turkmen, or the Bedouin tribes. These strands will have to be built from academic books and articles.

### Memory and oral history of Syrians abroad

**54. Oral-history and memory projects** (all *second-hand*; none openly licensed):
- **Syria Oral History (Syria Oral History Project):**
  - **Who and where:** begun at Utrecht University by Uğur Ümit Üngör, and now at NIOD in Amsterdam.
  - **Scale:** in 2018 it planned in-depth interviews with some 8,000 Syrians in the Netherlands.
  - **Access:** not public.
- **Syrian Voices** (Oxford TORCH and the Oxford Community History network):
  - **What it is:** a participatory archive of about 50 testimonies of Syrians resettled in the UK.
  - **Where it goes:** to be archived at the British Library.
- **Refugee Lives Oral History Project, 2015–2022** (Duke University, Rubenstein Library): interviews including Syrians, "open for research".
- **Palestinian refugees in Syria:** a UCLA MEAP project with Carleton University preserved about 700 hours of interviews with elderly Palestinian refugees in Jordan, Lebanon and Syria (2009–2015).
- **SHAP's intangible-heritage strand** (no. 9) collects "personal memories from Syria".
- **Rules for all of them:** testimonies of the living are personal data. Cite published, consented excerpts only; no personal records; no faces.
- **Borrow:** "testimony" as a record type with consent stated (as in Iraq's Kurdistan Memory Programme).

## 3. Patterns that work

- **A war-time archive built from scholars' photographs**, joined to a map and to stories (SHAP).
- **A destroyed building rebuilt from its excavator's archive** (Collart's Baalshamin) and **from tourists' photographs** (NEWPALMYRA, CC0).
- **An online exhibition with an open licence and an exclusion list** (the Getty's Palmyra: CC BY 4.0, loans excluded). A clean model for our own mixed-rights pages.
- **A UN damage vocabulary**: destroyed, severely damaged, moderately damaged, possibly damaged (UNITAR-UNOSAT), with dated imagery.
- **Dated incident numbers as citations** (ASOR's SHI/CHI reports).
- **A city plan from the cadastre** (BTU's Aleppo plan, SHAP's cadastral sheets).
- **A text corpus with identifiers per tablet** (EbDA, RSTI), and **per Syriac text and place** (Digital Syriac Corpus, Syriaca URIs).
- **A dispersed library traced to its pieces** (the Syriac Orthodox Patriarchate's manuscripts in Mardin, Charfet and Damascus).
- **A photo library deposited in an open repository with a licence on every image** (Ifpo on MédiHAL).
- **Open APIs:** Europeana, Wikipedia, Wikisource; Syriaca's and the Digital Syriac Corpus's downloads; the Pleiades dumps on atlantides.org.

## 4. Contested history: how institutions present it today

The founder's decision is **labelled perspectives**: Sunni, Alawite, Druze, Christian, Kurdish, Ismaili and academic views, each labelled and cited, with no verdict in the museum's voice. What follows is only how institutions present each topic online, from what I read. It is a starting map of whose voices exist, not museum text.

**The Arab Kingdom and the Mandate (1918–1946).**
- **The state's own account:** syrianhistory.com tells it through the office-holders and governments from the Faisali era.
- **The French account:** the BnF and the French Ministry of Culture present it through the mandatory power's own record: the Army of the Levant's aerial photographs, the High Commission's tourism guide, Ifpo's founding as the French Institute of Damascus.
- **The Mandate states:** the states of Damascus and Aleppo, the Alawite State, Jabal Druze and the Sanjak of Alexandretta are told separately by each community's historians. Alexandretta's 1939 transfer to Turkey is told differently in Damascus and Ankara.
- **What it needs:** French, Syrian, Turkish and academic perspectives, each labelled.

**Hama 1982.** No heritage body I read presents it.
- **The record:** the destruction of the old city's quarters, mosques and churches is told in academic histories and human-rights reports (*general knowledge*; sources to gather).
- **Under the founder's decision:** UN and academic sources only, framed on the people and the city's lost fabric (the Azm Palace of Hama, the old quarters, the norias), with the casualty figures given as a range with their sources, never one number in the museum's voice.

**The war since 2011 and Syria's heritage.**
- **Who tells it:** the UN (UNESCO, UNITAR-UNOSAT), ASOR, SHAP, Heritage for Peace, APSA, ALIPH, the Aga Khan Trust, and the Palmyra and Aleppo projects. Each tells damage and rescue at its own sites.
- **Who is named:** nearly all their texts name armed groups, among them blocked ones, and many attribute the damage to one side or another.
- **How we tell it:** under the hard block and the founder's decision, the museum tells it **only as the acts of "an armed group" or "armed groups"**, or of named state forces where UN sources attribute them. The subjects are the Old City of Aleppo and its Umayyad Mosque and souks; Palmyra (Baalshamin, Bel, the Arch, the museum); the Dead Cities; Krak des Chevaliers; Ma'arra, Raqqa, Deir ez-Zor and Dura; the looting of tells; and the rebuilding.
- **Sources:** UN, UNESCO, academic and heritage sources, taking only items whose titles do not name a blocked group, rewritten in our words.

**The museums in the war.**
- **What happened:** the evacuation of the collections to Damascus, the closures of 2012, the reopenings of 2018, 2019 and 2025, and the 2025 loss at the National Museum are told by DGAM and the press.
- **What it needs:** DGAM's account, the UN's and the academic accounts, labelled. The figures differ and must stay attributed.

**The transition since December 2024.**
- **What is visible:** the renaming of the national library, the rebuilt DGAM site, the reopened museum, the "recovered treasures" exhibition, and the handing of synagogues to Jewish custodians are all dated, visible changes.
- **The rule:** record state facts (offices, dates, names of institutions) from official, UN and academic sources. Never name an armed group in a person's record (brief).

**The Golan.**
- **How it is presented:** heritage of the Golan's villages and the destroyed town of Quneitra is presented by Syrian sources as occupied territory. Israeli sources present it under Israeli administration (*general knowledge*).
- **Under the founder's decision:** UN terms and resolutions as the frame, with each perspective labelled; the museum gives no verdict.

**Communities' own histories.** Each community tells its own story on its own site, when it has one: Syriac, Armenian, Jewish, Druze, Kurdish and Ismaili. The Alawites, Circassians, Turkmen and Bedouin have almost nothing online that I found.

**Pattern across all of them:** each institution presents one perspective, on its own site, in its own language. The museum's contribution is to put them **side by side**, labelled, cited and dated, in a `perspectives` block on the event record.

## 5. The gap no digital museum fills today

**No one tells Syria, with every people of the land in the main story, as one cited museum.** Specifically:

1. **One story from the Orontes Palaeolithic to today.**
   - **The story:** the first farmers of the Euphrates bend (Abu Hureyra, Mureybet, Jerf el-Ahmar), then Ebla, Mari, Ugarit, Qatna and Yamhad, then the Aramaeans and Damascus. Then Assyria, Persia, the Seleucids, Rome and Byzantium, Palmyra, Dura and Bosra, and the Ghassanids. Then the conquest, the Umayyads of Damascus, the Hamdanids, the Crusades, Nur al-Din and Saladin, the Ayyubids and Mamluks. Then the Ottomans, the Arab Kingdom, the Mandate, independence and today.
   - **Who has what today:** the ancient corpora stop at the 3rd century, Palmyra is told alone, and the Islamic centuries have no digital museum at all.
2. **The Islamic centuries as the heart, not an epilogue.**
   - **The subjects:** the Umayyad Mosque and its mosaics; Qasr al-Hayr; the madrasas, bimaristans and tombs of Nur al-Din and the Ayyubids; Mamluk Aleppo and Damascus; the shrines; the Ottoman khans, *takiyyas* and hajj route; the scholars of Damascus (the Zahiriyya, the Umayyad Mosque circles).
   - **The sources:** Sunni sources come first. Shi'i, Alawite, Druze and Ismaili sources are labelled. Today they live in the Presses de l'Ifpo, the Zahiriyya catalogues and Arabic books, not in a museum.
3. **Every community as a full strand:** Sunni Arabs, Alawites, Druze, Ismailis, Twelver Shi'a, Christians of every church, Kurds, Turkmen, Circassians, Armenians, Assyrians and Arameans, Jews and Palestinians in Syria.
4. **Open licences.** Nothing Syrian-run that I read is openly licensed. Our CC0 data and CC BY-SA prose would be a first. NEWPALMYRA, the Getty Palmyra pages, Syriaca and part of Ifpo's photo library show it can be done.
5. **Objects joined to their places.** Syrian objects are in Damascus, Aleppo, Idlib, the Louvre (Mari, Ugarit), Berlin (Tell Halaf, the Aleppo Room), Yale (Dura), the Met, Copenhagen (the Danish Hama expedition) and Istanbul. They need to be joined to their site, excavator and journey: division of finds, purchase, looting, return.
6. **A place layer for Syria.** No open gazetteer joins ancient, Ottoman, Mandate and modern names and units (no. 46).
7. **Durability:**
   - three heritage domains are lost to gambling or parking (SHIRIN, the Druze Heritage Foundation, the TEI);
   - the main Syrian university sites did not answer;
   - the national library has no site.

   A static museum in git outlives them.
8. **Labelled perspectives on the hard questions** (§4), which no Syrian or foreign site offers side by side.

## 6. The strongest open sources to harvest

In order of value, each with its condition:

1. **NEWPALMYRA** (CC0, per the project): models and photographs of Palmyra. Credit anyway; screen the text.
2. **The Getty's *Legacy of Ancient Palmyra*** (CC BY 4.0), minus the excluded loan images listed on its about page.
3. **Ifpo's photo library, but not from HAL:** the 9,921 images under Licence Ouverte 2.0 and the 4 under CC BY. MédiHAL bars ClaudeBot, so this needs two things: the founder's ruling that the Licence Ouverte counts as open, and Ifpo supplying the files or an export itself (§8).
4. **Syriaca.org and the Digital Syriac Corpus** (CC BY 4.0; Syriac base texts public domain): places, persons, works and texts.
5. **Public-domain books by date** (pre-1931 in the US; author dead more than 70 years elsewhere):
   - the Princeton expedition volumes (Heidelberg, checking authors);
   - de Vogüé's *Syrie centrale* (1865–1877);
   - Wood's *Ruins of Palmyra* (1753);
   - Cassas (1799);
   - Sauvaget's early works by author date;
   - Bell's *The Desert and the Sown* (1907);
   - van Berchem's *Corpus Inscriptionum Arabicarum* volumes by author date;
   - the 1920s *Syria* volumes by author date.
6. **CC0 and open museum harvests already on the drive:** the Met, Cleveland and Penn data (data CC BY 4.0, images not open) in Iraq's and Turkey's folders, filtered to Syria. Also the Louvre's open data, metadata only (its robots bars ClaudeBot from images).
7. **Europeana** filtered to `reusability=open`: 18,163 hits for "Syria OR Syrie OR Syrien OR سوريا". Screen titles; drop news photographs of people.
8. **The Library of Congress** photographs marked "no known restrictions", item by item through the site, at the crawl-delay.
9. **Pleiades** (CC BY, from atlantides.org dumps already on the drive), **EAMENA Zenodo datasets** (CC BY 4.0, coarse locations), and **Wikidata** (CC0) for the modern frame.
10. **Syrian official texts.** Law No. 62 of 2013 (Legislative Decree 62/2013 on copyright and related rights) excludes from protection, in Article 4(a)(3), "laws, regulations, judicial rulings, arbitral awards, international agreements, administrative decisions and all other official documents and their official translations". Article 4(b) protects a compilation of them if its selection or arrangement is original.
    - **Term** (articles 19–24): life plus 50 years. Joint works: 50 years after the last author's death. Audiovisual and collective works, and anonymous works: 50 years from first publication. Applied art: 25 years. Databases: 15 years. Article 24 puts expired works in the public domain.
    - **Sacred books** are excluded "except their designs, their style of writing and the recording of recitations" (Article 4(a)(2)).
    - **Source:** Arabic Wikisource's transcription of the law, read today; the Arabic text is also on [WIPO Lex](https://www.wipo.int/wipolex/en/legislation/details/17231). Check against the gazette before relying on it.
    - **What it allows:** DGAM's laws and decisions, the antiquities law (Law No. 222 of 1963 and its amendments, *general knowledge*) and official gazette texts are reusable. DGAM's website text and photographs are not "official documents" in this sense, and stay all rights reserved.

## 7. Sources to cite by link only

| Source | Why link only |
|---|---|
| DGAM site, its museums' pages | "All Rights Reserved 2025" |
| National Library of Syria; Zahiriyya | No site; cite printed catalogues |
| syrianhistory.com, Damascus History Foundation | All rights reserved; robots unreadable (syrianhistory.com) |
| SHAP / Arachne SYRHER | Licence variant unverified; confirm per record first |
| Presses de l'Ifpo, *Syria* journal | Rights per book, chapter and article; Persée bars all agents |
| Ifpo photo library on MédiHAL (all of it) | media.hal.science bars ClaudeBot; 7,999 of the 17,927 records are NC, ND or copyright anyway (no. 12a) |
| Princeton Butler photographs | Written permission required |
| Yale Dura site and archive | All rights reserved; gallery site bot-refused |
| EbDA, RSTI, Archibab | © MAIS; CC BY-NC-ND; no licence shown |
| Collart-Palmyre, Palmyra Portrait Project | Licence not stated |
| Iconem, IDA, CyArk | All rights reserved |
| Gallica, BnF items with rights | Per-item terms; Cloudflare |
| Manar al-Athar | Academic-use terms, not on the whitelist (pending the founder) |
| Monuments of Syria, Beth Mardutho, Diarna, FJH | Copyright notices |
| UNESCO (ICH, WHC, Observatory) | ClaudeBot barred; `ai-train=no` |
| UNITAR-UNOSAT | Substantial reproduction needs written permission |
| ASOR CHI | All rights reserved; images NC-SA |
| HMML / vHMML | ClaudeBot barred; no redistribution |
| Aleppo Codex | robots.txt disallows all agents |
| Penn Museum, British Museum, Smithsonian Cultural Rescue | ClaudeBot barred |
| Pleiades (website) | ClaudeBot barred; use the atlantides.org dumps |
| Archnet, AKDC | CC BY-NC (second-hand); bot-refused |
| Oral-history archives (NIOD, Oxford, Duke, UCLA) | Personal data; not public |
| Institut kurde, DAME, AGMI, Houshamadyan, KU Druze Studies | Terms unread; check per item |

## 8. Partnerships the founder might consider

Contact is outward-facing and the founder's decision; none has been made. Two licence rulings come first:
- **Etalab Licence Ouverte 2.0:** may it be treated like CC BY? It would open about 9,900 Ifpo images, if Ifpo supplies them (MédiHAL bars ClaudeBot).
- **Manar al-Athar's terms** ("free … for teaching, research, and publication in educational or academic publications", with credit): do they cover islam.museum?

Then the candidates, from the strongest case:
1. **DGAM**, for an open site list at governorate precision, museum records and a clear licence for its English and French texts.
2. **Ifpo**, for the Licence Ouverte question, for a direct export of its openly licensed Syrian images (HAL bars ClaudeBot), and for open access to Presses de l'Ifpo titles on Islamic Syria.
3. **The Museum für Islamische Kunst and the DAI (SHAP)**, for the SYRHER licence and a metadata export.
4. **The National Library of Syria**, for a catalogue of the Zahiriyya manuscripts, even a list.
5. **The Damascus History Foundation**, for Ottoman and Mandate Damascus records.
6. **The Getty and NEWPALMYRA**, to align Palmyra ids and credit lines.
7. **Syriaca.org**, for aligning Syriac persons and places (already CC BY).
8. **Princeton's Research Photographs**, for permission to reuse Butler's photographs of 1899–1909 (Butler died in 1922).
9. **Manar al-Athar**, for its terms as above.
10. **The Aga Khan Trust and Archnet**, for restoration records of the citadels and souks.
11. **The Syriac Orthodox Patriarchate**, the **Druze Studies programme at Kansas**, the **Institute of Ismaili Studies** and the **Jewish Heritage in Syria Foundation**, for community records in each community's own terms. Each would be labelled.

## 9. Sensitive areas

- **Looting and trafficked antiquities.**
  - **What happened:** tells were looted on a large scale after 2011, at Apamea, Dura, Mari, Ebla and in the Hauran (*general knowledge*; Apamea's and Dura's satellite images are widely published).
  - **How to record it:** returns as dated events, naming the receiving and sending institutions. DGAM's "Exhibition of Recovered Archaeological Treasures" is one.
  - **References:** ICOM's Emergency Red List for Syria (2013) and the INTERPOL database (*general knowledge*; not read today).
  - **Never** publish findspots, depths or coordinates of unexcavated or looted tells. Never publish dealer or collector leads.
- **The destruction of 2012–2017, without naming groups.**
  - Write "an armed group", "armed groups", "the fighting in Aleppo (2012–2016)", "the occupation of Palmyra (2015–2017)".
  - Build from UN, UNESCO, ALIPH, ASOR CHI and academic sources.
  - Screen every title with the `BLOCKED` pattern; record only counts of what was dropped.
  - Do not quote any page whose quoted words name a blocked group. That includes six of the pages surveyed here (named in the screening note above).
  - Do not reproduce propaganda images of the destruction, and do not describe them shot by shot. Show the place before and after, from heritage photography (Collart, Butler, Bell, Getty, NEWPALMYRA).
  - **People:** the killing of Palmyra's former antiquities director Khaled al-Asaad in 2015 (*general knowledge*) is told as the life and work of a scholar. No image of the killing; the perpetrators only as "an armed group".
- **Hama 1982, detention and mass graves.**
  - **What to record:** events, with casualty ranges cited and labelled.
  - **What not to record:** no photographs of the dead or of exhumations, and none of identifiable detainees. Coordinates at district level at most. `human_remains: true` where the record says so.
- **Minorities at risk.**
  - **Who:** Alawites, Druze, Ismailis, Christians of every church, Yazidis of the Jazira and Afrin, Kurds, Armenians, Assyrians, Circassians, Turkmen and the last Jews.
  - **No living people:** no personal records of the living, and no faces of the living.
  - **Community terms:** each community's religion is described in its own terms, labelled.
  - **The north and north-east:** heritage claims under the de facto authorities there are recorded as perspectives, never settled. Screen every Kurdish-related title with Turkey's conservative term as well.
- **Where to give only coarse coordinates:**
  - unexcavated and looted tells;
  - village churches, monasteries and shrines in the Dead Cities, the Hauran, the Qalamun, the Jazira and the Khabur;
  - Druze, Alawite, Ismaili and Yazidi holy places outside towns;
  - Jewish sites and cemeteries;
  - mass graves;
  - any site that EAMENA or DGAM does not publish.

  Give the district or village, not the point.
- **Pictures of prophets and Companions.**
  - **Christian images:** many church icons and wall paintings in Syrian churches depict prophets: the Dura-Europos synagogue and baptistery paintings, the Ma'loula and Saydnaya icons, and the Mar Musa frescoes. So do the Dura synagogue's paintings of Moses, Samuel, Ezekiel and others, now in the Damascus museum (*general knowledge*).
  - **Shi'i devotional art:** at Sayyida Zaynab and Sayyida Ruqayya it may depict ʿAli, Hasan and Husayn.
  - **The rule:** keep these records, mark them `image_withheld: "depicts-prophet-or-companion"`, and download no image (brief). Nothing in the Dura synagogue's painted panels is to be shown.
- **Human remains.** Palmyra's funerary busts are objects and fine (brief). The hypogea's bones, the Dura siege-mine skeletons and the Ebla and Mari burials are records with `human_remains: true` where the source says so.

## 10. Things to avoid

- **Branding:** never use DGAM's, the Ministry's, a museum's, a church's or a shrine's name, logo or colours, and never look like an official Syrian site.
- **Images:** none from DGAM, Iconem, CyArk, Yale's Dura site, EbDA, Princeton's photographs, Manar al-Athar (until ruled), ASOR (NC-SA), Archnet (NC), Diarna, HMML, the Aleppo Codex site or Gallica items without an open statement. Only CC0, public domain or whitelisted images, credited.
- **Licence mixing:** CC BY (Syriaca, the Getty, Pleiades, EAMENA), Licence Ouverte (Ifpo, if ruled) and CC BY-SA (Wikipedia) material cannot be poured into CC0 `data/`. Cite, restate facts, keep ids.
- **AI-reservation signals:** UNESCO, HMML, vHMML, the British Museum, the Penn Museum, the Smithsonian's Cultural Rescue site and Pleiades' website disallow ClaudeBot. MédiHAL bars ClaudeBot too. Persée, the Aleppo Codex site and HAL's search API disallow all agents. Fable's build must not crawl them; read individual pages for citation only, where the rule allows even that.
- **Dead, hijacked and parked links:** shirin-international.org (gambling), druzeheritage.org (slot-site redirect) and epigraphie-islamique.org (parked). Also the old DGAM addresses, alassad-library.gov.sy (does not resolve) and arch-international.org (does not resolve). The build's link check should flag content drift, not only 404s.
- **Unverified figures:** check these before publication:
  - SHAP's 100,000–120,000;
  - syrianhistory.com's 10,000;
  - the Zahiriyya's 13,000;
  - the Damascus museum's closures and reopenings (2012, 2018, 2025) and the 2025 loss;
  - the Aleppo museum's reopening;
  - UNITAR's 290 and 518;
  - JCHI's 368 and 62 per cent;
  - ALIPH's $5 million;
  - the Collart 3,000 and 8,000;
  - Butler's 1,500;
  - Yale's 18,000;
  - the library's rename date.
- **Designated organisations:** the hard block applies in full. Nothing in this survey names or links one. None of the projects surveyed is by or sympathetic to one. Pages whose body names one are flagged above for screening.

## 11. Open checks for a browser session

- **DGAM:**
  - its full museum list and structure PDF;
  - whether the old Arabic site pages survive on the Wayback Machine;
  - whether AAAS is online.
- **The National Library of Syria:** an official site or page, and the rename decree.
- **The Damascus and Aleppo museums:** current opening status, and DGAM's account of the November 2025 loss.
- **SHAP and Arachne:** the licence on single SYRHER records, and the record count.
- **Ifpo:**
  - the médiathèque catalogue (timed out);
  - MédiHAL's Syria share of the 17,927 images, asked of Ifpo (HAL bars ClaudeBot);
  - which Presses de l'Ifpo titles are open access, and under what licence.
- **Bot-refused or unreachable sites:**
  - Yale's Art Gallery (the Dura collection's open-access status);
  - Europeana's web front;
  - Gallica (Syria sets and the CGU);
  - the QDL (Syrian items);
  - HathiTrust;
  - the National Library of Israel;
  - Archnet;
  - the Met;
  - the Institute of Ismaili Studies;
  - Damascus University and the University of Aleppo;
  - the Hebrew University's Center for Jewish Art (timed out);
  - APSA (522);
  - ARCH International;
  - the Arab Image Foundation;
  - e-ktobe;
  - Princeton's Research Photographs;
  - the iDAI.gazetteer.
- **Lost domains:** SHIRIN's and the Druze Heritage Foundation's current addresses, and the Thesaurus d'Épigraphie Islamique's new home.
- **Heritage offices of the de facto authorities** in the north and north-east: not surveyed here. If surveyed, screen with the brief's pattern and Turkey's conservative term, and list only heritage work.
- **Licences to confirm:**
  - NEWPALMYRA's CC0 on the models themselves;
  - the Palmyra Portrait Project's open data;
  - the Collart Tiresias database;
  - Heidelberg's licence for the Princeton volumes;
  - ACO's licence for the Zahiriyya catalogues;
  - the Getty relaunch's licence;
  - EAMENA's Zenodo licence for Syria.
- **Syrian copyright law:** check the Wikisource transcription of Legislative Decree 62/2013 (Articles 4 and 19–24) against the official gazette or WIPO Lex.
- **The founder's two licence rulings** (§8): Etalab Licence Ouverte 2.0, and Manar al-Athar's academic-use terms.
