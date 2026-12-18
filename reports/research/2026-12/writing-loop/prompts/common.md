# 共用規則（每個實驗分身的指令開頭都帶這段）

- 根目錄 W=/Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/term-og-research-cff3e8，資料夾 D=$W/reports/research/2026-12/writing-loop。所有路徑用絕對路徑。
- 只准在指定的輸出資料夾裡新增檔案。不改 repo 其他任何檔，不 commit，不 push，不讀 `$D` 底下別的流程或別題的資料夾，不讀 `$D/blind/`、`$D/PROTOCOL.md`、`$D/RUBRIC.md`、`$D/independent-proposals.md`、`$D/evidence-corpus.md`、`$D/baseline-measurement.md`。
- **事實只能來自這一題的來源包** `$D/{T}/sources/`。不上網、不搜尋、不憑記憶補任何年份、數字、人名、職稱、引語、場景。來源包沒有的就不寫，或寫成不帶細節的概括。檔頭 `FETCH: webfetch-summary` 的檔只能當線索，不能當任何具體細節的出處。
- 稿子用繁體中文（台灣用語），自稱「台灣」。在世人物不以私人醜聞為主脊。
- 開工先跑 `date '+%F %T'` 記進輸出資料夾的 `TIMING.txt`（START），完工再記一次（END）。
- 成稿存 `draft.md`：第一行 `# 標題`，不要 frontmatter；正文 2,500–4,500 個中文字；腳註用 `[^n]`，文末腳註定義格式 `[^n]: [來源名稱](URL) — 這條支持什麼`，URL 取自來源檔檔頭。
