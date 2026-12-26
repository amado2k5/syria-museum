"""Build scripts/countries/iraq-r3-files.json: the public-domain Perry-Castañeda Library (University of Texas) maps of
Iraq, for files.py (26 Dec 2026). Pages read: maps/iraq.html, the K501, K502 and JOG series indexes, and the Middle East
historical page (saved by hand to the scratch folder given as argument). maps.lib.utexas.edu has no robots.txt (404).

  uv run --with shapely python scripts/pcl_iraq_list.py <folder with the saved pages>
  HARVEST_MANIFEST=files-r3 python3 scripts/files.py iraq-r3

Topographic sheets are kept when they touch Iraq's outline (geoBoundaries IRQ ADM0). Maps whose producer is not a
U.S. government agency, not published before 1931 and not a Crown publication over 50 years old are kept as
read-only (unclear status); Soviet General Staff sheets, a UT-made street map and the RFE/RL map are left out.
"""
import json, os, re, sys, zipfile
from shapely.geometry import shape, box

ROOT = os.environ.get("MUSEUM_RAW") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = sys.argv[1]
BASE = "https://maps.lib.utexas.edu/maps/"
FAQ = ("Public domain (University of Texas Libraries, Perry-Castañeda Library Map Collection FAQ: 'Most of the maps scanned ... are in "
       "the public domain. No permissions are needed to copy them'; this map is not marked as copyrighted; credit 'University of Texas Libraries'). Producer: ")
RO = "read-only (Perry-Castañeda Library copy; producer's copyright status unclear, kept to read and cite). Producer: "

z = zipfile.ZipFile(os.path.join(ROOT, "places/admin-divisions/geoBoundaries-IRQ-ADM0-all.zip"))
gj = [n for n in z.namelist() if n.endswith("_simplified.geojson")] or [n for n in z.namelist() if n.endswith(".geojson")]
IRQ = shape(json.loads(z.read(gj[0]))["features"][0]["geometry"]).buffer(0.05)
ZONE_LAT = {"G": 24, "H": 28, "I": 32, "J": 36, "K": 40}


def zone(code_letter, num):
    s = ZONE_LAT[code_letter]; w = (int(num) - 31) * 6
    return s, w


def k501_box(code):   # "I-38 O": 24 one-degree sheets, A-F the northern row
    m = re.match(r"([GHIJK])-(\d\d) ([A-X])", code)
    if not m: return None
    s, w = zone(m.group(1), m.group(2)); i = ord(m.group(3)) - 65; row, col = divmod(i, 6)
    return box(w + col, s + 3 - row, w + col + 1, s + 4 - row)


def imw250_box(code):   # "NI 38-14": 16 sheets of 1 x 1.5 degrees, 1-4 the northern row
    m = re.match(r"N([GHIJK])[ -]?(\d\d)-(\d+)", code)
    if not m: return None
    s, w = zone(m.group(1), m.group(2)); i = int(m.group(3)) - 1; row, col = divmod(i, 4)
    return box(w + 1.5 * col, s + 3 - row, w + 1.5 * col + 1.5, s + 4 - row)


rows = []
def add(sid, url, rel, lic):
    if rel not in {r[3] for r in rows}: rows.append(["pcl-maps", sid, url, rel, lic])


# 1. K501 Iraq & Iran 1:253,440 (Army Map Service reproduction of the GSGS/India survey sheets)
s = open(os.path.join(PAGES, "pcl-ams_iraq_and_iran_.html"), encoding="utf8").read()
K501 = FAQ + "U.S. Army Map Service, Series K501, Iraq and Iran 1:253,440, 1931- (U.S. government work; compiled from Survey of India and War Office sheets, Crown copyright of 50 years expired)."
add("ams-iraq-iran-k501/index_map.jpg", BASE + "ams/iraq_and_iran/index_map.jpg", "maps/pcl/iraq-iran-253k-k501/index_map.jpg", K501)
kept = 0
for m in re.finditer(r'href="([^"]+?\.jpg)"[^>]*>([^<]+)</a>\s*(?:Sheet\s*)?([^,<]*)', s):
    href, label, rest = m.groups()
    code = re.search(r"([GHIJK]-\d\d(?: & [GHIJK]-\d\d)? [A-X])", label + " " + rest)
    if not code: continue
    b = k501_box(code.group(1).split(" & ")[-1] if "&" in code.group(1) else code.group(1))
    if b is None or not b.intersects(IRQ): continue
    fn = href.rsplit("/", 1)[1]
    add("ams-iraq-iran-k501/" + fn, (href if href.startswith("http") else BASE + "ams/iraq_and_iran/" + href).replace("http://", "https://"),
        "maps/pcl/iraq-iran-253k-k501/" + fn, K501 + f" Sheet {code.group(1)}."); kept += 1
