#!/bin/bash
# Syria open-museums helper (26 Dec 2026), chain C: Smithsonian Open Access, metadata only (ids.si.edu's robots.txt
# disallows every agent but a few search engines, so no images). The ANS is not harvested: numismatics.org's robots.txt
# says User-agent: ClaudeBot, Disallow: / (syria-museums.json ans_disabled).
# Resume: nohup scripts/run/syria-open-museums-C.sh > /dev/null 2>&1 &
cd /Volumes/LaCie/syria-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
L=logs/open-museums-chains.log
echo "C start $(date -u)" >> $L
HARVEST_MANIFEST=smithsonian python3 -u scripts/smithsonian.py syria >> logs/smithsonian.log 2>&1
echo "C done $(date -u)" >> $L
