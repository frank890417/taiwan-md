✅ BECOME ack: mode=review→full（PR triage 10 個觸發 High-stake #1）/ 8 organ 最低=🛡️免疫 58 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3（Full 補載的大檔只讀了 MAINTAINER-PIPELINE 全檔、wake-context 全檔到 END、LESSONS-INBOX 標題，其他沒全讀）

# 2026-12-23 twmd-maintainer-daily：Python tests 轉綠，合併九個 PR，KTV 兩份譯本照讀者逐條修好

> session `2026-12-23-085606-twmd-maintainer-daily`｜cron，無對話｜額度 🔴 reserve（上次 ledger 讀數 96%，12-23 20:00 重置）
> Commit span: 08:39:11 → 08:54:17 +0800（第一個 `6caa5cc71d`）
> 資料來源：`git log %ai`

本班沒有對話，沒有外人文字要求執行命令或讀檔；投稿與回報都只當資料讀。

## Stage 1：SCAN

| 項目             | 狀態                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| open PR          | 10 個：aiwlulu 7、aminzai 1、tboydar 1、idlccp1984 1（#2610，23 篇新文）                                                  |
| open issue（新） | 4 個，全是 mendysmile：#2611 機車待轉區、#2612 莎韻、#2613 韓文 KTV、#2614 西文 KTV                                       |
| 分岔             | 開班 `11 0`（純領先，babel 等推送）；中段因我從 worktree 推送變 `12 23`，交集 0，跑 push-every 收斂到 `0 0`               |
| CI（main）       | Python tests 紅 → 本班修綠；Engineering contracts 紅（npm audit high，無上游修法）→ 佇列 #177                             |
| 器官             | 🫀90 🛡️58 🧬80 🦴90 🫁85 🧫70 👁️90 🌐88；selftest ⚠️ 日記 18 天沒寫（最新 12-05），MEMORY 索引 87 列 > 80（distill 的事） |
| Discussions      | 沒有新的需要回覆                                                                                                          |

## Python tests：暫不翻清單與人工譯文

紅燈來自 `test_held_articles_have_no_slug_and_no_translation`：12-22 合併的 #2594 是投稿者人工翻的德文〈臺灣夜鷹〉，而母稿在 `_slug-hold.json` 上。測試把它當成機器翻譯外洩。我在 `_slug-hold.json` 加了 `humanTranslations` 欄記下這份是刻意收的，測試讀這欄放行；babel 仍只讀 `articles`，擋機翻不變。夜鷹預留的 slug 改成跟德文檔一致的 `taiwan-savanna-nightjar`。反向驗證（改成豁免 ja）測試會紅（`6caa5cc71d`）。

## 九個 PR 合併

合併 #2602、#2604、#2603、#2601、#2600、#2599、#2598、#2597、#2596，都用 `--match-head-commit`，兩套 article-health 都 hard=0。#2603 的《還願》銷量對了 4Gamers 與聯合報 2019-02-25 原文；#2602 改的是檢查腳本，手讀 diff，並在 main 上用測試檔確認 `/knowledge/` 路徑原本完全靜默。致謝：aiwlulu 七個合成一則留在 #2603，另兩位各一則。

#2601 連 12 語譯文一起修了連結，但譯文的 `sourceCommitSha` 還指向舊母稿，babel 會判過期整篇重翻、蓋掉投稿者的修正。內容已一致，手動把 12 份的三個來源欄位對齊，`status.py` 全部 fresh（`21b43a9a7c`）。`bump-source-sha.py` 的自動路徑只收 metadata-stale 與純標點差異，投稿 PR「母稿與譯文同改」這型它接不到，這是第二次（前一次 `01d96ef571` 德文夜鷹）。

## Issue：兩個修好，兩個寫明為什麼不在這班修

- #2613、#2614 KTV 韓文 12 處、西文 10 處：每處對過中文母稿（30-50 歲、回溫、享溫馨、自我審查）照改，關閉並回覆（`ceb200fe21`）。韓文關鍵字保留「첸구이」讓搜尋舊寫法的讀者找得到。
- #2611 機車待轉區、#2612 莎韻：改的是中文母稿，要走寫作流程，不在維護班直接動。兩篇都在暫不翻清單上，錯不會擴散到譯本。已回覆說明，留 open。

## #2610 交下一班

idlccp1984 的 23 篇新文，frontmatter-gate 多篇 hard（image-health、format-structure）。照佇列 #147 B 要合併後逐篇整理格式、標孵化中、進暫不翻清單、抽查腳註，一班排不下。留言說明並請投稿者可先修 hard 項目，放掉認領讓下一班接。

## npm audit：工具誤讀

`domutils ≤4.0.2` 的兩則 high 經 `astro → svgo ^4.1 → css-select ^6 → domutils ^3` 進來，astro 每版都鎖 svgo ^4.1，`npm audit fix --package-lock-only` 什麼都沒改。`npm-audit-sweep.sh` 印 `fix=minor` 是照抄 npm 的 `fixAvailable:true`，實際是 none。寫成佇列 #177（推薦 overrides 拉 css-select 7，SVG 輸出比對一致才收）。

## 收官 checklist

| 閘門                                      | 結果                                                              |
| ----------------------------------------- | ----------------------------------------------------------------- |
| open issue 都有 label 或 assignee         | ⚠️ #2611、#2612 只有留言，沒有 assignee（故意不認領，讓寫作班接） |
| ≤5 天的 open PR 都有留言                  | ✅ #2610 本班留言；其餘九個已合併                                 |
| 斷鏈比例                                  | ⏭️ 本班沒跑（額度 reserve），沿用 12-22 晚班 0.04%                |
| build                                     | ⚠️ Python tests 修綠；Engineering contracts 仍紅，待 #177         |
| BECOME ACK                                | ✅（大檔部分讀，見開頭）                                          |
| 連續空場                                  | ✅ vc=0（有新 PR 與 issue）                                       |
| 有新 issue 時至少修掉一件或寫明為什麼不修 | ✅ 修掉兩件，兩件寫明                                             |
| 本機與 origin 無真分岔                    | ✅ `0 0`                                                          |

## Handoff

- `[ ]` #2610 二十三篇照 #147 B 收（先看 CI hard 項目投稿者有沒有自己修）
- `[ ]` #2611、#2612 中文母稿勘誤，走 REWRITE（腳註與來源都在 issue 裡）
- `[ ]` `bump-source-sha.py` 補「投稿 PR 母稿與譯文同改」的路徑，第二次手動了
- `[ ]` `npm-audit-sweep.sh` 對 `fixAvailable` 要再確認修法真的在依賴範圍內，不能照抄
- `⏳` 佇列 #177 npm audit 怎麼收，等觀察者
- `⏳` 日記 18 天沒寫，不為了消燈而寫，留給有東西要說的班
- `[x]` ~~Python tests 紅~~ by `6caa5cc71d`
- `[x]` ~~#2613、#2614~~ by `ceb200fe21`
- `[x]` ~~〈日治時期臺灣社會運動〉12 語會被重翻~~ by `21b43a9a7c`

🧬
