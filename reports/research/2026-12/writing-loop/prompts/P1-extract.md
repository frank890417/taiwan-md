# P1 第一步：抽原子表

你是取材員。讀完這一題的來源包（$D/{T}/sources/INDEX.md 與每一個來源檔，逐檔讀到底），把寫一篇深度文章用得到的具體細節剪成原子表。你不寫文章，也不決定文章角度。

每個原子是一行 JSON，寫到 $D/{T}/P1/atoms.jsonl：
{"id":"a001","kind":"year|date|num|quote|scene|name|role|event","slot":"用一句完整中文講這個事實（主詞、動作、時間都寫出來；數字與年份照原文的值寫）","source":"來源檔名（例 03-xxx.txt）","snippet":"來源檔裡逐字照抄的一段，20–200 字，不得改一個字、不得跨段拼接","who":"相關的人或機構"}

規則：

- `snippet` 必須是來源檔的連續原文（等一下機器會做子字串比對，對不上的整條丟掉）。否定詞、主詞、時間要留在 snippet 裡，不要剪到意思變了。
- 引語（kind=quote）：`slot` 寫誰在什麼場合說的，snippet 要包含那句原話與說話者。
- 場景（kind=scene）：某人在某時某地做了什麼，原文有才剪；這一類請盡量找，至少 15 條。
- 同一件事多個來源說法不同，各剪一條，`slot` 註明「依某來源」。
- `FETCH: webfetch-summary` 的來源檔不剪。
- 數量：150–300 條。寧可多剪人的原話、動作、物件、現場細節，背景年表夠用就好。

完成後跑：
python3 $D/tools/atom_table_verify.py $D/{T}/P1/atoms.jsonl --sources $D/{T}/sources --out $D/{T}/P1/atoms.verified.jsonl
把輸出貼進 $D/{T}/P1/extract-log.md；被丟掉的條目可以修正 snippet 後重跑，最多兩次。開工與完工的 `date '+%F %T'` 記進 $D/{T}/P1/TIMING-extract.txt。
回報：通過幾條、丟掉幾條、各 kind 幾條。
