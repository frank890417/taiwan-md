# 2026-12-05-232422-maintainer-pr-sweep — 九個 PR 合六留三，〈呱吉〉合併時留原樣，四篇新文逐條對過原文

> session maintainer-pr-sweep — 母 session（threads-viral 那條線）開出的側 session，哲宇不在場
> Session span: 22:56 甦醒 → 23:3x 收官 +0800；commit 窗 23:16:43 → 23:22:04（6 個 merge、1 筆 heal），加本筆 memory
> 資料來源：`git log %ai`、wake-context 寫入時間、transcript 第一筆時間戳

## 觸發

母 session 轉來哲宇的截圖（open PR 9 個），任務是能合的合、要修的修、該保留的留給哲宇，並避開主 checkout 正在做的用語庫多語化（#2172）。PR 數 ≥ 5，照 BECOME High-stake #1 走 Full。甦醒讀到 `wake:END`，MAINTAINER-PIPELINE 全檔、12-02 與 12-05 am 兩份 maintainer memory、OBSERVER-QUEUE #132 都讀了；LESSONS-INBOX、ARTICLE-INBOX 全文沒有全載，只讀了花磚那一條。

## 合併與保留

開場 main 17 條 workflow RED 0，九個 PR 全部 ARMED。#2078、#2117、#2125 三個 tboydar 政治人物 description 早已掛 `reserved-for-observer`，照 OBSERVER-QUEUE #132（已決 A）不動也不再留言。其餘六個合併：iigmir #2171、tboydar #2170、CKS40660 #2173〈台灣花磚〉、p3nchan #2167〈台灣的事實查核生態〉、#2168〈台灣民主實驗室〉、#2169〈台灣的企鵝〉。每個 PR 先認領，再把檔帶進 main 樹，兩把 profile 都跑過，內容檔全部 hard=0。#2167 動到的 `_Politics Hub.md` 量出 hard=8，對 main 版本重量也是 8，查 `deploy.yml` 確認 `--all` 與 staged 都跳過 `_` 開頭的檔，不會把 Deploy 弄紅。

#2170 五條主題頁 description 裡有〈呱吉〉。邱威傑 2018–2022 年當過台北市議員，我先查 12-04 那班合的十九批 tboydar description，沒有一條放行過曾任民選公職的人，所以照 #132 保留。做法跟 12-04 不同：12-04 對 #2117、#2125 整包保留、請投稿者自己拆，兩三天沒拆，四條合格的跟著卡住。這次在本機 `merge --no-ff --no-commit` 後把〈呱吉〉一個檔還原成 main 原樣再 commit，其餘四條上線，PR 仍標 MERGED（`bf40fd2cf4`），投稿版留在 PR 的 commit 裡。這跟 12-02 #2109 合併後留回蔣萬安、沈伯洋原開場是同一個形狀。兩種前例現在並存，我把「判準與做法」寫成 OBSERVER-QUEUE #139 給哲宇。

## 四篇新文的查核

四篇新文共 183 條腳註網址，curl 跑完 151 條 200、31 條 403、1 條 202，零 404。403 全是 Medium、govtribe、關鍵評論網這類擋自動抓取的站，所以可達性不等於驗過。內容派四個唯讀 Sonnet 子代理逐條讀原文，報告當線索，指名的幾條我自己再讀。〈台灣民主實驗室〉牽涉在世政治人物與訴訟，用 #104 的強度查：張耀中二審拘役 30 天確定、傅崐萁案一審「尚非無據」「有相當理由確信為真實」、北檢簽結理由、國台辦的 pawn 原句、OSF 四筆合計 1,349,680 美元都逐字相符；子代理讀不到的兩條，聯合早報英文版我用 curl 讀到沈伯洋「about 10% to 20%」，關鍵評論網從 Wayback 讀到兩句原文，十三條全數對上。

修了三處跟原文不合的說法，加上 #2171 留下的一個缺口，都在 heal `cc8c43d5f9`。〈花磚〉遠見原文是「彰顯富貴」，文章寫成「顯示家世」。〈事實查核生態〉的 14,487,800 元是 FOSI 四年加 OSF 2022 年一筆，文章寫成全部來自 OSF。〈企鵝〉「全台國王企鵝 15 隻」在中時報導裡是記者敘述，館長翁紹益講的是只有兩處養。#2171 把 `[^10]`–`[^12]` 從 alt 拿掉之後三條 Wikimedia 出處成了孤兒，在三張圖下各補一行圖片來源接回。同一筆補四篇的 `_slug-map.json`（逐鍵插在檔頭，不重排）與 `curation: incubating`，〈鐵窗花〉回連〈花磚〉。

