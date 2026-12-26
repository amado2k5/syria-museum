"""Build scripts/countries/syria-r3-files.json: the public-domain Perry-Castañeda Library (University of Texas) maps of
Syria, for files.py (26 Dec 2026; modelled on pcl_iraq_list.py, which is left unchanged). Pages read (saved in
maps/pcl/_index-pages/): maps/syria.html, the K521 Syria 1:200,000, K421 Levant 1:500,000, JOG Syria, K502
Southwestern Asia, I205 Mediterranee Orientale, ONC Middle East, TPC, Turkey 1:800,000 and the Middle East historical
pages. maps.lib.utexas.edu has no robots.txt (404).

  uv run --with shapely python scripts/pcl_syria_list.py
  HARVEST_MANIFEST=pcl python3 scripts/copy_known.py syria-r3-files     # copies what Iraq's or Turkey's folders hold
  HARVEST_MANIFEST=pcl python3 scripts/files.py syria-r3                # fetches the rest

Topographic sheets are kept when they touch Syria's outline (geoBoundaries SYR ADM0, 0.05 degree buffer). Licence
classes follow Iraq's trust criteria: U.S. government producers (AMS, DMA, NIMA, CIA) are U.S. government works; maps
published before 1931 are public domain; British War Office maps published before 1976 are Crown copyright expired.
Left out: the U.S. State Department HIU map of the region's conflicts (2014: a war map naming armed groups, hard-block
screen), the White House map of the 21 August 2013 attack (war map, not heritage), every news-site map PCL only links
to, and the British World 1:500,000 Series 1404 (edition dates from 1958 on not shown on PCL's page: listed only).
"""
import json, os, re, sys, zipfile
from shapely.geometry import shape, box

ROOT = os.environ.get("MUSEUM_RAW") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = os.path.join(ROOT, "maps/pcl/_index-pages")
BASE = "https://maps.lib.utexas.edu/maps/"
FAQ = ("Public domain (University of Texas Libraries, Perry-Castañeda Library Map Collection FAQ: 'Most of the maps scanned ... are in "
       "the public domain. No permissions are needed to copy them'; this map is not marked as copyrighted; credit 'University of Texas Libraries'). Producer: ")

z = zipfile.ZipFile(os.path.join(ROOT, "places/admin-divisions/geoBoundaries-SYR-ADM0-all.zip"))
gj = [n for n in z.namelist() if n.endswith("_simplified.geojson")]
SYR = shape(json.loads(z.read(gj[0]))["features"][0]["geometry"]).buffer(0.05)
ZONE_LAT = {"G": 24, "H": 28, "I": 32, "J": 36, "K": 40}


def imw250_box(code):   # "NI 37-14": 16 sheets of 1 x 1.5 degrees, 1-4 the northern row
    m = re.match(r"N([GHIJK])[ -]?(\d\d)-(\d+)", code)
    if not m: return None
    s = ZONE_LAT[m.group(1)]; w = (int(m.group(2)) - 31) * 6; i = int(m.group(3)) - 1; row, col = divmod(i, 4)
    return box(w + 1.5 * col, s + 3 - row, w + 1.5 * col + 1.5, s + 4 - row)


rows = []
def add(sid, url, rel, lic):
    url = url.replace("http://", "https://")
    if rel not in {r[3] for r in rows}: rows.append(["pcl-maps", sid, url, rel, lic])


def links(page):
    return re.findall(r'href="([^"]+\.(?:jpg|pdf))"', open(os.path.join(PAGES, page), encoding="utf8", errors="replace").read())


# 1. K521 Syria 1:200,000 (AMS, 1941-): every sheet on the page
K521 = FAQ + "U.S. Army Map Service, Series K521, Syria 1:200,000, 1941- (U.S. government work)."
for h in sorted(set(links("pcl-ams_syria_200k_.html"))):
    add("ams-syria-k521/" + h.rsplit("/", 1)[-1], h if h.startswith("http") else BASE + "ams/syria_200k/" + h, "maps/pcl/syria-200k-k521/" + h.rsplit("/", 1)[-1], K521)

# 2. K421 Levant 1:500,000 (AMS, 1942-): every sheet
K421 = FAQ + "U.S. Army Map Service, Series K421, Levant 1:500,000, 1942- (U.S. government work)."
for h in sorted(set(links("pcl-ams_levant_500k.html"))):
    add("ams-levant-k421/" + h.rsplit("/", 1)[-1], h if h.startswith("http") else BASE + "ams/levant_500k/" + h, "maps/pcl/levant-500k-k421/" + h.rsplit("/", 1)[-1], K421)

