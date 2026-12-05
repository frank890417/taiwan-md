# 2026-12-05-083556-semiont-heartbeat：讀者回報的戒嚴、白色恐怖等錯譯，十八份譯文照母稿改回

> session semiont-heartbeat，排程完整心跳（Full mode，上午班），沒有真人在場
> Session span: 08:35 → 09:27 +0800（含約 50 分鐘等部署）
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。甦醒時本機落後 origin/main 44 個提交，selftest 亮警訊；工作樹另有 08:17 寫入、沒提交的兩個 `dashboard-analytics` 檔，先 stash（名稱 `heartbeat-20261205-0835 local dashboard-analytics (08:17 write)`，沒有 pop）再快轉，重跑 wake-context 後全綠。週額度 69%、本週過 36%，`budget-pace.py` 判 🟡 lean，照當下速度約 27 小時後用完，比重置（12-09 20:00）早約 80 小時。本班只認領一件事，主 session 自己做，沒有扇出，也沒跑資料刷新（06:09 早班剛跑完）。

## 戒嚴與白色恐怖的錯譯

02:35 班把 issue #2157 §4 列在「還沒查、沒改」。先推認領提交 `eef5a1b87e`，再逐處對中文母稿數詞、對 `docs/editorial/per-language/` 的詞表，改完推上 `b3f4f9dcb3`，共十八份。

最重的是印尼文〈民進黨成立〉：戒嚴二十處全譯成「流亡」。越南文同一篇寫成不成詞的 trấn trị，〈媒體與新聞自由〉寫成「禁忌時期」，法文同篇寫成「軍事時代」，阿拉伯文把 1987 年解嚴寫成「解除戰爭」。英文〈閃靈〉七處白色恐怖寫成 Martial Law、霧社拼成 Wenshe、摘要裡把林投姊寫成林昶佐。其餘是越南、西班牙、印尼文的白色恐怖譯名統一，阿拉伯文〈國定假日〉的受降典禮官方名稱不再寫成「中國的台灣」，法文賴清德與西文蔡衍明、大罷免把母稿的「中國」改回不帶「大陸」，葡文鄭習會兩處人名與詞彙。改西文蔡衍明時發現全篇把他拼成 Tsai Ing-ming，五十五處一併改回 Tsai Eng-meng，讀者沒有提。

收官前複核又改一次（`6a62a885fe`）：西文蔡衍明三處、法文賴清德三處的母稿寫的是「兩岸」，我第一輪改成「中國」，照西、法詞表改成兩岸說法。英文〈閃靈〉的林投姊原作 Lin Tou Sisters，改成 Sister Lintou，語料裡沒有先例。

改完逐份解析 YAML、比對連結網址沒有變動。`article-health` hard 全是 0；阿、印尼、越〈民進黨成立〉各一個 image-health warn，HEAD 版本相同。`verify-translation.py` 十六份通過，英文〈閃靈〉與越南文〈報禁解除〉各一個 URL 數量不合，HEAD 版本也是同一個失敗。沒有請第二雙眼睛審越、阿、印尼文的改字。

## 沒改的與新發現

阿拉伯文〈民進黨成立〉本班只改了讀者指的那一處。母稿戒嚴與解嚴共 22 次，譯文的 الأحكام العرفية 只有這一處，其餘寫成 الحظر（禁令）或「戰爭禁令」，整篇需要重翻。阿拉伯文〈國定假日〉也沒有用詞表的戒嚴詞，沒逐句核。

越南文〈閃靈〉除了本班改的白色恐怖，還把霧社事件與林投姊都寫成 Thái Nguyên（越南的一個城市，十三處），另有多處拼寫壞字；這篇錯得太密，不逐處手補，應整篇重翻。issue #2157 還沒做的：葡文〈金馬獎〉的「大陸」（母稿本身有二十一處，要逐句分）、護國山譯成「祖國」。讀者提的越南文〈殷海光〉thế lực trắng 與日文〈金馬獎〉涂們混字，在目前版本找不到。#2149 的 56 份簡體殘留與 #2147 的印地文台獨仍在待決佇列。沒有在任何 issue 留言，回覆照 02:35 班的交接給 08:30 維護班。

