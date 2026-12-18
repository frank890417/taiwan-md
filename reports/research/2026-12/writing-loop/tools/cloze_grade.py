#!/usr/bin/env python3
"""遮答案查核的機器比對：兩位作答者的答案對文章原值，分成 一致／孤兒（兩人都說原文沒寫）／不同／兩人分歧，再對標準答案。
用法：cloze_grade.py CLOZE_DIR  （資料夾內要有 key.jsonl、answers-1.jsonl、answers-2.jsonl）"""
import json, re, sys, unicodedata, collections
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from atomlib import cn_to_number

def load(p):
    return {(r := json.loads(l))["qid"]: r for l in Path(p).read_text(encoding="utf-8").splitlines() if l.strip()}

def norm(s):
    s = unicodedata.normalize("NFKC", str(s)).replace("臺", "台")
    return re.sub(r"[\s，。、；：！？,.;:!?「」『』（）()\-—–…·《》〈〉\"']", "", s)

_CN = "〇零一二兩三四五六七八九十百千"
_NUM = re.compile(rf"(\d+(?:\.\d+)?|[{_CN}]+)\s*(萬|億)?")

def nums(s):
    """抽出所有數值，萬／億換算、民國年換西元、中文數字換阿拉伯數字。"""
    s = unicodedata.normalize("NFKC", str(s)).replace(",", "")
    s = re.sub(r"(?<!\d)(\d{2,3})年(\d{1,2})月", lambda m: f"{int(m.group(1)) + 1911}年{m.group(2)}月" if int(m.group(1)) < 200 else m.group(0), s)
    out = set()
    for m in _NUM.finditer(s):
        raw, big = m.group(1), m.group(2)
        v = float(raw) if raw[0].isdigit() else cn_to_number(raw)
        if v is None:
            continue
        v = float(v) * {"萬": 1e4, "億": 1e8, None: 1}[big]
        out.add(int(v) if v.is_integer() else v)
    return out

def same(ans, val):
    a, v = norm(ans), norm(val)
    if not a or not v:
        return False
    nv, na = nums(val), nums(ans)
    if nv:  # 文章值帶數字：文章的每個數都要出現在答案裡（答案比文章籠統就不算一致）
        return nv <= na
    return a == v or (len(v) >= 2 and v in a)

def absent(ans):
    return "原文沒寫" in str(ans) or not str(ans).strip()

def main():
    d = Path(sys.argv[1])
    key, a1, a2 = load(d / "key.jsonl"), load(d / "answers-1.jsonl"), load(d / "answers-2.jsonl")
    rows = []
    for q, k in key.items():
        x, y = a1.get(q, {}).get("answer", ""), a2.get(q, {}).get("answer", "")
        if absent(x) and absent(y):
            v = "孤兒"
        elif absent(x) != absent(y):
            v = "分歧"
        else:
            sx, sy = same(x, k["article_value"]), same(y, k["article_value"])
            v = "一致" if sx and sy else "不同" if not sx and not sy else "分歧"
        rows.append({"qid": q, "gold": k["gold"], "verdict": v, "article": k["article_value"], "a1": x, "a2": y})
    tab = collections.Counter((r["gold"], r["verdict"]) for r in rows)
    golds, vs = ["✅", "⚠️", "❌", "未查"], ["一致", "孤兒", "不同", "分歧"]
    print("gold\\機器 " + " ".join(f"{v:>4}" for v in vs))
    for g in golds:
        print(f"{g:<6} " + " ".join(f"{tab[(g, v)]:>5}" for v in vs))
    json.dump(rows, open(d / "graded.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for r in rows:
        if (r["gold"] in ("❌", "⚠️") and r["verdict"] == "一致") or (r["gold"] == "✅" and r["verdict"] != "一致"):
            print(f'  {r["qid"]} gold={r["gold"]} {r["verdict"]}｜文章「{r["article"]}」｜A「{str(r["a1"])[:30]}」｜B「{str(r["a2"])[:30]}」')

if __name__ == "__main__":
    main()
