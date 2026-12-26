#!/bin/sh
# Books helper, 26 Dec 2026: wait for the data helper's Zenodo run (pid 2889, scripts/zenodo.py syria), then fetch the
# two text corpora of scripts/countries/syria-texts-zenodo.txt. One download per host at a time.
cd /Volumes/LaCie/syria-museum-raw
export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
while kill -0 2889 2>/dev/null; do sleep 60; done
# then any other zenodo.py process (argv token compare, not a pattern on this script's own text)
while ps -axo args= | awk '{for(i=1;i<=NF;i++) if ($i ~ /scripts\/zenodo[.]py$/) f=1} END{exit !f}'; do sleep 60; done
echo "start $(date)"
HARVEST_MANIFEST=texts-zenodo python3 -u scripts/zenodo.py syria-texts
echo "end $(date)"
