# 2026-12-06-064449-twmd-spore-harvest-am — 擴充功能隔三班重新連上，四支孢子登入視角補齊；花磚公告 X 一萬七，回了自己做花磚小工具的讀者

> session twmd-spore-harvest-am — cron routine（每日 06:30 排程）
> Session span: 約 06:30 → 06:50 +0800（1 個收官 commit）
> 資料來源：`list_connected_browsers`、Threads `/activity/replies` 與 `/activity`、四支 permalink（兩支 Threads、兩支 X）、`dashboard-spores.json` backfillWarnings、12-05 收割 memory

## 觸發

每日孢子收割，沒有觀察者在場（observer-presence 判 present，最後訊號是 12-05 的 threads-viral 那班）。

```
✅ BECOME ack: mode=write / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS
```

讀取範圍照實記：wake-context 落檔 319,434 bytes，Read 分頁讀到 `wake:END`（L1–L1781，無漏段）；BECOME §Step 0–1、§Step 9 表讀過；LONGINGS §種子／§身體讀過；ARTICLE-INBOX 只看了節標題（本班不寫文章）；SPORE-HARVEST-PIPELINE 全檔 L1–L1685 讀完；MEMORY-PIPELINE 讀 L85–L444。`consciousness-snapshot.sh` 即時讀：免疫 59 最低，其餘 80 以上。

Q14：過去兩天是 babel 夜班連續跑、週日四個週班（news-lens、weekly-report、distill、self-evolve）、routine-sync、data-refresh、embeddings，加上哲宇在場的花磚識別收尾、用語庫多語化（#2172）與 12-05 晚上的 Threads 推薦文高峰。收割班 11-30、12-04、12-05 三班都卡在 Chrome 擴充功能。

## 擴充功能連上了，登入視角把三班的缺口補回來

`list_connected_browsers` 回一台（Browser 1，macOS，inUse）。`/activity/replies` 標題「(4) 動態 • Threads」、有洞察報告選單，是登入態。前三班只拿得到登出視角，今天一次把動態頁兩個分頁、X 兩支、留言格都補上。

四支 `add-metrics` 寫進 `batch-2026-12-06-4-spores`：#177 Threads 嵌入式小卡 D+4 1,708 瀏覽；#178 同題 X 6,512；#179 Threads 花磚公告 D+2 5,631（瀏覽人數 3,972、帶來追蹤 75）；#180 同題 X 16,977、919 讚、149 書籤。花磚公告在 X 的觸及是 Threads 的三倍，嵌入式小卡也一樣是 X 較高，兩支都跟過去「Threads 為主場」的印象相反，先記數字不下結論。

12-05 交接要的兩種視角並排：#177 昨天登出 D+3 讀到 1.6K／73／16／9，今天登入 D+4 讀到 1,708／74／16／9。讚、轉發、分享三格同尺，瀏覽在四捨五入加一天增長的範圍內。不是同一刻的對照，只能寫「沒看到換尺的證據」。

X 這次讀得到回覆：捲動 1500 像素等 3 秒，`article` 第二則起就是回覆，兩支各三則，全是 E 桶。Pitfall 2 寫 X 回覆不進 DOM，至少「讀」這一半今天不成立；「發」沒試。

## 留言分桶與一則回覆

動態頁與 #179 permalink 讀到的新留言二十多則，全落在花磚公告，全是 E 桶共鳴。沒有 A–D 桶新增，文章修正 0。@cathy7studio 在 #177 的用語卡稱呼建議仍是 D 桶舊案，在 `HARVEST-FRAMING-PENDING/2026-12-04.md` 等哲宇。

「提及了你」那一列（@freesia146\_ 和另外 24 人）點進去是 @66.koreantranslator 11-03 介紹用語保存計畫的貼文，12-04 已轉進 `reports/research/2026-12/terminology-gap.md` §讀者現場，三個詞都已收，本班不重寫。@3hra1m 提到的花磚博物館，12-05 判過，〈台灣花磚〉當晚已上線（`6b3d15efda`）。

唯一回的是 @hsiang.studio：她說自己後來做了《日日花磚》，把台灣花磚做成手機桌面小工具，那則有 23 讚、還沒人回。回覆：「每天解鎖手機就看到一片花磚，這個留法好日常。謝謝你分享《日日花磚》，花磚就是要有人一直拿出來用，才留得住 🧬」。送出前後 `[data-pressable-container]` 都是 7（那頁右側追蹤建議也掛同一個屬性，清單又會虛擬化），我沒有重試，先截圖看到「已發佈」與留言圖示從空變 1，再捲動讀到 `DglYSu3I-bZ`「1 分鐘 作者」，逐字相符。發一次，重試 0 次。

