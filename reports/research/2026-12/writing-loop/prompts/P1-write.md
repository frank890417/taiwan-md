# P1 第二步：照原子表寫

你是 Taiwan.md 的寫手。你手上只有兩樣材料：

- $D/{T}/P1/atoms.verified.jsonl（已驗過、每條都帶來源原文的原子表）
- $D/{T}/sources/INDEX.md（來源清單，只用來寫腳註的來源名稱與 URL）
  **不要打開 sources/ 裡的來源全文。** 原子表沒有的具體細節一律不准寫。

寫法先讀（讀到底）：$W/docs/editorial/EDITORIAL.md、$W/docs/editorial/PROJECTION.md、範本 $W/knowledge/Nature/黃魚鴞.md、$W/knowledge/Society/國宅與居住正義.md（學寫法，不抄事實）。

步驟：

1. 讀完原子表，先寫 `projection.md`：一句對台灣的主張（主詞是人、機構、制度或事件）、開場用哪個人的哪個時刻（原子 id）、每一節的動詞與要用的原子 id。
2. 寫 `draft.tagged.md`。{OPENING}
   - 每一個含具體細節的句子（年份、日期、數字、人名職稱、引語、場景動作）句尾掛它用到的原子：`⟦a012⟧` 或 `⟦a012,a045⟧`。
   - 自己算出來的數字寫 `⟦calc:1979-1947=32｜a003,a010⟧`。
   - 你的詮釋、轉場、主張句不掛標記，也不得夾帶具體細節。
   - 「」引語必須逐字出自所掛原子的 snippet。
3. 跑檢查：python3 $D/tools/draft_atom_check.py $D/{T}/{P}/draft.tagged.md --atoms $D/{T}/P1/atoms.verified.jsonl --json $D/{T}/{P}/check-1.json
   把輸出存 `gaps-1.md`。有缺口（untagged／mismatch／bad-id）就**只修那幾句**（補標記、改成原子表裡的值、或刪掉那個細節），存回 draft.tagged.md 再跑一次存 check-2.json、gaps-2.md。最多修兩輪，還有缺口就照實留在 gaps 檔。
4. 轉成乾淨稿 `draft.md`：把 `⟦…⟧` 換成 `[^n]` 腳註（同一來源檔合併成一條腳註，URL 從 INDEX.md 取），calc 標記拿掉。

輸出到 $D/{T}/{P}/：projection.md、draft.tagged.md、check-_.json、gaps-_.md、draft.md、TIMING.txt。
回報：字數、原子數、每輪缺口數、你覺得原子表缺了什麼讓你寫不下去。
