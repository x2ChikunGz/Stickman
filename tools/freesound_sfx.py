#!/usr/bin/env python3
"""Freesound search/download. The API key is injected by the session's network proxy (no env var needed).

  freesound_sfx.py search "whoosh" [--max-sec 5] [--license cc0|by|any] [-n 10] [--sort rating|downloads|score]
  freesound_sfx.py get <id> [--out sfx/] [--name whoosh]     # HQ preview (mp3), appends CREDITS.md
"""
import argparse, json, os, re, sys, time, urllib.parse, urllib.request, urllib.error
API = "https://freesound.org/apiv2/"
LIC = {"cc0": 'license:"Creative Commons 0"', "by": '(license:"Creative Commons 0" OR license:"Attribution")', "any": ""}
SORT = {"rating": "rating_desc", "downloads": "downloads_desc", "score": "score"}

def fetch(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "freesound-sfx-cli/1.0"}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (401, 403): sys.exit("Freesound refused the request (401/403): the API key is missing or wrong.")
            if e.code != 429 or i == tries - 1: raise
            time.sleep(5 * 2 ** i)

def search(a):
    f = [LIC[a.license]] if LIC[a.license] else []
    if a.max_sec: f.append(f"duration:[0 TO {a.max_sec}]")
    q = {"query": a.query, "filter": " ".join(f), "sort": SORT[a.sort], "page_size": a.n,
         "fields": "id,name,duration,license,username,avg_rating,num_downloads"}
    d = json.loads(fetch(API + "search/text/?" + urllib.parse.urlencode(q)))
    if a.json: print(json.dumps(d["results"], ensure_ascii=False, indent=1)); return
    print(f"{d['count']} results for '{a.query}'")
    for r in d["results"]:
        lic = r["license"].rstrip("/").split("/")[-2] if "creativecommons" in r["license"] else r["license"]
        print(f"{r['id']:>8}  {r['duration']:5.1f}s  {lic:<9} ★{r.get('avg_rating',0):.1f} ↓{r.get('num_downloads',0):<6} {r['name'][:55]}")

def get(a):
    r = json.loads(fetch(API + f"sounds/{a.id}/?fields=id,name,username,license,url,previews"))
    url = r["previews"]["preview-hq-mp3"]
    name = a.name or re.sub(r"[^\w-]+", "_", r["name"]).strip("_")[:40] or str(a.id)
    os.makedirs(a.out, exist_ok=True); path = os.path.join(a.out, name + ".mp3")
    open(path, "wb").write(fetch(url))
    credit = f"- `{name}.mp3`: \"{r['name']}\" by {r['username']} (Freesound), {r['license']} — {r['url']}\n"
    with open(os.path.join(a.out, "CREDITS.md"), "a") as f: f.write(credit)
    print(path); print(credit.strip())

ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
s = sp.add_parser("search"); s.add_argument("query"); s.add_argument("-n", type=int, default=10); s.add_argument("--max-sec", type=float)
s.add_argument("--license", choices=LIC, default="cc0"); s.add_argument("--sort", choices=SORT, default="rating"); s.add_argument("--json", action="store_true")
g = sp.add_parser("get"); g.add_argument("id"); g.add_argument("--out", default="sfx"); g.add_argument("--name")
a = ap.parse_args(); search(a) if a.cmd == "search" else get(a)
