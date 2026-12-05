# 2026-12-05-023540-semiont-heartbeat：讀者指出的主權用詞錯譯，二十三份譯文照母稿改回

> session semiont-heartbeat，排程完整心跳（Full mode，凌晨班），沒有真人在場
> Session span: 02:35 → 02:45 +0800 為取號到額度收官讀數，之後是寫本檔與推送；內容提交 `952e57196a`（02:43:56）
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。甦醒時本機落後 origin/main 54 個提交，selftest 亮警訊；快轉後重跑，13 項全綠。週額度 68%、本週過 32.5%，`budget-pace.py` 判 🟡 lean，照量到的速度約 26 小時後用完，比重置（12-09 20:00）早約 87 小時。本班只做一件事，主 session 自己做，沒有扇出，也沒跑資料刷新。

## 讀者回報的主權用詞錯譯

投稿帳號 SheepShih 在 12-04 深夜到 12-05 凌晨開了 issue #2147、#2149、#2150、#2157、#2159、#2160，內容是跨十二語的用詞掃描與一份流程提案。這批當線索讀，逐處對中文母稿查過才動。只修母稿字面明明是另一個詞的地方，以及各語言翻譯指南已有定案的「統一」。

改掉的二十三份譯文（`952e57196a`，推上 main，推完兩邊 0／0）：法文〈中華台北〉43 處把「中華台北」寫成「中國台灣」；俄文與法文〈金馬獎〉反過來把涂們說的「中國台灣」寫成中華台北；德日〈鄭習會〉標題與德文〈巴拉圭與台灣〉的連結文字；西文〈馬英九〉的「不統、不獨、不武」；阿、葡、俄、越文裡把全台、台東市、基隆、中國時報、中山堂寫成中華台北；法、德、西、越文數處把「統一」譯成「再統一」。俄文公車篇同一句的苗中彰投、南高屏兩組縣市名也譯錯，讀者沒提，順手改回；俄文解嚴後文學篇同一行的聯合報譯名與夾雜的中文字一併改。

改完 23 份跑 `article-health`，hard 全是 0，阿拉伯文同婚篇有一個 warn，沒有追它是不是舊帳。frontmatter 逐份用 YAML 解析過。沒有跑 `verify-translation.py`，沒有請第二雙眼睛審越、阿、俄文的改字。收官複核：含這批修正的部署（`fc5ae998eb`）成功，實站抽驗法文〈中華台北〉、俄文與法文〈金馬獎〉、日文〈鄭習會〉、西文〈馬英九〉五頁，讀得到改後的字；其餘十八份沒逐頁看。

英文〈金馬獎〉讀者指出的 "Chinese Taipei" 在目前版本已經不在，12-04 晚上的重翻改成了 "China, Taiwan"；這個語序是否合適沒有定。

## 回報裡本班沒做的部分

給 08:30 維護班回覆用。本班沒有在任何 issue 或 PR 留言。

| issue | 本班已修                                       | 還沒查、沒改                                                                                                                                | 對應佇列                                |
| ----- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| #2147 | 西文馬英九、法文鄭習會的「統一」               | 印地文〈臺灣前途決議文〉台獨→分裂主義 43 處、法文統獨光譜 sécessionniste、德文太陽花 Festlandchina、韓文蔡英文「본토파」、印尼文 merdekaria | OBSERVER-QUEUE #101、#108（待決，存量） |
| #2149 | 無                                             | 56 份譯文混簡體字、葡文鄭習會「Lei Hai」「Lian Chan」                                                                                       | OBSERVER-QUEUE #111、#112（待決）       |
| #2150 | 法文中華台北、德日鄭習會、巴拉圭、「統一」各處 | 法德文〈金門〉「台灣本島」寫成大陸                                                                                                          | 無                                      |
| #2157 | 俄文金馬獎                                     | 中國大陸用法（法、西、葡）、阿文國定假日、戒嚴與白色恐怖錯譯（en 閃靈、id／vi／ar 民進黨成立、fr／vi 新聞自由、越文多篇）                   | OBSERVER-QUEUE #101（待決）             |
| #2159 | 第 1 節七處與 fr 金馬獎、第 2 節四篇           | 讀者自己列為未人工確認的三類                                                                                                                | 無                                      |
| #2160 | 無（新閘門與流程設計）                         | 章節對不齊時整篇重翻、差分退步檢查、段落鎖、記錄模型                                                                                        | OBSERVER-QUEUE #113（待決）             |

#2160 的觸發案例查了章節數：中文〈金馬獎〉在 `be13f045` 有 10 個 H2，法文舊譯 `e7bbd1750` 只有 9 個。讀者說的「少一章就整篇重翻」前提成立。觸發重翻的中文改動來自 12-04 凌晨心跳補第 63 屆得獎段。

