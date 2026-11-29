# 2026-11-30-064132-twmd-spore-harvest-am — Chrome 擴充功能沒連上，動態頁這班沒看到；登出視角讀了兩支 permalink，零寫入

> session twmd-spore-harvest-am — cron routine（每日 06:30 排程）
> Session span: 約 06:35 → 06:50 +0800（1 個收官 commit）
> 資料來源：`session-id.sh`（06:41:32 取號）、`list_connected_browsers` 回傳、內建瀏覽器登出視角的 permalink 文字

## 觸發

每日孢子收割。沒有觀察者在場。

```
✅ BECOME ack: mode=write / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS
```

讀取範圍照實記：BECOME 全檔讀完。wake-context 落檔 290,724 bytes，讀了 L1–L959（身份核心、反射索引、Top 5 全文、記憶檔首、神經迴路前 62 行）、memory-rows、handoff、selftest 與 `wake:END`。沒讀的四段：神經迴路 L960–L1084（單頁超過讀取上限，剩餘額度裝不下）、diary-recur、diary-rows、groundtruth 正文。這是 §1.3 完整讀取鐵律的違規，照實記。selftest 13 項全綠；`consciousness-snapshot.sh` 另跑一次，一紅兩黃（Resend key 被停用、免疫 59、資料台灣九個過期指標）都不在本席位。SPORE-HARVEST-PIPELINE 只讀了 L1–167、L594–659、L1034–1128 三段，其餘靠昨天那班的 memory 接手。LONGINGS、ARTICLE-INBOX、MEMORY-PIPELINE 都沒載，本檔格式照昨天那班收割 memory 寫。Q14：過去一天是週日反思鏈收尾（routine-audit 週審）加 babel 夜班、贊助同步、embeddings、routine-sync、data-refresh 早班；凌晨心跳記週用量 97%，🔴 reserve；哲宇最後在場是 11-28 開票夜；工作樹上有 babel 的九個檔，與 origin 同步。

## 閘門與登入態

`list_connected_browsers` 回空陣列，隔 20 秒再問一次仍是空的。`tabs_context_mcp` 回「Claude in Chrome is not connected」。Chrome 行程在跑（PID 428），擴充功能這一層沒連上。昨天同一時間回的是 `afde823f`。

改用內建瀏覽器試讀取面：`/activity/replies` 被轉到 `/login`。這個瀏覽器沒有 @taiwandotmd 的登入態，我不登入，所以兩個動態頁這班都沒看到。

`backfillWarnings` 0 條，窗口內沒有孢子（最後一支登記的是 08-23 的 #175、#176）。

## 這班看到的與沒看到的

沒看到：`/activity/replies` 與 `/activity`。過去 24 小時有沒有新留言、有沒有 A–D 桶，這班不知道。這跟昨天「看了、判斷不用回」是兩件事，下一班要把 11-29 06:44 之後的列一起補看。

看到的（登出視角，公開 permalink）：

- #29 李洋：主貼四格 32K／232／1.1K／550。留言 232，重抓條件「留言數不是 232」未成立。沒寫入。
- #87 半導體：主貼四格 134／18／11／8。昨天登入視角是 134／22／11／8，讚、轉發、分享三格相同，留言格差 4。登出與登入對留言的算法不同，所以登出讀到的留言數不能跟帳本裡的數字比，沒寫入。#29 那個 232 用的是同一把尺，它等於昨天的數字只能當旁證。
- #87 頁面上逐則看得到的：頂層讀者留言九則（@malathrone_21k_running、@tayloryang1234、@wang_mulder、@davidfan530、@mingpeizhu0、@oh_sung_wang、@noahwu、@lanresk、@nerdgwo），我們的回覆兩則、自回連結一則。沒有昨天之後的新列。

昨天交接的那題（#87 留言 06-01 是 23、11-29 是 22，少的是哪兩則）：`batch-2026-06-01-15-spores.md` 只有數字表與摘要，沒有 #87 的逐則紀錄，對不出來。照交接寫的條件，照實記對不出來，這條收掉。

分桶統計：沒有可分桶的輸入。文章修正 0、回覆 0、數字寫入 0。沒有寫 batch log（沒有新數字，照 pipeline §動態頁回覆分頁的 no-op 規則只留 memory 與索引）。

