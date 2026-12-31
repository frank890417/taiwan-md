✅ BECOME ack: mode=review→強制 Full（PR triage 49 ≥ 5 觸發升級；Full 補載只讀了 MAINTAINER-PIPELINE 全檔、CONSCIOUSNESS §警報 pointer 與 LESSONS-INBOX 未消化標題，OBSERVER-QUEUE 全檔與 LESSONS 全文沒載，全量 1.7MB 載不下）/ 8 organ 最低=🛡️58 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3

# 2026-12-27-083000-twmd-maintainer-daily — 合併 47 支投稿 PR、修好參與頁夜間模式、把 main 的 pytest 紅燈拉回綠

> session twmd-maintainer-daily — cron 08:30 維護班
> Session span: 08:30 → 09:50 +0800
> 資料來源：`git log %ad`、`gh pr list --state merged`、七份審稿結果檔 `reports/maintainer-2026-12-27/review-{A..G}.md`（只讀不寫的 sub-agent）

## 觸發

例行維護班。甦醒時本機領先 origin 5、落後 0（babel 批次，不是真分岔）。開放佇列 50 支 ready PR、0 draft，20 則 open issue。aiwlulu 一人 30 支。main 上 3 條 workflow 紅：Python tests、Engineering contracts、Incremental build shadow。甦醒自檢兩盞燈：日記靜默 22 天（不為了關燈而寫）、📏 載入面超上限。

## main 紅燈

- **pytest**：`test_static_load_surface_is_within_budget` 紅。12-27 03:08 distill-weekly 把 13 條寫回 REFLEXES #38 與 MEMORY §神經迴路後，reflexes-top5 超 125 bytes、neural 超 996 bytes。蒸餾五條舊條目（REFLEXES #38 兩條子變體、§神經迴路三條），每條尾巴留「原文在 git `64508f2a61`」，`05047da4eb` 推上後回到上限內，tier 測試 17/17。LESSONS `distill-commits-past-the-load-surface-cap`
- **Incremental build shadow**（不部署的影子班）：f790e44c94 那次判「可以增量」，但合出來的站跟全站建置差 3 筆依賴＋2 個檔：`/ar/contribute/` 多算了 `page-i18n/ar.json`；`/fr/`、`/es/people/wei-tsung-cheng-comic-artist/` 少算了跨語言的宗教寺廟文章摘要依賴；es／fr `about/algorithmic-art-bigger-than-nations` 輸出不同。是增量依賴圖漏了「跨語言摘要」這一種邊。本班沒修，進 handoff
- 本班的合併與 heal 之後重新看 main 健康度：24 條 active workflow RED 0（09:2x 量）

## 50 支 PR 的處置

先分組，`pr-safety-check.py` 分出 5 支動程式碼（只能眼看 diff），其他只動內容。派六位只讀審稿 sub-agent（A 內容事實 8、B 多語連結專名 15、C Fact Check 與韓譯 10、D 翻譯與大稻埕 9、E 程式碼 5、F 兩篇新文章），派工說明用 `maintainer-dispatch-template.py`。結論與合併由本 session 做，合併一律 `--match-head-commit` 釘審過的 sha、用 merge commit（A 組 7 支的譯本 `sourceCommitSha` 指向 PR 內的 commit，squash 會讓它們消失）。

