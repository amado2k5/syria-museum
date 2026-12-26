#!/bin/bash
# Iraq texts: Wikisource, then CDLI and eBL files, then the rest of Oracc. One Python job at a time.
cd /Volumes/LaCie/iraq-museum-raw || exit 1
export MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw
HARVEST_MANIFEST=texts-wikisource python3 -u scripts/wikisource.py iraq > logs/texts-wikisource.log 2>&1
HARVEST_MANIFEST=texts-files python3 -u scripts/files.py iraq-texts > logs/texts-files.log 2>&1
HARVEST_MANIFEST=oracc python3 -u scripts/oracc.py iraq >> logs/oracc.log 2>&1
echo "chain ended $(date)"
