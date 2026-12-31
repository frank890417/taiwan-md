#!/usr/bin/env python3
"""
source-registry.py — 引用來源分級名單（data/sources/registry.json）的檢查與表格同步

名單檔是專業引用分的尺；SOURCES.md §四 4.1（權重）與 4.2（網域）兩張表是從名單檔產生、
給人讀的版本，放在 `<!-- source-registry:weights|domains:start/end -->` 標記之間。

用法：
  python3 scripts/tools/source-registry.py            # 等同 --check
  python3 scripts/tools/source-registry.py --check    # 名單格式檢查 + SOURCES.md 兩張表跟名單一致
  python3 scripts/tools/source-registry.py --write-table  # 改完名單後重產 SOURCES.md 兩張表

補一個網域的步驟：照 SOURCES.md §四 4.1 三個問題決定等級 → 在名單檔加一筆（domain、names、
grade、type、reason 一句話、updated 當天日期）→ --write-table → 用 citation-score.py --url 查一次。

exit: 0 通過／1 名單格式錯誤或表格不一致／2 讀不到檔案或找不到標記
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lib import source_registry as sr  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description="來源分級名單：格式檢查、SOURCES.md 表格同步")
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--check", action="store_true", help="檢查名單格式與 SOURCES.md 表格一致（預設）")
    g.add_argument("--write-table", action="store_true", help="從名單重產 SOURCES.md §四 兩張表")
    a = ap.parse_args()
    rel = sr.REGISTRY.relative_to(sr.ROOT)
    try:
        data = sr.load()
    except sr.RegistryError as e:
        print(f"❌ {e}", file=sys.stderr)
        sys.exit(1 if sr.REGISTRY.exists() else 2)
    try:
        if a.write_table:
            changed = sr.write_tables(data)
            print(f"✅ SOURCES.md §四 兩張表{'已從 ' + str(rel) + ' 重產' if changed else '本來就跟名單一致'}"
                  f"（網域 {len(data['domains'])} 筆）")
            return
        diff = sr.table_diff(data)
    except sr.RegistryError as e:
        print(f"❌ {e}", file=sys.stderr)
        sys.exit(2)
    if diff:
        print(f"❌ SOURCES.md §四 的表跟 {rel} 不一致（{len(diff)} 列）；改名單後要跑 --write-table：", file=sys.stderr)
        for line in diff[:20]:
            print(f"  {line}", file=sys.stderr)
        sys.exit(1)
    print(f"✅ {rel}：格式通過，網域 {len(data['domains'])} 筆，SOURCES.md 兩張表一致")


if __name__ == "__main__":
    main()
