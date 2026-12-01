#!/usr/bin/env python3
"""Build/extend the project's real-sfx library (sfxlib/) from Freesound CC0 sounds, one folder per type,
with catalog.csv (file,type,source,hit,hits_in_source) for real-sfx and CREDITS.md. Re-running skips existing files."""
import csv, json, os, re, sys, time, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
import urllib.request
API = "https://freesound.org/apiv2/"
def fetch(url):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "sfxlib-builder/1.0"}), timeout=60) as r: return r.read()
        except Exception as e:
            if i == 4: raise
            time.sleep(3 * 2 ** i)
PLAN = {  # type: [(query, max_sec, count)]
 "whoosh":   [("whoosh", 2.5, 4), ("swoosh fast", 1.5, 2)],
 "hit":      [("cinematic impact hit", 4, 4), ("punch impact", 1.5, 2)],
 "riser":    [("riser", 8, 4), ("tension build up", 10, 2)],
 "pop":      [("pop", 0.8, 4), ("bubble pop", 0.6, 2)],
 "chime":    [("chime", 4, 3), ("success notification", 2.5, 3)],
 "keys":     [("keyboard typing", 8, 3), ("mouse click", 0.6, 3)],
 "paper":    [("paper slam", 1.5, 2), ("paper rustle", 3, 2), ("stamp", 1.2, 2)],
 "foley":    [("footsteps concrete", 6, 2), ("door open close", 4, 2), ("cloth movement", 3, 2)],
 "ambience": [("rain city night", 30, 2), ("room tone", 30, 2), ("office ambience", 30, 2)],
 "crowd":    [("applause", 8, 3), ("crowd cheer", 8, 3)],
 "heart":    [("heartbeat", 6, 3), ("low boom", 4, 3)],
 "clock":    [("clock ticking", 8, 3), ("alarm clock", 5, 3)],
}
root = sys.argv[1] if len(sys.argv) > 1 else "sfxlib"; os.makedirs(root, exist_ok=True)
cat_p = os.path.join(root, "catalog.csv"); rows = list(csv.DictReader(open(cat_p))) if os.path.exists(cat_p) else []
have = {r["file"] for r in rows}; seen = {r["source"] for r in rows}
for typ, qs in PLAN.items():
    os.makedirs(os.path.join(root, typ), exist_ok=True)
    for q, mx, n in qs:
        p = {"query": q, "filter": f'license:"Creative Commons 0" duration:[0.05 TO {mx}]', "sort": "rating_desc", "page_size": 15,
             "fields": "id,name,username,license,url,previews,duration,num_ratings"}
        res = json.loads(fetch(API + "search/text/?" + urllib.parse.urlencode(p)))["results"]
        res = [r for r in res if r.get("num_ratings", 0) >= 2] or res
        got = 0
        for r in res:
            if got >= n: break
            src = r["url"]
            if src in seen: continue
            name = f"{typ}/{typ}_{re.sub(r'[^a-z0-9]+', '_', r['name'].lower()).strip('_')[:32]}_{r['id']}.mp3"
            if name not in have:
                open(os.path.join(root, name), "wb").write(fetch(r["previews"]["preview-hq-mp3"]))
                rows.append({"file": name, "type": typ, "source": src, "hit": 1, "hits_in_source": 1})
                with open(os.path.join(root, "CREDITS.md"), "a") as f:
                    f.write(f"- `{name}`: \"{r['name']}\" by {r['username']} (Freesound), CC0 — {src}\n")
                time.sleep(.6)
            seen.add(src); got += 1
        print(f"{typ:<9} {q:<22} {got}")
with open(cat_p, "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["file", "type", "source", "hit", "hits_in_source"]); w.writeheader(); w.writerows(rows)
print(len(rows), "sounds in", root)
