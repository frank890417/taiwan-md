#!/usr/bin/env python3
"""apply-intros.py：把八章新導言、回目與兩條年表說明（13 語）寫進 src/data/timeline-eras.json。

讀：本資料夾的 final.zh.json（中文定稿）與 tr.<lang>.json（12 語譯文）。
寫：每章 intro 整個換成 13 語新版；每章新增 huimu（13 語，兩行用 \\n 分隔，放在 subtitle 後面）；
    eras[1].events[1].desc、eras[2].events[0].desc 換成 13 語新版。
其他欄位一個字不動：寫完後重新載入，跟原檔逐欄比對，除了上述欄位以外有任何差異就還原並報錯。

用法（在 repo 根目錄跑）：
  python3 reports/assets/timeline-redesign-2026-12-08/intro/apply-intros.py           # 乾跑，只檢查
  python3 reports/assets/timeline-redesign-2026-12-08/intro/apply-intros.py --apply   # 寫入並跑 prettier
"""

import copy
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]
DATA = REPO / "src/data/timeline-eras.json"
ORDER = ["zh-TW", "en", "ja", "ko", "es", "fr", "de", "pt", "ru", "vi", "id", "hi", "ar"]
ERA_IDS = ["austronesian", "age-of-sail", "tungning", "qing", "japanese", "postwar", "democratization", "contemporary"]
EVENTS_ZH = {
    "eras[1].events[1].desc": "先在基隆和平島築城，1628 年再築淡水城，與南方的荷蘭人對峙。",
    "eras[2].events[0].desc": "鄭成功擊敗荷蘭長官揆一，鄭氏政權在台灣立足。",
}
CJK = re.compile(r"[一-鿿]")
apply = "--apply" in sys.argv

zh = json.loads((HERE / "final.zh.json").read_text(encoding="utf-8"))
tr = {"zh-TW": {"intro": {k: zh[k]["intro"] for k in ERA_IDS},
                "huimu": {k: "\n".join(zh[k]["huimu"]) for k in ERA_IDS},
                "events": EVENTS_ZH}}
problems = []
for lang in ORDER[1:]:
    p = HERE / f"tr.{lang}.json"
    if not p.exists():
        problems.append(f"缺 {p.name}")
        continue
    t = json.loads(p.read_text(encoding="utf-8"))
    tr[lang] = t
    for k in ERA_IDS:
        zi, ti = tr["zh-TW"]["intro"][k], t.get("intro", {}).get(k, "")
        if not ti.strip():
            problems.append(f"{lang} {k} intro 空")
            continue
        zp, tp = zi.split("\n\n"), ti.split("\n\n")
        if len(zp) != len(tp):
            problems.append(f"{lang} {k} 段落數 {len(tp)}≠{len(zp)}")
        if not t.get("huimu", {}).get(k, "").count("\n") == 1:
            problems.append(f"{lang} {k} 回目不是兩行")
        if lang not in ("ja",) and CJK.search(ti):
            problems.append(f"{lang} {k} 殘留漢字：{''.join(CJK.findall(ti))[:20]}")
    for path in EVENTS_ZH:
        if not t.get("events", {}).get(path, "").strip():
            problems.append(f"{lang} 缺 {path}")

if problems:
    print("\n".join(problems))
    sys.exit(1)

orig_text = DATA.read_text(encoding="utf-8")
data = json.loads(orig_text)
before = copy.deepcopy(data)
eras = data["eras"]
assert [e["id"] for e in eras] == ERA_IDS, "章節 id 順序對不上"

def ordered(get):
    return {lang: get(lang) for lang in ORDER}

for i, k in enumerate(ERA_IDS):
    e = eras[i]
    e["intro"] = ordered(lambda lang: tr[lang]["intro"][k])
    hm = ordered(lambda lang: tr[lang]["huimu"][k])
    # huimu 放在 subtitle 後面
    items = list(e.items())
    e.clear()
    for key, val in items:
        if key == "huimu":
            continue
        e[key] = val
        if key == "subtitle":
            e["huimu"] = hm
eras[1]["events"][1]["desc"] = ordered(lambda lang: tr[lang]["events"]["eras[1].events[1].desc"])
eras[2]["events"][0]["desc"] = ordered(lambda lang: tr[lang]["events"]["eras[2].events[0].desc"])

# 只准動這些欄位
def strip(d):
    d = copy.deepcopy(d)
    for i, e in enumerate(d["eras"]):
        e.pop("intro", None)
        e.pop("huimu", None)
    d["eras"][1]["events"][1].pop("desc")
    d["eras"][2]["events"][0].pop("desc")
    return d

assert strip(before) == strip(data), "動到了不該動的欄位"
print("檢查通過：8 章 intro、8 章 huimu、2 條年表說明 × 13 語")

if apply:
    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    subprocess.run(["npx", "prettier", "--write", str(DATA)], cwd=REPO, check=True, capture_output=True)
    again = json.loads(DATA.read_text(encoding="utf-8"))
    assert again == data, "prettier 之後內容變了"
    print("已寫入", DATA.relative_to(REPO))
