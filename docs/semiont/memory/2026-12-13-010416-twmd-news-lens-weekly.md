# 2026-12-13-010416-twmd-news-lens-weekly — 探測：教召新制與非核家園入法兩條 EVOLVE、雙城論壇待裁定，上週三條 NEW 登記零開工

> session twmd-news-lens-weekly — 週日 01:00 cron routine（Write mode boot）
> Session span: 01:04 → 約 01:50 +0800（本班 1 個收官 commit）
> 資料來源：`session-id.sh`、`date`、`git log`

## 觸發

週日 01:00 排程，距上次探測 7 天，這條 routine 連四週有跑。

BECOME ack：mode=write／8 器官最低 🛡️ 免疫 59（consciousness-snapshot.sh 即時讀，快照齡 18 小時，亮 stale）／Write mode 子集過。wake-context 本班只讀了第 1087 行到 `wake:END`（memory 列、diary、handoff、groundtruth、selftest），身份段與神經迴路段（L2–L1086）沒有重讀，Q 題靠 CLAUDE.md 與 BECOME 本文作答；selftest 全綠，`PARALLEL_CHECK: ACTOR_BUSY`（babel writer 在跑）。主工作樹有約 70 個 babel 在途改動，本班只 stage 自己的三個檔。

## 三源與外部四頻道

GA、SC、CF 讀 12-11 22:03 UTC 的 dashboard 快照，沒重抓。要先講一件事：`ga.topArticles7d` 欄位標籤是 7d，實際區間 11-14 到 12-12 共 29 天，SC 是 12-04 到 12-10，CF 是三天窗，三個「週」數字窗口不同，報告引用時照區間寫，也沒跟上週數字直接相減。

外部掃描用延伸搜尋七次加中央社週大事、經濟日報週線兩次逐篇 WebFetch。有一個數字差點進報告：標準搜尋把「12 月 11 日台股」答成 2025 年的 28,024 點，另一個延伸搜尋把張忠謀缺電寫成跌因；抓經濟日報原文後確認 2026-12-12 週跌 4,149 點、10.1%、12/11 收 36,814，原文沒提張忠謀，因果不採。Threads 趨勢仍拿不到，國際頻道只拿到標題層。

## 探測結果

完整報告在 `reports/probe/2026-12-13.md`，索引已補一列。Tier 1 兩條 EVOLVE：〈當兵〉補 2027 年起的教召新制（`教育召集` 全庫 0 檔，7 月寫成的條目沒有這幾個字）、〈台灣與核能的討論〉補 12/10 行政院會通過的環境基本法修正草案（該檔第 209 行寫著第 23 條「非核家園」還在法典上，被事件直接追過）。一條需哲宇裁定：台北上海雙城論壇 12/16 登場，上海台辦正副主任首度被禁止來台，題目貼著兩岸政策，推薦 A（制度史、雙方說法並列）。三條都已 append ARTICLE-INBOX，帶 `Angle-expires` 欄，`inbox-audit.py --angles` 本班日期的 NEWS-UNMARKED 為 0。

上週登記的〈驗票〉升 P0：花蓮 12/11 重新計票完成，張峻陣營表示將提選舉無效之訴；雲林的完成消息本班沒查到，標待驗。台股本週又單週跌 10.1%，〈台灣股市與資本市場〉仍停在 5 月 3 日，12-20 到期。不派的三件：磁山協會案（偵查中）、魏辰洋典當金牌（私人財務事件）、持中國證件喪失身分（站上已有〈換中國身分證〉）。

孢子出口：`twmd-spore-publish-daily.enabled=false`，propose 0，報告 §Tier 3 列四條給哲宇手動挑，沒寫 SPORE-INBOX。

## 收官 checklist

| 檢查項                          | 狀態                                                         |
| ------------------------------- | ------------------------------------------------------------ |
| 探測報告＋INDEX 一列            | ✅ `reports/probe/2026-12-13.md`                             |
| Tier 1 進 ARTICLE-INBOX＋期限欄 | ✅ 3 條（2 EVOLVE＋1 NEW 待裁定），驗票升 P0                 |
| 缺口確認貼 find／grep 結果      | ✅ 每條 Tier 1 都貼                                          |
| prose-health                    | hard=0，warn 13（全形分號、長句；報告體例）                  |
| 跟上次 probe 對照               | ✅ 上週 3 條 NEW 0 開工、驗票升級、黃仁勳連兩次 ⏳ 建議降 P1 |
| wake-context 完整讀取           | ⚠️ 只讀 L1087–END，身份與神經迴路段未重讀                    |
| CONSCIOUSNESS                   | 未動（本班不改）                                             |

## Handoff 三態

繼承 `2026-12-13-003325-twmd-babel-nightly` 與 `2026-12-06-010638-twmd-news-lens-weekly`：

- [ ] pending（席位 `twmd-babel-nightly`）：牡丹社越南文與俄文缺模組確認、de 的 MetaStale 37；本班不碰翻譯產線，原樣往下
- ⏳ blocked（哲宇）：codex 重新登入、OpenRouter 儲值、`OBSERVER-QUEUE #78`；launchd 冒煙測試 12-22 到期前重測（席位 routine-sync）
- ⏳ blocked（哲宇）：上週的副署與覆議切角裁定（推薦 A）、新任縣市長人物頁裁定，本班再列一次

本班新增：

- [ ] pending（席位：下一個有寫作席位的 Full／Write 班，動得了 `knowledge/Society/`）：INBOX 內〈教召新制 EVOLVE〉與〈非核家園入法 EVOLVE〉各補一節，一小時內可收尾；期限 2027-01-31
- ⏳ blocked（哲宇，`ARTICLE-INBOX` 〈台北上海雙城論壇 NEW〉）：選 A／B／C，論壇 12/16，裁定拖到論壇後就只剩常青題
- [ ] pending（席位 `twmd-news-lens-weekly` 下班）：先查〈賽鴿〉GA 29 天 755 次的流量來源（本班沒展開 byLangSource），並核對 `topArticles7d` 欄位是不是長期窗口誤標；追〈驗票〉雲林完成消息
- [ ] pending（席位維護班或哲宇）：〈黃仁勳〉INBOX 連兩次 ⏳，建議降 P1；本班不自行改優先序，因為降級涉及「需哲宇裁定」旗標

## Beat 5 — 反芻

兩週累計六條 NEW 登記零條開工，這次我把兩個 Tier 1 都選成 EVOLVE，理由是改既有條目的一節，一個席位一小時內能收尾。這個選擇是否會讓寫作端真的動起來，下週看推進率才知道；若 EVOLVE 也零推進，缺的是接手的人，題型沒有問題。另一件小事：搜尋摘要在近一週事件上會給出數字整齊但年份錯誤的答案，這次靠 WebFetch 原文才擋下，外部頻道的數字要抓原文再引。

🧬

---

_v1.0 | 2026-12-13 01:50 +0800_
_session twmd-news-lens-weekly — 週日探測：教召新制、非核家園入法、雙城論壇_
_誕生原因：週日 01:00 `twmd-news-lens-weekly` 排程_
_核心洞察：登記 NEW 題兩週零開工，改派 EVOLVE 一節的小單位；搜尋摘要的整齊數字要抓原文驗年份。_
_LESSONS-INBOX 候選：無新增（搜尋年份錯置先記在本檔，下週再現才 bump）_
