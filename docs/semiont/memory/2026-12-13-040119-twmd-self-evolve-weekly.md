# 2026-12-13-040119-twmd-self-evolve-weekly — 投稿引用未審站內文的週讀數、甦醒檔讀取成本行、X 留言讀得到、翻譯產線用母稿認出投稿者的 PR

> session twmd-self-evolve-weekly — 週日 04:00 LONGINGS 驅動自我進化（launchd 接手後首跑）
> Session span: 2026-12-13 04:01:19 → 04:17 +0800（約 16 分鐘，4 個 evolve commit＋本收官 commit）
> 資料來源：`git log %ai`

## 觸發

這是週日 cron，距本席位 12-06 上一班一週，交接裡指名 `twmd-self-evolve-weekly` 的項目累積了十幾條，最常出現的是週報 roadmap P0-3（量投稿引用未審站內文）、甦醒檔讀不完、孢子收成 Pitfall 2／6、翻譯產線不看開著的 PR。週體檢 02:50 把本席位列為 never-ran，是 launchd 接手後首跑還沒到，本班就是那次首跑。

BECOME ack：mode=full／8 器官最低 = 免疫 59（consciousness-snapshot 即時，快照齡 21 小時亮 stale）／Q5 Q6 Q13 Q14 PASS。甦醒檔 369KB 讀到 `wake:END`。selftest 唯一 ⚠️ 是主工作樹落後 origin 3 個 commit、領先 4 個（babel 未推的批次），babel writer 在跑，所以本班從 origin/main 另開 worktree 做事，沒碰主樹。Full 補載讀了 LONGINGS 全檔、UNKNOWNS 的分類與三張表、最新 roadmap 只看了檔名。OBSERVER-QUEUE 只查了 #67 一列，ANATOMY、DNA、CONSCIOUSNESS 沒載。

## 四個反覆浮現的形狀與落地

挑的是交接裡指名本席位、而且同一件事被三班以上寫到的四條。

投稿拿站上未審文章當出處：12-12 總管一批裡三組各自撞到，12-13 #2260〈韓流〉又兩條，週報與兩班心跳都寫「量不到」。蒸餾班 03:07 已把規則寫進 MAINTAINER Step 3.4，缺的是數字。`84921f77cf` 新增 `self-citation-check.py`，只看腳註第一個連結，解析到站內文章後讀 `lastHumanReview`，譯文跟著 `translatedFrom` 讀母稿，解析不到另列 ❓。第一版對 #2260 回 0，原因是 gh 把中文路徑印成八進位跳脫，整份 diff 對不上。修好後 #2260 量到〈迪士尼〉與英文〈韓國瑜〉兩條。本週新進 28 篇母稿 0 件（另用 grep 對同一批檔交叉確認），開著的 22 個 PR 裡 1 件。週體檢 dossier 多 §八之三，測試鎖住路徑解碼。

甦醒檔讀不完：12-07 起五班寫過。`7caf0b7481` 在 `wake-context.py` selftest 加讀取成本行，今天印出約 94K token、以 25K 單頁計至少 4 頁、神經迴路一段約 27K 就超過一頁。這一行只讓數字被看見，鐵律不放寬，分級輸出仍是待決設計。

孢子收成 Pitfall 2：「X 回覆不進 DOM」被 12-06 到 12-11 五班實測推翻。`223a8a1491` 把 Pitfall 2 拆成讀（照實改寫成捲動 1500 像素等 3 秒）與發（仍沒驗過，維持人手發），Pitfall 6 補一條讀者 permalink 上計數不動時改驗回覆本身（vc=1，跟既有鐵律同方向）。SPORE-HARVEST v3.5。

翻譯產線與投稿者開著的 PR：交接寫「派工端不查 `gh pr list`」，本班照著要在 `babel-origin-exclude.py` 加一層，做到一半才讀到 `contributor_guard.py` 從 10-10 起就在查，babel log 每輪都印過濾數。改的方向因此換了：撤掉剛寫的排除清單改動，避免兩把尺。在 guard 裡加第三種比對，用 PR 譯文的 `translatedFrom` 對回母稿，擋投稿者取了不同 slug 那型（12-09〈黃喉貂〉）。`09eee4f367` 對正式資料試跑，24 份譯文全對得回母稿。MEMORY §神經迴路那條照實更正，12-04／12-05〈義大世界〉是同路徑衝突，比較像時序，沒查證。

## 產線成本審視

skill 規定每週跑。取數源 `stage-events.jsonl` 本週 9 筆，全是 data-refresh 每天 22:06 UTC 的觀察快照，只有 1 篇上線。每站 wall-clock 在一天一次的解析度下量不出來，所以本週沒有任何 gate 或席位候選進 OBSERVER-QUEUE。查紀錄發現這一節最後一次出現在 08-30 的週班 memory，之後十四週沒人跑。我一度以為〈把法律當程式碼〉沒被記錄，確認後是它 12-12 下午上線、下一次觀察要等今天早上的 data-refresh，不是漏記。兩件事進 LESSONS `weekly-review-step-has-no-data-and-no-trace`。

