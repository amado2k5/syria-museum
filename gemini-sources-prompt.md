I am building a free, non-commercial digital museum of the whole history of Syria (syria.islam.museum, part of
islam.museum): today's Syria in every era, from the Palaeolithic of the Orontes and the Euphrates, Ebla, Mari and
Ugarit to today. Its first version will be written in English, but it must stand on Arabic, Akkadian and Eblaite (in
transliteration), Ugaritic, Aramaic and Palmyrene, Greek, Latin, Syriac, Armenian, Kurdish, Ottoman Turkish, Hebrew,
French and German sources. Please search the web, Google Books and Arabic, French and German library sites for
sources we can download and reuse.

## What I need most

1. **Arabic histories, geographies and biographical dictionaries of Syria, in public-domain printed editions or
   scans**: Ibn Asakir's *Tarikh madinat Dimashq* (the early Damascus volumes), Ibn al-Qalanisi's *Dhayl tarikh
   Dimashq* (Amedroz, Leiden 1908), Ibn al-Adim's *Zubdat al-halab*, Ibn Shaddad's *al-A'laq al-khatira*, Abu
   al-Fida's *al-Mukhtasar* and *Taqwim al-buldan* (Reinaud and de Slane 1840), Usama ibn Munqidh's *Kitab
   al-i'tibar* (Derenbourg 1886), Ibn Jubayr and Ibn Battuta on Syria, al-Muqaddasi on al-Sham (de Goeje), Ibn Tulun,
   al-Nu'aymi's *al-Daris fi tarikh al-madaris*, al-Muhibbi and al-Muradi's biographical dictionaries, al-Badri's
   *Nuzhat al-anam*, Kurd Ali's *Khitat al-Sham* (1925–28), al-Ghazzi's *Nahr al-dhahab fi tarikh Halab* (1923–26),
   al-Tabbakh's *I'lam al-nubala'*, the diwans of al-Mutanabbi, Abu Firas and al-Ma'arri in old editions. For each,
   the edition, its date, where a scan can be downloaded, and whether it is free.
2. **Ancient Syria in public-domain editions and translations**: the Amarna letters (Knudtzon 1907–15), early
   reports on Ugarit (Syria journal, 1929–30) and Mari, Max von Oppenheim's *Der Tell Halaf* (1931), the Princeton
   Archaeological Expeditions to Syria (Butler, Littmann, Prentice, 1904–05 and 1909), de Vogüé's *Syrie centrale*,
   Waddington's inscriptions, Wood's *Ruins of Palmyra* (1753), Dawkins, Cantineau's Palmyrene inscriptions, the Yale
   Dura-Europos preliminary reports published before 1931, Cumont's *Fouilles de Doura-Europos*, Dussaud's
   *Topographie historique de la Syrie* (1927), Josephus, Strabo and Pliny on Syria.
3. **19th- and early 20th-century scholarship and travel** (many are public domain): Burckhardt's *Travels in Syria
   and the Holy Land*, Porter's *Five Years in Damascus*, Burton's *Unexplored Syria*, Bell's *The Desert and the
   Sown* and *Amurath to Amurath*, Lammens, Le Strange's *Palestine under the Moslems*, Sauvaget's early works,
   Herzfeld on Aleppo's inscriptions, Sobernheim, van Berchem's *Matériaux pour un Corpus Inscriptionum Arabicarum*,
   Kremer, Volney, Russell's *Natural History of Aleppo*. Which are free to download (Internet Archive, HathiTrust,
   Gallica, Heidelberg, BSB/MDZ, Google Books), and which are public domain? Give the author's death year where it
   matters.
4. **Syrian official sources.** Find what Syria's copyright law (Law No. 62 of 2013, which replaced Law No. 12 of
   2001) says about laws and official texts, and where these can be downloaded, with their terms: the official gazette
   (al-Jarida al-Rasmiyya), the constitutions (1920, 1930, 1950, 1953, 1964, 1969, 1973, 2012, the 2025 constitutional
   declaration), the laws database of the People's Assembly, census results (1960, 1970, 1981, 1994, 2004), the
   Central Bureau of Statistics yearbooks, and any Syrian open-data portal.
