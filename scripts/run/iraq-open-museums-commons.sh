#!/bin/bash
# Iraq open-museums helper (26 Dec 2026): Wikimedia Commons for Iraq (scripts/countries/iraq-commons.json, 224 sets),
# queued behind Turkey's Commons run (pid 94338, not ours: we only wait on it) and behind our follow-up chain
# (scripts/run/iraq-open-museums-after-met.sh, pid passed as $1), so no more than three of our Python jobs run at once.
# Resume (commons.py skips files already in its manifest):
#   cd /Volumes/LaCie/iraq-museum-raw && MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw HARVEST_MANIFEST=commons nohup python3 -u scripts/commons.py iraq >> logs/commons.log 2>&1 &
cd /Volumes/LaCie/iraq-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw
while kill -0 94338 2>/dev/null; do sleep 60; done
[ -n "$1" ] && while kill -0 "$1" 2>/dev/null; do sleep 60; done
HARVEST_MANIFEST=commons python3 -u scripts/commons.py iraq >> logs/commons.log 2>&1
echo "commons done $(date -u)" >> logs/open-museums-chains.log