# 3. JOG 1:250,000 (NIMA): every sheet on the Syria page (two are held under jog/iraq/)
JOG = FAQ + "U.S. National Imagery and Mapping Agency / Defense Mapping Agency, Joint Operations Graphic 1:250,000 (U.S. government work)."
for h in sorted(set(links("pcl-jog_syria_.html"))):
    add("jog-syria/" + h.rsplit("/", 1)[-1], h, "maps/pcl/syria-jog-250k/" + h.rsplit("/", 1)[-1], JOG)

# 4. K502 Southwestern Asia 1:250,000 (AMS, 1953-): sheets touching Syria
K502 = FAQ + "U.S. Army Map Service, Series K502, Southwestern Asia 1:250,000, 1953- (U.S. government work)."
kept = 0
for h in sorted(set(links("pcl-ams_southwestern_asia_.html"))):
    m = re.search(r"(N[GHIJK])(\d\d)-(\d+)", h)
    if not m: continue
    b = imw250_box(f"{m.group(1)} {m.group(2)}-{m.group(3)}")
    if b is None or not b.intersects(SYR): continue
    add("ams-sw-asia-k502/" + h.rsplit("/", 1)[-1], h, "maps/pcl/sw-asia-250k-k502/" + h.rsplit("/", 1)[-1], K502); kept += 1
print("K502 sheets touching Syria:", kept)

# 5. Small-scale series covering Syria
I205 = FAQ + "U.S. Army Map Service, Series I205, Mediterranee Orientale 1:2,000,000, 1941 (U.S. government work)."
for fn in ("index_map.jpg", "txu-pclmaps-oclc-6621799-east.jpg"):
    add("ams-mediterranee-orientale-i205/" + fn, BASE + "ams/mediterranee_orientale/" + fn, "maps/pcl/mediterranee-orientale-2m/" + fn, I205)
K300 = FAQ + "Great Britain War Office, Series K300 (GSGS 4235), Turkey 1:800,000, 1941-, as reproduced by the U.S. Army Map Service; Crown copyright of 50 years expired."
for fn in ("index_map.jpg", "txu-pclmaps-oclc-6633809-malatya-7.jpg", "txu-pclmaps-oclc-6633809-mosul-8.jpg"):
    add("gb-wo-turkey-800k/" + fn, BASE + "ams/turkey_800k/" + fn, "maps/pcl/turkey-800k/" + fn, K300)
add("onc/g_4", BASE + "middle_east_and_asia/txu-pclmaps-oclc-8322829_g_4.jpg", "maps/pcl/onc-1m/txu-pclmaps-oclc-8322829_g_4.jpg",
    FAQ + "U.S. National Imagery and Mapping Agency, Operational Navigation Chart G-4, edition 15, 1997 (U.S. government work).")
for s in ("g-4a", "g-4b", "g-4c", "g-4d"):
    add(f"tpc/{s}", BASE + f"tpc/txu-pclmaps-oclc-22834566_{s}.jpg", f"maps/pcl/tpc-500k/txu-pclmaps-oclc-22834566_{s}.jpg",
        FAQ + f"U.S. Defense Mapping Agency Aerospace Center, Tactical Pilotage Chart {s.upper()} (U.S. government work).")
add("imw/damas-ni-37", BASE + "imw/txu-pclmaps-oclc-6654394-damas-ni-37.jpg", "maps/pcl/imw-1m/txu-pclmaps-oclc-6654394-damas-ni-37.jpg",
    FAQ + "International Map of the World 1:1,000,000, sheet NI-37 Damas, as reproduced by the U.S. Army Map Service (U.S. government work).")

