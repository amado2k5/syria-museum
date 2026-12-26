"""islam.museum records on origin/main that touch Syria (read-only, git objects only).

Usage: python3 scripts/existing_museum.py <islam.museum checkout> <out.jsonl>
Iraq's version was a one-off in the scratchpad (26 Dec 2026); this one is kept with the scripts.
"""
import json, re, subprocess, sys
W, OUT = sys.argv[1], sys.argv[2]
words = (r"syria|\bsham\b|levant|damascus|dimashq|aleppo|\bhalab\b|\bhoms\b|\bhims\b|\bhama\b|\bhamat?h\b|latakia|lattakia|ladhiqiyy?a|"
         r"tartus|tortosa|idlib|raqqa|rakka|deir ez-?zor|dayr al-zawr|hasakah|qamishli|daraa|dar'?a\b|suwayda|sweida|quneitra|golan|"
         r"palmyra|tadmur|bosra|busra|apamea|afamiya|yarmouk|yarmuk|ghassanid|\bebla\b|ugarit|dura-europos|resafa|rusafa|sergiopolis|"
         r"qinnasrin|chalcis|ma'?arr?at? al-nu'?man|salamiyy?ah|nur al-din|zengid|burid|mirdasid|hamdanid|umayyad|jabal al-druze|alawite|"
         r"سوريا|سورية|الشام|دمشق|حلب|حمص|حماة|اللاذقية|طرطوس|إدلب|الرقة|دير الزور|الحسكة|القامشلي|درعا|السويداء|القنيطرة|الجولان|"
         r"تدمر|بصرى|أفامية|الأموي|اليرموك|الغساسنة|معرة النعمان|قنسرين|الرصافة|السلمية|نور الدين")
pat = re.compile(words, re.I)
files = subprocess.run(["git", "-C", W, "ls-tree", "-r", "--name-only", "origin/main", "data/", "content/ar/", "content/en/"],
                       capture_output=True, text=True).stdout.split()
prose = {(f.split("/")[1], "/".join(f.split("/")[2:])[:-3]) for f in files if f.startswith("content/") and f.endswith(".md")}
data = [f for f in files if f.startswith("data/") and f.endswith(".yaml") and f.count("/") == 2]
p = subprocess.Popen(["git", "-C", W, "cat-file", "--batch"], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
n = strong = 0
with open(OUT, "w") as out:
    for f in data:
        p.stdin.write(f"origin/main:{f}\n".encode()); p.stdin.flush()
        hdr = p.stdout.readline().split()
        if len(hdr) < 3: continue
        body = p.stdout.read(int(hdr[2])).decode("utf-8", "replace"); p.stdout.read(1)
        if not pat.search(body): continue
        cls, slug = f[5:-5].split("/")
        lab = {}
        for lang in ("en", "ar"):
            m = re.search(rf"(?m)^label:\s*\n(?:\s+\w+:.*\n)*?\s+{lang}:\s*(.+)$", body)
            lab[lang] = m.group(1).strip().strip("'\"") if m else None
        summ = re.search(r"(?ms)^summary:\s*\n(.*?)(?=^\S)", body)
        head = " ".join(filter(None, [lab["en"], lab["ar"], summ.group(1) if summ else ""]))
        st = bool(pat.search(head)); strong += st; n += 1
        stat = re.search(r"(?m)^\s+review:\s*(\S+)", body)
        out.write(json.dumps({"id": f"{cls}/{slug}", "class": cls, "label_en": lab["en"], "label_ar": lab["ar"], "strong": st,
                              "status": stat.group(1) if stat else None, "has_prose_ar": ("ar", f"{cls}/{slug}") in prose,
                              "has_prose_en": ("en", f"{cls}/{slug}") in prose}, ensure_ascii=False) + "\n")
print(json.dumps({"records_touching_syria": n, "about_syria": strong, "data_files_scanned": len(data)}))
