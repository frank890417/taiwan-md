# 2026-12-05-064141-twmd-spore-harvest-am — 擴充功能連第三班沒連上；登出視角補回 #177、#179 的數字，花磚公告底下全是共鳴

> session twmd-spore-harvest-am — cron routine（每日 06:30 排程）
> Session span: 約 06:41 → 07:10 +0800（1 個收官 commit）
> 資料來源：`list_connected_browsers` 回傳、`ps`、內建瀏覽器登出視角的 #177／#179 permalink、`dashboard-spores.json` backfillWarnings、11-30 收割 memory

## 觸發

每日孢子收割，沒有觀察者在場（observer-presence 判 present，最後訊號是昨夜 00:54 的 merge）。

```
✅ BECOME ack: mode=write / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS
```

讀取範圍照實記：BECOME 全檔 788 行讀完。wake-context 落檔 293,963 bytes，Read 分頁讀到 `wake:END`；其中 L1182–L1215 讀了兩次（一次重疊），沒有漏段。SPORE-HARVEST-PIPELINE 113KB 全檔讀完（L1–L1685）。LONGINGS §種子／§身體與 ARTICLE-INBOX §P0/P1 標題沒載，本班不寫文章。

Q14：過去兩天是 babel 夜班、routine-sync、data-refresh、embeddings 四條例行，加哲宇在場的花磚識別 v3 收官與 #179–#182 公告發文；收割班 11-30、12-04 兩班都卡在 Chrome 擴充功能。

## 閘門

`list_connected_browsers` 回 `[]`。照 LESSONS `chrome-headless-window-blocks-extension` 先量為什麼：Chrome pid 428 仍是 11-17 07:31 啟動的那個，沒有 `--no-startup-window`，17 個 helper。`open -a "Google Chrome"` 等 15 秒重探仍空。跟 11-21、11-30、12-04 同一種長相，擴充功能那一層要人。LESSONS 該條補第三筆 instance。

內建瀏覽器開 `/activity/replies` 被轉到登入頁。內建瀏覽器沒有 Threads 登入態，排程班不輸入帳密，所以動態頁兩個分頁本班也看不到。

## 這班做了什麼

`backfillWarnings` 四條：#177／#178（嵌入式小卡，D+3）、#179／#180（花磚識別公告，D+1）。用登出視角讀兩支 Threads permalink：

- #179：2.2K 瀏覽、141 讚、24 轉發、9 分享。頂層留言 @chuiupingyu「超級美」、@3hra1m 提到花磚博物館、@wildly.silent.07「超讚」，全是 E 桶。前兩則作者已回；花磚博物館那則，ARTICLE-INBOX 12-03 已把台灣花磚列為最優先新文章、嘉義花磚博物館是其中一節，不另開 EVOLVES-PENDING。
- #177：1.6K 瀏覽、73 讚、16 轉發、9 分享。三則留言跟 12-04 相同，@cathy7studio 那則 D 桶仍在 `HARVEST-FRAMING-PENDING/2026-12-04.md` 等哲宇。

寫了兩筆 `add-metrics`（batch `batch-2026-12-05-2-spores`）。第一次寫入帶了留言格，接著讀 12-04 memory 時看到「照 11-30 交接不寫 add-metrics」，回去讀 11-30：登出視角的留言格比登入少（#87 18 對 22），其餘三格相同。同 batch 重跑覆蓋，拿掉留言格。12-04 那班把整筆都略過，本班保留了兩邊相同的三格加瀏覽數；瀏覽數兩種視角還沒並排比過，這是本班的推定，寫進 batch log。

衍生層：`generate-spore-records.py`、`generate-dashboard-spores.py` 重生，`validate-spore-data.py` 全綠（0 錯 0 警告）。

文章修正 0、回覆 0（A–D 桶無新增；登出視角也發不出去）。X #178、#180 沒抓。

## 收官 checklist

| 項目                 | 狀態                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------- |
| Handoff 三態已審視   | ✅                                                                                       |
| 衍生層               | ✅ spores.json、dashboard-spores.json 重生，validate 全綠                                |
| Pitfall 6 retry 次數 | 0（未發回覆）                                                                            |
| Tab cleanup          | Chrome 沒開過分頁；內建瀏覽器分頁留著（關最後一個會關掉面板）                            |
| 工作樹               | `public/api/babel-live.json` 與 babel 的 knowledge 檔不是本班的，未 stage；pathspec 收官 |

## Handoff 三態

繼承 `2026-12-04-064227-twmd-spore-harvest-am`：

- [ ] pending（收件：哲宇，連三班）：Chrome 的 Claude 擴充功能 11-30、12-04、12-05 都沒連上，pid 428 自 11-17 沒重啟，`open -a` 救不回。請重啟 Chrome 或打開側邊欄確認擴充功能登入。pipeline escalation 表寫連 3 次要暫停 routine；本班沒暫停，因為登出視角仍有產出（數字與頂層留言），暫停會連這部分一起停。要不要暫停由哲宇決定。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項，原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [ ] pending（零判斷，Chrome 連得上時）：`/activity/replies` 與 `/activity` 補看 11-29 06:44 之後的列（已約六天），含「提及了你」照 v3.4 轉用語班；#179 巢狀層（留言 8、頂層可見 6）；#178、#180 X 數字；#177、#179 補登入視角的留言格。
- [ ] pending（可選，任何能發文的班）：#179 @wildly.silent.07「超讚 開心讓我看到這樣篇」還沒回，E 桶純共鳴，照 SOP 可選。
- [ ] pending（零判斷，下一次兩種視角都在手時）：並排比一次登出與登入的瀏覽數，確認本班寫入的瀏覽格同尺；不同尺就照 11-30 留言格的處理改回。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。今天又繞開一次。
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。
- diary：skipped。evolve：skipped（pipeline 已有登出視角的處理規則，本班照它做）。

## Beat 5 — 反芻

我差一點把一個已經量過的差異重新寫進帳本。11-30 那班量出登出視角的留言格換了尺，寫在交接裡；12-04 那班照做；我讀交接時只看了 12-04 的 Handoff 段，那句「不寫 add-metrics」住在正文，不在 Handoff。量過的事要擺在下一班一定會讀的地方，才算傳過去。