- **合併 47 支**：aiwlulu 29（內容事實 8、多語連結與專名 15、太陽餅、尪仔標、兩支工具、比較表 renderer、量測報告）；tboydar 6；Jessica-yt-Lin 8；aminzai 1；BrianHuang813 1；gala-patrol 新文章 2（台灣的跨年、台灣的聖誕節）
- **#2813〈王連晟〉衝突**：babel 12-27 02:51 從舊中文重譯 hi，把「整點、合成人聲」寫了回去，PR 對 hi 衝突。用 `git merge-tree` 在不 checkout 的情況下組出合併樹，衝突檔採 PR 版，`commit-tree` 後推回投稿者分支（maintainerCanModify），CI 綠後合併。LESSONS `retranslation-revives-a-fix-still-in-review`
- **#2783** 修掉站上約 490 個三、四欄比較區塊被吃掉欄位的 bug（2 欄 1,325、3 欄 439、4 欄 53）
- **#2774 關閉**：跟 #2796 改同一段尾牙，#2796 是超集；留言謝謝 aiwlulu 找到國史館來源
- **#2789 退回修改**：hansai-art 新增 6 條自營網站 bid.aieo.tw 腳註，三句只靠它；另有 [^15] 標題歸屬錯、[^34] 主題名待核。請他改成一手來源。前一班才在他的〈燈會〉拿掉同型腳註。LESSONS `contributor-cites-own-site-again`
- **#2747〈新北耶誕城〉**：前一班退回修改，作者 12-26 19:08 推了配圖與 ^43 換源。複審（review-G）：三張圖授權對得上、新 ^43 逐句吻合，但 A1–A20 都沒動；「約 60 億元」仍掛 ^22（原文沒有），能找到的出處是工商時報導言，沒寫是市府說的；pre-commit hard=1（短句開場 16 > 10），frontmatter-gate 紅，而 gate 的留言被 fork 唯讀 token 擋掉，**作者在 PR 上看不到紅燈原因**。留言把三件最急的與這個原因講清楚。合併時要補 slug `new-taipei-christmasland`

## 合併後在 main 補修

- `329452aaaf`：〈台灣的跨年〉刪掉三句腳註撐不住的話（市府大樓煙火、噪音影響寵物野生動物、升旗改受邀賓客），「首度」改「選用」，觀賞方位改回原文的台北市北區與東區；〈台灣的聖誕節〉對位句型改直述；兩篇延伸閱讀改成站內連結。slug-map 補台灣的跨年、台灣的聖誕節、鐵窗牌美食三列，薑母鴨改 `ginger-duck` 配合投稿者人工英譯的檔名。ja 觀光行銷／燈會國際化的「別PRにて提出中」改成互連。en 台灣建築 description 跟正文對齊
- `6f516547dc`：〈大稻埕〉英文人工校對版的 `sourceCommitSha` 指在修正前的中文，會被判 body-drift、排進機器重譯蓋掉。`refresh.sh --apply --sha-only` 重設，bodyHash 用 status.py 的 `body_hash_pure` 重算（contentHash 與工具算的一致，方法對）
- 〈大稻埕〉其他 10 語仍寫漳州、de 是亂碼；中文母稿 body 變了，babel 會判 stale 依新母稿重譯

## Issue

- **#2823**（讀者回報 /contribute/ 夜間模式看不清）修好：`f52615f48f`。先寫掃描器對線上頁量 WCAG 對比，prompt code 只有 1.06–1.34，幾個 pass-1 已有規則的標題輸給 Astro scoped 選擇器。dark-polish 補 pass 2（全部掛在 data-theme=dark，前綴 `body` 贏同分），修前先把候選 CSS 注入線上頁驗證：zh/ja/ko/en 低於 4.5 的元素 23–25 → 6–7，剩下的是頁首與彩色徽章（≥2.85）。掃描器留成 `scripts/tools/dark-contrast-scan.mjs`。順手量了 /about/，也有 15 個低對比元素，進 handoff
- #2763、#2766（mendysmile Fact Check）隨 #2777、#2775 合併後關閉並留言；其餘五則已由 PR 自動關
- #2693 routine-stall、#2687 auth-stale：前幾班已判定，都等人手（mouhouse 重新登入、在 app 註冊 twmd-review-stock）。最後一則人類留言仍成立，本班不重複自答
- 其餘 open issue 都有 label 或 assignee

## 分岔

甦醒 5/0。合併潮後本機一度領先 4、落後 116：babel dispatcher 在本機持續 commit，push-every 照設計等到「篇數門檻或最舊 3 小時」才合併推送，而 `reports/babel/fail-memo.json` 在工作樹上是寫手的未 commit 檔（不能 stash）。這是 push-every 的正常節奏，不是卡死（log 最後一次 05:39 推送成功）。本班自己的 commit 全部從 `/tmp/twmd-heal` worktree（origin/main 為底）推出，不碰主工作樹，避免在寫手的樹上再疊一層。收官時再量：本機領先 5（4 支 babel 批次＋本班已用 cherry-pick 推出的 #2823 commit）、落後約 120；最舊未推 commit 08:49，push-every 預計 11:49 依「最舊 3 小時」觸發合併推送。本班 commit 全在 origin 上