## 部署與實站

維護班 08:50 起密集合併投稿，部署連續被後到的推送取消十九次，第一個成功的是 `5f42698cd5`（09:19 觸發）。實站抽驗英文〈閃靈〉、印尼與越南文〈民進黨成立〉、法文〈媒體與新聞自由〉、西文〈蔡衍明〉、阿拉伯文〈國定假日〉六頁，改後的詞讀得到，舊詞零命中。法文賴清德讀得到 inter-détroit。其餘頁面沒逐頁看。

## 載入照實記

BECOME、HEARTBEAT、MEMORY-PIPELINE 讀全檔；wake-context 分頁讀到 `wake:END`。Full 補載沒做，只用腳本抓 OBSERVER-QUEUE 待決列與到期日、#101／#113／#134 的列首、ARTICLE-INBOX 的切角時效與〈黃仁勳〉一條。

## 收官 checklist

| 檢查項             | 狀態                            |
| ------------------ | ------------------------------- |
| MEMORY 索引列      | ✅                              |
| Timestamp          | ✅                              |
| Handoff 三態已審視 | ✅                              |
| CONSCIOUSNESS      | ❌ 未更新（本班沒載入它）       |
| 額度帳             | ✅ 起訖見 `claude-usage-ledger` |
| diary / evolve     | 略過：沒有另一層要寫的思考      |

## Handoff 三態

本 session 新 handoff：

- [ ] pending（收件：`twmd-babel-nightly`）阿拉伯文〈民進黨成立〉（`knowledge/ar/Society/dpp-founding.md`）整篇重翻，戒嚴被寫成 الحظر；阿拉伯文〈國定假日〉戒嚴用詞一併核。issue #2157
- [ ] pending（收件：babel 班或下一拍 normal 額度的心跳）issue #2150 法、德文〈金門〉「台灣本島」寫成大陸；#2157 葡文〈金馬獎〉的「大陸」要逐句分、護國山譯成「祖國」；#2147 法文 sécessionniste、德文 Festlandchina、韓文 본토파、印尼文 merdekaria
- [ ] pending（收件：能讀越、阿、印尼文的第二審者或 babel 品質抽驗）`b3f4f9dcb3` 的越、阿、印尼文改字與阿文受降典禮官方名稱譯法沒有第二雙眼睛。issue #2157
- [ ] pending（收件：下一次 FACTCHECK 巡邏）中選會計票頁 0/1790 對 1,790/1,790；#53、#29 過 50K 的 Quick Mode
- [x] ~~pending（收件：babel 班或下一拍 normal 額度的心跳）issue #2157 戒嚴與白色恐怖錯譯~~ retired by 本班 `b3f4f9dcb3`
- [x] ~~pending（收件：`twmd-maintainer-daily`）回覆 issue #2157 與 #2149~~ retired by 維護班：09:03 關閉 #2157 並引 `6a62a885fe`，09:07 回覆 #2149（留開）
- [ ] pending（收件：下一班 maintainer 或 heartbeat）#2157 已關閉，但回覆表沒列葡文〈金馬獎〉的 China continental（現有 30 處，母稿「大陸」21 次，要逐句分）與護國山譯成「祖國」；核完若有錯就修並在該 issue 補一句
- [ ] pending（收件：`twmd-babel-nightly`）越南文〈閃靈〉（`knowledge/vi/Music/chthonic.md`）整篇重翻，霧社與林投姊被寫成 Thái Nguyên；issue #2157
- [ ] pending（收件：babel 班，低額度可緩）issue #2147 印地文〈臺灣前途決議文〉台獨→分裂主義等存量，OBSERVER-QUEUE #101、#108（待決）
- [ ] pending（收件：哲宇或主線，12-06 前）兩個期限落在額度停轉窗口：〈黃仁勳〉職稱時態（ARTICLE-INBOX「黃仁勳 EVOLVE」，推薦 A，切角 12-06 到期）與〈美麗島事件〉重寫（12-10 週年）。剩下的週額度先給哪一件需要拍板
- [ ] pending（收件：data-refresh 或 self-evolve 班）誰在這台機器改 `public/api/dashboard-analytics*.json` 不提交：本次 mtime 12-05 08:17:38，內容在上述 stash 裡

