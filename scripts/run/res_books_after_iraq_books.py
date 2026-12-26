"""Waiter for the source resolver's IA download (26 Dec 2026): archive.org never gets two Iraq harvests at once.
Waits for the books helper's waiter (pid 74215, scripts/run/books_after_turkey.sh, which runs books.py iraq in the
foreground) to end, then for any remaining process whose command is exactly the main Iraq book run, then starts
HARVEST_MANIFEST=res-books python3 -u scripts/books.py iraq-res."""
import os, subprocess, time
ROOT = "/Volumes/LaCie/iraq-museum-raw"
MAIN = ["scripts/books.py", "iraq"]          # argv tail of the main run, compared token by token
def alive(pid):
    try: os.kill(pid, 0); return True
    except OSError: return False
def main_runs():
    out = subprocess.run(["ps", "-axo", "pid=,args="], capture_output=True, text=True).stdout
    pids = []
    for line in out.splitlines():
        parts = line.split()
        if len(parts) > 2 and int(parts[0]) != os.getpid() and parts[-2:] == MAIN and "python" in parts[1]:
            pids.append(int(parts[0]))
    return pids
while alive(74215): time.sleep(60)
while True:
    p = main_runs()
    if not p: break
    while any(alive(x) for x in p): time.sleep(60)
print("main Iraq book run ended", time.ctime(), flush=True)
env = dict(os.environ, MUSEUM_RAW=ROOT, HARVEST_MANIFEST="res-books")
with open(f"{ROOT}/logs/res-books.log", "a") as log:
    subprocess.run(["python3", "-u", "scripts/books.py", "iraq-res"], cwd=ROOT, env=env, stdout=log, stderr=subprocess.STDOUT)
