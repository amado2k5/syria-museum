#!/bin/bash
# Syria open-museums helper (26 Dec 2026), chain A: the Met. One job on the Met's host at a time, machine-wide: Iraq's
# Met run (pid 66322) has ended and no other met.py runs. First the Syria records already on the drive in the Iraq,
# Turkey, Egypt and Morocco Met sets are copied (seed_from_neighbours.py), then met.py fetches only what is missing.
# Resume: nohup scripts/run/syria-open-museums-A.sh > /dev/null 2>&1 &
cd /Volumes/LaCie/syria-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
L=logs/open-museums-chains.log
echo "A start $(date -u)" >> $L
HARVEST_MANIFEST=met python3 -u scripts/seed_from_neighbours.py syria met >> logs/seed-met.log 2>&1
HARVEST_MANIFEST=met python3 -u scripts/met.py --country syria --threads 4 >> logs/met.log 2>&1
python3 -u scripts/check_images.py met >> logs/check-images.log 2>&1
echo "A done $(date -u)" >> $L
