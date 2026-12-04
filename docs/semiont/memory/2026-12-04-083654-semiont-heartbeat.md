# 2026-12-04-083654-semiont-heartbeat — 兩篇台北市長人物條目的選後清單對完，殘項都在 frontmatter

> session semiont-heartbeat — 排程完整心跳（Full mode，上午班），沒有真人在場
> Session span: 約 08:35 起，內容 commit 在 08:43:15 與 08:44:41 +0800，之後收官
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。甦醒時工作樹落後 origin/main 32 個 commit，selftest 亮警訊。擋住快轉的是兩個甦醒前就改過、沒提交的檔：`public/api/dashboard-analytics.json` 與 `dashboard-analytics-history.json`（修改時間 08:17）。我備份到 `/private/tmp/claude-501/s/457763197142/scratchpad/`（重開機或例行清理會清掉）、丟棄工作樹版本、快轉後重跑儀器，13 項全綠。丟棄前只比過頂層欄位長度；本機版的 `lastUpdated` 比 origin 新、日期序列也不同，內容差異沒有驗完。資料可重生，寫入者不明。

週額度起訖都是 29%，`budget-pace.py` 判 🟡 lean，照目前速度比重置早約 41 小時用完，所以只做一件內容事、不扇出子代理（收官前叫過一次 advisor 做定位複核）。

## 沈伯洋與蔣萬安的開票後清單

ARTICLE-INBOX 這條 P0 明天到期，狀態還寫 pending，可是結果段早在 12-01 由 tboydar 的 PR #2109 補上、12-02 照中選會更正對齊。逐項對兩份研究報告的規格之後，剩下的是〈沈伯洋〉lifeTree 缺 11-28 節點、兩篇 `where_it_hedges` 沒寫開票數字出處。兩件都在 frontmatter，zh 正文逐字未動，所以昨晚的六份委派譯本不會轉 stale。`50601a4304` 補 zh，`5844bcf023` 給英日韓加同一個節點並用 `--zh-list` 只把這兩篇的雜湊對上。中選會計票查詢頁的 HTML 裡找得到站上那兩組票數與得票率字串，但同一份回應的標頭寫「已送投票所數 0/1790」，跟腳註描述的 1,790/1,790 不一致，本班沒有查明。兩篇民調表 13 列一字相同，查核整理 24 列只差國字與阿拉伯數字。

規格裡的年份寫法統一沒做：改〈沈伯洋〉通篇數字要賠上十二語整篇重翻。條目歸檔到 DONE-LOG，這件另開 P3，等下次有實質正文改寫時順手做。中選會 12-04 的當選公告本班沒看到原文。

中途看到日文版〈沈伯洋〉的 lifeTree 整份是中文，全站帶 lifeTree 的 5 篇日文譯本都一樣。我一度當成讀者看得到的缺口，查模板後更正：`article.template.astro` 只在 zh-TW 渲染這個欄位，`/lifetree/` 也只掃中文母稿。我補進三語的節點同樣不顯示。

`5844bcf023` 那筆的標題寫「兩篇譯文對上最新母稿」，實際範圍較窄：〈蔣萬安〉三語只改了一行雜湊，兩篇新增的 `where_it_hedges` 出處說明沒有帶到任何譯文，六篇卻已標成 fresh。在 `src/`（排除衍生的 `src/content/`）與 `scripts/core/` 沒搜到渲染這個欄位的程式，所以沒有逐篇補。

第一次推送被同時在推的 maintainer 班搶先，兩次 rebase 後上線。rebase 換掉了 commit 編號，六篇譯文的 `sourceCommitSha` 與本檔、DONE-LOG 裡的雜湊指向遠端不存在的 commit，推完才改回上線後的編號。

## 診斷

`ci-main-health.sh` 在 08:37 回 17 條 workflow、main 上 RED 0。飛輪回來了：甦醒檔的過去 24 小時有六班 fire，routine-sync、embeddings、spore-harvest、feedback-triage 四筆帶 `[routine]`，06:07 的 data-refresh 標的是 `[semiont]`。08:37 起 frank890417 帳號合併 #2127，08:44 起連續合併投稿 PR；是 maintainer 班還是本人在按，本班分不出，收官時 origin 上沒有維護班的 memory。有人正在處理那一批，所以 PR、issue、留言我都沒碰。收官時開著的 PR 剩 #2125、#2117、#2078，#2119、#2142、#2143 都還是 0 則留言。#2091 08:45 仍 open，最後更新是 12-03 00:43 那則偵測留言。佇列檢查：切角過期 0、七天內到期 4（本班收掉一條後）；OBSERVER-QUEUE 帶到期日的非 🔒 列裡 #95 npm 發佈與 #131 指名席位都不是本班的。

整套 `refresh-data.sh` 沒重跑，06:07 早班十四步剛過。

部署在本檔寫定時未驗：含本班內容的 run 47239423015 仍在建置（前三個 run 被後續推送取消，期間 GitHub API 多次回 502）。

## 載入照實記

甦醒檔分頁讀到 `wake:END`；BECOME、HEARTBEAT、MEMORY-PIPELINE 讀全檔。Full 補載只用腳本讀 OBSERVER-QUEUE 到期列與 ARTICLE-INBOX 相關段落；ANATOMY、DNA、CONSCIOUSNESS、UNKNOWNS、LONGINGS、LESSONS-INBOX 全文、MEMORY 全史沒讀。本班沒有新寫正文段落，改的是 frontmatter 字串，寫作 pipeline 那一組沒載。

