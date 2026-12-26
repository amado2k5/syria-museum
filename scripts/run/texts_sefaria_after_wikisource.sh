#!/bin/sh
# Syria books helper, 26 Dec 2026: run Sefaria (the Hebrew Bible after the Aleppo Codex) once this helper's Wikisource
# run (pid 5599) has ended, so that no more than three of the helper's Python jobs run at once.
cd /Volumes/LaCie/syria-museum-raw || exit 1
export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
while kill -0 5599 2>/dev/null; do sleep 30; done
echo "start $(date)"
HARVEST_MANIFEST=texts-sefaria python3 -u scripts/sefaria.py syria
echo "end $(date)"
