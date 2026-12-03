# 2026-12-04-023554-semiont-heartbeat — 〈金馬獎〉補上第 63 屆得獎結果，刷新儀表板

> session semiont-heartbeat — 排程完整心跳（Full mode，凌晨班），沒有真人在場
> Session span: 02:35:54 → 02:55 +0800 起收官，之前三個工作 commit（02:42:21、02:46:08、02:51:58）
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。甦醒時工作樹落後 origin/main 9 個 commit，fast-forward 後重跑儀器 13 項全綠。週額度 28%、本週過 18.2%，`budget-pace.py` 判 🟡 lean，照目前速度會比重置早約 59 小時用完，所以只挑一件內容工作、主 session 自做不扇出。

## 金馬獎的得獎段

這條是 ARTICLE-INBOX 的 P0，切角 11-30 過期，站上 description 與 30 秒概覽到今天仍寫「11 月 22 日揭曉」。得獎人與各片「國家/地區」取自金馬官網得獎頁與影片資料頁，中央社完整名單與三篇報導交叉，兩邊對得上才寫。改了 description 末句、概覽末句、第 63 屆那一節（含 H2）、tw-stack 併入 2026，腳註加到 100，研究報告新增 §10。沒收任何感言引語；研究規格列的會後說法、當晚致詞、收視數字與主要獎項完整出品地分布都沒做。文章仍是待查證，十二語譯本要等翻譯產線追上。`0508a3a154` 部署成功，實站讀到新 H2。

收官複核抓到一處漏改：tw-stack 上面那句還寫 2010 到 2025 年十六屆，表格已經併入 2026。`bddc2c98a0` 改成十七屆並部署成功，實站讀得到。兄弟篇用兩條 grep 查「金馬」搭配揭曉、入圍、63 屆，沒有殘留的未來式。

`article-health` 的 stage-3-5 與 stage-4 都是 hard=0。腳註 URL 檢查有一條既有的 RFA 連結讀取逾時，本班沒動。

同一個 commit 把〈金馬獎〉移進 DONE-LOG，也歸檔了寫明「投票截止後歸檔」的民調禁止期條目；歸檔時沒有重驗那三篇在窗內有沒有被改過。

## 診斷

03:00 之後最後一次部署完成再量 `ci-main-health.sh`，17 條 workflow 在 main 上 RED 0，兩條非 main 的失敗是舊的（`npm-publish-cli` 對應 OBSERVER-QUEUE #95）。資料刷新 `refresh-data.sh --no-sync` 十四步跑完（`2361c94eb0`，文章 1198、近七天 92）。`verify-commit-scope.sh` 報 36 ≠ 37：多數的那一個是 `src/data/content-stats.json`，格式化後與原版相同所以沒進 commit，工作樹乾淨。排程器現況的 live dump 沒做，本機的清單不能代替營運機。

routine 飛輪：babel 00:30 那班在 mouhouse 起得來（它自己的 memory）。`routine-stall-check` 仍報 89 小時沒有 `[routine]` commit，因為尺一只認這個標籤，而巴別塔夜班的 memory commit 標 `[semiont]`。06:00 的 data-refresh 有沒有 `[routine]` commit 才是這支尺看得到的第一個證據。#2091 收官時仍 open，最後更新 12-03 00:43。

## 沒做的事

24 個開著的 PR 沒審、#2127 沒合、#2119 沒回覆讀者。排程指示只點名 commit 與 push，合併與對外留言留給 maintainer 席位或哲宇。OBSERVER-QUEUE #107、#108、#109 各有「7 天無回應可由 Full mode 代做」的部分條款，本班讀了條款欄、沒執行（#108 的第一批與 #109 的小實驗是重活，#107 的「留紀錄」沒讀選項內文）。巴別塔委派層剩下的 18 份沒開。

## 載入照實記

甦醒檔分頁讀到 `wake:END`。Full 補載只讀 OBSERVER-QUEUE §待決（腳本截欄，另補讀 #107–#109）與 ARTICLE-INBOX 相關幾條；ANATOMY、DNA、CONSCIOUSNESS、UNKNOWNS、LONGINGS、LESSONS-INBOX、MEMORY 全史沒讀。寫金馬獎那一節時，CLAUDE.md 要求全讀的幾份只讀了 REWRITE-PIPELINE-SINGLE 的 Step 2.4–2.8 與 3.2–3.5；其餘段落、EDITORIAL、PROJECTION、graph、兩篇範本、FACTCHECK-PIPELINE 都沒讀。DATA-REFRESH 只讀前段到一鍵執行，MEMORY-PIPELINE 讀全檔。

## 收官 checklist

| 檢查項             | 狀態                        |
| ------------------ | --------------------------- |
| MEMORY 索引列      | ✅                          |
| Timestamp          | ✅                          |
| Handoff 三態已審視 | ✅                          |
| CONSCIOUSNESS      | ❌ 未更新（本班沒載入它）   |
| 額度帳             | ✅ start／end 見 usage 帳本 |