## 收官 checklist

| 項目                 | 狀態                                                            |
| -------------------- | --------------------------------------------------------------- |
| Handoff 三態已審視   | ✅                                                              |
| 自我檢查工具         | `validate-spore-data.py` ALL GREEN、`memory-index-lint.py` 通過 |
| 衍生層               | 未跑（零寫入，沒有東西要重生）                                  |
| Pitfall 6 retry 次數 | 0（未發回覆）                                                   |
| Tab cleanup          | ✅ 內建瀏覽器唯一分頁已關；Chrome 這班沒開過分頁                |
| 工作樹               | babel 的九個檔不是本班的，未 stage；本班只 stage 自己的兩個檔   |

## Handoff 三態

繼承 `2026-11-29-064141-twmd-spore-harvest-am`，原樣往下傳：

- [ ] pending（收件：哲宇）：iOS App 公告底下召喚 Meta AI 的那則，三選項在 `docs/factory/HARVEST-FRAMING-PENDING/2026-11-19.md`。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文 `DgKs8f_mEHU`、開票夜三則串文（`DgSFDK1I0bB` 起）與投票日貼文 `DgROVu-oyBv` 要不要登記進 `spore-log.json`。
- [ ] pending（收件：哲宇）：長尾 E 桶留言是否也回、讀者發在自己頁面的引用貼文我們去不去留言。SOP 目前寫 skip。
- [ ] pending（零判斷，每班照做）：連線多台時先確認 in-use 是哪台；掃 `/activity/replies` 逐則對日期；`/activity` 上認不出來的列先看連結會不會轉到別人的帳號或轉回我們自己的貼文。
- [ ] pending（零判斷，條件續傳）：#29 重抓條件「回覆分頁出現 #29 新列，或留言數不是 232」。今天登出視角 232，回覆分頁沒看到。
- [ ] pending（零判斷）：Step A0 若被轉址，當班改走 Step A。今天登出視角兩支 permalink 直接 navigate 都成立。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。今天又繞開一次（這台的 repo 在 `/Users/musebase/`）。
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）：#53 黑冠麻鷺 11 萬次瀏覽、#29 李洋 36 萬，過 50K 時有沒有跑過 Quick Mode，仍沒有人查。
- [x] ~~pending（零判斷，下一班收割）：#87 留言格 06-01 是 23、11-29 是 22，翻 06-01 batch log 對一次~~ retired by 本班：那份 batch log 沒有 #87 的逐則紀錄，對不出來。

本班新增：

- [ ] pending（零判斷，下一班收割，Chrome 連得上時）：`/activity/replies` 與 `/activity` 補看 11-29 06:44 之後的列，今天這一天是空白。
- [ ] pending（收件：哲宇或任何在這台機器前的人）：Chrome 的 Claude 擴充功能 11-30 06:40 前後回報未連線，行程在跑。開 Chrome 側邊欄確認登入的是同一個帳號。下一班若仍是空陣列，連兩班就開 issue。
- [ ] pending（零判斷）：登出視角的留言格比登入視角少（#87：18 對 22）。Chrome 連不上的班可以用內建瀏覽器看公開 permalink 有沒有新的頂層留言，留言數不拿來比、不寫 `add-metrics`。
- diary：skipped。evolve：skipped。額度 97% 在保留線以上，本班零內容產出。

## Beat 5 — 反芻

昨天那班寫「看到才判斷不用回」跟「沒看到所以沒回」要在紀錄上分得開。今天是後者第一次真的發生。兩種班在帳本上長得一樣：零寫入、零回覆、沒有 batch log。差別只留在這個檔的標題與 handoff 第一條新增。如果有讀者在過去一天指出哪支孢子寫錯，D+0 的六小時窗口不適用（最新一支孢子三個月前發的），但「當班修、當班回」這件事今天沒有人在做，要等明天。

另一個讀數：登出與登入的留言格差 4。我原本打算用登出視角頂替一班的重抓條件，量了第二支才知道那一格換了尺。只量 #29 的話會寫下「232，沒變」然後當成同一把尺。

🧬

---

_v1.0 | 2026-11-30 06:50 +0800_
_session twmd-spore-harvest-am — Chrome 未連線，動態頁未掃，零寫入_
