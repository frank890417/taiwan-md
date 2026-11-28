#!/usr/bin/env python3
"""
hard-gate-parity.py — pipeline 的 Hard gate 總表 vs 薄殼 skill vs cron prompt，三層各列了哪幾道

為什麼有這支工具：
  一道 hard gate 的規格住在 pipeline 的總表，但 cron 班實際讀到的是 routine
  prompt（inline），手動班讀到的是薄殼 skill。新增一道閘門時三層要各補一次，
  沒有東西在對賬：FEEDBACK-TRIAGE 的 HG9／HG10 在 cron prompt 缺了一個月
  （2026-08-09 才補），HG11／HG12 三層撞號（2026-08-06 重編），HG14 進了
  pipeline 與 skill 卻沒進 cron prompt（2026-11-22 起）。每次都是某一班對賬時
  順手撞見（REFLEXES #83：檢查器對自己與對外部標準不同調；#91 建造與登記
  是兩個不同步的代謝）。

量什麼：
  從 pipeline 抓 `| HGn | … |` 表列的編號當基準，數 skill 與 prompt 各自提到
  哪些編號（量的是編號有沒有出現；內容用文字寫了但沒掛編號，一樣算沒提到，
  因為對不回總表）。少列的印出來，只警告、exit 0：薄層可以刻意不複寫某幾道（例如
  HG1 由 STRICT BECOME GATE 本身承擔），要不要補由讀到的那一班判斷。
  薄層提到、總表卻沒有的編號另外印，那種通常是撞號或舊號。

Usage:
  python3 scripts/tools/hard-gate-parity.py          # 人讀
  python3 scripts/tools/hard-gate-parity.py --json
"""
import argparse
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]

# pipeline → (薄殼 skill, cron prompt)。新 pipeline 長出 Hard gate 總表時加一列；
# 沒登記的由下面的 unregistered 掃描印出來，不會安靜漏掉。
TRIPLETS = {
    "docs/pipelines/FEEDBACK-TRIAGE-PIPELINE.md": (
        ".claude/skills/twmd-feedback-triage/SKILL.md",
        "docs/semiont/routine-prompts/taiwanmd-routine-twmd-feedback-triage.md",
    ),
    "docs/factory/SPORE-PICK-PIPELINE.md": (
        ".claude/skills/twmd-spore-pick/SKILL.md",
        "docs/semiont/routine-prompts/twmd-spore-pick-daily.md",
    ),
    "docs/pipelines/SUPPORTERS-PIPELINE.md": (
        ".claude/skills/twmd-supporters/SKILL.md",
        "docs/semiont/routine-prompts/twmd-supporters-weekly.md",
    ),
}

TABLE_ROW = re.compile(r"^\|\s*\**(HG\d+[a-z]?)\**\s*\|", re.M)
MENTION = re.compile(r"\bHG\d+[a-z]?\b")


def gate_key(g):
    m = re.match(r"HG(\d+)([a-z]?)", g)
    return (int(m.group(1)), m.group(2))


def table_gates(text):
    return sorted(set(TABLE_ROW.findall(text)), key=gate_key)


def mentioned_gates(text):
    """`HG5/HG6` 這種並列寫法兩個都算；`HG12b` 不算成提到 HG12。"""
    return set(MENTION.findall(text))


def compare(pipeline_text, layer_text):
    base = table_gates(pipeline_text)
    seen = mentioned_gates(layer_text)
    missing = [g for g in base if g not in seen]
    extra = sorted(seen - set(base), key=gate_key)
    return {"missing": missing, "extra": extra}


def unregistered_pipelines(repo=REPO):
    out = []
    for d in ("docs/pipelines", "docs/factory"):
        for p in sorted((repo / d).glob("*.md")):
            rel = f"{d}/{p.name}"
            if rel in TRIPLETS:
                continue
            if TABLE_ROW.search(p.read_text(encoding="utf-8")):
                out.append(rel)
    return out


def run(repo=REPO):
    report = []
    for pipeline, (skill, prompt) in TRIPLETS.items():
        ptext = (repo / pipeline).read_text(encoding="utf-8")
        entry = {"pipeline": pipeline, "gates": table_gates(ptext), "layers": {}}
        for label, rel in (("skill", skill), ("cron-prompt", prompt)):
            f = repo / rel
            if not f.exists():
                entry["layers"][label] = {"path": rel, "absent": True}
                continue
            entry["layers"][label] = {"path": rel, **compare(ptext, f.read_text(encoding="utf-8"))}
        report.append(entry)
    return {"pipelines": report, "unregistered": unregistered_pipelines(repo)}


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    r = run()
    if args.json:
        print(json.dumps(r, ensure_ascii=False, indent=2))
        return 0
    gaps = 0
    for e in r["pipelines"]:
        print(f"  {e['pipeline']}（總表 {len(e['gates'])} 道）")
        for label, L in e["layers"].items():
            if L.get("absent"):
                print(f"    ❔ {label:11s} 檔案不在：{L['path']}")
                gaps += 1
                continue
            if not L["missing"] and not L["extra"]:
                print(f"    ✅ {label:11s} 每一道都提到了")
                continue
            if L["missing"]:
                gaps += 1
                print(f"    🟡 {label:11s} 沒以編號提到 {len(L['missing'])} 道：{' '.join(L['missing'])}")
            if L["extra"]:
                gaps += 1
                print(f"    🟡 {label:11s} 提到總表沒有的編號：{' '.join(L['extra'])}（撞號或舊號？）")
    for p in r["unregistered"]:
        gaps += 1
        print(f"  🟡 {p} 有 Hard gate 表列，但沒登記進本工具的 TRIPLETS")
    if gaps:
        print("  → 只警告，量的是編號有沒有出現。薄層可以刻意不複寫某幾道；cron 班只讀得到 cron prompt，"
              "那一層少列的閘門對 cron 班等於不存在，補不補由讀到的這一班判斷")
    return 0


if __name__ == "__main__":
    sys.exit(main())