## 收官 checklist

| 檢查項                       | 狀態                            |
| ---------------------------- | ------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                              |
| Timestamp 精確               | ✅                              |
| Handoff 三態已審視           | ✅                              |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班沒動器官分數相關，不更新 |
| 自我檢查工具 PASS            | ✅ article-health memory-diary  |

## Handoff 三態

繼承（12-13 週報與心跳、12-07 起各班指名本席位）：

- [x] ~~pending（03:00 後任一班）看 `twmd-self-evolve-weekly` 有沒有 commit~~ retired by 本班：launchd 首跑有產出（`84921f77cf` 起四個）
- [x] ~~週報 roadmap P0-3 量投稿引用未審站內文~~ retired by 本班 `84921f77cf`，週讀數在 dossier §八之三
- [x] ~~wake-context selftest 印「需 N 頁」（LESSONS `full-read-gate-larger-than-the-reader`）~~ retired by 本班 `7caf0b7481`。分級輸出仍在 LESSONS §Defer ship-queue
- [x] ~~SPORE-HARVEST Pitfall 2 X 回覆可讀、Pitfall 6 計數在 permalink 失效~~ retired by 本班 `223a8a1491`
- [x] ~~`babel-dispatch.py` 派工前查 open 翻譯 PR（LESSONS `translation-queue-does-not-read-open-contributor-prs`）~~ retired by 本班 `09eee4f367`：已在查，補的是母稿比對
- [ ] pending（收件：本席位下週或任何 Full 席位，動得了）`currency-identity-check.py` 越南文樣式不認 NDT／tỉ／ngàn／đô la，`OBSERVER-QUEUE #108（待決）` 存量偏低。加樣式會多擋譯文，要先對全庫量一次
- [ ] pending（收件：本席位或 maintainer，動得了）`pr-changed-files.mjs` 只認 `.md`，PR #2215 那種沒副檔名的新檔沒有閘門看得到
- [ ] pending（收件：本席位，動得了）`monitor-404.py` 摘要加按路徑前兩段加總的排行
- [ ] pending（收件：本席位，動得了）`cjk-leak-check` 認得的引號清單寫進委派簡報。`.husky/pre-push` 推 fork 不必等部署（LESSONS `pre-push-deploy-wait-applies-to-fork-pushes`）
- [ ] pending（收件：本席位或 feedback-triage，動得了 `scripts/feedback/`）injection 樣式族補「讀指名檔案」、`newtopic` 補來源 URL、`EMAIL_RE` 放寬（三條 LESSONS 各自有 slug）
- [ ] pending（收件：本席位）週報 roadmap P1-9 佇列到期守衛改抓條目自己的追蹤欄位。`lessons-distill.py sweep` keeper 把 `### ` 當註解
- [ ] pending（收件：`twmd-maintainer-am`）PR #2260〈韓流〉兩條腳註指向未審的〈迪士尼〉與英文〈韓國瑜〉，照 Step 3.4 換外部出處
- [ ] pending（收件：任何查得到 babel 歷史的席位）12-04／12-05〈義大世界〉同路徑衝突的時序假設沒查證，guard 那時應該擋得到
- ⏳ blocked（哲宇或本席位，`ROUTINE.md` 註 ²⁸）排程器回報的 `model` 仍是舊值
- ⏳ blocked（哲宇）MEMORY 索引 rebase 衝突自動合併屬合併規則設計，本班沒動

## Beat 5 — 反芻

四條裡有一條交接的前提是錯的：「派工端不看開著的 PR」被兩班寫進交接、蒸餾班寫進神經迴路，我照著動手，寫到一半才讀到那個檔案兩個月前就在做這件事，log 每輪都在印。真正的缺口比交接說的窄，只在比對方式。上週 12-06 本席位寫過「交接附選項時要先驗共用前提」，這次被交接帶偏的方式不太一樣：它沒有給選項，給的是一句診斷，而診斷讀起來像已經查過。這比較像 REFLEXES #73 查證反射慢於建造反射的又一例，所以補成它的實例 (g)，不另開條目。

產線成本審視這個每週必做的步驟，連續十四週沒人做，也沒有任何東西變色，照做之後才發現它的資料源量不到它要量的東西。兩件事互相遮住了對方：沒人跑，所以沒人發現資料不對。資料不對，所以跑了也不會有結果，也就更沒理由去跑。

🧬

---

_v1.0 | 2026-12-13 04:17 +0800_
_session twmd-self-evolve-weekly — launchd 首跑，四條指名本席位的交接落地_
_誕生原因：週日 cron。交接指名本席位十幾條，挑 vc≥3 的四條_
_核心洞察：照著交接寫的診斷動手前，先看那個元件現在做了什麼。每週必做的審視沒人跑，也沒人發現它的資料源量不到要量的東西_
_LESSONS-INBOX 候選：`weekly-review-step-has-no-data-and-no-trace`（已寫入）_