# 6. Country, thematic and city maps (maps/syria.html) and the historical maps
CIA = "U.S. Central Intelligence Agency (U.S. government work)."
ATLAS = "CIA, Atlas of the Middle East, 1993 (U.S. government work)."
SINGLE = {
    "middle_east_and_asia/syria_pol_2007.jpg": CIA, "middle_east_and_asia/syria_pol-2007.pdf": CIA,
    "middle_east_and_asia/syria_pol90.jpg": CIA, "middle_east_and_asia/syria_pol90.pdf": CIA,
    "middle_east_and_asia/syria_pol_1976.jpg": CIA, "middle_east_and_asia/syria_pol_1976.pdf": CIA,
    "middle_east_and_asia/syria_rel-2007.jpg": CIA, "middle_east_and_asia/syria_rel-2007.pdf": CIA,
    "middle_east_and_asia/syria_rel90.jpg": CIA, "middle_east_and_asia/syria_rel_1990.pdf": CIA,
    "middle_east_and_asia/syria_map.pdf": ATLAS, "atlas_middle_east/syria_map.jpg": ATLAS,
    "cia16/syria_sm_2016.gif": CIA, "middle_east_and_asia/syria_wall_2004.jpg": CIA,
    "middle_east_and_asia/syria_admin_2007.jpg": CIA, "middle_east_and_asia/syria_admin-2007.pdf": CIA,
    "middle_east_and_asia/txu-pclmaps-oclc-746758449-syria_country_profile-2011.jpg": "CIA, Syria Country Profile, 2011 (U.S. government work).",
    "atlas_middle_east/syria_divisions.jpg": ATLAS, "atlas_middle_east/syria_area.jpg": ATLAS, "atlas_middle_east/syria_econ.jpg": ATLAS,
    "atlas_middle_east/syria_land.jpg": ATLAS, "atlas_middle_east/syria_pop.jpg": ATLAS, "atlas_middle_east/syria_timeline.jpg": ATLAS,
    "middle_east_and_asia/txu-pclmaps-oclc-25871248-golan_heights-1991.jpg": "CIA, Golan Heights, December 1991, 1:150,000, 1992 (U.S. government work).",
    "middle_east_and_asia/golan_92.jpg": "CIA, Israeli Settlements in the Golan Heights, 1992 (U.S. government work).",
    "middle_east_and_asia/golan_heights_rel89.jpg": "CIA, Israeli Settlements in the Golan Heights (shaded relief), 1989 (U.S. government work).",
    "world_cities/txu-oclc-13214823-alep-1958.jpg": "U.S. Army Map Service, Alep [Aleppo] 1:10,000, Series K922, edition 2-AMS, 1958 (U.S. government work).",
    "world_cities/txu-oclc-44821944-damas-1958.jpg": "U.S. Army Map Service, Damas [Damascus] 1:10,000, Series K922, edition 2-AMS, 1958 (U.S. government work).",
    "historical/aleppo_1912.jpg": "Published before 1931, public domain: Karl Baedeker, Palestine and Syria: Handbook for Travellers, 5th edition, 1912.",
    "historical/damascus2_1912.jpg": "Published before 1931, public domain: Karl Baedeker, Palestine and Syria: Handbook for Travellers, 5th edition, 1912.",
    "historical/antioch_1912.jpg": "Published before 1931, public domain: Karl Baedeker, Palestine and Syria: Handbook for Travellers, 5th edition, 1912 (Antioch, today in Hatay, Turkey).",
    "historical/shepherd/asia_minor_1140.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923 (Asia Minor and the states of the Crusaders in Syria, about 1140).",
    "historical/shepherd/assyrian_empire_750_625.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/oriental_empire.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/persian_empire.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/macedonian_empire_336_323.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/califate_750.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/asia_minor_p20.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/roman_empire_395.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/europe_mediterranean_1097.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/europe_mediterranean_1190.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/ottoman_empire_1481-1683.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/ottoman1683_shepherd.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/ottoman_dismemberment.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/arabic_ascendency_1884.jpg": "Published before 1931, public domain: historical atlas, 1884.",
    "historical/eastern_roman_empire.jpg": "Published before 1931, public domain: G. F. Young, East and West through Fifteen Centuries, vol. II, Longmans, Green and Co., 1916.",
    "historical/roman_empire_1stcen_1884.jpg": "Published before 1931, public domain: historical atlas, 1884.",
    "historical/crusades_1905.jpg": "Published before 1931, public domain: map of the Crusades, 1905.",
    "historical/ottoman_empire_1801.jpg": "Published before 1931, public domain: map of the Ottoman Empire, 1801.",
    "historical/journal_of_royal_geographical_society/txu-pclmaps-oclc-1774106-32-1862-syria-charles-beke.jpg":
        "Published before 1931, public domain: Charles Beke, map of part of Syria, Journal of the Royal Geographical Society vol. 32, 1862.",
}
for path, note in SINGLE.items():
    folder = "historical" if path.startswith("historical/") else ("city" if path.startswith("world_cities") else "country")
    add(path, BASE + path, f"maps/pcl/{folder}/" + path.split("/", 1)[1].replace("/", "--"), FAQ + note)

out = os.path.join(ROOT, "scripts/countries/syria-r3-files.json")
json.dump(rows, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(len(rows), "rows ->", out)