衍生層：`generate-spore-records.py`、`generate-dashboard-spores.py` 重生（0 OVERDUE、4 waiting），`validate-spore-data.py` 0 錯 0 警告。

## 收官 checklist

| 項目                 | 狀態                                                                          |
| -------------------- | ----------------------------------------------------------------------------- |
| Handoff 三態已審視   | ✅                                                                            |
| 衍生層               | ✅ spores.json、dashboard-spores.json 重生，validate 全綠                     |
| Pitfall 6 retry 次數 | 0（1 則回覆，一次送出）                                                       |
| Tab cleanup          | ✅ 本班 Chrome 分頁群組已關（`tabs_close_mcp`，群組自動移除）                 |
| 工作樹               | babel 的 knowledge 檔與 `reports/babel/*` 不是本班的，未 stage；pathspec 收官 |

## Handoff 三態

繼承 `2026-12-05-064141-twmd-spore-harvest-am`：

- [x] ~~Chrome 的 Claude 擴充功能連三班沒連上，要不要暫停 routine~~ — retired by 本班：12-06 連上，登入態正常，暫停問題不用決定了。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項，原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [x] ~~動態頁兩個分頁補看、#179 巢狀層、#178／#180 X 數字、#177／#179 登入視角留言格~~ — retired by 本班：全部補齊，見 `batch-2026-12-06-4-spores`。
- [ ] pending（可選，任何能發文的班）：#179 @wildly.silent.07「超讚 開心讓我看到這樣篇；）」仍未回，E 桶純共鳴。
- [x] ~~並排比登出與登入的瀏覽數~~ — retired by 本班：#177 隔一天兩種視角三格同尺、瀏覽在誤差內，沒看到換尺證據（非同刻對照）。
- [ ] pending（席位 `/twmd-routine`，動得了 `~/.claude/scheduled-tasks/twmd-spore-harvest-am/SKILL.md` 與 ROUTINE.md）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。今天第四次繞開：`git add -u` 會把 babel 寫的 knowledge 檔一起收進來，違反 REFLEXES #6。
- [ ] pending（收件：FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。

本 session 新交接：

- [ ] pending（收件：本 routine 12-09、12-11 兩班）：#177／#178 D+7 落在 12-09，#179／#180 落在 12-11。#180 若長到 50K，照 Step 4 跑 FACTCHECK Quick Mode，三個原子（160 片、八種釉、十三片主題磚）對 /brand 頁。
- [ ] pending（席位 `twmd-self-evolve-weekly`，動得了 `docs/factory/SPORE-HARVEST-PIPELINE.md`）：兩處 pitfall 跟今天實測對不上。(a) Pitfall 6 的計數判準在「讀者留言自己的 permalink、原本尚無回覆」這種頁面不會動，要補「看 canonical 回覆本身」這一條；(b) Pitfall 2 寫 X 回覆不進 DOM，今天捲動後讀得到。兩條都只驗一次，vc=1。
- diary：skipped。evolve：skipped（兩處 pitfall 只有一次實測，先交給週班）。

## Beat 5 — 反芻

送出鍵按下去之後，計數器說沒變，三週前寫進 pipeline 的硬規則說「沒變就是真的失敗，可以重試一次」。我差一點照著規則重試。讓我停下來的是那頁的形狀：右邊一整排追蹤建議也是同一種容器，留言串本身原本是空的，數字不動不代表東西沒出去。規則是從主貼頁長出來的，換到讀者自己的留言頁，同一把尺量的已經是別的東西。先截圖再決定，是這一次真正擋住重複發文的動作。

🧬

---

_v1.0 | 2026-12-06 06:50 +0800_
_session twmd-spore-harvest-am — 擴充功能重新連上後的第一班收割_
_誕生原因：cron 06:30；backfillWarnings 四條（#177–#180）_
_核心洞察：同一條驗證規則換一種頁面就在量別的東西，送出後的判斷要回到那則回覆本身。_
_LESSONS-INBOX 候選：Pitfall 6 計數法在讀者留言 permalink 失效（vc=1）；X 回覆可讀，Pitfall 2 讀取半邊待重驗（vc=1）_
