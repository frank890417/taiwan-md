#!/usr/bin/env python3
"""
check-places.py — 檢查 src/data/places.json（iOS App 1.1「附近的故事」的地點資料）。

擋下（任何一條都讓程式以 1 結束）：
  outside-taiwan   座標不在台灣範圍（本島、澎湖、金門、烏坵、馬祖、蘭嶼、綠島、龜山島）
  wrong-county     座標不在所寫的縣市裡
  missing-article  articles 的 key 對不到 knowledge/<分類>/<檔名>.md
  missing-source   sourceUrl 或 secondSourceUrl 缺漏、不是 https，或兩個是同一個網址
  bad-verified-at  verifiedAt 缺漏、不是 YYYY-MM-DD，或是未來的日期
  duplicate-id     id 重複
  bad-precision    不是 point / area / region
  bad-status       不是 open / closed / gone
  bad-field        其他欄位問題（id 格式、三語名稱、座標型別、縣市名、role、文章重複或空白）

縣市判斷用 repo 內的鄉鎮界 public/assets/geo/taiwan-towns-*.topo.json，是真的多邊形。
這份邊界經過簡化，海岸線不精確，所以落在所有縣市多邊形之外、但離所寫縣市的邊界
COAST_TOLERANCE_M 公尺以內的點算通過，並列在輸出的「靠海」清單。落進別的縣市一律擋下。

地點「有沒有真的被文章寫到」機器判斷不了，要靠人讀，這支只檢查文章存在。

Usage:
    python3 scripts/tools/check-places.py [--file PATH] [--json] [--require-launch]

--require-launch 另外要求達到上線門檻：至少 80 點、22 縣市至少 16 個有點。
"""

import argparse
import datetime
import json
import math
import pathlib
import re
import sys
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[2]
PLACES = ROOT / "src" / "data" / "places.json"
KNOWLEDGE = ROOT / "knowledge"
GEO = ROOT / "public" / "assets" / "geo"

COUNTY_CODES = {
    "連江縣": "09007", "金門縣": "09020", "宜蘭縣": "10002", "新竹縣": "10004",
    "苗栗縣": "10005", "彰化縣": "10007", "南投縣": "10008", "雲林縣": "10009",
    "嘉義縣": "10010", "屏東縣": "10013", "台東縣": "10014", "花蓮縣": "10015",
    "澎湖縣": "10016", "基隆市": "10017", "新竹市": "10018", "嘉義市": "10020",
    "台北市": "63000", "高雄市": "64000", "新北市": "65000", "台中市": "66000",
    "台南市": "67000", "桃園市": "68000",
}
# (名稱, 南, 北, 西, 東)。粗框，只用來擋明顯跑掉的座標；縣市再由多邊形細判。
TAIWAN_BOXES = [
    ("本島與綠島、蘭嶼、龜山島、小琉球", 21.85, 25.65, 120.0, 122.05),
    ("澎湖", 23.15, 23.85, 119.28, 119.75),
    ("金門", 24.35, 24.56, 118.12, 118.52),
    ("烏坵", 24.95, 25.02, 119.42, 119.50),
    ("馬祖", 25.92, 26.42, 119.88, 120.52),
]
PRECISIONS = {"point", "area", "region"}
STATUSES = {"open", "closed", "gone"}
ROLES = {"subject", "mentioned"}
LANGS = ("zh-TW", "en", "ja")
LAUNCH_PLACES = 80
LAUNCH_COUNTIES = 16
COAST_TOLERANCE_M = 300

ID_RE = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
KEY_RE = re.compile(r"[A-Z][A-Za-z]*/[^/_][^/]*")
DATE_RE = re.compile(r"\d{4}-\d{2}-\d{2}")