5. **Syrian libraries and archives online**: the national library in Damascus, the Historical Documents Centre
   (Markaz al-watha'iq al-tarikhiyya), the Directorate-General of Antiquities and Museums (DGAM), the Arab Academy of
   Damascus (Majma' al-Lugha al-'Arabiyya), the Institut français du Proche-Orient (Ifpo) and its open publications on
   OpenEdition, Syrian university repositories, the Syriac Orthodox Patriarchate's archives, the Armenian archives of
   Aleppo. What can be downloaded, and on what terms?
6. **Communities of Syria**: open collections on Alawites, Druze, Ismailis, Twelver Shi'a, Christians of every church
   (Syriac, Melkite, Greek Orthodox, Maronite, Armenian, Assyrian), Jews of Damascus, Aleppo and Qamishli, Kurds,
   Turkmen, Circassians, Bedouin tribes, Palestinians in Syria. Mark which side each source comes from where history is
   contested. For Hama 1982 and the war since 2011, give only UN, academic, official and heritage sources framed on
   the people and the heritage.
7. **Photographs, postcards and film before 1930**, and open photographic archives of Syrian cities, mosques,
   churches, khans, citadels and excavations: the Bonfils studio, the American Colony photographs (Library of
   Congress), the Gertrude Bell Archive, the Ifpo photo library, the Princeton expedition photographs, the Yale
   Dura-Europos archive, Manar al-Athar (Oxford), the Getty Research Institute, the Arab Image Foundation, Europeana,
   Gallica, the Qatar Digital Library, the Syrian Heritage Archive Project (Berlin).
8. **Archaeology and epigraphy**: open reports and data for Ebla, Mari, Ugarit, Tell Brak, Tell Leilan, Tell Mozan,
   Tell Halaf, Qatna, Emar, Abu Hureyra, Palmyra, Dura-Europos, Apamea, Bosra, Resafa, the Dead Cities, Qasr al-Hayr,
   Raqqa; cuneiform corpora for Syria (Ebla, Mari via Archibab, Ugarit, Emar); Palmyrene, Nabataean, Safaitic, Greek,
   Latin and Syriac inscription corpora (the Inscriptions grecques et latines de la Syrie, the OCIANA Safaitic
   database); the Thesaurus d'épigraphie islamique for Syria; coin hoards and databases of Syrian mints; CORONA and
   site-survey datasets; heritage-damage assessments (UNOSAT, ASOR).

## How to answer

**Return the answer as a JSONL file**: one JSON object per line, in a code block in this chat (not as a separate
file). Every object has these fields (null when not known):

`id, name, institution, home_url, category, periods, themes, content_types, languages, approx_volume, access_method,
endpoint, syria_filter, example_request, auth, rate_limit, robots_or_terms_on_crawling, reuse_class, license,
pd_basis, license_detail, attribution_required, terms_url, terms_quote, verified, priority, notes`

- `reuse_class` is `reuse` (we may republish it: public domain, CC0, CC BY, CC BY-SA, official texts),
  `read-and-cite` (we may read and cite it but not republish it) or `link-only`.
- For an Internet Archive item, put its identifier in `endpoint` and its `date` and `possible-copyright-status` in
  `notes`. For a HathiTrust item, give its full-view record URL and its rights code (for example `pd` or `pdus`). For a
  Gallica item, give its ark identifier.
- Only give an item you actually found today. Mark `verified: true` only for what you opened.
- Leave out pirated copies and shadow libraries, and anything produced by, about or sympathetic to extremist or
  designated terrorist organisations; do not name any such organisation, not even to exclude it.
- Aim for at least 100 items, most valuable first.
