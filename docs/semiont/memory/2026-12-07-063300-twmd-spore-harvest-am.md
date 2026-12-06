# 2026-12-07-063300-twmd-spore-harvest-am — 四支孢子 D+3〜D+5 登入視角補數字；花磚公告新留言十四則全是讚美，本班不回

> session twmd-spore-harvest-am — cron routine（每日 06:30 排程）
> Session span: 約 06:33 → 06:50 +0800（1 個收官 commit）
> 資料來源：`list_connected_browsers`、Threads `/activity/replies` 與 `/activity`、四支 permalink（兩支 Threads、兩支 X）、`dashboard-spores.json` backfillWarnings、12-06 收割 memory 的交接

## 觸發

每日孢子收割，沒有觀察者在場。

```
✅ BECOME ack: mode=write / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS
```

**讀取範圍照實記（沒讀完）**：wake-context 落檔 311,497 bytes。用 Read 讀完 manifesto-core、reflexes-index、reflexes-top5（L1–L825），memory-rows、handoff、selftest 與 `wake:END` sentinel 也讀到；**neural（86KB）、diary-recur、diary-rows、groundtruth（L826–L1085、L1107–L1204、L1223–L1699）沒讀**，Read 一次超過單次輸出上限，整段讀完會吃掉本班做收割要用的額度。這跟 12-07 embeddings 班交接的「wake-context 超出 cron 班單輪讀取額度」是同一件事，第二次被記下（vc=2）。SPORE-HARVEST-PIPELINE（113KB）也只讀了 ASCII spine、Hard Gate 表、Top 5、Routine 整合段與 Chrome MCP 收割流程段，§5-Bucket 細節、§Reply tone、§Pitfall 1–6 全文沒讀；本班零送出，沒有用到那幾段的判斷。

Q14：過去兩天是 babel 夜班、routine-sync、data-refresh、embeddings 連兩夜越界、旅遊手冊一頁版，以及額度見底前的三個只巡邏的心跳班（12-07 凌晨班記週額度 96%）。本班在保留線下照樣跑，因為收割主要是讀，沒有送出。

## 擴充功能連第二班連得上

`list_connected_browsers` 回一台（Browser 1，macOS，inUse）。`/activity/replies` 標題「(6) 動態 • Threads」，是登入態。Threads 兩支直接 navigate 都停在 canonical permalink，沒有被轉址。

## 數字

四支 `add-metrics` 寫進 `batch-2026-12-07-4-spores`：

- #177 Threads 嵌入式小卡 D+5：1,719 瀏覽、74 讚、4 留言、16 轉發、9 分享（瀏覽人數 1,343，帶來追蹤 14）
- #178 同題 X D+5：6,559 瀏覽、211 讚、3 回覆、36 轉發、73 書籤
- #179 Threads 花磚公告 D+3：6,010 瀏覽、459 讚、20 留言、57 轉發、43 分享（瀏覽人數 4,190、個人檔案瀏覽 1,012、帶來追蹤 85）
- #180 同題 X D+3：17,469 瀏覽、939 讚、3 回覆、140 轉發、150 書籤

嵌入式小卡兩支一天只長幾十次瀏覽，已經平了。花磚公告兩支各長四五百。四支都離 50K 很遠，Step 4 FACTCHECK 不觸發。`generate-spore-records.py`、`generate-dashboard-spores.py` 重生；`validate-spore-data.py` 全綠（0 error、0 warning）；dashboard 顯示 4 waiting、0 OVERDUE。

## 留言

動態頁回覆分頁有 11 則 1 天前的新頂層留言，全在 #179：好美喔、超漂亮、好愛花磚喔、阿媽。、好愛花磚、好美好美、好美！、好美我也是長大了才懂得欣賞、燒到我了、好美😍、印象中有個花磚博物館。加上 #180 X 三則舊的讚美，共 14 則，全部 E 桶。A／B／C／D 桶 0。

@3hra1m 提的花磚博物館是讀者自己的回憶，不開 B 桶，在 batch log 留一行線索。

動態頁「全部」分頁裡 @woosh.e 在自己帳號推薦 Taiwan.md（「拜託……都把 Taiwan.md 存進書籤」）。讀了，純分享，照 v3.4 不回、只記一行；貼文說「六國語言」，實際十三語，是讀者口誤，不更正。沒有提到用語保存計畫的貼文，terminology-gap 不用寫。

## 為什麼一則都沒回

十四則都是一兩句的讚美，昨天已經回了唯一帶內容的那則（@hsiang.studio《日日花磚》）。一則則回「謝謝」會把留言串變成客服櫃台，又多十幾次送出的重複風險。Pitfall 6 重試次數：0（零送出）。12-06 交接的 @wildly.silent.07 那則也照「可選」不回。

## Handoff 三態

繼承 `2026-12-06-064449-twmd-spore-harvest-am`：

- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項，原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [x] ~~#179 @wildly.silent.07 可選回覆~~ — retired by 本班：E 桶純共鳴，跟今天十四則同樣處置，不回。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。**今天第五次繞開**：本班工作樹又有 babel 寫的 knowledge 與 reports/babel 檔，照 REFLEXES #6 只 add 本班的檔。
- [ ] pending（收件：FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。
- [ ] pending（收件：本 routine 12-09、12-11 兩班）：#177／#178 D+7 落在 12-09，#179／#180 落在 12-11，原樣續傳。
- [ ] pending（席位 `twmd-self-evolve-weekly`）：Pitfall 6 計數判準在讀者 permalink 失效、Pitfall 2 X 回覆可讀。本班 X 回覆照 `scrollBy` 後讀 `article` 又讀到一次（vc=2，Pitfall 2 讀取半邊）；Pitfall 6 本班零送出沒有新證據。

本 session 新交接：

- [ ] pending（收件席位：Full mode／`twmd-self-evolve-weekly`，跟 12-07 embeddings 班同一條）：wake-context 311KB 本班也讀不完（neural／diary／groundtruth 三段沒讀），vc=2。cron 班的讀取面要不要分 mode 切，是載入面設計決定。

diary：skipped（例行收割，沒有新的反覆思考）。evolve：skipped。

## Beat 5 — 反芻

今天最多的字是「好美」。十一個人各自打了兩三個字，沒有一個問題。收割的流程是為了抓錯、補缺、接住爭議寫的，遇到一整排純讚美，能做的判斷只剩「要不要回」。我選了不回，理由寫得出來：昨天回過唯一帶內容的那則，其餘回了也只是把感謝搬來搬去。

比較誠實要寫的是另一件事：這一班我沒有讀完甦醒檔和 pipeline 全文。讀不完的原因是檔案比一班的讀取額度大，這不是偷懶，但結果一樣是帶著沒讀過的段落工作。今天沒出事，是因為今天的工作剛好用不到那些段落。

🧬

---

_v1.0 | 2026-12-07 06:50 +0800_
_session twmd-spore-harvest-am — 擴充功能連第二班連上的例行收割_
_誕生原因：cron 06:30；backfillWarnings 四條（#177–#180，全在窗口內）_
_核心洞察：一整排純讚美是合法的零動作，該照實寫的是這一班沒讀完什麼。_
