#!/usr/bin/env python3
"""Build a license-audited 512x512 candidate photo pack for LEGEND 27.
Files stay in photos-candidates until a person visually confirms each is a
single-player image. Wikidata P18 alone does not guarantee a solo portrait.
"""
import csv, html, json, re, time, unicodedata, urllib.parse, urllib.request, zipfile
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
LIST = ROOT / "data" / "player-photo-list.tsv"
OUT = ROOT / "photos-candidates"
OUT.mkdir(parents=True, exist_ok=True)
WIKIDATA_SPARQL = "https://query.wikidata.org/sparql"
COMMONS = "https://commons.wikimedia.org/w/api.php"
UA = "Legend27PhotoPack/2.0 (https://github.com/legend27-game/legend27-game.github.io)"
ALLOWED = ("CC0", "Public domain", "CC BY", "CC-BY", "CC BY-SA", "CC-BY-SA")

def request_json(url, accept="application/json"):
    for attempt in range(6):
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": accept})
        try:
            with urllib.request.urlopen(req, timeout=55) as response:
                return json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            if exc.code not in (429, 500, 502, 503, 504) or attempt == 5:
                raise
            wait = int(exc.headers.get("Retry-After", "0") or 0)
            time.sleep(max(wait, 3 * (attempt + 1)))
    raise RuntimeError("API retries exhausted")

def api_url(base, params):
    return base + "?" + urllib.parse.urlencode(params)

def safe_name(name):
    name = unicodedata.normalize("NFC", name)
    name = re.sub(r'[\\/:*?"<>|]', "_", name).strip()
    return name + ".jpg"

def load_players():
    rows = []
    for line in LIST.read_text(encoding="utf-8-sig").splitlines():
        if not line.strip():
            continue
        parts = line.split(chr(9), 1)
        if len(parts) != 2:
            raise SystemExit("Player list row must contain Arabic name, TAB, English name")
        rows.append((parts[0].strip(), parts[1].strip()))
    if len(rows) != 111:
        raise SystemExit(f"Expected 111 players, found {len(rows)}")
    return rows

def get_wikidata_images(players):
    labels = sorted(set(en for _, en in players))
    values = " ".join(json.dumps(label, ensure_ascii=False) + "@en" for label in labels)
    query = f"""SELECT ?label ?image WHERE {{
      VALUES ?label {{ {values} }}
      ?item rdfs:label ?label ; wdt:P18 ?image .
    }}"""
    url = WIKIDATA_SPARQL + "?" + urllib.parse.urlencode({"query": query, "format": "json"})
    data = request_json(url, "application/sparql-results+json")
    result = {}
    for binding in data.get("results", {}).get("bindings", []):
        label = binding["label"]["value"]
        image_url = binding["image"]["value"]
        filename = urllib.parse.unquote(image_url.rsplit("/", 1)[-1].replace("_", " "))
        result.setdefault(label, filename)
    return result

def commons_search_for_player(english_name):
    params = {
        "action": "query", "format": "json", "list": "search",
        "srnamespace": 6, "srlimit": 8,
        "srsearch": 'intitle:"' + english_name.replace('"', '') + '"'
    }
    data = request_json(api_url(COMMONS, params))
    wanted = re.sub(r"[^a-z0-9]+", "", english_name.lower())
    matches = []
    for item in data.get("query", {}).get("search", []):
        title = item.get("title", "").removeprefix("File:")
        norm = re.sub(r"[^a-z0-9]+", "", title.lower())
        if wanted and wanted in norm:
            matches.append(title.replace("_", " "))
    time.sleep(1.5)
    return matches[0] if matches else None

def commons_metadata(filenames):
    result = {}
    for start in range(0, len(filenames), 35):
        batch = filenames[start:start+35]
        titles = "|".join("File:" + name for name in batch)
        params = {
            "action": "query", "format": "json", "prop": "imageinfo",
            "titles": titles, "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": 900, "iilimit": 1
        }
        data = request_json(api_url(COMMONS, params))
        for page in data.get("query", {}).get("pages", {}).values():
            info = (page.get("imageinfo") or [None])[0]
            if not info:
                continue
            meta = info.get("extmetadata", {})
            def val(key):
                raw = meta.get(key, {}).get("value", "")
                return html.unescape(re.sub("<[^>]+>", "", raw)).strip()
            license_name = val("LicenseShortName") or val("UsageTerms")
            if not any(x.lower() in license_name.lower() for x in ALLOWED):
                continue
            if info.get("mime") not in ("image/jpeg", "image/png", "image/webp"):
                continue
            if int(info.get("width", 0)) < 512 or int(info.get("height", 0)) < 512:
                continue
            filename = page.get("title", "").removeprefix("File:").replace("_", " ")
            result[filename] = {
                "url": info.get("thumburl") or info.get("url"),
                "source": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(page.get("title", "").replace(" ", "_")),
                "author": val("Artist"), "license": license_name,
                "license_url": val("LicenseUrl"), "description": val("ImageDescription"),
                "width": info.get("width"), "height": info.get("height")
            }
        time.sleep(1.2)
    return result