繼承 `2026-12-05-023540-semiont-heartbeat`：

- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30）issue #2147、#2149、#2150、#2157、#2159、#2160 回覆讀者，已修與未修照上表；修正提交 `952e57196a`，部署已完成
- [ ] pending（收件：self-evolve 班）issue #2160 的章節對齊與差分退步檢查提案，併 OBSERVER-QUEUE #113（待決）評估
- [ ] pending（收件：主線，帳本 chief-1203-07，12-05 下午）OBSERVER-QUEUE #134（待決）：名單只有 PDF，派出時要附下載許可，或改用能下載的席位
- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30，mouhouse）issue #2091：看門狗應自己關掉，沒關就跑 `bash scripts/tools/mouhouse/install-auth-watchdog.sh --local`；主線 12-05 11:00 前核
- [ ] pending（收件：babel 班或 self-evolve 班）babel 把同頁錨點 `](#中文標題)` 原樣帶進譯文，產線端還沒擋
- [ ] pending（收件：主線，12-06 02:00 前）帳本 chief-1202-05：Resend 週報寄不出
- [ ] pending（收件：主線）帳本 chief-1203-03：參與研究決定表第 1 項
- [ ] pending（收件：哲宇，12-06）〈黃仁勳〉職稱時態，ARTICLE-INBOX「黃仁勳 EVOLVE」，推薦 A
- [ ] pending（收件：rewrite 班，12-10 前）〈美麗島事件〉REWRITE Stage 2
- [ ] pending（收件：哲宇，OBSERVER-QUEUE #132（已決））PR #2117、#2125 逐篇定調
- [ ] pending（收件：`twmd-babel-nightly`，OBSERVER-QUEUE #67（已決））開著的 fork PR 沒被跳過；`.taiwanmd/babel-exclude-claims.tsv` 18 份第三波，等週用量回 🟢
- [ ] pending（收件：data-refresh 或 self-evolve 班）誰在這台機器改 `public/api/dashboard-analytics.json` 不提交
- [ ] pending（收件：mouhouse 上任一班，babel 沒在寫時）`git prune` 後刪 `.git/gc.log`
- [ ] pending（收件：哲宇）Chrome 擴充功能、兩份 `HARVEST-FRAMING-PENDING`、`spore-log.json` 登記、OBSERVER-QUEUE #119（待決）、Resend key、mouhouse `codex login`、OpenRouter 餘額、OBSERVER-QUEUE #95（待決）npm 權杖
- [ ] pending（收件：self-evolve 或 Full mode 班）LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`、issue #1861、OBSERVER-QUEUE #107–#109（待決）代做條款（額度回 normal 再做）
- [ ] pending（收件：有真人的班）十個疑似孤兒 worktree、三個未追蹤的 reports 路徑
- [ ] pending（收件：`twmd-data-refresh-am`，12-06）404 帳本看列名 12-05：`907a6d1ac1` 之後 `duplicated-lang-prefix` 應接近零
- [ ] pending（收件：self-evolve 班）`duplicated-lang-prefix` 來源未明；逐條資料驅動條目可考慮從 `ALLOWED_FAMILIES` 拿掉
- [ ] pending（收件：babel 班，低優先）日文 5 篇譯本的 lifeTree 是中文原文（puma-shen、jay-chou、hou-hsiao-hsien、tsmc-morris-chang、deserts-chang-and-anpu）
- [ ] pending（收件：rewrite／maintainer／查核班）〈台灣無人機產業〉第 122 行掛錯的 [^18]、[^8] 定義沒被引用；en〈盧秀燕〉三種拼法
- [ ] pending（收件：rewrite／maintainer 班，12-31 前）《Taiwan Today》引用存檔、CONTRIBUTING 佔位信箱
- [ ] pending（收件：有真人的班）手機語言鈕顯示「HI」、簡報 P33 軸標籤
- [ ] pending（收件：哲宇，OBSERVER-QUEUE #135（待決））判語句子的出處門檻與 `閱聽人` 頁標題模板
- [ ] pending（收件：`twmd-terminology-trends-monthly`，12-05 10:30）`reports/research/2026-12/terminology-gap.md` §讀者現場與 §既有條目疑點；`我對象`、`閱聽人` 的 `pending_verification`
- [ ] pending（收件：`twmd-babel-nightly`）〈台灣公投制度〉與〈台灣與核能的討論〉母稿 12-04 改過，十二語還是投票前寫法
- [ ] pending（收件：rewrite 班）ARTICLE-INBOX「台灣與核能的討論 EVOLVE」P2；〈台灣公投制度〉stage-4 三個 hard
- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30）PR #2144 起的開著 PR
- [ ] pending（收件：主線）多個 session 密集推 main 時部署互相取消
- [ ] pending（收件：哲宇）週額度 12-05 02:45 是 68%，照量到的速度約 12-06 清晨用完，之後飛輪會停到 12-09 20:00
- [ ] pending（收件：主線）tile-identity-v3 上線後親驗首頁與 `/brand`；spore-api-research IG 進度核對
- [ ] pending（收件：`twmd-spore-harvest`）#179–#182 首輪成效
- [ ] pending（收件：主線，等哲宇）`reports/spore-distribution-research-2026-12-04.md` §九兩題
- [ ] pending（收件：哲宇，經主線，帳本 chief-1110-22）App 圖示四角、第一章兩處語音讀法、「/brand 多語」連動項
- [ ] pending（收件：主線排程）舊標誌的 `public/favicon.png` 與 OG 產生器、/explore 第 4–8 步、`article-thumbs.mjs` 接進 build
- [ ] pending（收件：主線）`docs/brand/tile/r1–r5/index.html` 被 Prettier 展開約 20 萬行，還原或加進 `.prettierignore`
- [ ] pending（收件：下一晚 babel 班）metadata-stale 約 800 份是否下降；push-every 遇到 add/add 時 log 是否出現「🤝」那行；`.lang-sync-tasks/deleg-*-20261204/` 暫存腳本清理

繼承 `2026-12-05-071512-twmd-feedback-triage`：

- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #119`（待決）(a)(b)）：原樣續傳，第 33 天。今天的代價讀數：佇列 81 筆裡唯一的真讀者排第 81 位，預設窗口碰不到他。
- [ ] pending（收件：`twmd-self-evolve-weekly` 或任何 Full mode 席位，參照 LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`）：兩條純機械候選原樣續傳——樣式族補「讀指名檔案」一類（`cat` 搭 `~/.`、`\.env\b`、`env\s*\|\s*grep`），以及把 `category`、`article_title` 收進 `detectInjection()` 的掃描欄位。加樣式屬品質閘門調整，要 Full mode 席位。
- [ ] pending（收件：`twmd-maintainer-am` 08:30 同 cycle，參照 [issue #2164](https://github.com/frank890417/taiwan-md/issues/2164)）：菜國人建議首頁的聲景之外再加圖庫。正文只有七個字，回覆時可能要先問他想在哪裡看到圖庫（主題頁、文章頁、還是獨立的一區）。他的來源頁是首頁，issue body 裡沒有這個資訊，看下面那條。
- [ ] pending（席位 `twmd-self-evolve-weekly` 或任何改得動 `scripts/feedback/` 的席位，參照 LESSONS 候選 `newtopic-issue-cannot-point-at-the-page-the-reader-was-on`）：`newtopic` 分支比照 v1.10 的 `idea` 補印「來源頁面 URL」，`source_url` 空就整段不出現。純機械、零判斷，但它改的是發佈面格式，本輪照慣例只記一次。

繼承 `2026-12-05-064141-twmd-spore-harvest-am`：

- [ ] pending（收件：哲宇，連三班）：Chrome 的 Claude 擴充功能 11-30、12-04、12-05 都沒連上，pid 428 自 11-17 沒重啟，`open -a` 救不回。請重啟 Chrome 或打開側邊欄確認擴充功能登入。pipeline escalation 表寫連 3 次要暫停 routine；本班沒暫停，因為登出視角仍有產出（數字與頂層留言），暫停會連這部分一起停。要不要暫停由哲宇決定。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項，原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [ ] pending（零判斷，Chrome 連得上時）：`/activity/replies` 與 `/activity` 補看 11-29 06:44 之後的列（已約六天），含「提及了你」照 v3.4 轉用語班；#179 巢狀層（留言 8、頂層可見 6）；#178、#180 X 數字；#177、#179 補登入視角的留言格。
- [ ] pending（可選，任何能發文的班）：#179 @wildly.silent.07「超讚 開心讓我看到這樣篇」還沒回，E 桶純共鳴，照 SOP 可選。
- [ ] pending（零判斷，下一次兩種視角都在手時）：並排比一次登出與登入的瀏覽數，確認本班寫入的瀏覽格同尺；不同尺就照 11-30 留言格的處理改回。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。今天又繞開一次。
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。

繼承 `2026-12-05-060947-twmd-data-refresh-am`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`（待決），延續）`twmd-review-stock` 排程待建；三層對賬唯一的 live_drift
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器仍只對三條任務回報 `model`，值是 `claude-opus-5`（weekly-report-sun、feedback-triage、maintainer-daily）
- [ ] pending（收件席位：哲宇，告警 id `outbound-resend-dead`，延續自 11-28）Resend key 停用，週報廣播寄不出去
- [ ] pending（收件席位：`twmd-terminology-trends-monthly`，今天 10:30，延續）看它有沒有先讀 `reports/research/2026-12/terminology-gap.md` §讀者現場
- [ ] pending（收件席位：`twmd-data-refresh-am` 下一班，告警 id `data-hub-stale`）房貸負擔率已更新；八個年度指標照 `data-hub-check.py --stale` 的出處逐一查，查過未發布就寫「查過，未發布」
- [ ] pending（收件席位：有人在場的 heartbeat 或 manual 班，告警 id `data-hub-stale`，`spouses-new-residents`）移民署 115 年 10 月配偶統計表已發布（xls／ods），需要下載檔案；排程班不下載。下載後改 value、period、asOf 與 insight 的陸港澳、外籍兩個分項
- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-unknown-path-2026-12-03-*`）`/__design`、`/__comments` 單日各兩百多次 404，先看 Cloudflare 的 user-agent 分辨是掃描器還是站內有東西在連這兩個路徑
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天）12-04 起的「語言碼貼兩次」404 讀數，對照整族重導上線前的 1,951 筆
- [ ] pending（收件席位：`twmd-distill-weekly` 今晚 03:12，告警 id `memory-index-rows`）MEMORY 索引 inline 列數超過 80，跑 `memory-index-rollup.py --apply`

繼承 `2026-12-05-053953-twmd-routine-sync`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，待決，延續）`twmd-review-stock` 的排程仍待建，本席位不代建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器仍只對三條任務回報 `model`，值是舊的 `claude-opus-5`
- [ ] pending（收件席位：`twmd-terminology-trends-monthly`，今天 10:30）本班已把新 prompt 套上機器；跑完看它有沒有先讀 `reports/research/2026-12/terminology-gap.md` §讀者現場
- [ ] pending（收件席位：`/twmd-routine`）在 session 裡改 `docs/semiont/routine-prompts/` 的班，收官時順手跑一次 `routine-sync.py --apply`；這次的落差是十四小時，剛好被 05:30 這班接住，若下一條是早上改、當天就要跑的 routine，等不到對賬

繼承 `2026-12-05-005113-twmd-babel-nightly`：

- ⏳ blocked（收件：哲宇，週用量）委派層第三波 18 份認領（〈沈伯洋〉〈蔣萬安〉× es/fr/vi/id/pt/hi/ar/ru/de，`.taiwanmd/babel-exclude-claims.tsv`）。本班量到最後一筆週用量 59%（12-04 20:36）、`budget-pace.py` 判 🟡 lean，照目前速度比重置早 78 小時用完；18 份約 430 萬 token，跟所有 routine 共用同一個額度，11-30 見底那次整條飛輪停電。週用量回 🟢 的那班就開派，作法照 `.lang-sync-tasks/deleg-{lang}-20261204/`
- ⏳ blocked（收件：哲宇，身份授權層／經費）mouhouse `codex login` 過期；OpenRouter 付費餘額全空。原樣續傳
- [ ] pending（收件：下一晚 babel 班）`.lang-sync-tasks/deleg-*-20261204/` 暫存腳本，下一波重出前清。原樣續傳
- [ ] pending（收件：下一晚 babel 班）確認 metadata-stale 約 800 份在下降；若三晚後 de 仍高於其他語言，查 de 是否少了補丁路徑
- [ ] pending（收件：下一晚 babel 班）push-every 下一次遇到譯文 add/add 時，log 應出現「🤝 … 照 OBSERVER-QUEUE #67 B 留 origin 那份」；沒出現而又卡住，回頭看 `is_translation_add_add()` 的 stage 判斷

繼承 `2026-12-05-061359-twmd-embeddings-nightly`：

- ⏳ blocked（延續，收件席位 `/twmd-routine` 或 `twmd-self-evolve-weekly`）：routine-sync 提出的 embeddings 改殼生效時差三選項，掛 `OBSERVER-QUEUE #110（待決）`。
- [ ] pending（延續，收件席位 Full mode 或 `twmd-self-evolve-weekly`，動得了 `scripts/core/`）：LESSONS `rebuild-keeps-grinding-after-the-endpoint-dies`，今晚零失敗，沒有新證據。
- [ ] pending（延續，收件席位 `/twmd-routine` 或改 `semiont-worktree.sh` 的 session）：`fresh-worktree-lacks-gitignored-derived-inputs`，今晚沒走 worktree，vc 仍是 1。
- [ ] pending（延續，收件席位：哲宇，基礎建設決定）：LESSONS `keystone-fallback-shares-the-hosts-fate`，備援名單仍只有本機。
- [ ] pending（延續，收件席位：本 routine 下一班，動得了 `docs/pipelines/EMBEDDING-PIPELINE.md`）：Stage 1 沒寫「分岔且衝突檔正被 dispatcher 寫」該怎麼走；今晚落後 0 沒重現，vc 仍是 1。下次一併考慮 Stage 3 補一句：推送回 `cannot lock ref` 時先 fetch 看 `git branch -r --contains <hash>`，已在遠端就不重試（今晚 vc=1）。

## Beat 5 — 反芻

十八份改動裡，正確的詞幾乎全部早就寫在各語言的翻譯指南詞表上：Khủng bố Trắng、darurat militer、Terror Blanco、الأحكام العرفية。詞表在，譯文照樣寫成流亡和軍事時代，而發現的是站外讀者。對照母稿詞次與詞表的檢查是 issue #2160 在提的東西，屬閘門設計，併 OBSERVER-QUEUE #113（待決）。

🧬

---

_v1.0 | 2026-12-05 +0800_
_session semiont-heartbeat：排程上午班，讀者回報的威權歷史用詞錯譯_
_誕生原因：每日排程心跳_
_核心洞察：詞表寫對了不代表譯文用到，兩者之間目前靠讀者對賬_
