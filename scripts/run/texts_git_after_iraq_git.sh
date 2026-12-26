#!/bin/sh
# Syria books helper, 26 Dec 2026: wait for Iraq's research waiter (pid 75770) and its git_snapshot.py (pid 84996) and any
# other git_snapshot.py run (argv tokens compared), then snapshot the two Damascus journals of OpenArabicPE.
cd /Volumes/LaCie/syria-museum-raw || exit 1
export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
while kill -0 75770 2>/dev/null || kill -0 84996 2>/dev/null; do sleep 60; done
while ps -axo args= | awk '{for(i=1;i<=NF;i++) if ($i ~ /(^|\/)git_snapshot\.py$/) f=1} END{exit !f}'; do sleep 60; done
echo "start $(date)"
HARVEST_MANIFEST=texts-git python3 -u scripts/git_snapshot.py syria-texts
echo "end $(date)"
