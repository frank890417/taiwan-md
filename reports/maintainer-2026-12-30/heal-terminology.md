# heal-terminology：PR #2943 用語詞條修補（2026-12-30）

修補分身。依據 review-F §1.3、§1.4 第 1–5 項。只 commit，沒有 push。

**commit**：`ba3fe603c2`（`🧬 [semiont] heal: 用語詞條修補——反饋併回回饋、7 條關掉自動轉換、美妝補分類、報銷改 F (#2943)`），12 個檔，路徑式 commit，hook 正常跑完，沒有用 --no-verify。

## 改了什麼

1. **刪 `反饋.yaml`，併進 `回饋.yaml`**（id 以 `feedback` 為準）
   - `回饋.yaml` 加 `auto_convert: false`（放在 fork_type 下一行）。
   - notes 補三件事：台灣依情境分工（意見回饋／意見反應、電路說回授（負回授）、活動說迴響）；教育部辭典有收反饋，所以不寫成台灣不說；拔乾篇 Threads 留言的觀察。也寫了為什麼關掉自動轉換（「反饋噪音」這類工程與音響用法）。
   - sources 補 3 條：教育部辭典 ID=35109、Threads `Dhhc6EXmDzj`、台大電機考題（負回授、回授網路）。中國用例 `wx.secv.cc` 沒有併進來，既有條目 B 型不需要它。
   - fork_type 維持 B，沒有改成反饋檔的 E。
   - 引用檢查：`_i18n/*.json` 12 語只有 `feedback` 鍵，沒有 `反饋` 鍵；src/、scripts/ 沒有人引用 `反饋.yaml` 或 `/terminology/反饋`。所以刪掉不會留下懸空的引用。
   - **副作用**：`回饋.yaml` 的 notes 改了，`_i18n/*.json` 的 `feedback.textHash` 會變 stale。這個要等 babel 的 terminology i18n 下一輪重生，本次沒動 i18n。
2. **`auto_convert: false`**：油皮、報銷、內場、閉口、正能量、唇泥、媽生（另加回饋，共 8 條），位置都照 `_template.yaml`，放在 fork_type 下一行。
3. **`subcategory: 美妝`**：唇泥、姨媽色、扒臉、油皮、起皮、閉口，媽生也順手加了。寫法照既有 8 條美妝詞（拔乾、搓泥等）：`subcategory: 美妝` 放在 `category:` 下一行。
4. **報銷 fork_type E → F**：README 表裡 E 是「正在分歧中／年輕世代開始使用，尚未穩定」，F 是「同詞不同語感／同詞但使用頻率、語境不同」。詞條自己寫的是「不是新造詞，是日常預設義位移」，對得上 F。
5. **選配 taiwan_casual，有改**：正能量、閉口、唇泥 false → true。
   - 理由：模板定義寫得明確（`taiwan_casual` 指「台灣口語是否使用」）。三條的 note 都寫了台灣已經在用：正能量「日常與官方致詞都常見」、閉口「閉口粉刺在台灣已被當俗稱使用，不能寫台灣完全不用」、唇泥「台灣品牌與通路已正式採用」。
   - 前例：既有的 `人設.yaml` 也是 shifting，寫法是 formal false／casual true。
   - docs/、scripts/、src/ 都沒有其他地方定義或讀這個欄位，找不到跟模板不同的用語班約定。
   - taiwan_formal 都沒有動。如果用語班另有約定，revert 這三行就好。
6. 有改到的檔，`updated` 都改成 `'2026-12-30'`。

## 驗證

- `yaml.safe_load`：commit 後 11 個留下來的檔逐一載入都 OK，欄位值也逐一印出來對過。lint-staged 跑完後工作樹沒有殘留改動。
- `terminology-yaml-audit.py`：可以跑，但它的範圍是 ThunderKO 那批（1078 個）。人工審查清單 `/tmp/terminology-yaml-audit-review.md` 裡搜不到這 12 個詞，所以這次修補沒有帶出新的錯誤。它統計的 L1/L3 數字都是 ThunderKO 既有的存量，跟本次無關。
- `terminology-autoconvert-sweep.py --min-hits 1`：跑完了，大約 2–3 分鐘，超過前景 120 秒，所以放到背景跑。用回饋、反饋、油皮、報銷、內場、閉口、正能量、唇泥、媽生、姨媽色、扒臉、起皮去 grep 輸出，**一條都沒有命中**。工具會跳過 `auto_convert: false` 的詞條（L83），所以這幾條已經不在命中清單裡。姨媽色、扒臉、起皮本來就沒有命中，所以沒加 auto_convert。

## 沒做的事

- 沒有 push；沒有碰工作樹裡其他寫手的檔（babel、knowledge 譯文、其他 maintainer 報告）。
- 沒有動 `_i18n/*.json`（stale 的部分交給 babel）。
