---
title: 'Computex 重寫 errata 旁檔'
date: 2026-12-02
type: 'research-errata'
target_article: knowledge/Technology/Computex.md
paired_report: reports/research/2026-12/computex-rewrite-2026-12-02.md
audience: 'orchestrator only — 寫手與觀點 agent 不讀（REWRITE-PIPELINE-SINGLE Step 0.2-bis 規則 2）'
---

# Computex 重寫 errata 旁檔

這次重寫由 2026-12-02 早上的 Full Mode 查核觸發：舊版 154 個原子裡 45 個 ❌、1 個 🔴，錯誤率 30.8%，超過 10% 退回門檻。

舊版為什麼出錯、錯在哪裡，完整紀錄住在 [reports/research/2026-06/computex-evolve-stage1-2026-06-12.md §Factcheck Full Mode 2026-12-02](../2026-06/computex-evolve-stage1-2026-06-12.md)（Phase 3 腳註四維、Phase 4 原子表、Phase 5 交叉、補記）。

本檔只做一件事：把那段標成 errata，讓新研究報告不必收錄。新報告 §3.0 只收查核判 ✅ 或已換成原文的原子，§5 只以中性護欄列出「出處頁查無」的說法，不談舊文。

主 session 觀察（不進觀點、不進正文）：

- 舊版的引語大半來自英文二手轉述回譯，數字常掛在不含該數字的腳註頁（over-citing），WebFetch 摘要被當成原文。新一輪所有 agent prompt 都要求 curl／瀏覽器 textContent 取原文再 grep。
- 舊版 frontmatter `high_confidence` 列了兩條後來被推翻的（上銀「工商時報 primary」、Foxconn 瓜達拉哈拉），六月報告整份不交給寫手。
