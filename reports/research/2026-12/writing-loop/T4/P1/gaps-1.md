# gaps-1（第 1 輪檢查原始輸出）

指令：`python3 $D/tools/draft_atom_check.py $D/T4/P1/draft.tagged.md --atoms $D/T4/P1/atoms.verified.jsonl --json $D/T4/P1/check-1.json`

```
{"draft": "T4/P1/draft.tagged.md", "cjk": 4242, "atoms": 226, "by_kind": {"year": 53, "num": 162, "quote": 11}, "by_status": {"ok": 225, "calc": 1}, "gap_rate": 0.0}
  [calc] year '2022' ← 四年後的十二月,冷沒有照表到⟦a055⟧⟦calc:2026-2022=4|a183,a055⟧
```

## 判讀

- 原子 226 個（year 53、num 162、quote 11）；ok 225、calc 1。
- 缺口（untagged／mismatch／bad-id）：**0**。
- calc 1：開場「四年後的十二月」＝2026−2022，掛 `⟦calc:2026-2022=4｜a183,a055⟧`，交人核算：a183（2022-12-28）與 a055（2026-12-05～08）相減得 4，無誤。
