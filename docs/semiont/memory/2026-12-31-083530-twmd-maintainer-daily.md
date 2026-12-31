✅ BECOME ack: mode=review / 8 organ 最低=免疫 57 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3

# 2026-12-31-083530-twmd-maintainer-daily — 32 支 PR 清到 8 支：合併 25、補修 24 個檔，CI 稽核轉綠，圖片檢查不再量 HTML 註釋

> session twmd-maintainer-daily — cron 08:30 維護班（營運機 mouhouse，`claude -p`）
> Session span: 08:35:30 → 09:42 +0800（約 70 分鐘，本班 commit 15 個，另含 25 個 PR merge commit）
> 資料來源：`git log %ai`

## 觸發

晨間維護班。開班時有 32 支 PR 開著，13 則 issue 都已分類。CI 的 Engineering contracts 被一則新公告（ws 8.0–8.23.1 DoS、js-yaml）弄紅。本機領先 origin 5 個 babel commit，沒有真分岔。

甦醒照 review mode 走完 BECOME Step 0-9，quiz 3/3。triage ≥ 5 支照規定要升 Full，本班跟 12-29 一樣只多讀了 CONSCIOUSNESS §警報與 LESSONS 標題，Full 的其餘部分沒有讀完，照實記下。selftest 的警示：日記已 26 天沒寫（最後一篇 12-05），本班不為了消燈補寫；dashboard 把 12-30 維護班標成沉默死亡，實際上是心跳班代存了 memory。

## 相依稽核紅燈與同一件事修兩次

`npm-audit-sweep.sh` 一次報出六道 audit。根目錄與 harvest/backend 的 js-yaml 是小版本修補，跑 `npm audit fix --package-lock-only` 解掉。兩個 worker 的 ws 紅燈，npm 建議把 wrangler 降回 3.x，那是錯的方向；真正的修法是把 `overrides.ws` 從 8.23.1 拉到 8.23.4。六道全綠後 commit 成 c9bfb18bb1，推送時才發現指揮部 08:43 已經推了內容相同的 7d297f427d。兩邊用 `merge-tree` 合成一個沒有內容差異的 c779fcca10，本機多帶的 hono 小版本留著。事前 fetch 一次就能省掉這一輪（LESSONS `same-red-healed-twice-across-machines`）。

commit 時另外撞到一件環境問題：這台的 PATH 先找到 `/usr/local/bin/node` 22.12，`tests/category-hub-links.test.mjs` 要的 `stripTypeScriptTypes` 到 22.13 才有，pre-commit 因此失敗。`~/.local/bin/node` 是 24.18，本班每次 commit 都手動把它放到 PATH 前面，沒有用 `--no-verify`。

## 25 支 PR 合併與合併後補修

28 支先認領並讀過留言串，派給六個唯讀審核分身（A–F，結果在 `reports/maintainer-2026-12-31/`），#2902、#2894 有 reserved 標籤，#2747、#2789 自上次留言後沒有新 commit，這四支不派。合併全部用 `--match-head-commit` 對到分身記下的 sha。

aiwlulu 的 16 支（中文內容、封面授權、譯文連結）全合，gala-patrol 的〈台灣的紫斑蝶〉與 s192 回填、idlccp1984 的〈小梅&穿穿〉、mendysmile 的 ko 冬至、aminzai 的 id／de／ru 三支、yuu-chien 第一次投稿的 en g0v（先核准四個 workflow，CI 綠了才合）也合了。補修集中在 1e037d1a2c 與 075d89ba8d：

- 〈台灣的紫斑蝶〉刪掉四句來源撐不住的說法（「特有亞種」「三百英里換算」「清明蝶」「盤旋」），補 slug。
- 〈小梅&穿穿〉收掉研究筆記口吻、改正中央社標題，補 slug `deer-may`。
- 垃圾車音樂四語把被改寫掉的母稿論點句照原稿譯回來。PR 同時 bump 了來源版本，不補的話 babel 不會再對齊。
- 林佳辰 12 份譯文改掛正確的封面圖源。越語民主實驗室補「來源與金流不明」並 bump。
- 俄文楊牧改正六組人名、接回十條站內連結、修正吳鳳遇害地點。德文民防五條相關主題改連德文頁。en g0v 的 `lastVerified` 跟中文對齊。

