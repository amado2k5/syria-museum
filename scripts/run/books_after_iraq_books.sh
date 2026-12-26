#!/bin/sh
# Syria books helper, 26 Dec 2026. archive.org takes one download at a time machine-wide: wait for Iraq's books waiter
# (pid 74215, which itself waits for Turkey's books.py), then for Iraq's research-books waiter (pid 85274) and for any
# books.py run of another country (argv tokens compared, not a pattern on this script's text), then fetch Syria's list.
# Items Iraq or Turkey already hold are copied from their folders (BOOKS_COPY_FROM), then the page index is built.
cd /Volumes/LaCie/syria-museum-raw || exit 1
export MUSEUM_RAW=/Volumes/LaCie/syria-museum-raw
while kill -0 74215 2>/dev/null; do sleep 120; done
echo "74215 ended $(date)"
while kill -0 85274 2>/dev/null; do sleep 120; done
echo "85274 ended $(date)"
other_books() {
  ps -axo args= | awk '{for(i=1;i<NF;i++) if ($i ~ /(^|\/)scripts\/books\.py$/ && $(i+1) != "syria") f=1} END{exit !f}'
}
while other_books; do sleep 120; done
echo "start books.py syria $(date)"
BOOKS_COPY_FROM=/Volumes/LaCie/iraq-museum-raw:/Volumes/LaCie/turkey-museum-raw HARVEST_MANIFEST=books \
  python3 -u scripts/books.py syria > logs/books.log 2>&1
echo "books.py syria ended $(date)"
python3 -u scripts/index_ia_books.py syria > logs/index-ia-books.log 2>&1
echo "index ended $(date)"
