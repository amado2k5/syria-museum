#!/bin/bash
# Syria open-museums helper (26 Dec 2026), chain E: the Gertrude Bell Archive (Newcastle University, CONTENTdm), queued
# behind Iraq's Bell run (pid 85144) so only one job is on that host, and behind our chain C (pid in $1) so no more than
# three of our Python jobs run at once.
# Resume: HARVEST_MANIFEST=gertrude-bell nohup python3 -u scripts/gertrude_bell.py syria >> logs/gertrude-bell.log 2>&1 &
cd /Volumes/LaCie/syria-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
while kill -0 85144 2>/dev/null; do sleep 60; done
[ -n "$1" ] && while kill -0 "$1" 2>/dev/null; do sleep 60; done
echo "E start $(date -u)" >> logs/open-museums-chains.log
HARVEST_MANIFEST=gertrude-bell python3 -u scripts/gertrude_bell.py syria >> logs/gertrude-bell.log 2>&1
python3 -u scripts/check_images.py gertrude-bell >> logs/check-images.log 2>&1
echo "E done $(date -u)" >> logs/open-museums-chains.log
