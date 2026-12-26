#!/bin/bash
# Iraq open-museums helper (26 Dec 2026): the follow-up passes, queued behind the Met harvest (chain A, pid 66315).
# One job at a time. Resume: nohup scripts/run/iraq-open-museums-after-met.sh > /dev/null 2>&1 &
cd /Volumes/LaCie/iraq-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/iraq-museum-raw
while kill -0 66315 2>/dev/null; do sleep 60; done
L=logs/open-museums-after-met.log
echo "start $(date -u)" >> $L
# 1. Re-test the Met's saved records with the sharpened Iraq test (withdraws and deletes false matches).
HARVEST_MANIFEST=recheck python3 -u scripts/recheck_matches.py iraq met >> $L 2>&1
# 2. Cleveland again: the sharpened flags (Qur'an folios are not depictions; "executed in the style" is not an execution)
#    are re-recorded, and the five Qur'an folio images that the first pass withheld are fetched.
[ -f cleveland-open-access/withdrawn-not-iraq.jsonl ] && mv cleveland-open-access/withdrawn-not-iraq.jsonl cleveland-open-access/withdrawn-not-iraq.first-pass.jsonl
HARVEST_MANIFEST=cleveland python3 -u scripts/cleveland.py --country iraq --images all >> logs/cleveland-2.log 2>&1
# 3. Penn again from the local CSV, so its human_remains column uses the sharpened flags.
[ -f museums/penn/withdrawn-not-iraq.jsonl ] && mv museums/penn/withdrawn-not-iraq.jsonl museums/penn/withdrawn-not-iraq.second-pass.jsonl
HARVEST_MANIFEST=penn python3 -u scripts/museums.py iraq penn >> logs/penn-3.log 2>&1
# 4. Smithsonian flags again (recheck updates the _match blocks).
HARVEST_MANIFEST=recheck python3 -u scripts/recheck_matches.py iraq smithsonian >> $L 2>&1
# 5. Magic bytes of every saved image of the finished sources.
python3 -u scripts/check_images.py met cleveland wellcome nga princeton ikmk >> logs/check-images.log 2>&1
echo "done $(date -u)" >> $L