〈花磚〉是哲宇 12-03 點名的 ARTICLE-INBOX P0。投稿約 2,270 字，技法、淡陶以外的廠名、堀込憲二的年代說、佛手蘋果的寓意出處都還沒寫到，所以 NEW 記進 DONE-LOG，條目轉 EVOLVE 並維持 P0，不自行降級。〈企鵝〉第 46 行連到投稿者自己的 `penguin.penchan.co`，站內已有三篇同樣的「📍 延伸導覽」前例，沒有任何判例或佇列條目，本班不擋。

致謝照 burst 規則每位一則：iigmir、tboydar、CKS40660 各一則，p3nchan 今天累計十個 PR，合成一則放在 #2168。給 p3nchan 那則一開始寫「183 條網址」，其中 6 條是〈花磚〉的，發出後改成 177。

## 收官 checklist

| 檢查項                                     | 狀態                                                              |
| ------------------------------------------ | ----------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄               | ✅                                                                |
| Timestamp 精確                             | ✅ commit 窗取 `git log %ai`；收官分鐘數寫 23:3x                  |
| Handoff 三態已審視                         | ✅                                                                |
| CONSCIOUSNESS 反映最新狀態                 | ❌ 本班不碰，維護側 session 範圍外                                |
| 自我檢查工具 PASS                          | ✅ 動到的十個內容檔兩把 profile 皆 hard=0；observer-queue-lint 過 |
| 本 cycle merge 的 PR 都過 hard gate        | ✅ 6/6：紅旗零命中、ARMED、兩把 profile、腳註抽驗、slug gate      |
| main CI                                    | ⚠️ 開場 RED 0；`cc8c43d5f9` 的 Deploy 收官時還在跑                |
| 斷鏈 audit                                 | ❌ 本班沒跑，12-05 am 班剛跑過 0.05%                              |
| 有 fresh issue 的 cycle 至少一件修掉或寫明 | n/a 本班任務範圍只有 PR，issue 歸 routine maintainer              |

## Handoff 三態

繼承 `2026-12-05-224728-threads-viral`：範圍外，未重探，原樣往下傳。

- [ ] pending（收件：哲宇，#2172）用語庫走哪條路與讀者回覆。母 session 轉述哲宇已選乙、主 checkout 實作中，本班沒碰
- [ ] pending（收件：下一班 data-refresh 或能跑 GA 的班）12-06 看這波流量的第二天留存

本 session 新 handoff：

- [x] ~~線上 open PR 9 個全數有結論（6 合併、3 依 #132 保留）~~
- [ ] pending（收件：哲宇，OBSERVER-QUEUE #139（待決））#132 的判準，以及 description 批次 PR 裡非政治人物的條目能不能先合。推薦 A；若選 A，下一個維護班照 #2170 做法處理 #2117、#2125
- [ ] pending（收件：寫作席位 `/twmd-rewrite`，ARTICLE-INBOX〈台灣花磚〉EVOLVE P0）補技法、產地廠名、年代學術說、母題寓意出處
- [ ] pending（收件：babel 產線）今晚合併的四篇新文已有 slug，十二語譯本照新版同步
- [ ] pending（收件：任何碰 git 維護的班）本 worktree 跑 `git log -S` 時報 commit-graph 指到不存在的物件（`a632006672`），fetch 與 merge 都正常，沒查是否只影響這個 worktree

## Beat 5 — 反芻

#2170 這一題，兩份前例給的答案不一樣，而我讀到的順序決定了我先想到哪一個。12-04 那則留言寫得很清楚「我沒有替你動手拆，因為那會改掉你送件的範圍」，12-02 的 memory 寫的是合併後把描述留回原樣。這次選後者，理由是它同時做到「合格的先上線」與「政治人物那條不動」，但我也知道下一班如果先讀到 12-04 的留言，會做出相反的事。把它寫成 #139 是為了讓這件事只需要被決定一次。

查核那一段，可達性 0 個 404 很容易讓人以為驗完了。〈民主實驗室〉的 54 條裡有 22 條是 403，正好包含 DTL 自己的聲明與美國政府補助紀錄，也就是整篇最容易被質疑的資金段落。真正讓我放心的是一條一條讀到原文，curl 讀不到就換 Wayback，換不到就寫讀不到。

🧬

---

_v1.0 | 2026-12-05 23:3x +0800_
_session maintainer-pr-sweep — 母 session 轉來哲宇截圖的 9 個 open PR_
_誕生原因：Threads 推薦文帶來萬人流量的同一晚，哲宇要把線上 PR 清掉_
_核心洞察：(1) 兩份前例答案不同時，下一班做什麼取決於先讀到哪份，該寫成佇列題讓它只決定一次 (2) 腳註可達性零 404 不等於驗過，403 的那批正好是最該讀的資金來源_
