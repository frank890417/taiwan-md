# gaps-2（第二輪檢查，第一輪修正後）

第一輪修正內容：只把標記編號換成 01:32 重新產生的原子表編號（見 gaps-1.md），正文未改。

## 原始輸出

```
{"draft": "/Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/term-og-research-cff3e8/reports/research/2026-12/writing-loop/T2/P3b/draft.tagged.md", "cjk": 4390, "atoms": 147, "by_kind": {"year": 17, "num": 88, "quote": 42}, "by_status": {"ok": 146, "mismatch": 1}, "gap_rate": 0.0068}
  [mismatch] year '2023 年' ← 監察院 2023 年的調查報告發現,當年在國安局指示下,以警總為主的情治系統組成「307會報」,指揮刑事局的「撥雲專案」偵查,甚至運用黑道⟦a291⟧
```

## 判讀

- 缺口 1 條：「監察院 2023 年的調查報告」掛 a291，原子片段與槽位都寫民國「112年」，沒有「民國」二字，檢查工具不會自動換算成西元。
- 修法（第二輪，只動這一句）：年份是我把民國 112 年換算成西元得來的，照規則補一個算式標記 `⟦calc:112+1911=2023｜a291⟧`，數字本身不改。