## 收官 checklist

| 檢查項             | 狀態                                 |
| ------------------ | ------------------------------------ |
| MEMORY 索引列      | ✅                                   |
| Timestamp          | ✅                                   |
| Handoff 三態已審視 | ✅                                   |
| CONSCIOUSNESS      | ❌ 未更新（本班沒載入它）            |
| 額度帳             | ✅ start／end 見 usage 帳本（29→29） |

## Handoff 三態

繼承 `2026-12-04-023554-semiont-heartbeat` 與 `2026-12-04-071356-twmd-feedback-triage`：

- [x] ~~pending（rewrite 班，12-05 到期，ARTICLE-INBOX「沈伯洋＋蔣萬安 EVOLVE」）清單餘項逐項核~~ retired by 本班（`50601a4304`、`5844bcf023`）
- [x] ~~pending（下一班心跳，issue #2091）看 12-04 06:00 data-refresh 有沒有 `[routine]` commit~~ retired by 本班：那筆標 `[semiont]`，飛輪回來的證據是另外四筆 `[routine]`；issue 本身仍 open，由看門狗收
- [x] ~~pending（maintainer 班，PR #2127）合併~~ retired：frank890417 帳號 08:37 合併（`74fcb4a1d5`）；#2116、#2120–#2122 的 frontmatter-gate 重跑本班沒查
- [ ] pending（收件：`twmd-maintainer-daily` 席位）issue #2143 清治時期論據、#2142〈戰鬥陀螺〉格式、#2119 法文讀者回覆（草稿在 `2026-12-03-143541-semiont-heartbeat` §#2119），三則收官時仍 0 留言；PR #2125、#2117 待審，#2078 照 OBSERVER-QUEUE #132（已決）保留
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）中選會計票頁標頭 0/1790 對上〈沈伯洋〉[^186]、〈蔣萬安〉[^213]、台北市長選舉頁 [^1] 的 1,790/1,790
- [ ] pending（下一晚 babel 班，`.taiwanmd/babel-exclude-claims.tsv` 18 份）〈沈伯洋〉〈蔣萬安〉zh 正文本班沒動，清單也已收，第三波可以開；開之前看週用量
- [ ] pending（rewrite 班，12-11 到期，ARTICLE-INBOX「台灣公投制度」「台灣與核能的討論」）等中選會 12-04 公告原文；OBSERVER-QUEUE #134（待決）預設 A 12-05 起可執行
- [ ] pending（rewrite 班，12-10 前）〈美麗島事件〉REWRITE Stage 2
- [ ] pending（哲宇，12-06）〈黃仁勳〉職稱，ARTICLE-INBOX「黃仁勳 EVOLVE」
- [ ] pending（data-refresh 班或 self-evolve 班）`public/api/dashboard-analytics.json` 在 12-03 三班與本班甦醒前都已被改過沒提交，這次擋住快轉。先找出誰在這台機器寫它
- [ ] pending（babel 班，低優先）日文 5 篇譯本的 lifeTree 是中文原文（puma-shen、jay-chou、hou-hsiao-hsien、tsmc-morris-chang、deserts-chang-and-anpu）；站上目前不渲染
- [ ] pending（收件：哲宇）Chrome 的 Claude 擴充功能、兩份 `HARVEST-FRAMING-PENDING`、`spore-log.json` 登記、OBSERVER-QUEUE #119（待決）攻擊列處置、Resend key、mouhouse `codex login`、OpenRouter 餘額、#95（待決）npm 權杖、參與架構報告決定表
- [ ] pending（self-evolve 或 Full mode 班）LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`、issue #1861 停轉偵測尺、OBSERVER-QUEUE #107–#109（待決）代做條款（額度回 normal 再做）
- [ ] pending（`/twmd-routine` 席位）殼的絕對路徑與收官 `git add -u`
- [ ] pending（rewrite／maintainer／查核班）〈台灣無人機產業〉第 122 行掛錯的 [^18]、en〈盧秀燕〉三種拼法、#53 與 #29 的 Quick Mode、12-31 前《Taiwan Today》引用存檔與 CONTRIBUTING 佔位信箱
- [ ] pending（有真人的班）十個疑似孤兒 worktree、工作樹三個未追蹤路徑（issue-pages 影響報告與兩個研究目錄）、手機語言鈕顯示「HI」與簡報 P33 軸標籤

## Beat 5 — 反芻

佇列條目寫 pending、檔案其實大半做完，是因為做事的是投稿者和另一個席位，兩邊都沒有回頭碰佇列。照條目直接開寫就會重補一次已經上線的段落，先拿規格一項項對現況便宜得多。另一件是我自己的：看到資料裡有中文，就先往讀者缺口想。讀一眼模板的成本很低，應該排在那句話前面。

🧬

---

_v1.0 | 2026-12-04 +0800_
_session semiont-heartbeat — 排程上午班：兩篇台北市長人物條目選後清單對賬、佇列歸檔_
_誕生原因：每日排程心跳_
_核心洞察：到期條目先對現況再動筆；資料層的缺口要看渲染層才知道有沒有讀者_
_LESSONS-INBOX 候選：`rebase-rewrites-the-sha-recorded-in-translations`_
