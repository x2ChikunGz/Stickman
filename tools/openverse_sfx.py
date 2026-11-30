#!/usr/bin/env python3
"""Search and download sound effects from Openverse (no API key needed).

  openverse_sfx.py search "whoosh" [--max-sec 5] [--license cc0,by] [-n 10]
  openverse_sfx.py get <id> [--out sfx/] [--name whoosh]
Downloads append attribution to <out>/CREDITS.md.
"""
import argparse, json, os, re, sys, urllib.parse, urllib.request

API = "https://api.openverse.org/v1/audio/"
UA = {"User-Agent": "openverse-sfx-cli/1.0"}

def fetch(url, tries=5):
    import time, urllib.error
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            wait = int(e.headers.get("Retry-After") or 0) or 5 * 2 ** i
            print(f"rate limited, waiting {wait}s...", file=sys.stderr); time.sleep(min(wait, 120))

def search(a):
    p = {"q": a.query, "page_size": min(a.n * 2, 20)}
    if a.license: p["license"] = a.license
    if a.source: p["source"] = a.source
    d = json.loads(fetch(API + "?" + urllib.parse.urlencode(p)))
    rows = [r for r in d["results"] if not a.max_sec or (r.get("duration") or 0) <= a.max_sec * 1000][: a.n]
    if a.json:
        print(json.dumps(rows, ensure_ascii=False, indent=1)); return
    print(f"{d['result_count']} results for '{a.query}'")
    for r in rows:
        print(f"{r['id']}  {(r.get('duration') or 0)/1000:5.1f}s  {r['license']:<7} {r['source']:<10} {r['title'][:60]}")

def get(a):
    r = json.loads(fetch(API + a.id + "/"))
    url = r["url"]; ext = os.path.splitext(urllib.parse.urlparse(url).path)[1] or ".mp3"
    name = a.name or re.sub(r"[^\w-]+", "_", r["title"]).strip("_")[:40] or a.id
    os.makedirs(a.out, exist_ok=True)
    path = os.path.join(a.out, name + ext)
    open(path, "wb").write(fetch(url))
    lic = f"{r['license'].upper()} {r.get('license_version') or ''}".strip()
    credit = f"- `{os.path.basename(path)}`: \"{r['title']}\" by {r.get('creator') or 'unknown'} ({r['source']}), {lic} — {r.get('foreign_landing_url') or url}\n"
    with open(os.path.join(a.out, "CREDITS.md"), "a") as f: f.write(credit)
    print(path); print(credit.strip())

ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
s = sp.add_parser("search"); s.add_argument("query"); s.add_argument("-n", type=int, default=10)
s.add_argument("--max-sec", type=float); s.add_argument("--license", help="e.g. cc0,by")
s.add_argument("--source", help="e.g. freesound,jamendo,wikimedia_audio"); s.add_argument("--json", action="store_true")
g = sp.add_parser("get"); g.add_argument("id"); g.add_argument("--out", default="sfx"); g.add_argument("--name")
a = ap.parse_args(); search(a) if a.cmd == "search" else get(a)
