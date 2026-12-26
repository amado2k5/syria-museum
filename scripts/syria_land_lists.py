"""Build scripts/countries/syria-r4-files.json (NOAA GHCN for Syria's stations, the WorldCover grid) and
syria-r4-big.json (Copernicus DEM GLO-30 and ESA WorldCover 2021 tiles over Syria), 26 Dec 2026; modelled on Iraq's
lists. Tiles are kept when they touch Syria's outline (geoBoundaries SYR ADM0, 0.05 degree buffer) inside the box
[35.5, 32.2, 42.5, 37.4]; a DEM tile is listed only when the open bucket answers a HEAD request for it (sea tiles do not exist).
GHCN: www.ncei.noaa.gov disallows /data* in robots.txt, so only /pub/ paths are used.

  uv run --with shapely python scripts/syria_land_lists.py
  HARVEST_MANIFEST=land python3 scripts/copy_known.py syria-r4-files && HARVEST_MANIFEST=land python3 scripts/files.py syria-r4
  HARVEST_MANIFEST=land-big python3 scripts/copy_known.py syria-r4-big && HARVEST_MANIFEST=land-big python3 scripts/big_files.py syria-r4-big
"""
import json, os, subprocess, zipfile
from shapely.geometry import shape, box
ROOT = os.environ.get("MUSEUM_RAW") or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
z = zipfile.ZipFile(os.path.join(ROOT, "places/admin-divisions/geoBoundaries-SYR-ADM0-all.zip"))
SYR = shape(json.loads(z.read([n for n in z.namelist() if n.endswith("_simplified.geojson")][0]))["features"][0]["geometry"]).buffer(0.05)
DEM_LIC = ("Copernicus DEM GLO-30 licence (free of charge, worldwide, any use incl. commercial and derivatives; required credit: '© DLR e.V. 2010-2014 "
           "and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved'); copy on the AWS Open Data Registry bucket copernicus-dem-30m")
WC_LIC = "CC BY 4.0 (ESA WorldCover 10 m 2021 v200, © ESA WorldCover project / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium)"
GH = "Public domain (U.S. government work, NOAA National Centers for Environmental Information; GHCN, cite Menne et al. 2012 / GHCNm v4)"
UA = "islam.museum research (https://islam.museum)"
big = []
for lat in range(32, 38):
    for lon in range(35, 43):
        if not box(lon, lat, lon + 1, lat + 1).intersects(SYR): continue
        name = f"Copernicus_DSM_COG_10_N{lat:02d}_00_E{lon:03d}_00_DEM"
        url = f"https://copernicus-dem-30m.s3.amazonaws.com/{name}/{name}.tif"
        code = subprocess.run(["curl", "-sI", "-o", "/dev/null", "-w", "%{http_code}", "-A", UA, url], capture_output=True, text=True).stdout
        if code != "200": print("no DEM tile", name, code); continue
        big.append(["copernicus-dem-glo30", name, url, f"land/copernicus-dem-glo30/{name}.tif", DEM_LIC])
for lat in (30, 33, 36):
    for lon in (33, 36, 39, 42):
        if not box(lon, lat, lon + 3, lat + 3).intersects(SYR): continue
        name = f"ESA_WorldCover_10m_2021_v200_N{lat:02d}E{lon:03d}_Map"
        big.append(["esa-worldcover", name, f"https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/{name}.tif", f"land/esa-worldcover-2021/{name}.tif", WC_LIC])
json.dump(big, open(os.path.join(ROOT, "scripts/countries/syria-r4-big.json"), "w"), indent=1, ensure_ascii=False)
print(len(big), "big rows")
small = [["noaa-ghcn", "ghcnd-stations", "https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-stations.txt", "land/climate/ghcnd/ghcnd-stations.txt", GH],
         ["noaa-ghcn", "ghcnd-inventory", "https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-inventory.txt", "land/climate/ghcnd/ghcnd-inventory.txt", GH],
         ["noaa-ghcn", "ghcnd-readme", "https://www.ncei.noaa.gov/pub/data/ghcn/daily/readme.txt", "land/climate/ghcnd/readme.txt", GH]]
STATIONS = {"SY000040001": "Kamishli (Qamishli), WMO 40001", "SY000040022": "Lattakia, WMO 40022", "SY000040061": "Palmyra, WMO 40061",
            "SYE00147759": "Jarablus", "SYE00147760": "Aleppo, WMO 40007", "SYE00147762": "Tartous", "SYE00147763": "Homs",
            "SYE00147765": "Damascus", "SYE00147766": "Daraa", "SYM00040030": "Hama, WMO 40030", "SYM00040045": "Deir ez-Zor, WMO 40045",
            "SYM00040080": "Damascus International, WMO 40080"}
for sid, note in STATIONS.items():
    small.append(["noaa-ghcn", sid, f"https://www.ncei.noaa.gov/pub/data/ghcn/daily/all/{sid}.dly", f"land/climate/ghcnd/{sid}.dly", GH + "; " + note])
small += [["noaa-ghcn", "ghcnm-v4-tavg-qcf", "https://www.ncei.noaa.gov/pub/data/ghcn/v4/ghcnm.tavg.latest.qcf.tar.gz", "land/climate/ghcnm-v4/ghcnm.tavg.latest.qcf.tar.gz", GH + "; GHCN-Monthly v4, global file (Syria's stations have ids SY...)"],
          ["noaa-ghcn", "ghcnm-v4-readme", "https://www.ncei.noaa.gov/pub/data/ghcn/v4/readme.txt", "land/climate/ghcnm-v4/readme.txt", GH],
          ["noaa-ghcn", "ghcnm-v4-countries", "https://www.ncei.noaa.gov/pub/data/ghcn/v4/ghcnm-countries.txt", "land/climate/ghcnm-v4/ghcnm-countries.txt", GH],
          ["esa-worldcover", "worldcover-grid", "https://esa-worldcover.s3.eu-central-1.amazonaws.com/esa_worldcover_grid.geojson", "land/esa-worldcover-2021/esa_worldcover_grid.geojson", WC_LIC]]
json.dump(small, open(os.path.join(ROOT, "scripts/countries/syria-r4-files.json"), "w"), indent=1, ensure_ascii=False)
print(len(small), "small rows")
