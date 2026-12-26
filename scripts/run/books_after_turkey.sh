#!/bin/bash
# Waits for Turkey's books.py (pid 99464) to end, then downloads Iraq's IA books and builds the page index.
cd /Volumes/LaCie/iraq-museum-raw || exit 1
export MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw
while kill -0 99464 2>/dev/null; do sleep 60; done
echo "turkey books ended $(date)"
HARVEST_MANIFEST=books python3 -u scripts/books.py iraq > logs/books.log 2>&1
echo "iraq books ended $(date)"
python3 -u scripts/index_ia_books.py iraq > logs/index-ia.log 2>&1
echo "index ended $(date)"