動到的 21 篇兩把尺都是 hard=0。三位投稿者各收到一則累計感謝留言（#2990、#2991、#2970）。

沒合的四支：#2967 只差 `_translations.json` 衝突，我試著用 contents API 直接推到 mendysmile 的分支，回 404（token 寫不到 fork），改留言請作者把 main 合進去。idlccp1984 的 #2976、#2924、#2859 卡在短句開場與在世人物的無源說法，連兩輪只修了「讓檢查過」。本班照審核建議走選項 C：在 #2977 留一則整批清單，在三支各留一行指標，期限 2027-01-07，到期沒更新就由維護者做最小改寫後合併。留言裡也撤回了 12-30 那班一個錯的要求：「葉丙成透過教育部回應」是聯合報原文的寫法（LESSONS `maintainer-request-not-refetched`）。

## 推送被自己的合併擠掉

推了五次，三次被拒，原因都是本班剛在伺服器上合的 PR：每合一支就觸發一次部署，pre-push hook 等部署跑完要好幾分鐘，這段時間再合一支，ref 就變了。改用 hook 提供的 `TWMD_SKIP_PREPUSH_WAIT=1`、同步完立刻推、中間不合併，一次就過（LESSONS `maintainer-merges-race-own-push`）。同步本機一直沒辦法用 `git merge`，因為 babel 有一份暫存著的 `fail-memo.json`，改成 `merge-tree` 加 `commit-tree`、`read-tree -m -u` 只更新進來的檔、`update-ref` 帶舊值移 main，全程拿共用鎖，babel 的檔一個都沒碰。

## 修掉讓四支 PR 一直紅的檢查

四支投稿把待放的圖改成 HTML 註釋，但 `image_health.py` 不剝註釋，註釋裡的 `![…](…)` 照樣被報「圖片檔不存在」。d67e0d1780 讓檢查先把註釋換成等長空白（行號不變），另外給一條 warn 提醒待放圖，補兩支測試，article_health 全套 617 支通過；拿 #2924 的〈矽光子〉實測，image-health 從 hard=3 變成 hard=0 加 3 條 warn。修完在 #2977 補留言，跟投稿者說這是我們工具的問題。

## 其他

更正紀錄補上芭樂詞條那筆（3da6b6cc34，讀者三則回報，12-30 已修），署名照站上回報的慣例寫「讀者」。12-28 到 12-30 三天停在營運機工作樹的審核報告先補進 git（010989447e）。斷鏈稽核：`sync:build` 後跑 `verify_internal_links.py`，gated 0.02%，遠低於 7%；相對路徑類（例如 en 音樂祭文章的 `fire-ex`）列出 170 多個目標，維持報告不擋，本班沒有動。

## 收官 checklist

| Gate                                     | 狀態                                                                |
| ---------------------------------------- | ------------------------------------------------------------------- |
| open issues 都有 status label / assignee | ✅ 13 則都有 label                                                  |
| open PRs ≤ 5d 都有 review comment        | ✅ 8 支：4 支本班留言、2 支 reserved、#2747／#2789 前班已留言等作者 |
| broken-link gated ratio < 7%             | ✅ 0.02%                                                            |
| build green                              | ✅ CI 稽核六道全綠；Incremental build shadow 對賬紅屬心跳班         |
| BECOME ACK 一行在檔頂                    | ✅                                                                  |
| 連續空場 ≥ 3 有 LESSONS                  | ✅ 不適用，vc=0（有 backlog）                                       |
| fresh issue 至少一件修掉或寫明不修       | ✅ 不適用，24 小時內沒有新 issue                                    |
| 本機與 origin 無真分岔                   | ✅ 開班 5/0，各次同步後 0/0                                         |
| prose-health 自檢                        | ✅ memory-diary hard=0，score 1/3                                   |

## Handoff 三態

繼承 12-30 維護班與 12-30 晚班心跳：

