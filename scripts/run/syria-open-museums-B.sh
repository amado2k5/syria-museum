#!/bin/bash
# Syria open-museums helper (26 Dec 2026), chain B: the smaller museums one after another, then Cleveland once Iraq's
# follow-up chain (pid 88868, which re-runs Iraq's Cleveland) has ended, so only one job is on Cleveland's host.
# Resume: nohup scripts/run/syria-open-museums-B.sh > /dev/null 2>&1 &   (every step skips what its manifest has)
cd /Volumes/LaCie/syria-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
L=logs/open-museums-chains.log
echo "B start $(date -u)" >> $L
HARVEST_MANIFEST=walters python3 -u scripts/seed_from_neighbours.py syria walters >> logs/walters.log 2>&1
HARVEST_MANIFEST=cleveland python3 -u scripts/seed_from_neighbours.py syria cleveland >> logs/seed-cleveland.log 2>&1
HARVEST_MANIFEST=walters python3 -u scripts/museums.py syria walters >> logs/walters.log 2>&1
HARVEST_MANIFEST=penn PENN_CSV=/Volumes/LaCie/iraq-museum-raw/museums/penn/Penn_Museum_Collections_Data.csv python3 -u scripts/museums.py syria penn >> logs/penn.log 2>&1
HARVEST_MANIFEST=aic python3 -u scripts/museums.py syria aic >> logs/aic.log 2>&1
HARVEST_MANIFEST=princeton python3 -u scripts/princeton.py syria >> logs/princeton.log 2>&1
HARVEST_MANIFEST=mia python3 -u scripts/mia.py syria >> logs/mia.log 2>&1
HARVEST_MANIFEST=rijksmuseum python3 -u scripts/rijksmuseum.py syria >> logs/rijksmuseum.log 2>&1
HARVEST_MANIFEST=nga python3 -u scripts/nga.py syria >> logs/nga.log 2>&1
HARVEST_MANIFEST=wellcome python3 -u scripts/wellcome.py syria >> logs/wellcome.log 2>&1
HARVEST_MANIFEST=ikmk python3 -u scripts/ikmk.py syria >> logs/ikmk.log 2>&1
while kill -0 88868 2>/dev/null; do sleep 60; done
HARVEST_MANIFEST=cleveland python3 -u scripts/cleveland.py --country syria --images all >> logs/cleveland.log 2>&1
python3 -u scripts/check_images.py cleveland princeton nga wellcome ikmk >> logs/check-images.log 2>&1
echo "B done $(date -u)" >> $L