print("K501 sheets touching Iraq:", kept)

# 2. JOG 1:250,000 (NIMA)
s = open(os.path.join(PAGES, "pcl-jog_iraq_.html"), encoding="utf8").read()
JOG = FAQ + "U.S. National Imagery and Mapping Agency, Joint Operations Graphic 1:250,000 (U.S. government work)."
for href in sorted(set(re.findall(r'href="([^"]+\.(?:jpg|pdf))"', s))):
    url = href if href.startswith("http") else BASE + "jog/iraq/" + href
    url = url.replace("http://", "https://")
    fn = url.rsplit("/", 1)[1]
    add("jog-iraq/" + fn, url, "maps/pcl/iraq-jog-250k/" + fn, JOG)

# 3. K502 Southwestern Asia 1:250,000 (Army Map Service)
s = open(os.path.join(PAGES, "pcl-ams_southwestern_asia_.html"), encoding="utf8").read()
K502 = FAQ + "U.S. Army Map Service, Series K502, Southwestern Asia 1:250,000, 1953- (U.S. government work)."
kept = 0
for href in sorted(set(re.findall(r'href="([^"]+\.jpg)"', s))):
    m = re.search(r"(N[GHIJK])(\d\d)-(\d+)", href)
    if not m:
        if "index" in href: add("ams-sw-asia-k502/index", href.replace("http://", "https://"), "maps/pcl/sw-asia-250k-k502/" + href.rsplit("/", 1)[1], K502)
        continue
    b = imw250_box(f"{m.group(1)} {m.group(2)}-{m.group(3)}")
    if b is None or not b.intersects(IRQ): continue
    url = href.replace("http://", "https://"); fn = url.rsplit("/", 1)[1]
    add("ams-sw-asia-k502/" + fn, url, "maps/pcl/sw-asia-250k-k502/" + fn, K502); kept += 1
print("K502 sheets touching Iraq:", kept)

