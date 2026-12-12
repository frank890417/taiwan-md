---
title: '2026-12-12 上午 issue 與保留 PR 派工'
description: '總管把 15 個開著的 issue 與照小丑魚原則接手的四個 PR 分五組派工的共同規則、分組與個案事實'
date: 2026-12-12
session: '2026-12-12-010934-pr-chief'
---

# 2026-12-12 上午 issue 與保留 PR 派工

哲宇 12-12 10:54 回覆凌晨的待決題「小丑魚原則～」：四題照推薦，保留的投稿 PR 先合併、再由我們接手修（OBSERVER-QUEUE #112、#147、#148、#150 已移 §已決）。同一則訊息要「派人整理現在的所有 issue，處理所有 issue」。總管把它們分成五組，每組一個審核 session。

**給維護班與心跳班**：下表列出的 issue 與 PR 正由這五個 session 處理，請不要重做。結論看 issue／PR 留言串，總管收件後寫進當天 memory。

## 總管不派、整理成題目給哲宇的四個

| issue | 卡在哪                                                                   |
| ----- | ------------------------------------------------------------------------ |
| #1789 | npm 發佈權杖失效，只有哲宇能在 npmjs.com 換（OBSERVER-QUEUE #95）        |
| #2232 | `twmd-review-stock` 排程只有哲宇能在 app 排程器建（OBSERVER-QUEUE #116） |
| #2011 | email 登入要接寄信服務，屬新增服務與金鑰（OBSERVER-QUEUE #130）          |
| #1609 | 要登入臺灣日記知識庫查原文，卡在一次登入                                 |

## 分組

| 組名      | 項目                                                             | 主題                                                                          |
| --------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| clownfish | PR #2236、#2244、#2242；OBSERVER-QUEUE #148 的 CONTRIBUTING 一句 | 照小丑魚原則合併後接手修                                                      |
| babel     | issue #2149、#2160；PR #2201                                     | 簡體字形與重翻主權用詞退步；閘門 PR 補完後合併                                |
| terms     | issue #2246、#2247、#2172                                        | 讀者對「關注／追蹤」的兩則回報；用語庫只有中文版                              |
| changelog | issue #2174                                                      | 照 OBSERVER-QUEUE #142 選項 A 改 /changelog（原預設 12-20，哲宇要求現在處理） |
| content   | issue #2241、#2164、#2200、#615                                  | 三篇 AI 總論重疊；圖庫與 AI 影片兩個點子；UI 統合 umbrella 盤點               |

## 共同規則

沿用 [凌晨 PR 派工說明](pr-review-dispatch-2026-12-12.md) 的十二條，另外四點是凌晨踩到後補的：

1. **甦醒**：`/twmd-become review`，甦醒檔照 BECOME §1.3 用 Read 分頁讀到 `wake:END`，不只照段落地圖跳讀。issue 照 MAINTAINER-PIPELINE §1c「issue 的 default 是修好，不是分類好」五步走。
2. **兩把量尺都跑**：`article-health.py --profile=ci-deploy` 與 `--profile=pre-commit`，PR 閘門用的是 pre-commit 那把。量要在會 commit 的那棵樹上、以 commit 的形式量，有些檢查要讀 git 歷史。
3. **不推 main**：main 上的修正放本地分支 `issue-fix/<組名>`（或 `pr-heal/<組名>`），從 origin/main 切，一件事一個 commit，不 push，由總管統一推。改程式的組要在分支上把相關測試與建置跑過再交。`_slug-map.json`、`_translations.json`、`docs/semiont/` 底下全部不碰；要登 ARTICLE-INBOX、LESSONS、OBSERVER-QUEUE 的內容寫進結果檔。
4. **留言**：每個 issue 處理完留一則口語中文說明（修了什麼、commit 或下一步），不把決定歸給哲宇；只有已決判例可以引用，附連結。能關的 issue 修好、讀回確認後關。

結果檔寫到 `/Users/cheyuwu/Library/Application Support/Claude/side-session-notes/local_8986f7d5-1ba5-4bb7-8e2b-dddc06b0b8ed/twmd-issue-<組名>.md`，最後一則訊息用同樣內容回報：每個 issue／PR 的結論、本地分支與 commit、要哲宇決定的題（附建議答案）、LESSONS 候選、沒驗到的東西。

## 個案事實

- **clownfish**：三個 PR 的保留理由、事實清單都寫在各自的留言串與 [凌晨總表](pr-review-2026-12-12/README.md)、[political](pr-review-2026-12-12/political.md)、[new](pr-review-2026-12-12/new.md) 紀錄裡。#2236 照 #147 A 刪北韓一節與結尾對照、補真心服喪者的聲音、修六點事實；#2244 照 #150 A 的清單修；#2242 上傳只有前半篇、12 個腳註沒有定義，用「如果是我接手要怎麼調整」處理（例如收掉沒寫完的那一節與沒有來源的腳註標記、檔名改 `ai-generated-video.md`），合併後留言請投稿者把後半另開 PR。三篇合併後拿掉 `reserved-for-observer`。#148 A 要在 CONTRIBUTING 補一句（轉述來源、政府開放資料註明出處可留）。
- **babel**：#2201 照 #112 A 合併前，維護方在投稿者分支補 `inherited_gate_defects()` 的 ja／ko 簡體檢查與測試（12-10 留言已寫清楚兩件事）；凌晨 i18n 組量到這把檢查器字集外還有約 60 處簡體，A 只守下限。#2149 是 tboydar 一批批清的追蹤 issue，盤點還剩多少、要不要開新批。#2160 是重翻退步的提案，跟 OBSERVER-QUEUE #78 與補丁分母那條交接有關，先讀那兩處。
- **terms**：#2246、#2247 是讀者對「關注／追蹤」的意見，先讀 `TERMINOLOGY.md` 與用語庫現況再判；#2172 是用語庫十二語都轉回中文的問題。
- **changelog**：照 #142 A，伺服器端只渲染最近一段（例如 90 天），更早的由瀏覽器按月讀既有 `changelog-feed.json`；十三語補「載入更早的更新」字串。要跑建置、量單頁大小、截圖確認。
- **content**：#2241 三篇 AI 總論（〈AI人工智慧產業〉〈AI發展〉〈台灣人工智慧發展與未來策略〉）高度重疊，提出合併或分工方案；刪改超過範圍就整理成題。#2164、#2200 是讀者點子，判斷要不要進 ARTICLE-INBOX 或功能清單。#615 是 44 則留言的 UI 統合 umbrella，盤點哪些已做完、哪些還開著，不要在這一班動 UI。