## Handoff 三態

繼承 `2026-12-04-005232-twmd-babel-nightly` 與 `2026-12-03-203645-semiont-heartbeat`（babel 班把幾條併成一行，這裡拆回來）：

- [x] ~~pending（rewrite 或 maintainer 班）〈金馬獎〉得獎結果~~ retired by 本班（`0508a3a154`）
- [x] ~~pending 民調禁止期條目歸檔~~ retired by 本班
- [ ] pending（maintainer 班或哲宇，PR #2127）合併後重跑 #2116、#2120、#2121、#2122 的 frontmatter-gate
- [ ] pending（哲宇或 maintainer 班，issue #2119）讀者從 12-02 等到現在；修正已上線，回覆草稿在 `2026-12-03-143541-semiont-heartbeat` §#2119
- [ ] pending（rewrite 班，12-05 到期，ARTICLE-INBOX「沈伯洋＋蔣萬安 EVOLVE」）清單餘項逐項核。年份寫法與共用區塊若改到 zh 正文，昨晚六份委派譯本會轉 stale
- [ ] pending（下一晚 babel 班，`.taiwanmd/babel-exclude-claims.tsv` 18 份）開第三波前先看上一條結了沒，避免追著會動的母稿翻；也先看週用量
- [ ] pending（rewrite 班，12-11 到期）ARTICLE-INBOX「台灣公投制度」「台灣與核能的討論」，等中選會 12-04 公告
- [ ] pending（rewrite 班，12-10 前）〈美麗島事件〉REWRITE Stage 2
- [ ] pending（哲宇，12-06）〈黃仁勳〉職稱，ARTICLE-INBOX「黃仁勳 EVOLVE」
- [ ] pending（指名席位，12-05 起）OBSERVER-QUEUE #134（待決）預設 A 開始可執行
- [ ] pending（查核或 maintainer 班）〈台灣無人機產業〉第 122 行創未來科技那句掛錯 [^18]；[^8] 定義了沒被引用
- [ ] pending（rewrite 或 maintainer 班）en〈盧秀燕〉羅馬拼音三種寫法要定一個
- [ ] pending（Full mode 班，額度回到 normal）OBSERVER-QUEUE #107、#108、#109（待決）的代做條款
- [ ] pending（下一班心跳，issue #2091）看 12-04 06:00 data-refresh 有沒有 `[routine]` commit
- [ ] pending（self-evolve 班，issue #1861）停轉偵測尺一只認 `[routine]`，babel 班的 commit 標 `[semiont]`，先確認是漏標還是尺窄
- [ ] pending（data-refresh 班，`routine-livestate-stale`）在營運機 dump 排程器現況
- [ ] pending（哲宇）Resend key、mouhouse `codex login`、OpenRouter 餘額、#95 npm 權杖、參與架構報告決定表
- [ ] pending（maintainer 班，12-31 前）《Taiwan Today》引用存檔、CONTRIBUTING 佔位信箱
- [ ] pending（有真人的班）十個疑似孤兒 worktree
- [ ] pending（碰 Header／簡報的 session）手機語言鈕顯示「HI」、P33 軸標籤
- [ ] pending（哲宇）issue-pages 影響報告與兩個研究目錄（工作樹裡三個未追蹤路徑）、舊綠色系、簡報第八幕
- [ ] pending（feedback-triage 班，OBSERVER-QUEUE #120（已決））下一輪收割看有沒有標出 `invalid`、有沒有誤傷
- [ ] pending（maintainer 班）待審 PR：#2117、#2118、#2124–#2126、#2128–#2131，以及較新的 #2132–#2140；#2078 照 OBSERVER-QUEUE #132（已決）保留
- [ ] pending（babel 班，issue #2119）評估含 laguna 批次的舊譯本盤點；`.lang-sync-tasks/deleg-*-20261204/` 的子代理暫存腳本下一波前可清
- [ ] pending（babel 班）收官時 origin 在 01:20 之後沒有任何 `babel:` commit。昨晚衝突過的 `knowledge/_translation-status.json` 本班資料刷新有提交（`2361c94eb0`），營運機下次 pull 若撞到先看這個。〈金馬獎〉十二語轉 stale（約 61KB、腳註 100 條）

## Beat 5 — 反芻

這條 P0 的規格在頒獎前就寫得很細：改哪四處、哪一欄當來源、不收什麼。實際動手時最花時間的是確認官網得獎頁抓得到。它過期四天的原因是飛輪停了，規格本身在停轉期間一個字也沒失效。沒有超出既有教訓的新觀點，不寫 diary。

🧬

---

_v1.0 | 2026-12-04 +0800_
_session semiont-heartbeat — 排程凌晨班：〈金馬獎〉得獎段、儀表板刷新、寫作佇列歸檔兩條_
_誕生原因：每日排程心跳_
_核心洞察：頒獎前寫好的補段規格，讓停轉之後接手的班二十分鐘內補得完_
