#!/usr/bin/env python3
"""Build a cautious, license-audited candidate pack from Wikidata/Wikimedia Commons.

Images are deliberately stored under photos-candidates/ and are NOT installed into
the live game automatically. Commons P18 files can still be group photos, so a
human must approve each candidate before moving it into photos/.
"""
import csv, html, json, os, re, sys, time, unicodedata, urllib.parse, urllib.request, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIST = ROOT / "data" / "player-photo-list.tsv"
OUT = ROOT / "photos-candidates"
OUT.mkdir(parents=True, exist_ok=True)
API = "https://www.wikidata.org/w/api.php"
COMMONS = "https://commons.wikimedia.org/w/api.php"
UA = "Legend27PhotoPack/1.0 (educational football quiz project)"
ALLOWED = ("CC0", "Public domain", "CC BY", "CC-BY", "CC BY-SA", "CC-BY-SA")

def get_json(url):
    for attempt in range(7):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=35) as r:
                return json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or attempt == 6:
                raise
            retry = int(e.headers.get("Retry-After", "0") or 0)
            time.sleep(max(retry, 2 ** attempt))
    raise RuntimeError("API retries exhausted")

def api_url(base, params):
    return base + "?" + urllib.parse.urlencode(params)

def safe_name(s):
    s = unicodedata.normalize("NFC", s)
    s = re.sub(r'[\\/:*?"<>|]', "_", s).strip()
    return s + ".jpg"

def search_entity(name):
    data = get_json(api_url(API, {"action":"wbsearchentities","search":name,"language":"en","uselang":"en","format":"json","limit":10}))
    hits = data.get("search", [])
    # Prefer exact/near-exact label matches; otherwise first result is not trusted.
    norm = lambda x: re.sub(r"[^a-z0-9]+", "", (x or "").lower())
    wanted = norm(name)
    for hit in hits:
        label = norm(hit.get("label"))
        desc = (hit.get("description") or "").lower()
        if label == wanted or (wanted and (wanted in label or label in wanted) and any(k in desc for k in ("footballer","soccer","football player","association football"))):
            return hit.get("id")
    return None

def image_claim(qid):
    if not qid: return None
    data = get_json(api_url(API, {"action":"wbgetentities","ids":qid,"props":"claims","format":"json"}))
    claims = data.get("entities",{}).get(qid,{}).get("claims",{})
    vals = claims.get("P18", [])
    if not vals: return None
    return vals[0].get("mainsnak",{}).get("datavalue",{}).get("value")

def commons_info(filename):
    data = get_json(api_url(COMMONS, {"action":"query","titles":"File:"+filename,"prop":"imageinfo","iiprop":"url|size|mime|extmetadata","iiurlwidth":900,"format":"json"}))
    pages = data.get("query",{}).get("pages",{})
    page = next(iter(pages.values()), {})
    info = (page.get("imageinfo") or [None])[0]
    if not info: return None
    meta = info.get("extmetadata",{})
    def val(k): return html.unescape(re.sub("<[^>]+>", "", meta.get(k,{}).get("value",""))).strip()
    license_name = val("LicenseShortName") or val("UsageTerms")
    if not any(x.lower() in license_name.lower() for x in ALLOWED):
        return None
    if info.get("mime") not in ("image/jpeg","image/png","image/webp"): return None
    if int(info.get("width",0)) < 512 or int(info.get("height",0)) < 512: return None
    return {
        "url": info.get("thumburl") or info.get("url"),
        "source": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote("File:"+filename.replace(" ","_")),
        "author": val("Artist"), "license": license_name,
        "license_url": val("LicenseUrl"), "description": val("ImageDescription"),
        "width": info.get("width"), "height": info.get("height"),
    }

def download(url, path):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    if len(data) < 5000: raise ValueError("image response too small")
    path.write_bytes(data)

players = []
for line in LIST.read_text(encoding="utf-8-sig").splitlines():
    if line.strip():
        parts = line.split(chr(9), 1)
        if len(parts) != 2: raise SystemExit("Each player row must contain Arabic and English names separated by TAB")
        players.append((parts[0].strip(), parts[1].strip()))
if len(players) != 111:
    raise SystemExit(f"Expected 111 players, found {len(players)}")

rows = []
for i, (name, english_name) in enumerate(players, 1):
    row = {"number": i, "player": name, "search_name": english_name, "file": "", "status": "not_found", "source": "", "author": "", "license": "", "license_url": "", "description": ""}
    try:
        qid = search_entity(english_name)
        row["wikidata_id"] = qid or ""
        filename = image_claim(qid)
        if filename:
            info = commons_info(filename)
            if info:
                path = OUT / safe_name(name)
                download(info["url"], path)
                row.update({"file": path.name, "status": "candidate_needs_human_review",
                            "source": info["source"], "author": info["author"],
                            "license": info["license"], "license_url": info["license_url"],
                            "description": info["description"]})
        print(f"[{i}/111] {name}: {row['status']}", flush=True)
    except Exception as e:
        row["status"] = "error"
        row["description"] = str(e)[:300]
        print(f"[{i}/111] {name}: ERROR {e}", flush=True)
    rows.append(row)
    time.sleep(1.25)

csv_path = ROOT / "PHOTO_SOURCES_AND_REVIEW.csv"
with csv_path.open("w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=list(dict.fromkeys(k for r in rows for k in r.keys())))
    w.writeheader(); w.writerows(rows)

found = sum(r["status"] == "candidate_needs_human_review" for r in rows)
readme = f"""LEGEND 27 — Player Photo Candidate Pack

Player list checked: {len(players)}
Downloaded candidates: {found}
Missing/rejected: {len(players)-found}

IMPORTANT:
- These are candidates, NOT approved portraits.
- Wikidata's P18 image can depict multiple people; this script cannot reliably
  prove that each file is a solo portrait.
- Review every file visually. Move only confirmed single-player portraits into
  the game's photos/ folder.
- Every downloaded image has its source, author, license and license URL in
  PHOTO_SOURCES_AND_REVIEW.csv. Keep attribution required by its individual license.
- Only CC0, public-domain, CC BY and CC BY-SA family licenses are accepted.
- No image is silently substituted when a source or license is uncertain.
"""
(ROOT / "PHOTO_PACK_REVIEW_README.txt").write_text(readme, encoding="utf-8")
zip_path = ROOT / "LEGEND27_Player_Photo_Candidates.zip"
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
    for p in OUT.glob("*"):
        if p.is_file(): z.write(p, "photos-candidates/" + p.name)
    z.write(csv_path, csv_path.name)
    z.write(ROOT / "PHOTO_PACK_REVIEW_README.txt", "PHOTO_PACK_REVIEW_README.txt")
print(f"PACK_READY candidates={found}/111 path={zip_path}", flush=True)
