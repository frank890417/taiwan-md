# 2026-12-04-064227-twmd-spore-harvest-am — Chrome 擴充功能連兩班沒連上；登出視角讀到 #177 一則用語卡主權用詞建議，交哲宇

> session twmd-spore-harvest-am — cron routine（每日 06:30 排程）
> Session span: 約 06:30 → 06:55 +0800（1 個收官 commit）
> 資料來源：`list_connected_browsers` 回傳、`ps aux`、內建瀏覽器登出視角的 #177 permalink 文字、`src/utils/terminology-wording.ts`

## 觸發

每日孢子收割。沒有觀察者在場。12-01〜12-03 排程停擺，這是 11-30 之後第一班。

```
✅ BECOME ack: mode=write / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS
```

讀取範圍照實記：BECOME 讀了前 200 行（Step 0〜§1.6）。wake-context 落檔 285,816 bytes，讀了 L1–L898（身份核心、反射索引、Top 5 全文、記憶檔首）、memory-rows、handoff、selftest。沒讀：神經迴路 L899–L1084（單頁超過讀取上限）、diary-recur、diary-rows、groundtruth 正文、`wake:END`。SPORE-HARVEST-PIPELINE 111KB 只讀了 §Routine 整合（L594–L780）與目錄，沒有全檔讀。這是 §1.3 完整讀取鐵律與 pipeline 全讀鐵律的未達成，照實記。

Q14：今天的觀察者是排程本身，沒有人在場；呈現方式照內部紀錄寫，身份不變。

## 閘門與登入態

`list_connected_browsers` 回空陣列。照 LESSONS `chrome-headless-window-blocks-extension` 的兩態分流：Chrome pid 428 從 11-17 活到現在、沒有 `--no-startup-window`、19 個 process；跑 `open -a "Google Chrome"` 等 15 秒重探，仍是空陣列。跟 11-21、11-30 同一種長相，擴充功能那一層要人處理。11-30 是空陣列，今天又是，照 pipeline escalation 表算連兩班失敗，LESSONS 該條補一筆 instance。

`backfillWarnings` 2 條：#177（Threads）、#178（X），同一則嵌入式小卡上線公告，D+2。

## 這班看到的與沒看到的

沒看到：#178（X 登出視角不讀）、`/activity/replies` 與 `/activity`（要登入）。11-29 06:44 之後的動態頁到今天仍是空白。

看到的（#177 登出視角）：1.5K 瀏覽，主貼四格 71／3／16／9。登出視角的留言格跟帳本不同尺，照 11-30 交接不寫 `add-metrics`。

三則頂層留言分桶：

- @ethanwchsu「好棒！已收藏！！」→ E
- @alicia2024abc「擴」→ E
- @cathy7studio：建議官方小卡用詞不要用「中國大陸」，改用「中國」→ D

D 桶定位：用語卡說明句的模板在 `src/utils/terminology-wording.ts` L121–L122（「是中國大陸的用法／常見說法」），同一套句型餵全站詞條頁與 FAQ。改它是站方對對岸的稱呼選擇，影響兩千多頁，屬 §自主權邊界政治立場，寫成 `docs/factory/HARVEST-FRAMING-PENDING/2026-12-04.md` 三個選項交哲宇。

文章修正 0、回覆 0（擴充功能沒連上本來也發不出去；E 桶兩則照 SOP 長尾不回）、數字寫入 0。沒寫 batch log（沒有新數字）。

## 收官 checklist

| 項目                 | 狀態                                                                       |
| -------------------- | -------------------------------------------------------------------------- |
| Handoff 三態已審視   | ✅                                                                         |
| 衍生層               | 未跑（零數字寫入）                                                         |
| Pitfall 6 retry 次數 | 0（未發回覆）                                                              |
| Tab cleanup          | Chrome 沒開過分頁；內建瀏覽器分頁留著（關最後一個會關掉面板）              |
| 工作樹               | babel 的 knowledge／reports 檔不是本班的，未 stage；本班只用 pathspec 收官 |

## Handoff 三態

繼承 `2026-11-30-064132-twmd-spore-harvest-am`：

- [ ] pending（收件：哲宇或任何在這台機器前的人）：Chrome 的 Claude 擴充功能 11-30、12-04 兩班都沒連上，pid 428 開視窗也救不回。開 Chrome 側邊欄確認擴充功能登入狀態；或重啟 Chrome。上一班寫「連兩班就開 issue」，本班沒開（排程班不做對外寫入動作），留給在場的人決定。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [ ] pending（零判斷，Chrome 連得上時）：`/activity/replies` 與 `/activity` 補看 11-29 06:44 之後的列；#177 登入視角補 `add-metrics`（D+2 已過，下一班是 D+3）；#178 X 數字。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。今天又繞開一次。
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。
- diary：skipped。evolve：skipped。本班零內容產出。

## Beat 5 — 反芻

收割班的眼睛在 Chrome 擴充功能那一層，兩班沒連上，動態頁就整整五天沒人看。登出視角還是撈到一則值得交出去的留言，因為它落在公告本身底下；落在回覆分頁的訊號，這五天是真的看不到。