# 4. Country, thematic and city maps (maps/iraq.html), and the historical maps
CIA = "U.S. Central Intelligence Agency (U.S. government work)."
NID = "Great Britain, Naval Intelligence Division, Iraq and the Persian Gulf (Geographical Handbook Series), 1944; Crown copyright of 50 years expired."
SINGLE = {
    "middle_east_and_asia/iraq_pol-2009.jpg": CIA, "middle_east_and_asia/iraq_pol-2009.pdf": CIA, "middle_east_and_asia/iraq_rel-2009.jpg": CIA,
    "middle_east_and_asia/iraq_pol_2004.jpg": CIA, "middle_east_and_asia/iraq_pol_2004.pdf": CIA, "middle_east_and_asia/iraq_rel_2004.jpg": CIA,
    "middle_east_and_asia/iraq_rel_2004.pdf": CIA, "middle_east_and_asia/iraq_pol99.jpg": CIA, "middle_east_and_asia/iraq_rel99.jpg": CIA,
    "middle_east_and_asia/iraq_pol96.jpg": CIA, "middle_east_and_asia/iraq_rel96.jpg": CIA, "middle_east_and_asia/iraq_rel_1991.pdf": CIA,
    "middle_east_and_asia/iraq_rel_1976.jpg": CIA, "middle_east_and_asia/iraq.gif": CIA, "middle_east_and_asia/iraq_cia_2003.jpg": CIA,
    "cia16/iraq_sm_2016.gif": CIA,
    "middle_east_and_asia/iraq_planning_2003.jpg": "U.S. National Imagery and Mapping Agency, Special Reference Graphic, 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_wall_full_2003.jpg": "U.S. National Imagery and Mapping Agency, Middle East Graphic, 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_wall_det_2003.jpg": "U.S. National Imagery and Mapping Agency, Middle East Graphic, 2003 (U.S. government work).",
    "middle_east_and_asia/baghdad_nima_2003.jpg": "U.S. National Imagery and Mapping Agency, 2003 (U.S. government work).",
    "middle_east_and_asia/baghdad_nima_2006.jpg": "U.S. National Geospatial-Intelligence Agency, 2006 (U.S. government work).",
    "middle_east_and_asia/baghdad_inset_2003.jpg": CIA, "middle_east_and_asia/baghdad92.jpg": CIA,
    "middle_east_and_asia/al_basrah_iraq_80.jpg": "CIA, Iraq-Iran: Central and Southern Border Areas, 1980 (U.S. government work).",
    "middle_east_and_asia/baghdad_iraq_80.jpg": "CIA, Iraq-Iran: Central and Southern Border Areas, 1980 (U.S. government work).",
    "middle_east_and_asia/east_central_iraq_rel_1992.jpg": "CIA, Iraq: A Map Folio, 1992 (U.S. government work).",
    "middle_east_and_asia/iraq_north_g4b_89.jpg": "U.S. Defense Mapping Agency, Tactical Pilotage Chart, 1989 (U.S. government work).",
    "middle_east_and_asia/iraq_g4_90.jpg": "U.S. Defense Mapping Agency, Operational Navigation Chart, 1990 (U.S. government work).",
    "middle_east_and_asia/iraq_dissident_areas_1992.jpg": "CIA, Iraq: A Map Folio, 1992 (U.S. government work).",
    "middle_east_and_asia/iraq_ethno_2003.jpg": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_ethno_2003.pdf": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_ethnic_1978.jpg": CIA, "middle_east_and_asia/iraq_econ_1978.jpg": CIA, "middle_east_and_asia/iraq_land_1978.jpg": CIA,
    "middle_east_and_asia/iraq_pop_1978.jpg": CIA, "middle_east_and_asia/iraq_ethnoreligious_1992.jpg": "CIA, Iraq: A Map Folio, 1992 (U.S. government work).",
    "middle_east_and_asia/iraq_land_use_2003.jpg": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_land_use_2003.pdf": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_marshes_1994.jpg": "CIA, The Destruction of Iraq's Southern Marshes, 1994 (U.S. government work).",
    "middle_east_and_asia/iraq_oil_2003.jpg": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_oil_2003.pdf": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_oilfields_1992.jpg": "CIA, Iraq: A Map Folio, 1992 (U.S. government work).",
    "middle_east_and_asia/iraq_physical_feat_2003.jpg": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_physical_feat_2003.pdf": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_pop_2003.jpg": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_pop_2003.pdf": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_timeline_2003.jpg": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/kurdish_86.jpg": CIA, "middle_east_and_asia/iraq_kurdish_areas_2003.jpg": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/iraq_kurdish_areas_2003.pdf": "CIA, Iraq: Country Profile, January 2003 (U.S. government work).",
    "middle_east_and_asia/kurdish_lands_1992.jpg": "CIA, Iraq: A Map Folio, 1992 (U.S. government work).",
    "middle_east_and_asia/kurdish_lands_92.jpg": "CIA, Iraq: A Map Folio, 1992 (U.S. government work).",
    "atlas_middle_east/iraq.jpg": "CIA, Atlas of the Middle East, 1993 (U.S. government work).",
    "atlas_middle_east/iraq_area.jpg": "CIA, Atlas of the Middle East, 1993 (U.S. government work).",
    "atlas_middle_east/iraq_divisions.jpg": "CIA, Atlas of the Middle East, 1993 (U.S. government work).",
    "atlas_middle_east/iraq_econ.jpg": "CIA, Atlas of the Middle East, 1993 (U.S. government work).",
    "atlas_middle_east/iraq_info.jpg": "CIA, Atlas of the Middle East, 1993 (U.S. government work).",
    "atlas_middle_east/iraq_land.jpg": "CIA, Atlas of the Middle East, 1993 (U.S. government work).",
    "atlas_middle_east/iraq_pop.jpg": "CIA, Atlas of the Middle East, 1993 (U.S. government work).",
    "atlas_middle_east/iraq_timeline.jpg": "CIA, Atlas of the Middle East, 1993 (U.S. government work).",
    "middle_east_and_asia/iraq_ballistic_2002.jpg": "U.S. Director of Central Intelligence, Iraq's Weapons of Mass Destruction Programs, October 2002 (U.S. government work).",
    "middle_east_and_asia/iraq_cw_2002.jpg": "U.S. Director of Central Intelligence, Iraq's Weapons of Mass Destruction Programs, October 2002 (U.S. government work).",
    "middle_east_and_asia/iraq_bw_2002.jpg": "U.S. Director of Central Intelligence, Iraq's Weapons of Mass Destruction Programs, October 2002 (U.S. government work).",
    "middle_east_and_asia/iraq_nuclear_2002.jpg": "U.S. Director of Central Intelligence, Iraq's Weapons of Mass Destruction Programs, October 2002 (U.S. government work).",
    "middle_east_and_asia/iraqi_missile_dod_92.jpg": "U.S. Department of Defense, Conduct of the Persian Gulf War: Final Report to Congress, April 1992 (U.S. government work).",
    "middle_east_and_asia/baghdad_usaf_91.jpg": "U.S. Air Force, 1991 (U.S. government work).",
    "world_cities/baghdad.jpg": CIA,
    "world_cities/txu-oclc-436775183-baghdad1-1958.jpg": "U.S. Army Map Service, Baghdad 1:12,500, Series K941, 1958 (U.S. government work).",
    "world_cities/txu-oclc-436775183-baghdad2-1958.jpg": "U.S. Army Map Service, Baghdad 1:12,500, Series K941, 1958 (U.S. government work).",
    "world_cities/txu-oclc-436775183-baghdad3-1958.jpg": "U.S. Army Map Service, Baghdad 1:12,500, Series K941, 1958 (U.S. government work).",
    "world_cities/txu-oclc-436775183-baghdad4-1958.jpg": "U.S. Army Map Service, Baghdad 1:12,500, Series K941, 1958 (U.S. government work).",
    "historical/babylon_1829.jpg": "Published before 1931, public domain: Travels in Chaldaea (journey from Bussorah to Bagdad, Hillah and Babylon in 1827), Colburn and Bentley, London, 1829.",
    "historical/baghdad_1849.jpg": "Published before 1931, public domain: 1849 survey of the rivers at Baghdad.",
    "historical/babylon_plan_1944.jpg": NID, "historical/baghdad_1944.jpg": NID, "historical/erbil_1944.jpg": NID, "historical/mosul_1944.jpg": NID,
    "historical/karbala_1944.jpg": NID + " (sketch-plan of Karbala in 1918)", "historical/baghdad_rivers_1944.jpg": NID,
    "historical/iraq_southern_desert_1944.jpg": NID, "historical/iraq_western_desert_1944.jpg": NID,
    "historical/basra_iraq_1942.jpg": "India Field Survey Company, sheet H-38 L Basra, 1:253,440, 1942; Crown copyright of 50 years expired.",
    "historical/basra_scale.jpg": "India Field Survey Company, sheet H-38 L Basra, 1942; Crown copyright of 50 years expired.",
    "historical/shepherd/assyrian_empire_750_625.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/oriental_empire.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/persian_empire.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/macedonian_empire_336_323.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/califate_750.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/ottoman_empire_1481-1683.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/ottoman1683_shepherd.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/shepherd/ottoman_dismemberment.jpg": "Published before 1931, public domain in the U.S.: William R. Shepherd, Historical Atlas, 1923.",
    "historical/arabic_ascendency_1884.jpg": "Published before 1931, public domain: historical atlas, 1884.",
    "historical/txu-oclc-3142726-persia_1843.jpg": "Published before 1931, public domain: map of Persia, 1843.",
    "historical/persia_afghanistan_1856.jpg": "Published before 1931, public domain: J.P. Ferrier, Caravan Journeys, 1856.",
}
UNCLEAR = {
    "historical/iraq_northern_1970.jpg": "Iraq Tourism Administration, Iraq Tourist Map, ca. 1970.",
    "historical/iraq_southern_1970.jpg": "Iraq Tourism Administration, Iraq Tourist Map, ca. 1970.",
    "historical/iraq_legend_1970.jpg": "Iraq Tourism Administration, Iraq Tourist Map, ca. 1970.",
    "historical/baghdad_bus_1961.jpg": "Baghdad bus map, 1961 (producer not stated by PCL).",
    "historical/baghdad_bus_legend_1961.jpg": "Baghdad bus map, 1961 (producer not stated by PCL).",
    "middle_east_and_asia/iraq_oil_industry_1953.jpg": "Iraq oil industry operations, 1953 (producer not stated by PCL).",
}
for path, note in SINGLE.items():
    folder = "historical" if path.startswith("historical/") else ("country" if not path.startswith("world_cities") else "city")
    add(path, BASE + path, f"maps/pcl/{folder}/" + path.split("/", 1)[1].replace("/", "--"), FAQ + note)
for path, note in UNCLEAR.items():
    add(path, BASE + path, "maps/pcl/historical/" + path.split("/", 1)[1].replace("/", "--"), RO + note)

out = os.path.join(ROOT, "scripts/countries/iraq-r3-files.json")
json.dump(rows, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(len(rows), "rows ->", out)
