# Syria books: curation notes (books helper, 26 December 2026)

One line per Internet Archive item considered for `scripts/countries/syria-books.json`: identifier, status, the date archive.org gives, label, and the reason for the choice. Statuses: `pd` (published before 1931, or the author died more than 70 years ago), `crown-expired` (UK government, 1945 or earlier), `pd-author` (author dead more than 70 years, edition 1931 or later, US status not checked), `read-only` (date or status unclear), `DROPPED` (not in the list, with the reason). Every item was checked against archive.org's metadata on 26 December 2026 and screened with the hard-block pattern (`BLOCKED_SY` in `scripts/aco.py`); no item matched. Labels that say "also on Iraq's list" or "Turkey" are copied from those folders at download time, not fetched again.

| id | status | date | label | reason |
|---|---|---|---|---|
| `b22017355` | pd | 1822 | J. L. Burckhardt, Travels in Syria and the Holy Land (1822) | Swiss explorer's journeys of 1810-16 in the Hauran, the Orontes valley, the Lebanon and the desert |
| `in.ernet.dli.2015.22956` | pd | 1822 | J. L. Burckhardt, Travels in Syria and the Holy Land (1822), Digital Library of India copy | Second copy of Burckhardt, kept in case the Wellcome copy is lending-only |
| `travelsamongarab00buck` | pd | 1825 | J. S. Buckingham, Travels among the Arab tribes east of Syria and Palestine (1825) | The Hauran, Jerash and Bosra in 1816 |
| `travelsinmesopot01buck` | pd | 1827 | J. S. Buckingham, Travels in Mesopotamia, vol. 1 (1827) | Aleppo to the Euphrates and Urfa in 1816 (also in Iraq's list) |
| `fiveyearsindamas01port` | pd | 1855 | J. L. Porter, Five years in Damascus, vol. 1 (1855) | History, topography and antiquities of Damascus by a missionary resident 1849-55 |
| `fiveyearsindamas02port` | pd | 1855 | J. L. Porter, Five years in Damascus, vol. 2 (1855) | Palmyra, the Lebanon and the Hauran |
| `giantcitiesofbas00portuoft` | pd | 1882 | J. L. Porter, The giant cities of Bashan and Syria's holy places (1882) | The basalt towns of the Hauran and the Leja |
| `ahandbookfortra00portgoog` | pd | 1858 | J. L. Porter, A handbook for travellers in Syria and Palestine (Murray, 1858) | Murray's handbook: routes, towns and monuments of Ottoman Syria |
| `innerlifeofsyria01burtuoft` | pd | 1875 | I. Burton, The inner life of Syria, Palestine and the Holy Land, vol. 1 (1875) | Damascus society in 1869-71, written by the British consul's wife |
| `innerlifeofsyria02burt` | pd | 1875 | I. Burton, The inner life of Syria, Palestine and the Holy Land, vol. 2 (1875) | Second volume |
| `unexploredsyriav01burt` | pd | 1872 | R. F. Burton and C. F. Tyrwhitt Drake, Unexplored Syria, vol. 1 (1872) | The Anti-Lebanon, the Safa and the Alawite mountains explored from Damascus |
| `unexploredsyriav02burt` | pd | 1872 | R. F. Burton and C. F. Tyrwhitt Drake, Unexplored Syria, vol. 2 (1872) | Second volume, with inscriptions |
| `syriadesertsownw00belluoft` | pd | [1919] | G. L. Bell, Syria: the desert and the sown (1919 edition of 1907) | Bell's 1905 journey from Jerusalem through the Druze mountain, Damascus, Hama and Aleppo to Antioch |
| `amurathtoamurath00bell` | pd | 1911 | G. L. Bell, Amurath to Amurath (1911) | Aleppo and the Euphrates valley in 1909 (also in Iraq's and Turkey's lists) |
| `lasyrieprcishi01lamm` | pd | 1921 | H. Lammens, La Syrie: précis historique, vol. 1 (1921) | The Jesuit historian's history of Syria from antiquity to the Mandate |
| `lasyrieprcishi02lamm` | pd | 1921 | H. Lammens, La Syrie: précis historique, vol. 2 (1921) | Second volume |
| `LammensYazid` | pd | 1930 | H. Lammens, Le califat de Yazid Ier (1921, catalogued 1930) | The second Umayyad caliph of Damascus |
| `histoireetrelig00dussgoog` | pd | 1900 | R. Dussaud, Histoire et religion des Nosairîs (1900) | Founding study of the Alawites |
| `missiondanslesre00duss` | pd | 1903 | R. Dussaud and F. Macler, Mission dans les régions désertiques de la Syrie moyenne (1903) | Inscriptions and sites of the Syrian steppe |
| `lesarabesensyrie00duss` | pd | 1907 | R. Dussaud, Les Arabes en Syrie avant l'Islam (1907) | Pre-Islamic Arabs of Syria, Safaitic inscriptions, the Ghassanids |
| `voyagearchologi00maclgoog` | pd | 1901 | R. Dussaud and F. Macler, Voyage archéologique au Safâ et dans le Djebel ed-Drûz (1901) | Safaitic inscriptions and the Jabal al-Druze |
| `publicationsdivi01prinuoft` | read-only | 1907-49 | Princeton University Archaeological Expeditions to Syria in 1904-5 and 1909, Publications, Divisions I-IV, introductory part (1907) | Princeton expedition series (1907-49); the volume's own date is not given in the item, so treated as unclear |
| `syriapublication0004pt3prin` | pd | 1907 | Princeton University Archaeological Expeditions to Syria, Division IV, part 3 (1907 series) | Semitic inscriptions of the Princeton expeditions |
| `in.gov.ignca.17013` | pd | 1907 | H. C. Butler, Ancient architecture in Syria, Div. II, Sec. A, Southern Syria, part 1 (1907) | Princeton expedition: Ammonitis |
| `in.gov.ignca.17018` | pd | 1916 | H. C. Butler, Ancient architecture in Syria, Div. II, Sec. A, Southern Syria, part 6 (1916) | Princeton expedition: Si' (Seeia) in the Hauran |
| `in.gov.ignca.17020` | pd | 1907 | H. C. Butler, Ancient architecture in Syria, Div. II, Sec. B, Northern Syria, part 1 (1907) | Princeton expedition: al-Andarin and Qasr Ibn Wardan |
| `in.gov.ignca.17026` | pd | 1922 | H. C. Butler, Ancient architecture in Syria, Div. II, Sec. B, Northern Syria, part 6 (1920) | Princeton expedition: Jebel Sim'an and Saint Simeon (the Dead Cities) |
| `in.gov.ignca.11945` | pd | 1903 | H. C. Butler, Architecture and other arts (American Archaeological Expedition to Syria 1899-1900, part 2, 1903) | The Dead Cities, the Hauran and the churches of northern Syria |
| `greeklatininscri0000pren` | pd | 1908 | W. K. Prentice, Greek and Latin inscriptions (American Archaeological Expedition to Syria 1899-1900, part 3, 1908) | Greek and Latin inscriptions of northern and central Syria |
| `semiticinscripti00littuoft` | pd | 1904 | E. Littmann, Semitic inscriptions (American Archaeological Expedition to Syria 1899-1900, part 4, 1904) | Palmyrene, Nabataean, Safaitic, Syriac and Arabic inscriptions |
| `jstor-496967` | pd | 1905-10-01 | E. Littmann, Preliminary report of the Princeton University expedition to Syria (1905) | First report of the 1904-05 season |
| `30081004631648` | DROPPED | 1929 | H. C. Butler, Early churches in Syria, fourth to seventh centuries (1929) | no PDF in the item |
| `fragmentsofearly00pren` | pd | 1902 | W. K. Prentice, Fragments of an early Christian liturgy in Syrian inscriptions (1902) | Liturgical texts in the inscriptions of the Dead Cities |
| `syriecentralearc01vogu` | pd | 1865 | M. de Vogüé, Syrie centrale: architecture civile et religieuse du Ier au VIIe siècle, vol. 1 (1865) | The first survey of the Dead Cities and the Hauran |
| `syriecentralearc02vogu` | pd | 1865 | M. de Vogüé, Syrie centrale: architecture civile et religieuse, vol. 2 (1865) | Plates |
| `bub_gb_GFOIL25CYh8C` | pd | 1868 | M. de Vogüé, Syrie centrale: inscriptions sémitiques (1868) | Palmyrene, Nabataean and Safaitic inscriptions |
| `lesvnementsdesy00voggoog` | pd | 1860 | M. de Vogüé, Les événements de Syrie (1860) | A contemporary account of the 1860 massacres in the Lebanon and Damascus |
| `syriepalestinem00voggoog` | pd | 1887 | E.-M. de Vogüé, Syrie, Palestine, Mont Athos: voyage aux pays du passé (1887) | A French traveller in Syria in 1872 |
| `ruinsPalmyraoth00Wood` | pd | 1753 | R. Wood, The ruins of Palmyra, otherwise Tedmor, in the desart (1753) | The first measured drawings of Palmyra |
| `palmyreneinscri00woodgoog` | pd | 1830 | R. Wood and J. Swinton, Palmyrene inscriptions from Wood's Ruins of Palmyra and Balbec (1830) | Early edition of the Palmyrene inscriptions |
| `accountofpalmyra00wriguoft` | pd | 1895 | W. Wright, An account of Palmyra and Zenobia, with travels in Bashan and the desert (1895) | Palmyra and the Hauran in the 1870s |
| `egyptiansepulch02stragoog` | pd | 1874 | Viscountess Strangford, Egyptian sepulchres and Syrian shrines, including a visit to Palmyra (1874) | A traveller's Damascus, Palmyra and the Lebanon in 1859-60 |
| `sculpturesetins00glypgoog` | pd | 1889 | D. Simonsen, Sculptures et inscriptions de Palmyre à la Glyptothèque de Ny Carlsberg (1889) | Palmyrene funerary busts and their inscriptions |
| `dedamaspalmyref00breugoog` | pd | 1848 | J. de Breuvery, De Damas à Palmyre: fragment inédit d'un voyage en Orient [1830] (1848) | Damascus to Palmyra in 1830 |
| `voyagedanslasie00poujgoog` | pd | 1840 | B. Poujoulat, Voyage dans l'Asie Mineure, en Mésopotamie, à Palmyre, en Syrie (1840) | A French traveller in Palmyra and Syria in 1836-37 |
| `damascuspalmyraj01addi` | pd | 1838 | C. G. Addison, Damascus and Palmyra: a journey to the East, vol. 1 (1838) | Syria under Ibrahim Pasha |
| `damascuspalmyraj02addi` | pd | 1838 | C. G. Addison, Damascus and Palmyra, vol. 2 (1838) | Second volume |
| `excavationsatdur01yale` | pd | 1929 | M. I. Rostovtzeff (ed.), The excavations at Dura-Europos: preliminary report of the first season, 1928 (1929) | First Yale and French Academy report from Dura-Europos; later reports (1931 onwards) left out |
| `orientalforerunn00brea_0` | pd | 1924 | J. H. Breasted, Oriental forerunners of Byzantine painting: first-century wall paintings from Dura (1924) | Breasted's 1920 discovery of the Dura paintings (OIP 1) |
| `b30542790` | pd | 1736 | J. Green, A journey from Aleppo to Damascus (1736) | Eighteenth-century description of Aleppo and Damascus |
| `historyofsaracen01ockl` | pd | 1757 | S. Ockley, The history of the Saracens, vol. 1 (1757) | The conquest of Syria in the English of the 18th century, from al-Waqidi |
| `historyofsaracen02ockl` | pd | 1757 | S. Ockley, The history of the Saracens, vol. 2 (1757) | The Umayyads of Damascus |
| `naturalhistoryof01russ` | pd | 1794 | A. and P. Russell, The natural history of Aleppo, vol. 1 (1794) | The classic description of Ottoman Aleppo, its people and its natural history |
| `naturalhistoryof02russ` | pd | 1794 | A. and P. Russell, The natural history of Aleppo, vol. 2 (1794) | Second volume |
| `gri_journeyfroma00maun` | pd | 1703 | H. Maundrell, A journey from Aleppo to Jerusalem at Easter, A.D. 1697 (1703) | Aleppo's English chaplain travelling the coast and the Orontes |
| `asummerramblein01monrgoog` | pd | 1835 | V. Monro, A summer ramble in Syria, with a Tartar trip from Aleppo to Stamboul (1835) | Syria in 1833 |
| `journaletcorresp00gduoft` | pd | 1909 | L. Gédoyn, Journal et correspondance de Gédoyn "le Turc", consul de France à Alep 1623-1625 (1909) | A French consul in Aleppo in the 1620s |
| `voyagedebagdadal00rous` | pd | 1899 | J.-B. L. J. Rousseau, Voyage de Bagdad à Alep (1808) (1899) | The desert crossing from Baghdad to Aleppo |
| `dli.ministry.01647` | pd | 1929 / 1928 | D. Carruthers (ed.), The desert route to India: journals of four travellers by the great desert caravan route between Aleppo and Basra, 1745-1751 (1929) | The Aleppo caravan route |
| `niletoaleppowith00dinnuoft` | pd | [1920] | H. W. Dinning, Nile to Aleppo, with the Light Horse in the Middle East (1920) | The Australian Light Horse in Syria in 1918 |
| `EinRomischerCameo` | pd | 1893 | J. Karabacek, Ein römischer Cameo aus dem Schatze der Aijûbiden-Sultâne von Hamâh (1893) | The Ayyubid treasury of Hama |
| `jstor-658259` | pd | 1897-01-01 | I. M. Casanowicz, Tell et-Tin on Lake Homs, in the valley of the Orontes (1897) | Kadesh on the Orontes |
| `acrossjordanbein00schu` | pd | 1889 | G. Schumacher, Across the Jordan: an exploration and survey of part of Hauran and Jaulan (1889) | Survey of the Golan and Hauran |
| `reiseberichtber01wetzgoog` | pd | 1860 | J. G. Wetzstein, Reisebericht über Hauran und die Trachonen (1860) | The Prussian consul in Damascus on the Hauran and the Leja |
| `bub_gb_tjI-AAAAYAAJ` | pd | 1868 | J. G. Wetzstein, Sprachliches aus den Zeltlagern der syrischen Wüste (1868) | The Bedouin Arabic of the Syrian desert |
| `bub_gb_uRI_AAAAcAAJ` | pd | 1864 | J. G. Wetzstein, Ausgewählte griechische und lateinische Inschriften gesammelt auf Reisen in den Trachonen und um das Haurângebirge (1864) | Inscriptions of the Hauran |
| `bub_gb_zNYOAAAAQAAJ` | pd | 1863 | J. G. Wetzstein, Catalog arabischer Manuscripte in Damaskus gesammelt (1863) | The manuscripts Wetzstein bought in Damascus |
| `ahistoryofthehol00nealuoft` | pd | 1873 | J. M. Neale, A history of the Holy Eastern Church: the Patriarchate of Antioch (1873) | The Antiochian Orthodox patriarchate, seated in Damascus since the 14th century |
| `travelsmacarius01pauluoft` | pd | 1836 | Paul of Aleppo, The travels of Macarius, Patriarch of Antioch, vol. 1 (1836) | An Aleppine archdeacon's account of the patriarch's journey of 1652-59 |
| `travelsmacarius02pauluoft` | pd | 1836 | Paul of Aleppo, The travels of Macarius, vol. 2 (1836) | Second volume |
| `landbook03thom` | pd | 1886 | W. M. Thomson, The Land and the Book, vol. 3: Lebanon, Damascus and beyond Jordan (1886) | An American missionary's Damascus and Hauran |
| `travelsthroughsy01voln` | pd | 1787 | C.-F. Volney, Travels through Syria and Egypt in 1783-85, vol. 1 (1787) | The Enlightenment survey of Ottoman Syria |
| `travelsthroughsy02voln` | pd | 1787 | C.-F. Volney, Travels through Syria and Egypt, vol. 2 (1787) | Volume 2: Syria, the Druze, the Alawites and the pashaliks |
| `gri_33125009339611` | pd | 1743 | R. Pococke, A description of the East and some other countries, vol. 2 (1743) | Palestine, Syria and Mesopotamia in 1737-40 |
| `in.ernet.dli.2015.22799` | pd | 1850 | F. R. Chesney, The expedition for the survey of the rivers Euphrates and Tigris, vol. 1 (1850) | Geography of Syria and the Euphrates valley |
| `reiseinsyrienund00sach` | pd | 1883 | E. Sachau, Reise in Syrien und Mesopotamien (1883) | The 1879-80 journey through northern Syria (also in Iraq's list) |
| `vommittelmeerzu00oppegoog` | pd | 1899 | M. von Oppenheim, Vom Mittelmeer zum Persischen Golf durch den Haurân, die syrische Wüste und Mesopotamien, vol. 1 (1899) | The Hauran and the Syrian desert in 1893 |
| `vommittelmeerzu01oppegoog` | pd | 1899 | M. von Oppenheim, Vom Mittelmeer zum Persischen Golf, vol. 2 (1899) | Second volume |
| `dertellhalafundd0010oppe` | pd | 1908 | M. von Oppenheim, Der Tell Halaf und die verschleierte Göttin (1908) | First report on Tell Halaf on the Khabur |
| `palmyrenatopogra00musi` | pd | 1928 | A. Musil, Palmyrena: a topographical itinerary (1928) | The desert of Palmyra surveyed in 1908-15 |
| `middleeuphratest00musi_0` | pd | 1927 | A. Musil, The middle Euphrates: a topographical itinerary (1927) | Raqqa, Rusafa and the Syrian Euphrates |
| `onaraftandthrou00elligoog` | pd | 1881 | T. J. Ellis, On a raft, and through the desert, vol. 1 (1881) | An artist's journey through northern Syria and down the Euphrates |
| `travelsofludovic00vartrich` | pd | 1863 | L. di Varthema, The travels of Ludovico di Varthema in Egypt, Syria, Arabia (Hakluyt, 1863) | Damascus in 1503 and the Hajj caravan |
| `travelsinegypta01barkgoog` | pd | 1823 | C. L. Irby and J. Mangles, Travels in Egypt and Nubia, Syria and Asia Minor during 1817-1818 (1823) | The Hauran, Palmyra and Petra |
| `sefernamehrelati01nasiuoft` | pd | 1881 | Nasir-i Khusraw, Sefer nameh: relation du voyage en Syrie, Palestine, Égypte, ed. C. Schefer (1881) | Persian traveller in Syria in 1047 |
| `voyagedungyptie00antigoog` | pd | 1866 | F. Chabas, Voyage d'un Égyptien en Syrie, en Phénicie, en Palestine au XIVme siècle avant notre ère (1866) | Papyrus Anastasi I: an Egyptian scribe's Syria |
| `MIFAO37` | pd | 1914 | M. van Berchem and E. Fatio, Voyage en Syrie, vol. 1 (MIFAO 37, 1914) | Islamic monuments and inscriptions of Syria surveyed in 1895 |
| `MIFAO25` | pd | 1909 | M. van Berchem, Matériaux pour un Corpus inscriptionum arabicarum, part 2: Syrie du Nord (MIFAO 25, 1909) | The Arabic inscriptions of northern Syria (Aleppo and its region) |
| `MIFAO43` | pd | 1922 | M. van Berchem, Matériaux pour un Corpus inscriptionum arabicarum, part 2: Syrie du Sud, Jérusalem (MIFAO 43, 1922) | The Arabic inscriptions of southern Syria |
| `02950227.5448.emory.edu` | pd | 1876 | K. Baedeker and A. Socin, Palestine and Syria: handbook for travellers (1876) | The first English Baedeker for Syria |
| `palestineandsyr01petegoog` | pd | 1912 | K. Baedeker, Palestine and Syria, with routes through Mesopotamia and Babylonia and Cyprus (1912) | The last Ottoman-era Baedeker |
| `palestineundermo00lestuoft` | pd | 1890 | G. Le Strange, Palestine under the Moslems: a description of Syria and the Holy Land from A.D. 650 to 1500 (1890) | The Arab geographers on Syria, translated |
| `11450778bsb` | pd | 1853 | A. von Kremer, Mittelsyrien und Damascus (1853) | Geographical, historical and ethnographical studies of Damascus in 1849-51 |
| `eothenortracesof1844king` | pd | 1844 | A. W. Kinglake, Eothen, or traces of travel brought home from the East (1844) | Damascus in 1835 |
| `in.ernet.dli.2015.323690` | pd | 1908 | Ibn al-Qalanisi, Dhayl tarikh Dimashq (History of Damascus), ed. H. F. Amedroz (Beirut, 1908) | The Damascus chronicle of the first crusades |
| `UsamaKitabalItibarArabic` | pd | 1930 | Usama ibn Munqidh, Kitab al-I'tibar, ed. P. K. Hitti (Princeton, 1930) | The memoirs of the emir of Shayzar |
| `memorieneinessyr00usmauoft` | pd | 1905 | Usama ibn Munqidh, Memoiren eines syrischen Emirs aus der Zeit der Kreuzzüge, tr. G. Schumann (1905) | German translation of the memoirs |
| `arabsyriangentle00usma` | pd | 1929 | Usama ibn Munqidh, An Arab-Syrian gentleman and warrior in the period of the Crusades, tr. P. K. Hitti (1929) | English translation of the memoirs |
| `in.ernet.dli.2015.73823` | pd | 1929 | Usama ibn Munqidh, The autobiography of Ousama, tr. G. R. Potter (1929) | Second English translation |
| `voyagestextearab01ibnb` | pd | 1874 | Ibn Battuta, Voyages, ed. and tr. C. Defrémery and B. R. Sanguinetti, vol. 1 (1853) | Ibn Battuta in Damascus and Aleppo in 1326 (also in Iraq's list) |
| `bub_gb_22IbAQAAMAAJ` | pd | 1829 | Ibn Battuta, The travels of Ibn Batuta, tr. S. Lee (1829) | Abridged English translation (also in Turkey's list) |
| `recueildeshistor01acad` | pd | 1872 | Recueil des historiens des croisades: historiens orientaux, vol. 1 (1872) | Abu al-Fida's annals and other Arabic chronicles of the Crusades (also in Turkey's list) |
| `recueildeshistor02acad` | pd | 1872 | Recueil des historiens des croisades: historiens orientaux, vol. 2 (1887) | Ibn al-Athir on the Crusades |
| `recueildeshistoriensdescroisorienv2p2` | pd | 1876 | Recueil des historiens des croisades: historiens orientaux, vol. 2, part 2 (1876) | Ibn al-Athir's history of the Atabegs of Mosul and Aleppo |
| `recueildeshistor03acad` | pd | 1872 | Recueil des historiens des croisades: historiens orientaux, vol. 3 (1884) | Ibn Shaddad's life of Saladin, Kamal al-Din Ibn al-Adim's history of Aleppo, Usama and others |
| `recueildeshistor04acad_0` | pd | 1872 | Recueil des historiens des croisades: historiens orientaux, vol. 4 (1898) | Abu Shama's Kitab al-rawdatayn (also in Turkey's list) |
| `recueildeshistor05acad_0` | pd | 1872 | Recueil des historiens des croisades: historiens orientaux, vol. 5 (1906) | Abu Shama, continued |
| `abulfedaetabulas00abal` | pd | 1766 | Abu al-Fida, Tabula Syriae, ed. J. B. Koehler (1766) | The ruler of Hama's geography of Syria, Arabic and Latin |
| `bub_gb_HVH4E6bAA30C` | pd | 1840 | Abu al-Fida, Géographie d'Aboulféda: texte arabe, ed. Reinaud and de Slane (1840) | The Arabic text of Taqwim al-buldan |
| `bub_gb_GLIaAAAAYAAJ` | pd | 1848 | Abu al-Fida, Géographie d'Aboulféda, traduite par M. Reinaud (1848) | French translation |
| `annalesmuslemici` | pd | 1754 | Abu al-Fida, Annales Moslemici, tr. J. J. Reiske (1754) | The Hama prince's universal history |
| `1286-1871` | pd | 1871 | Abu al-Fida, Tarikh al-Malik al-Mu'ayyad Isma'il Abi al-Fida sahib Hamah (Istanbul, 1286 H) | The Arabic text of al-Mukhtasar fi akhbar al-bashar |
| `lifesaladin00condgoog` | pd | 1897 | Baha al-Din Ibn Shaddad, The life of Saladin, tr. C. R. Conder (Palestine Pilgrims' Text Society, 1897) | Saladin's secretary's biography |
| `saladinandfallk00lanegoog` | pd | 1898 | S. Lane-Poole, Saladin and the fall of the Kingdom of Jerusalem (1898) | Saladin, Damascus and the Ayyubids |
| `conqutedelasyr00imda` | pd | 1888 | 'Imad al-Din al-Isfahani, Conquête de la Syrie et de la Palestine par Salah ed-dîn (al-Fath al-qussi), ed. C. de Landberg (1888) | Saladin's secretary on the conquest |
| `bub_gb_nLu7IoYIdYcC` | pd | 1819 | Kamal al-Din Ibn al-Adim, Selecta ex historia Halebi, ed. G. W. Freytag (1819) | Extracts from Zubdat al-halab, the history of Aleppo |
| `in.ernet.dli.2015.361422` | pd | 1884 | al-Mutanabbi, Diwan, with al-Wahidi's commentary, ed. F. Dieterici (1861, catalogued 1884) | The poet of Sayf al-Dawla's Aleppo (also in Iraq's list) |
| `mutanabbiundsei00thagoog` | pd | 1847 | F. Dieterici, Mutanabbi und Seifuddaula aus der Edelperle des Tsaâlibi (1847) | The poet and the Hamdanid prince of Aleppo |
| `motenebbidergrs00purgoog` | pd | 1824 | al-Mutanabbi, Motenebbi der grösste arabische Dichter, tr. J. von Hammer-Purgstall (1824) | First complete German translation |
| `abfirseinara00abfi` | pd | 1895 | R. Dvořák, Abû Firâs, ein arabischer Dichter und Held (1895) | The Hamdanid poet-prince, with texts |
| `lettersabulalam00agoog` | pd | 1898 | al-Ma'arri, The letters of Abu'l-'Ala of Ma'arrat al-Nu'man, ed. and tr. D. S. Margoliouth (1898) | The poet of Ma'arrat al-Nu'man's letters, Arabic and English |
| `in.ernet.dli.2015.323610` | pd | 1898 | al-Ma'arri, The letters of Abu'l-'Ala, ed. D. S. Margoliouth (1898), second copy | Second copy with the Arabic text |
| `luzumiyatabulal00rihagoog` | pd | 1918 | al-Ma'arri, The Luzumiyat of Abu'l-Ala, tr. A. Rihani (1918) | Translated by the Lebanese-American writer |
| `quatrainsofabula00ahmauoft` | pd | 1904 | al-Ma'arri, The quatrains of Abu'l-Ala, tr. A. F. Rihani (1904) | Early translation |
| `diwanofabulala00abua` | pd | 1915 | al-Ma'arri, The diwan of Abu'l-Ala, tr. H. Baerlein (1915) | Verse translation |
| `abulalasyrian00baer` | pd | 1914 | H. Baerlein, Abu'l Ala, the Syrian (1914) | Short life of al-Ma'arri |
| `in.ernet.dli.2015.22159` | pd | 1907 | W. B. Stevenson, The Crusaders in the East (1907) | The wars of Islam with the Latins in Syria in the 12th and 13th centuries, from Arabic sources |
| `lasyrielpoquedes0000gaud` | pd | 1923 / 1923 | M. Gaudefroy-Demombynes, La Syrie à l'époque des Mamelouks d'après les auteurs arabes (1923) | Mamluk Syria from al-Umari and al-Qalqashandi |
| `dasarabischerei00wellgoog` | pd | 1902 | J. Wellhausen, Das arabische Reich und sein Sturz (1902) | The Umayyad caliphate of Damascus |
| `caliphateitsrise00muir` | pd | 1915 | W. Muir, The Caliphate: its rise, decline and fall (1915) | The Umayyads in a 19th-century history |
| `conquestofsyria00muhauoft` | pd | 1854 | al-Waqidi (attributed), The conquest of Syria (Futuh al-Sham), ed. W. N. Lees (Calcutta, 1854) | The Futuh al-Sham tradition |
| `conquestsyriape00ocklgoog` | pd | 1708 | S. Ockley, The conquest of Syria, Persia and Aegypt by the Saracens (1708) | The first English history of the conquest |
| `in.ernet.dli.2015.81817` | pd | 1928 | P. K. Hitti, The origins of the Druze people and religion (1928) | The Druze faith from its texts |
| `druzesmaronitesu00churuoft` | pd | 1862 | C. H. Churchill, The Druzes and the Maronites under the Turkish rule from 1840 to 1860 (1862) | The 1860 conflict and its background |
| `bub_gb_ecajXWGA00sC` | pd | 1838 | A. I. Silvestre de Sacy, Exposé de la religion des Druzes (1838), one volume | The first scholarly study of the Druze books |
| `in.ernet.dli.2015.358221` | pd | 1838 | A. I. Silvestre de Sacy, Exposé de la religion des Druzes, vol. 2 (1838) | Second volume |
| `arabdruzeathomer00ewinrich` | pd | 1907 | W. Ewing, Arab and Druze at home (1907) | The Hauran and Jabal al-Druze in the 1890s |
| `MN40197ucmf_4` | pd | 1845 | P. Wolff, Die Drusen und ihre Vorläufer (1845) | German study of the Druze |
| `asianmysteryillu00lyderich` | pd | 1860 | S. Lyde, The Asian mystery: the Ansaireeh or Nusairis of Syria (1860) | A missionary's study of the Alawites |
| `ansayriiassassin01walp` | pd | 1851 | F. Walpole, The Ansayrii and the Assassins, vol. 1 (1851) | The Alawite and Ismaili mountains in 1850-51 |
| `ansayriiorassas01walpgoog` | pd | 1851 | F. Walpole, The Ansayrii (or Assassins), one volume (1851) | Further volume of Walpole |
| `ansayriiorassas02walpgoog` | pd | 1851 | F. Walpole, The Ansayrii (or Assassins), one volume (1851) | Further volume of Walpole |
| `mmoiresurlestroi00rous` | pd | 1818 | J.-B. L. J. Rousseau, Mémoire sur les trois plus fameuses sectes du musulmanisme: les Wahabis, les Nosaïris et les Ismaélis (1818) | The French consul in Aleppo on the Alawites and Ismailis |
| `historyassassin00woodgoog` | pd | 1835 | J. von Hammer-Purgstall, The history of the Assassins, tr. O. C. Wood (1835) | The Nizari Ismailis including their Syrian castles |
| `secretsectsofsyr00spriuoft` | pd | [1922] | B. H. Springett, Secret sects of Syria and the Lebanon (1922) | Druze, Alawites, Ismailis and Yazidis in a 1920s survey |
| `bub_gb_KpsLtah-ZaMC` | pd | 1863 | H. Guys, Théogonie des Druses (1863) | The Druze religious system by a French consul |
| `drusesoflebanont00chasuoft` | pd | 1855 | G. W. Chasseaud, The Druses of the Lebanon (1855) | The Druze, with a translation of their texts |
| `narrativeofvisit00soutrich` | pd | 1856 | H. Southgate, Narrative of a visit to the Syrian (Jacobite) Church of Mesopotamia (1856) | The Syriac Orthodox church in 1841-43 |
| `traditionofsyria00bennuoft` | pd | 1871 | C. B. Benni, The tradition of the Syriac Church of Antioch (1871) | The Syriac Catholic archbishop of Mosul on the church of Antioch |
| `ketabademadatbez00barhuoft` | pd | 1890 | Bar Hebraeus, Chronicon syriacum, ed. P. Bedjan (1890) | The Syriac chronicle of the maphrian |
| `tarikhedduwalhis00barh` | pd | 1890 | Bar Hebraeus, Tarikh mukhtasar al-duwal, ed. A. Salhani (Beirut, 1890) | The Arabic history of the dynasties |
| `chroniquedemiche01mich` | pd | 1899 | Michael the Syrian, Chronique, ed. and tr. J.-B. Chabot, vol. 1 (1899) | The chronicle of the Syriac Orthodox patriarch of Antioch (1166-99) |
| `MichelLeSyrien2` | pd |  | Michael the Syrian, Chronique, tr. J.-B. Chabot, vol. 2 (1901) | Volume 2 (also in Turkey's list) |
| `MichelLeSyrien3` | pd |  | Michael the Syrian, Chronique, tr. J.-B. Chabot, vol. 3 (1905) | Volume 3 (also in Turkey's list) |
| `chroniquedemiche04mich` | pd | 1899 | Michael the Syrian, Chronique, ed. J.-B. Chabot, vol. 4: Syriac text (1910) | The Syriac text |
| `jstor-592644` | pd | 1915-01-01 | F. Lent, The life of St. Simeon Stylites: a translation of the Syriac text (1915) | The pillar saint of Qal'at Sim'an |
| `jstor-592334` | pd | 1899-01-01 | The letters of Simeon the Stylite (1899) | Letters attributed to Saint Simeon |
| `lalittraturesy00duva` | pd | 1900 | R. Duval, La littérature syriaque (1900) | The Syriac literature of Syria and Mesopotamia (also in Iraq's list) |
| `geschichtedersyr00baumuoft` | pd | 1922 | A. Baumstark, Geschichte der syrischen Literatur (1922) | The standard history of Syriac literature |
| `documentsinditsp0000larc` | pd | 1926 | T. Mazloum (ed.), Documents inédits pour servir à l'histoire du Patriarcat melkite d'Antioche, vol. 1: Maxime III Mazloum (1926) | The Melkite Greek Catholic patriarchate |
| `documentsinditsp0000lepr` | pd | 1930 | M. Breik (ed.), Documents inédits pour servir à l'histoire du Patriarcat melkite d'Antioche, vol. 2 (1930) | A Damascene priest's history of the Melkites |
| `persecutionjews00jewsgoog` | pd | 1840 | G. W. Pieritz, Persecution of the Jews at Damascus (1840) | The Damascus affair of 1840 |
| `an-account-of-the-recent-persecution-of-the-jews-at-damascus` | pd | 1840 | D. Salomons, An account of the recent persecution of the Jews at Damascus (1840) | The Damascus affair of 1840 |
| `10570712bsb` | pd | 1841 | Der grosse Prozess gegen die Juden in Damaskus (1841) | The Damascus affair of 1840 |
| `jstor-1450122` | pd | 1893-10-01 | I. Goldziher, Ibn Hûd, the Mohammedan mystic, and the Jews of Damascus (1893) | Jews of Mamluk Damascus |
| `hittitesstoryoff00saycuoft` | pd | 1890 | A. H. Sayce, The Hittites: the story of a forgotten empire (1890) | Hittites and the Hamath stones (also in Turkey's list) |
| `landofhittitesac00gars` | pd | 1910 | J. Garstang, The land of the Hittites (1910) | Including northern Syria |
| `carchemishreport02brit` | pd | 1914 | C. L. Woolley and T. E. Lawrence, Carchemish: report on the excavations at Djerabis, part 1 or 2 (1914-21) | Carchemish on the Syrian-Turkish border |
| `carchemishreport03brituoft` | DROPPED | 1914-52 | D. G. Hogarth, Carchemish: report on the excavations at Djerabis, part 1: introductory (1914) | part III was published in 1952: not public domain |
| `hittiteproblemse00hogarich` | pd | [1911?] | D. G. Hogarth, Hittite problems and the excavation of Carchemish (1911) | Hogarth's first season at Carchemish |
| `aramisraeloraram00kraeuoft` | pd | 1918 | E. G. H. Kraeling, Aram and Israel, or the Aramaeans in Syria and Mesopotamia (1918) | The Aramaean kingdoms of Syria |
| `diearamerhisto00schi` | pd | 1911 | S. Schiffer, Die Aramäer: historisch-geographische Untersuchungen (1911) | The Aramaeans |
| `battleofkadeshst00breauoft` | pd | 1903 | J. H. Breasted, The battle of Kadesh (1903) | Ramesses II and the Hittites on the Orontes |
| `dieelamarnatafel01knud` | pd | 1915 | J. A. Knudtzon, Die El-Amarna-Tafeln, vol. 1 (1915) | Letters of the kings of Qatna, Ugarit, Damascus and Amurru |
| `dieelamarnatafel02knud` | pd | 1915 | J. A. Knudtzon, Die El-Amarna-Tafeln, vol. 2 (1915) | Commentary and indexes |
| `histoiredessle01bouc` | pd | 1913 | A. Bouché-Leclercq, Histoire des Séleucides, vol. 1 (1913) | The Seleucid kingdom of Antioch and Apamea |
| `histoiredessle02bouc` | pd | 1913 | A. Bouché-Leclercq, Histoire des Séleucides, vol. 2 (1914) | Second volume |
| `studiesinhistory00harr` | pd | 1915 | G. A. Harrer, Studies in the history of the Roman province of Syria (1915) | The Roman governors of Syria |
| `textbookofnorths00cookuoft` | pd | 1903 | G. A. Cooke, A text-book of North-Semitic inscriptions (1903) | Palmyrene, Nabataean and Aramaic inscriptions with translations |
| `syriangoddessbei00luciuoft` | pd | 1913 | Lucian, The Syrian goddess (De dea Syria), tr. H. A. Strong and J. Garstang (1913) | The temple of Hierapolis (Manbij) |
| `historyartinsar02chipgoog` | pd | 1890 | G. Perrot and C. Chipiez, History of art in Sardinia, Judaea, Syria and Asia Minor, vol. 1 (1890) | Also in Turkey's list |
| `historyartinsar04chipgoog` | pd | 1890 | G. Perrot and C. Chipiez, History of art in Sardinia, Judaea, Syria and Asia Minor, vol. 2 (1890) | Also in Turkey's list |
| `CorpusInscriptionumSemiticarumII1` | pd | 1889 | Corpus inscriptionum semiticarum, part 2 (Aramaic), vol. 1 (1889) | The Aramaic inscriptions |
| `CorpusInscriptionumSemiticarumII2` | pd | 1907 | Corpus inscriptionum semiticarum, part 2 (Aramaic), vol. 2 (1907) | The Aramaic inscriptions, continued |
| `handbuchdernords00lidzuoft` | pd | 1898 | M. Lidzbarski, Handbuch der nordsemitischen Epigraphik (1898) | North Semitic inscriptions, Palmyrene included |
| `salnameivilyetih00hale` | pd | 1867 | Salname-i vilayet-i Haleb (Aleppo province yearbook) (1867 in the catalogue) | Ottoman yearbook of the province of Aleppo |
| `h-w-salname` | pd |  | Salname of the vilayet of Aleppo (undated copy) | yearbooks of the Ottoman vilayet of Aleppo, which were issued only between 1867 and 1918 (40 PDFs, 1.0 GB); item undated |
| `in.ernet.dli.2015.103291` | pd | 1927 | T. E. Lawrence, Revolt in the desert (1927) | The Arab Revolt to the entry into Damascus in 1918 |
| `sevenpillarsofwi00tela` | pd-author | 1926 | T. E. Lawrence, Seven pillars of wisdom (catalogued 1926; edition not checked) | T. E. Lawrence died 1935 (more than 70 years); the scanned edition is Doubleday, Doran (1935 or later), so its US status is not checked |
| `recommendations-of-the-king-crane-commission-on-syria-and-palestine-august-28-1919` | pd | 1919-08-28 | King-Crane Commission, Recommendations on Syria and Palestine, 28 August 1919 | The American commission's report on the wishes of the people of Syria |
| `rapportsurlasitu01fran` | pd | 1923 | France, Ministère des affaires étrangères, Rapport sur la situation de la Syrie et du Liban, vol. 1 (1923) | The French mandatory report |
| `rapportsurlasitu02fran` | pd | 1923 | France, Ministère des affaires étrangères, Rapport sur la situation de la Syrie et du Liban, vol. 2 (1923) | Second volume |
| `lemandatfranai00catr` | pd | 1922 | G. Catroux, Le mandat français en Syrie (1922) | The mandate by a French officer |
| `levolutionpoliti00rabb` | pd | 1928 | E. Rabbath, L'évolution politique de la Syrie sous mandat (1928) | A Syrian jurist on the mandate |
| `IA41547128_0047` | pd | 1923-06 | J. Luquet, Le mandat A et l'organisation du mandat français en Syrie (1923) | A law thesis on the mandate |
| `jstor-2213236` | pd | 1922-07-01 | Franco-British Convention on certain points connected with the mandates for Syria and the Lebanon, Palestine and Mesopotamia (1922) | The 1920 boundary convention |
| `jstor-29738431` | pd | 1921-04-01 | S. P. Duggan, The Syrian question (1921) | American view of the mandate question |
| `jstor-207894` | pd | 1920-10-01 | Syria and the Syrian question (1920) | Contemporary view of the Arab kingdom |
| `desertmountedcor00pres` | pd | 1921 | R. M. P. Preston, The Desert Mounted Corps: cavalry operations in Palestine and Syria 1917-1918 (1921) | The advance to Damascus and Aleppo in 1918 |
| `briefrecordofadv00grearich` | pd | 1919 | Egyptian Expeditionary Force, A brief record of the advance of the EEF under Allenby, July 1917 to October 1918 (1919) | The official record of the advance to Aleppo |
| `warinsyria01napiuoft` | pd | 1842 | C. Napier, The war in Syria, vol. 1 (1842) | The 1840 campaign against Ibrahim Pasha |
| `warinsyria02napiuoft` | pd | 1842 | C. Napier, The war in Syria, vol. 2 (1842) | Second volume |
| `histoiredesmass00lenogoog` | pd | 1861 | F. Lenormant, Histoire des massacres de Syrie en 1860 (1861) | The 1860 massacres in the Lebanon and Damascus |
| `histoiredelague01cadagoog` | pd | 1837 | E. de Cadalvène and E. Barrault, Histoire de la guerre de Méhémed-Ali contre la Porte ottomane en Syrie (1837) | The Egyptian occupation of Syria 1831-33 |
| `lmentsdunbib00massuoft` | pd | 1919 | P. Masson, Éléments d'une bibliographie française de la Syrie (1919) | French bibliography of Syria |
| `in.ernet.dli.2015.432086` | pd | 1924 | M. Kurd Ali, A'mal al-Majma' al-'Ilmi al-'Arabi fi Dimashq (1924) | The first works of the Arab Academy of Damascus |
| `AAlexandrina-162017` | pd | 1925-1928. | M. Kurd Ali, Kitab Khitat al-Sham (Damascus, 1925), one volume | The great topography of Syria |
| `AAlexandrina-224015` | pd | 1908 | Ibn al-Qalanisi, Dhayl tarikh Dimashq (1908), Bibliotheca Alexandrina copy | Second copy of the Damascus chronicle |
| `AAlexandrina-057527` | pd | 1926. | K. al-Ghazzi, Kitab Nahr al-dhahab fi tarikh Halab (Aleppo, 1926), one volume | The history of Aleppo by its 20th-century historian |
| `1-2-1968` | pd | 1874 | al-Muradi, Silk al-durar fi a'yan al-qarn al-thani 'ashar (Bulaq, 1874 in the catalogue) | Biographies of 18th-century Damascus |
| `handbksyria` | crown-expired | 1920 | Admiralty, Geographical Section of the Naval Intelligence Division, A handbook of Syria (including Palestine), I.D. 1215 (1920) | The British wartime handbook of Syria |
| `in.ernet.dli.2015.529819` | pd | 1921 | Syria: revue d'art oriental et d'archéologie, vol. 2 (1921) | The journal of the French antiquities service |
| `in.ernet.dli.2015.529821` | pd | 1923 | Syria: revue d'art oriental et d'archéologie, vol. 4 (1923) | Journal volume |
| `in.ernet.dli.2015.529822` | pd | 1924 | Syria: revue d'art oriental et d'archéologie, vol. 5 (1924) | Journal volume |
| `in.ernet.dli.2015.529823` | pd | 1927 | Syria: revue d'art oriental et d'archéologie, vol. 8 (1927) | Journal volume |
| `in.ernet.dli.2015.529824` | pd | 1929 | Syria: revue d'art oriental et d'archéologie, vol. 10 (1929) | The first reports from Ras Shamra (Ugarit) |
| `in.ernet.dli.2015.529825` | pd | 1930 | Syria: revue d'art oriental et d'archéologie, vol. 11 (1930) | Ras Shamra, second season |
| `mlangesdeluniv01univuoft` | pd | 1906 | Mélanges de la Faculté orientale, Université Saint-Joseph, vols. 1-2 (1906-07) | Lammens' studies of the Umayyad caliph Mu'awiya |
| `mlangesdeluniv03univuoft` | pd | 1906 | Mélanges de la Faculté orientale, Université Saint-Joseph, vol. 3 (1908-09) | Lammens on Mu'awiya, continued |
| `syrialandofleban00learuoft` | pd | 1914 | L. G. Leary, Syria, the land of Lebanon (1913) | Ottoman Syria before the war |
| `syriasyriansortu01wortuoft` | pd | 1856 | G. M. Wortabet, Syria and the Syrians, vol. 1 (1856) | A Syrian Protestant's account of the country |
| `syriasyrians02wort` | pd | 1856 | G. M. Wortabet, Syria and the Syrians, vol. 2 (1856) | Second volume |
| `in.ernet.dli.2015.69523` | pd | 1862 | H. Sauvaire, Description de Damas (1894-96) | Translation of al-'Ilmawi's abridgement of al-Nu'aymi on the madrasas and mosques of Damascus |
| `floraofsyriapale00post` | pd | 1896 | G. E. Post, Flora of Syria, Palestine and Sinai (1896) | The flora of Syria |
| `syrielibanetpal00vitagoog` | pd | 1896 | V. Cuinet, Syrie, Liban et Palestine: géographie administrative, statistique (1896) | The Ottoman administrative geography of the vilayets of Syria and Beirut |
| `darulislamrecord00sykeuoft` | pd | 1904 | M. Sykes, Dar-ul-Islam: a journey through ten of the Asiatic provinces of Turkey (1904) | Syria and Aleppo in 1902-03 |
| `fiftythreeyearsi011832mbp` | pd | 1910 | H. H. Jessup, Fifty-three years in Syria, vol. 1 (1910) | The American mission in Syria 1856-1909 |
| `fiftythreeyearsi011830mbp` | pd | 1910 | H. H. Jessup, Fifty-three years in Syria, vol. 2 (1910) | Second volume |
| `syrianhomelife00jessgoog` | pd | 1874 | H. H. Jessup, Syrian home life (1874) | Family life in 19th-century Syria |
| `lasyriesouslego00perrgoog` | pd | 1842 | F. Perrier, La Syrie sous le gouvernement de Méhémet-Ali jusqu'en 1840 (1842) | The Egyptian decade in Syria |
| `cairopetradamasc00kinn` | pd | 1841 | J. G. Kinnear, Cairo, Petra and Damascus in 1839 (1841) | Damascus under Ibrahim Pasha |
| `bub_gb_cnePtrRRkxcC` | pd | 1862 | H. Guys, Esquisse de l'état politique et commercial de la Syrie (1862) | The economy of Syria after 1860 |
| `undervichalgrie00guysgoog` | pd | 1854 | H. Guys, Un derviche algérien en Syrie (1854) | Muslim, Christian and Jewish life in Syria |
| `cu31924028522179` | pd | 1920 | Iskandar ibn Ya'qub Abkarius, The Lebanon in turmoil: Syria and the powers in 1860, tr. J. F. Scheltema (1920) | An Arabic chronicle of 1860, translated |
| `lelibanetlexpd00roch` | pd | 1921 | C. de Rochemonteix, Le Liban et l'expédition française en Syrie 1860-1861 (1921) | The French expedition of 1860 |
| `damasetlelibane00parigoog` | pd | 1861 | Comte de Paris, Damas et le Liban: journal d'un voyage en Syrie au printemps de 1860 (1861) | Damascus after the massacres |
| `altrkhalkabr01ibnauoft` | pd | 1911 | Ibn 'Asakir, al-Tarikh al-kabir (Tahdhib Tarikh Dimashq, ed. 'A. Badran), vol. 1 (Damascus, 1911) | The great history of Damascus, first printed edition |
| `altrkhalkabr02ibnauoft` | DROPPED |  | Ibn 'Asakir, al-Tarikh al-kabir, vol. 2 (Damascus) | no such item on archive.org (identifier guessed) |
| `altrkhalkabr03ibnauoft` | DROPPED |  | Ibn 'Asakir, al-Tarikh al-kabir, vol. 3 (Damascus) | no such item on archive.org (identifier guessed) |
| `altrkhalkabr04ibnauoft` | DROPPED |  | Ibn 'Asakir, al-Tarikh al-kabir, vol. 4 (Damascus) | no such item on archive.org (identifier guessed) |
| `altrkhalkabr05ibnauoft` | DROPPED |  | Ibn 'Asakir, al-Tarikh al-kabir, vol. 5 (Damascus) | no such item on archive.org (identifier guessed) |
| `altrkhalkabr06ibnauoft` | pd | 1911 | Ibn 'Asakir, al-Tarikh al-kabir, vol. 6 (Damascus) | The great history of Damascus |
| `altrkhalkabr07ibnauoft` | pd | 1911 | Ibn 'Asakir, al-Tarikh al-kabir, vol. 7 (Damascus) | The great history of Damascus |
| `kitbalamalmalahf00nbul` | pd | 1882 | 'Abd al-Ghani al-Nabulusi, 'Alam al-malaha fi 'ilm al-filaha (Damascus, 1882) | The Damascene Sufi scholar on agriculture |
| `alfaridalbahyahf00mamd` | pd | 1880 | Mahmud Hamza, al-Fara'id al-bahiyya fi al-qawa'id al-fiqhiyya (Damascus, 1880) | The mufti of Damascus on legal maxims |
| `tanbhdhawalafhma00ibnb` | pd | 1884 | Ibn 'Abidin, Tanbih dhawi al-afham (Damascus, 1884) | The leading Hanafi jurist of Ottoman Damascus |
| `mashahirshuaraal01ubayuoft` | pd | 1922 | A. 'Ubayd, Mashahir shu'ara' al-'asr, vol. 1 (Damascus, 1922) | The poets of the age, printed in Damascus |
| `dwnamadalkwn00kwnauoft` | pd | 1884 | Ahmad al-Kuwani, Diwan (Damascus, 1884) | An 18th-century Damascene poet |
| `alkhaylfalshiral00tnisuoft` | pd | 1922 | Muhammad al-Khidr Husayn, al-Khayl fi al-shi'r al-'arabi (Damascus, 1922) | A scholar of Damascus in the 1920s |
| `in.ernet.dli.2015.323519` | pd | 1890 | al-Akhtal, Diwan, ed. A. Salhani (Beirut, 1891) | The Christian poet of the Umayyad court in Damascus |
| `naqiddearretdeah00jarr` | pd | 1922 | Jarir and al-Akhtal, Naqa'id, ed. A. Salhani (Beirut, 1922) | The Umayyad poetic duel |
| `alBuhtrialHamassa` | pd | 1910 | al-Buhturi, Kitab al-Hamasa, ed. L. Cheikho (Beirut, 1910) | The poet from Manbij |
| `ueberdaslebenund00wust` | pd | 1849 | F. Wüstenfeld, Über das Leben und die Schriften des Scheich Abu Zakarija Jahja el-Nawawi (1849) | The Damascene scholar al-Nawawi |
| `AlMuqtabas1919SyriaArabic` | pd |  | al-Muqtabas (Damascus newspaper), 1919 | The Damascus daily of Muhammad Kurd Ali in the year of the Arab government |
| `AlMuqtabas1920SyriaArabic` | pd |  | al-Muqtabas (Damascus newspaper), 1920 | The year of the Syrian Arab Kingdom |
| `AlMuqtabas1921SyriaArabic` | pd |  | al-Muqtabas (Damascus newspaper), 1921 | The first year of the mandate |
| `AAlexandrina-224413` | pd | 1908 | al-Muqtabas (monthly), year 3 (1908) | Kurd Ali's literary monthly |
| `AAlexandrina-224414` | pd | 1909 | al-Muqtabas (monthly), year 4 (1909) | Kurd Ali's literary monthly |
| `AAlexandrina-224415` | pd | 1910 | al-Muqtabas (monthly), year 5 (1910) | Kurd Ali's literary monthly |
| `majallatalmajmaa01majmuoft` | pd | 1921 | Majallat al-Majma' al-'Ilmi al-'Arabi bi-Dimashq, vol. 1 (1921) | The journal of the Arab Academy of Damascus |
| `majallatalmajm0203majmuoft` | pd | 1921 | Majallat al-Majma' al-'Ilmi al-'Arabi bi-Dimashq, vols. 2-3 (1922-23) | The journal of the Arab Academy of Damascus |
| `ldpd_11077597_000` | pd | 1920 | Woman's Foreign Missionary Societies, Historical sketch of the missions in Syria (1920) | Protestant missions in Syria |
| `archaologischere01sarr` | pd | 1911 | F. Sarre and E. Herzfeld, Archäologische Reise im Euphrat- und Tigris-Gebiet, vol. 1 (1911) | The Islamic monuments of Raqqa, Aleppo and the Syrian Euphrates (also in Iraq's and Turkey's lists) |
| `archaologischere02sarr` | pd | 1911 | F. Sarre and E. Herzfeld, Archäologische Reise im Euphrat- und Tigris-Gebiet, vol. 2 (1920) | Volume 2 (also in Iraq's and Turkey's lists) |
| `peace-handbooks-v10-turkey-in-asia1` | crown-expired | 1920 | Peace Handbooks vol. 10 (Foreign Office Historical Section, HMSO 1920): Mohammedan history; Turkey in Asia; Anatolia; No. 60 Syria and Palestine | UK government handbook 1920 (No. 60 Syria and Palestine) |
| `peace-handbooks-v11-turkey-in-asia2` | crown-expired | 1920 | Peace Handbooks vol. 11 (HMSO 1920): Arabia; Armenia and Kurdistan; Mesopotamia; No. 66 The French in the Levant (also on Iraq's list) | UK government handbook 1920 (No. 66 The French in the Levant) |

## ACO selection

The 400 NYU Arabic Collections Online volumes are listed with their reasons and scores in `books-public-domain/aco/_selection.jsonl`. Rules in `scripts/aco.py` (`RULES["syria"]`, `reasons_syria`, `limit_syria`): a record is chosen when it was printed in Damascus or another Syrian town, has a Syria subject or title, concerns the Druze, Alawites (Nusayris), Ismailis or the Syriac and Melkite churches, or has a Syrian author; it is ranked +4 for being about Syria, +3 for printing before 1931 (+1 for 1931-49), +2 for printing in Syria and +1 for a Syrian author, with -2 for modern law or economics and -2 for sets of more than 12 volumes, then cut at 400 volumes. Downloads run in rank order and stop at 50 GB, so any cut drops the lowest-ranked volumes. ACO states that NYU "believes the materials displayed on this site are all in the public domain" (https://aco.dlib.nyu.edu/about); the manifest records that statement for each file.