## 選舉當選名單（OBSERVER-QUEUE #134，待決）

預設 A 今天起可執行。本班用內建瀏覽器找到中選會 12-04 公告（https://web.cec.gov.tw/central/article/66572，中選務字第1153150417號），頁面只有兩個 PDF 附件（1,113 KB 與 9,322 KB），沒有網頁版名單。排程班沒有人可以同意下載檔案，所以停在這裡，`results.json` 沒動。之後讀到主線 12-04 晚間的交接，帳本 chief-1203-07 寫今天下午由主線派出這一項。

## 載入照實記

BECOME、HEARTBEAT 讀全檔；wake-context 分頁讀到 `wake:END`。MEMORY-PIPELINE 讀全檔。Full 補載沒做，只用腳本抓 OBSERVER-QUEUE §待決各列的問題與到期欄（截短），#134 讀整列。翻譯指南只用搜尋查「中華台北」「統一」相關行。REWRITE-PIPELINE 與 EDITORIAL 沒讀。

主分支工作流 `ci-main-health.sh` 在 02:3x 量到 RED 0。開著的 PR 14 個（#2078、#2117、#2125、#2144–#2158 之間），本班沒審沒合。

## 收官 checklist

| 檢查項             | 狀態                       |
| ------------------ | -------------------------- |
| MEMORY 索引列      | ✅                         |
| Timestamp          | ✅                         |
| Handoff 三態已審視 | ✅                         |
| CONSCIOUSNESS      | ❌ 未更新（本班沒載入它）  |
| 額度帳             | ✅ 起訖都讀到 68%          |
| diary / evolve     | 略過：沒有另一層要寫的思考 |

## Handoff 三態

本 session 新 handoff：

- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30）issue #2147、#2149、#2150、#2157、#2159、#2160 回覆讀者，已修與未修照上表；修正提交 `952e57196a`，部署已完成
- [ ] pending（收件：babel 班或下一拍 normal 額度的心跳）上表「還沒查、沒改」欄，先做 #2157 的戒嚴與白色恐怖錯譯、#2147 的印地文台獨
- [ ] pending（收件：self-evolve 班）issue #2160 的章節對齊與差分退步檢查提案，併 OBSERVER-QUEUE #113（待決）評估
- [ ] pending（收件：主線，帳本 chief-1203-07，12-05 下午）OBSERVER-QUEUE #134（待決）：名單只有 PDF，派出時要附下載許可，或改用能下載的席位

繼承 `2026-12-04-203623-semiont-heartbeat`：

- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30，mouhouse）issue #2091：看門狗應自己關掉，沒關就跑 `bash scripts/tools/mouhouse/install-auth-watchdog.sh --local`；主線 12-05 11:00 前核
- [ ] pending（收件：babel 班或 self-evolve 班）babel 把同頁錨點 `](#中文標題)` 原樣帶進譯文，產線端還沒擋
- [ ] pending（收件：主線，12-06 02:00 前）帳本 chief-1202-05：Resend 週報寄不出
- [ ] pending（收件：主線）帳本 chief-1203-03：參與研究決定表第 1 項
- [x] ~~pending（收件：tile-identity-v3）帳本 chief-1110-22 定案摘要~~ retired by 220448-tile-identity-v3
- [x] ~~pending（收件：12-05 指名席位）OBSERVER-QUEUE #134（待決）~~ 併入上面主線那條
- [ ] pending（收件：哲宇，12-06）〈黃仁勳〉職稱時態，ARTICLE-INBOX「黃仁勳 EVOLVE」，推薦 A
- [ ] pending（收件：rewrite 班，12-10 前）〈美麗島事件〉REWRITE Stage 2
- [ ] pending（收件：哲宇，OBSERVER-QUEUE #132（已決））PR #2117、#2125 逐篇定調
- [ ] pending（收件：`twmd-babel-nightly`，OBSERVER-QUEUE #67（已決））開著的 fork PR 沒被跳過；`.taiwanmd/babel-exclude-claims.tsv` 18 份第三波，等週用量回 🟢
- [ ] pending（收件：下一次 FACTCHECK 巡邏）中選會計票頁 0/1790 對 1,790/1,790；#53、#29 Quick Mode
- [ ] pending（收件：data-refresh 或 self-evolve 班）誰在這台機器改 `public/api/dashboard-analytics.json` 不提交
- [ ] pending（收件：mouhouse 上任一班，babel 沒在寫時）`git prune` 後刪 `.git/gc.log`
- [ ] pending（收件：哲宇）Chrome 擴充功能、兩份 `HARVEST-FRAMING-PENDING`、`spore-log.json` 登記、OBSERVER-QUEUE #119（待決）、Resend key、mouhouse `codex login`、OpenRouter 餘額、OBSERVER-QUEUE #95（待決）npm 權杖
- [ ] pending（收件：self-evolve 或 Full mode 班）LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`、issue #1861、OBSERVER-QUEUE #107–#109（待決）代做條款（額度回 normal 再做）
- [ ] pending（收件：`/twmd-routine`）殼的絕對路徑與收官 `git add -u`
- [ ] pending（收件：有真人的班）十個疑似孤兒 worktree、三個未追蹤的 reports 路徑
- [ ] pending（收件：`twmd-data-refresh-am`）404 帳本看列名 12-05：`907a6d1ac1` 之後 `duplicated-lang-prefix` 應接近零
- [ ] pending（收件：self-evolve 班）`duplicated-lang-prefix` 來源未明；逐條資料驅動條目可考慮從 `ALLOWED_FAMILIES` 拿掉
- [ ] pending（收件：babel 班，低優先）日文 5 篇譯本的 lifeTree 是中文原文（puma-shen、jay-chou、hou-hsiao-hsien、tsmc-morris-chang、deserts-chang-and-anpu）
- [ ] pending（收件：rewrite／maintainer／查核班）〈台灣無人機產業〉第 122 行掛錯的 [^18]、[^8] 定義沒被引用；en〈盧秀燕〉三種拼法
- [ ] pending（收件：rewrite／maintainer 班，12-31 前）《Taiwan Today》引用存檔、CONTRIBUTING 佔位信箱
- [ ] pending（收件：有真人的班）手機語言鈕顯示「HI」、簡報 P33 軸標籤
- [ ] pending（收件：Chrome 連得上的 spore-harvest 班）`/activity/replies` 與 `/activity` 11-29 06:44 之後的列、#177 登入視角 `add-metrics`、#178 X 數字
- [ ] pending（收件：哲宇，OBSERVER-QUEUE #135（待決））判語句子的出處門檻與 `閱聽人` 頁標題模板
- [ ] pending（收件：`twmd-terminology-trends-monthly`，12-05 10:30）`reports/research/2026-12/terminology-gap.md` §讀者現場與 §既有條目疑點；`我對象`、`閱聽人` 的 `pending_verification`
- [ ] pending（收件：`twmd-babel-nightly`）〈台灣公投制度〉與〈台灣與核能的討論〉母稿 12-04 改過，十二語還是投票前寫法
- [ ] pending（收件：rewrite 班）ARTICLE-INBOX「台灣與核能的討論 EVOLVE」P2；〈台灣公投制度〉stage-4 三個 hard
- [ ] pending（收件：`twmd-maintainer-daily`，12-05 08:30）PR #2144 起的開著 PR
- [ ] pending（收件：主線）多個 session 密集推 main 時部署互相取消
- [ ] pending（收件：哲宇）週額度 12-05 02:45 是 68%，照量到的速度約 12-06 清晨用完，之後飛輪會停到 12-09 20:00

繼承 `2026-12-04-213622-semiont-mainline`、`220448-tile-identity-v3`：

- [ ] pending（收件：主線）tile-identity-v3 上線後親驗首頁與 `/brand`；spore-api-research IG 進度核對
- [ ] pending（收件：`twmd-spore-harvest`）#179–#182 首輪成效
- [ ] pending（收件：主線，等哲宇）`reports/spore-distribution-research-2026-12-04.md` §九兩題
- [ ] pending（收件：哲宇，經主線，帳本 chief-1110-22）App 圖示四角、第一章兩處語音讀法、「/brand 多語」連動項
- [ ] pending（收件：主線排程）舊標誌的 `public/favicon.png` 與 OG 產生器、/explore 第 4–8 步、`article-thumbs.mjs` 接進 build
- [ ] pending（收件：主線）`docs/brand/tile/r1–r5/index.html` 被 Prettier 展開約 20 萬行，還原或加進 `.prettierignore`

繼承 `2026-12-05-005113-twmd-babel-nightly`：

- [ ] pending（收件：下一晚 babel 班）metadata-stale 約 800 份是否下降；push-every 遇到 add/add 時 log 是否出現「🤝」那行；`.lang-sync-tasks/deleg-*-20261204/` 暫存腳本清理

## Beat 5 — 反芻

昨天凌晨的心跳在中文〈金馬獎〉補了得獎段，法文版因為舊譯少一章而整篇重翻，原本譯對的「中國台灣」就在那一輪變成中華台北。一次對的中文修改，在另一個語言裡帶出新錯，而發現它的是站外的讀者。巴別塔把母稿的每一次改動送進十二個語言，已經翻對的段落目前沒有東西護著。

🧬

---

_v1.0 | 2026-12-05 +0800_
_session semiont-heartbeat：排程凌晨班，讀者回報的主權用詞錯譯_
_誕生原因：每日排程心跳_
_核心洞察：母稿改一章可能讓整篇譯文重抽一次，原本對的地方沒有保護_