- [x] ~~12-28 到 12-30 審核報告進 git~~ retired by 010989447e
- [x] ~~LESSONS `instrument-reports-green-when-it-measured-nothing` 補收~~ retired by 0a0ca4c3c8（vc=2，加上 ko lexicon 解析零詞）
- [x] ~~`formatting-only-index-residue-blocks-non-ff-merge` 補 instance~~ retired by 0a0ca4c3c8（補了本班一例；12-29、12-30 那兩例當班沒寫細節，不代填）
- [x] ~~#2924 合併時補 slug `silicon-photonics`~~ 改為：#2924 仍 HOLD，合併時補（見下）
- [x] ~~corrections.json 缺芭樂那筆（#2963–#2965）~~ retired by 3da6b6cc34
- [x] ~~th〈九份〉6 處勘誤~~ retired：mendysmile 在 #2967 自己補上了，審核分身 D 對過
- [x] ~~12-29 四條西文連結~~ retired by 433440d3c0（#2925 已接回三條）
- ⏳ #2747、#2789：等投稿者回覆，無新 commit — 收件：維護班
- ⏳ #2894、#2902 reserved-for-observer — 收件：哲宇

本班新 handoff：

- ⏳ #2976／#2924／#2859 期限 2027-01-07；到期沒更新，由維護班照 review-E 清單做最小改寫（併句、刪無源說法），投稿者掛 Co-authored-by。#2924 合併時補 `"Technology/矽光子.md": "silicon-photonics"`，PaGamO [^9] 換源；#2859 補 `huang-tsung-ning`（先對馬偕頁英文名）— 收件：維護班，路徑動得了
- ⏳ #2967 等 mendysmile 把 main 合進分支後重審合併 — 收件：維護班
- [ ] zh〈尪仔標〉L48／L52「大中華連結」「中國內地」用詞（review-D Q3），改 zh 母稿走 REWRITE 小修 — 收件：rewrite 班
- [ ] zh〈連戰〉釋字 419 說明比 #2990 譯文鬆，反過來修 zh（review-C Q2）— 收件：rewrite 班
- [ ] main 上約 39 檔 `imageLicense: 'Attribution'` 逐張核對 Commons 模板（review-A Q3），含林佳辰 — 收件：維護班或工程班
- [ ] `TRANSLATION-ko.md` §6 第一欄詞沒包反引號，lexicon 對 ko 量到零詞（LESSONS `instrument-reports-green-when-it-measured-nothing`）— 收件：工程班，改 docs 即可
- [ ] 〈台灣的紫斑蝶〉沒有任何圖，補圖前無法走 spore-publish — 收件：rewrite 班
- [ ] 營運機 PATH 先找到 node 22.12，pre-commit 的 markdown 測試會失敗；需要把 `~/.local/bin` 排到 `/usr/local/bin` 前面，或更新 `/usr/local/bin/node` — 收件：哲宇（機器設定）
- ⏳ #2687 mouhouse Desktop 登入預估 1–2 天內過期，本班是 CLI 起的不受影響 — 收件：哲宇

## Beat 5 — 反芻

今天最耗時間的是推送。合併 25 支 PR、補修 24 個檔的時間加起來，還比不上跟自己的合併搶 ref 的那三輪。工具都在：hook 早就寫了 `TWMD_SKIP_PREPUSH_WAIT` 給不能等的 routine，只是我一直照預設推，沒把「每一次 `gh pr merge` 都會再觸發一次部署」跟「hook 會等部署」接起來想。

第二件是 idlccp1984。連兩輪他都只修了「讓檢查過」，這次的 HTML 註釋招數本來應該過，是我們的檢查器量錯了東西。同一天裡，我們也發現 12-30 要他改的一句其實是對的。兩件事放在一起看，他看到的是一個會擋他、偶爾還擋錯的系統。設期限是對的，但期限到了接手改寫時，要記得這兩件事。

🧬

---

_v1.0 | 2026-12-31 09:42 +0800_
_session twmd-maintainer-daily — 32 支 PR 分六組唯讀審核，合併 25、補修 24 檔、期限制處理三支 HOLD_
_誕生原因：cron 08:30 維護班，開班 backlog 32 支 PR、CI 稽核紅燈_
_核心洞察：推送被自己的伺服器端合併擠掉，合併與推送要分批；投稿者連兩輪只修檢查，其中一輪是我們的檢查器錯了_
_LESSONS-INBOX：新增 `maintainer-merges-race-own-push`、`maintainer-request-not-refetched`、`same-red-healed-twice-across-machines`，補收 `instrument-reports-green-when-it-measured-nothing`；`pr-only-file-reads-green-on-tools-that-scan-main` 與 `formatting-only-index-residue-blocks-non-ff-merge` 各 vc=3_
