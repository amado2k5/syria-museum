#!/bin/bash
# Syria open-museums helper (26 Dec 2026): Wikimedia Commons for Syria (scripts/countries/syria-commons.json, 219 sets),
# queued behind Iraq's Commons waiter (pid 88869, which itself waits on Turkey's run, pid 94338) and behind any Iraq
# commons.py still running, and behind our chain A (pid in $1), so no more than three of our Python jobs run at once.
# Resume (commons.py skips files already in its manifest):
#   cd /Volumes/LaCie/syria-museum-raw && MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw HARVEST_MANIFEST=commons nohup python3 -u scripts/commons.py syria >> logs/commons.log 2>&1 &
cd /Volumes/LaCie/syria-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
while kill -0 88869 2>/dev/null; do sleep 60; done
# any Iraq commons.py still running (the [c] keeps pgrep from matching this script's own command line)
while pgrep -f "[c]ommons.py iraq" > /dev/null; do sleep 60; done
[ -n "$1" ] && while kill -0 "$1" 2>/dev/null; do sleep 60; done
echo "commons start $(date -u)" >> logs/open-museums-chains.log
HARVEST_MANIFEST=commons python3 -u scripts/commons.py syria >> logs/commons.log 2>&1
python3 -u scripts/check_images.py commons >> logs/check-images.log 2>&1
echo "commons done $(date -u)" >> logs/open-museums-chains.log