def save_square_512(url, path):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as response:
        raw = response.read()
    if len(raw) < 5000:
        raise ValueError("Downloaded image is unexpectedly small")
    image = Image.open(BytesIO(raw)).convert("RGB")
    image = ImageOps.pad(image, (512, 512), method=Image.Resampling.LANCZOS,
                         color=(16, 20, 28), centering=(0.5, 0.42))
    image.save(path, "JPEG", quality=91, optimize=True)

players = load_players()
rows = []
try:
    wikidata = get_wikidata_images(players)
    missing = [(ar, en) for ar, en in players if en not in wikidata]
    for index, (ar, en) in enumerate(missing, 1):
        try:
            candidate = commons_search_for_player(en)
            if candidate:
                wikidata[en] = candidate
            status = "found" if candidate else "not found"
            print("[fallback {}/{}] {}: {}".format(index, len(missing), ar, status), flush=True)
        except Exception as search_error:
            print("[fallback {}/{}] {}: {}".format(index, len(missing), ar, search_error), flush=True)
    filenames = sorted(set(wikidata.values()))
    metadata = commons_metadata(filenames)
except Exception as exc:
    print("Source lookup failed:", str(exc), flush=True)
    wikidata, metadata = {}, {}

for index, (arabic, english) in enumerate(players, 1):
    row = {"number": index, "player": arabic, "search_name": english,
           "file": "", "status": "not_found", "source": "", "author": "",
           "license": "", "license_url": "", "description": "", "wikimedia_file": ""}
    filename = wikidata.get(english)
    info = metadata.get(filename) if filename else None
    if info:
        try:
            path = OUT / safe_name(arabic)
            save_square_512(info["url"], path)
            row.update({"file": path.name, "status": "candidate_needs_human_review",
                        "source": info["source"], "author": info["author"],
                        "license": info["license"], "license_url": info["license_url"],
                        "description": info["description"], "wikimedia_file": filename})
        except Exception as exc:
            row["status"] = "download_error"
            row["description"] = str(exc)[:300]
    elif filename:
        row["status"] = "license_or_quality_rejected"
        row["wikimedia_file"] = filename
    rows.append(row)
    print(f"[{index}/111] {arabic}: {row['status']}", flush=True)

csv_path = ROOT / "PHOTO_SOURCES_AND_REVIEW.csv"
with csv_path.open("w", newline="", encoding="utf-8-sig") as handle:
    writer = csv.DictWriter(handle, fieldnames=list(rows[0].keys()))
    writer.writeheader()
    writer.writerows(rows)

found = sum(row["status"] == "candidate_needs_human_review" for row in rows)
readme = f"""LEGEND 27 — Player Photo Candidate Pack

Players checked: {len(players)}
512x512 candidates downloaded: {found}
Not available or rejected: {len(players)-found}

IMPORTANT: These are candidates, not approved game portraits. Wikidata P18 can
refer to a group photograph. Visually inspect every file and only move confirmed
single-player portraits into the live photos/ folder. The script never installs
candidates into the live game automatically.

PHOTO_SOURCES_AND_REVIEW.csv records the Commons file page, author, individual
license and license URL. Preserve all attribution required by each license.
Only CC0, public-domain, CC BY and CC BY-SA family licenses are accepted.
"""
readme_path = ROOT / "PHOTO_PACK_REVIEW_README.txt"
readme_path.write_text(readme, encoding="utf-8")
zip_path = ROOT / "LEGEND27_Player_Photo_Candidates.zip"
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as archive:
    for path in sorted(OUT.glob("*.jpg")):
        archive.write(path, "photos-candidates/" + path.name)
    archive.write(csv_path, csv_path.name)
    archive.write(readme_path, readme_path.name)
print(f"PACK_READY candidates={found}/111 path={zip_path}", flush=True)