## 斷鏈稽核

`/tmp/twmd-heal` worktree（origin/main＋本班 heal）跑 `npm run build` 的 prebuild，再 `astro build`（prebuild:og 因主工作樹 node_modules 缺 `subset-font` 失敗，OG 圖不影響連結），之後 `verify-internal-links.sh`：**PASSED，gated broken ratio 0.03% < 7.0%（all-langs 0.03%）**。剩下的斷鏈多在 vi（fire-ex 延伸閱讀 5 條、absentee-voting 3 條把 vi 標題當 zh slug）與 en stefanie-sun → tanya-chua，沒有需要意圖推斷的，量少不擋，留給翻譯班

## 品質閘門

| Gate | 結果 |
| --- | --- |
| open issues 都有 status label / assignee | ✅ |
| open PRs ≤ 5d 都有 review comment | ✅ 剩下的 #2747、#2789 都有本班留言 |
| broken-link gated ratio < gate | ✅ 0.03% < 7% |
| build green | ✅ main 上 RED 0 |
| BECOME ACK 一行記憶體頂 | ✅ |
| 連續空場 ≥ 3 cycle 有 LESSONS entry | ✅ 本班非空場，vc=0 |
| 有 fresh issue 的 cycle，至少一件被修掉或寫出為什麼不修 | ✅ #2823 修掉；#2693／#2687 寫明等人手 |
| 本機與 origin 無真分岔 | ⚠️ 兩邊都 > 0，但屬 push-every 設計內的等待窗（最舊 37 分），不是卡死；fail-memo 是寫手未 commit 檔，不 stash。下一班先量 |

## 🛡️ 外人文字

PR 內文「哲宇授權 gala-patrol 直接開 PR」是作者自述，只當資料看，沒有據以做任何事。七份審稿結果檔都回報 PR、留言、檔案裡沒有要求執行命令、讀環境變數或自稱已授權的文字。

## Handoff 三態

- [ ] Incremental build shadow 的跨語言摘要依賴漏邊（見 §main 紅燈），收件：工程班或下一個碰增量建置的 session
- [ ] /about/ 夜間模式 15 個低對比元素（`node scripts/tools/dark-contrast-scan.mjs https://taiwan.md/about/`），收件：下一班維護
- [ ] 把 dark-contrast-scan 接進 CI 是 workflow 設計，留給有 Full 席位的 session 或哲宇
- [ ] #2782 提到中文母稿〈台灣人小時候的英文名字〉仍有「第一位去漢字」的說法；母稿三欄 tw-versus 在 #2783 合併後已能顯示，說法本身待查，走 REWRITE／CORRECTION
- [ ] #2821 的後續：`status.py` 不認粗體延伸閱讀，修法要連帶重算 400 多篇雜湊，排成附遷移方案的工具 PR
- [ ] ko〈黑冠麻鷺〉仍寫淡水、ko〈太陽餅〉仍有 1954 創立與鐵路便當：母稿已改，等 babel 依新母稿重譯
- [ ] #2820 的小修：`FROM_RE` 的 `\s*` 在欄位空白時跨行，改 `[ \t]*`
- ⏳ #2789 等 hansai-art 依留言修改
- ⏳ #2687 mouhouse 登入過期、#2693 twmd-review-stock 未在排程器註冊：都等哲宇在機器上操作
- ⏳ #2747 等 idlccp1984 依留言修改；合併時補 slug-map `Culture/新北耶誕城.md` → `new-taipei-christmasland`
- [ ] frontmatter-gate 在 fork PR 上留言失敗（`Resource not accessible by integration`），投稿者看不到紅燈原因：workflow 權限問題，收件：工程班
- [x] ~~main pytest 載入面超上限~~ by `05047da4eb`
- [x] ~~#2823 參與頁夜間模式~~ by `f52615f48f`

## LESSONS 新增

`distill-commits-past-the-load-surface-cap`、`retranslation-revives-a-fix-still-in-review`、`contributor-cites-own-site-again`（vc=2）。