# ── 邊界 ────────────────────────────────────────────────────────────
def _decode_arcs(topo):
    sx, sy = topo["transform"]["scale"]
    tx, ty = topo["transform"]["translate"]
    out = []
    for arc in topo["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in arc:
            x += dx
            y += dy
            pts.append((x * sx + tx, y * sy + ty))
        out.append(pts)
    return out


def _ring(refs, arcs):
    pts = []
    for ref in refs:
        seg = arcs[ref] if ref >= 0 else arcs[~ref][::-1]
        pts.extend(seg[1:] if pts else seg)
    return pts


def load_boundaries(geo_dir=GEO):
    """回傳 {縣市: [鄉鎮多邊形, ...]}；多邊形 = [外環, 內環...]，點是 (lon, lat)。"""
    result = {}
    for county, code in COUNTY_CODES.items():
        topo = json.loads((geo_dir / f"taiwan-towns-{code}.topo.json").read_text("utf-8"))
        arcs = _decode_arcs(topo)
        polys = []
        for obj in topo["objects"].values():
            for g in obj["geometries"]:
                parts = {"Polygon": lambda a: [a], "MultiPolygon": lambda a: a}.get(g["type"])
                if parts:
                    polys += [[_ring(r, arcs) for r in poly] for poly in parts(g["arcs"])]
        result[county] = polys
    return result


def _in_ring(lon, lat, ring):
    inside = False
    j = len(ring) - 1
    for i, (xi, yi) in enumerate(ring):
        xj, yj = ring[j]
        if (yi > lat) != (yj > lat) and lon < (xj - xi) * (lat - yi) / (yj - yi) + xi:
            inside = not inside
        j = i
    return inside


def _in_polys(lon, lat, polys):
    return any(_in_ring(lon, lat, p[0]) and not any(_in_ring(lon, lat, h) for h in p[1:])
               for p in polys)


def _distance_m(lon, lat, polys):
    """點到多邊形邊線的最短距離（公尺，小範圍平面近似）。"""
    ky = 111_195.0
    kx = ky * math.cos(math.radians(lat))
    best = math.inf
    for poly in polys:
        for ring in poly:
            for (x1, y1), (x2, y2) in zip(ring, ring[1:]):
                ax, ay = (x1 - lon) * kx, (y1 - lat) * ky
                dx, dy = (x2 - x1) * kx, (y2 - y1) * ky
                length2 = dx * dx + dy * dy
                t = 0 if length2 == 0 else max(0, min(1, -(ax * dx + ay * dy) / length2))
                best = min(best, math.hypot(ax + t * dx, ay + t * dy))
    return best


# ── 檢查 ────────────────────────────────────────────────────────────
def _number(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)


def _https(v):
    return isinstance(v, str) and re.fullmatch(r"https://[^\s/]+\.[^\s]+", v) is not None


def _check_location(p, boundaries, add, coastal):
    lat, lon, county = p.get("lat"), p.get("lon"), p.get("county")
    if not (_number(lat) and _number(lon)):
        add("bad-field", f"lat／lon 要是數字：{lat!r}, {lon!r}")
        return
    if not any(s <= lat <= n and w <= lon <= e for _, s, n, w, e in TAIWAN_BOXES):
        add("outside-taiwan", f"({lat}, {lon}) 不在台灣範圍")
        return
    if county not in COUNTY_CODES:
        add("bad-field", f"縣市 {county!r} 不是 22 縣市的寫法（用「台」不用「臺」）")
        return
    if _in_polys(lon, lat, boundaries[county]):
        return
    actual = next((c for c, polys in boundaries.items() if _in_polys(lon, lat, polys)), None)
    if actual:
        add("wrong-county", f"寫 {county}，座標落在 {actual}")
        return
    dist = _distance_m(lon, lat, boundaries[county])
    if dist > COAST_TOLERANCE_M:
        add("wrong-county", f"寫 {county}，座標在界外 {dist:.0f} 公尺")
    else:
        coastal.append((p.get("id"), round(dist)))


def _check_articles(p, knowledge, add):
    articles = p.get("articles")
    if not isinstance(articles, list) or not articles:
        add("bad-field", "articles 至少要有一篇")
        return
    seen = set()
    for a in articles:
        key = a.get("key") if isinstance(a, dict) else None
        if not isinstance(key, str) or not KEY_RE.fullmatch(key):
            add("missing-article", f"key {key!r} 不是 <分類>/<檔名>")
            continue
        if not (knowledge / f"{key}.md").is_file():
            add("missing-article", f"找不到 knowledge/{key}.md")
        if key in seen:
            add("bad-field", f"文章重複：{key}")
        seen.add(key)
        if a.get("role") not in ROLES:
            add("bad-field", f"{key} 的 role 是 {a.get('role')!r}")


def _check_verified_at(value, today, add):
    try:
        if not DATE_RE.fullmatch(value or ""):
            raise ValueError
        day = datetime.date.fromisoformat(value)
    except (TypeError, ValueError):
        add("bad-verified-at", f"verifiedAt {value!r} 不是 YYYY-MM-DD")
        return
    if day > today:
        add("bad-verified-at", f"verifiedAt {value} 是未來的日期")


def check_places(places, boundaries, knowledge=KNOWLEDGE, today=None):
    """回傳 (errors, coastal)。errors = [(id, 代碼, 說明)]。"""
    today = today or datetime.date.today()
    errors, coastal = [], []
    if not isinstance(places, list):
        return [("-", "bad-field", "最外層要是陣列")], coastal
    ids = Counter(p.get("id") for p in places if isinstance(p, dict) and isinstance(p.get("id"), str))
    errors += [(i, "duplicate-id", f"出現 {n} 次") for i, n in ids.items() if n > 1]

    for index, p in enumerate(places):
        if not isinstance(p, dict):
            errors.append((f"#{index}", "bad-field", "不是物件"))
            continue
        pid = p.get("id")
        label = pid if isinstance(pid, str) and pid else f"#{index}"

        def add(code, msg, label=label):
            errors.append((label, code, msg))

        if not isinstance(pid, str) or not ID_RE.fullmatch(pid):
            add("bad-field", f"id {pid!r} 要是小寫英數加連字號")
        name = p.get("name") if isinstance(p.get("name"), dict) else {}
        for lang in LANGS:
            if not isinstance(name.get(lang), str) or not name[lang].strip():
                add("bad-field", f"缺 name.{lang}")
        for field in ("sourceUrl", "secondSourceUrl"):
            if not _https(p.get(field)):
                add("missing-source", f"{field} 缺漏或不是 https 網址")
        if p.get("sourceUrl") and p.get("sourceUrl") == p.get("secondSourceUrl"):
            add("missing-source", "兩個來源是同一個網址")
        if p.get("precision") not in PRECISIONS:
            add("bad-precision", repr(p.get("precision")))
        if p.get("status") not in STATUSES:
            add("bad-status", repr(p.get("status")))
        _check_verified_at(p.get("verifiedAt"), today, add)
        _check_location(p, boundaries, add, coastal)
        _check_articles(p, knowledge, add)
    return errors, coastal


def launch_gaps(places):
    counties = {p["county"] for p in places}
    gaps = []
    if len(places) < LAUNCH_PLACES:
        gaps.append(f"地點 {len(places)} < {LAUNCH_PLACES}")
    if len(counties) < LAUNCH_COUNTIES:
        gaps.append(f"縣市 {len(counties)} < {LAUNCH_COUNTIES}")
    return gaps


def main(argv=None):
    ap = argparse.ArgumentParser(description="檢查 places.json")
    ap.add_argument("--file", type=pathlib.Path, default=PLACES)
    ap.add_argument("--json", action="store_true", help="輸出 JSON")
    ap.add_argument("--require-launch", action="store_true", help="另外要求達到上線門檻")
    args = ap.parse_args(argv)

    try:
        places = json.loads(args.file.read_text("utf-8"))
    except (OSError, json.JSONDecodeError) as e:
        print(f"❌ 讀不了 {args.file}：{e}", file=sys.stderr)
        return 1
    errors, coastal = check_places(places, load_boundaries())
    rows = [p for p in places if isinstance(p, dict)] if isinstance(places, list) else []
    per_county = Counter(p.get("county") for p in rows if p.get("county") in COUNTY_CODES)
    gaps = launch_gaps([p for p in rows if p.get("county") in COUNTY_CODES])

    if args.json:
        print(json.dumps({
            "places": len(rows), "counties": dict(per_county),
            "errors": [{"id": i, "code": c, "message": m} for i, c, m in errors],
            "coastal": [{"id": i, "meters": d} for i, d in coastal],
            "launchGaps": gaps,
        }, ensure_ascii=False, indent=2))
    else:
        print(f"地點 {len(rows)}，縣市 {len(per_county)}/22")
        print("  " + "、".join(f"{c} {per_county[c]}" for c in COUNTY_CODES if per_county[c]))
        absent = [c for c in COUNTY_CODES if not per_county[c]]
        if absent:
            print("  沒有點：" + "、".join(absent))
        for field in ("precision", "status"):
            print(f"  {field}：" + "、".join(
                f"{k} {n}" for k, n in Counter(str(p.get(field)) for p in rows).most_common()))
        print(f"縣市判斷：repo 內鄉鎮界多邊形（簡化過，海岸容許 {COAST_TOLERANCE_M} 公尺）")
        for i, d in coastal:
            print(f"  靠海 {i}：界外 {d} 公尺")
        for i, c, m in errors:
            print(f"❌ {i} [{c}] {m}")
        print("上線門檻：" + ("達到" if not gaps else "未達，" + "、".join(gaps)))
        print("✅ 通過" if not errors else f"❌ {len(errors)} 個問題")
    return 1 if errors or (args.require_launch and gaps) else 0


if __name__ == "__main__":
    sys.exit(main())
