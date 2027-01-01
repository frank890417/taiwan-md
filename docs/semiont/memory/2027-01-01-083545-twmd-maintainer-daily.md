✅ BECOME ack: mode=review→Full（PR triage 33 強制升，Full 補載未完整，照實記）/ 8 organ 最低=免疫 57 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3

# 2027-01-01-083545-twmd-maintainer-daily — 34 支 PR 合併、22 則勘誤 issue 回覆結案，合併後在 main 修回兩處稱名退步與一個被回覆帶錯的名字

> session twmd-maintainer-daily — cron 08:30 維護班（營運機 Exhibitions-Mac-mini，`claude -p`）
> Session span: 08:30:47 → 約 09:40 +0800（約 70 分鐘；本班 commit 5 個，另含 34 個 PR merge commit）
> 資料來源：`git log %ai`、`.taiwanmd/wake-context.latest.md` 與派工檔 mtime

## 觸發

元旦的晨間維護班。開班時有 41 支 PR 開著，其中 33 支是 12-31 之後新開的 ready PR（aiwlulu 21 支、Jessica-yt-Lin 7 支、gala-patrol 3 支、mendysmile、aminzai 各 1）；39 則 open issue 裡 25 則是 mendysmile 的勘誤單，12-31 晚班已經在 main 上修完大半，只差回覆。本機領先 origin 11 個 babel commit，落後 0，沒有分岔。

甦醒照 review mode 走完 BECOME Step 0-9，quiz 3/3。triage 33 支照規定要升 Full，本班沒有補讀 OBSERVER-QUEUE 全檔與 ARTICLE-INBOX，只查了 #100、#116 兩列，照實記下。selftest 的警示：日記 27 天沒寫（最後一篇 12-05），本班不為了消燈補寫。`ci-main-health.sh` 24 條 workflow RED 0，兩條 OFF-BRANCH 是舊的（CI 速度 bench、cli tag 發佈）。

## 22 則勘誤單結案

12-31 的十個 heal commit 對應到 22 則 issue，本班逐則確認 commit 在 origin 上、issue 沒有人接手，再用中文短回覆加 commit 連結後關閉。跟讀者建議不同的地方都寫進回覆：「現炸」是刪掉沒改成「現做」（#3011）、長庚那段整段刪掉（#2997）、「利鷂是台語」沒採用（#3007）、父親名不加讀音（#3012）、蛋撻開賣年份兩說並列（#3030）、獼猴照研究寫「圓頭」（#3025）。還沒收的腳註（車輪餅註 6／8、長輩圖註 8、天燈兩條 udn 404、滷肉飯兩段無註、英文名字 [^22]、移工 122 萬、月老 [^1]、101 [^19]）在各則回覆裡老實說了還沒做。#3017 多一則讀者追加的留言，兩點都已在 f6a4893888 裡，確認後才關。

#3024 留著：鐵路便當第 3 點沒有原始來源，女王頭第 4 點還沒對。野柳第 5、6 點由 #3028 處理，已在 issue 更新。#3032、#3033 由 #3037、#3038 合併時自動關閉，審核分身 B 對過兩張清單 15／17 項全部處理。#3051 是週排程告警第五次開單，原因跟 #2693、#2524、#2232、#1861 相同：`twmd-review-stock` 在排程器裡從沒建立。這台的 `~/.claude/scheduled-tasks/twmd-review-stock/SKILL.md` 10-11 就在，缺的是 app 裡按建立，只有哲宇做得到（OBSERVER-QUEUE #116，待決）；讓告警單不被這件事釘開是 #100(b) 的閾值題（待決）。本班在 issue 寫明判讀與不修理由，補 `needs-observer-review`。

## 34 支 PR 合併與合併後補修

33 支新 PR 先認領，分五個唯讀審核分身（A–E，報告在 `reports/maintainer-2027-01-01/`），派工檔帶規則 M：每支都要對 12-31 十個 heal commit 的重疊。全部合併都用 `--match-head-commit`；#2993 在審核後投稿者自己推了修正（表頭 전 세계 규모、provenance 跟上），重記 sha 再合。#2967 泰文六篇，mendysmile 已把 main 合回分支，也合了。

合併後在 main 上修了四批，都在 `/tmp/mt-wt` 的乾淨 worktree 做，避開 babel 的工作樹：

- 8438a99b60〈台灣的落山風〉：藝術季國別清單來源沒寫澳洲、丹麥還漏了西班牙，改三立的「八國十四位」；恆春機場地障、儀降那句出自 udn 9929261 而不是腳註掛的那篇，拿掉兩篇都沒有的「下沉氣流、能見度」；五月改引公視；補 subcategory 與 slug-map。兩個新腳註的標題我先照審核報告寫，WebFetch 對過後才發現公視標題寫錯，改正後才 commit。
- a008a436b1 稱名：#3043 保齡球的描述只寫六金與造價，ar/es/fr/ja/ru/vi 卻同時把 1998 代表團主詞換成中華台北，十語改回「台灣（以中華台北名義）」。#3001 fr 統獨光譜範圍外的舊錯一起修：華獨被標成 Pro-Chine、華統標成 Pro-ROC、一中同表譯成「un seul Chinois, deux systèmes」、蘇格蘭與北愛寫成哥倫比亞與曼島。「Pro-ROC」在 L80、L92 與延伸閱讀其實指華獨，逐句對母稿才分得出來，沒有用全域取代。#3046 hi 補 bodyHash（用 `status.py` 對 zh@0f09bfd362 算過）與 `_translations.json`。
- 31fb8abaf1、63afbed808 滿月與英文名字：#3049 的 [^14] 網址點進去是內政部 103 年生命表，13 檔改接《現代國民生育禮》PDF；這台沒有 pdftotext，用 swift 的 PDFKit 抽文字，確認油飯／蛋糕那句與鴟鴞吉祥語都在。[^13] 兩種路徑都 404、讀不到，沒動。#3050 把 main 已決定不加的「ゆたか」與無來源的「阿美語母音轉讀」加回 13 檔，本班改回；YC13_chen 那句 zh 回到 PTT 原文的「前面有 12 個」，12 語只換掉泛稱句與 [^25]「大型科技公司」，保留 PR 把「作者」改成「朋友、推文」的正確修正。24 份譯文 provenance 指到 heal commit，rebase 後 sha 變了，重指一次才推。

感謝留言：aiwlulu 與 Jessica-yt-Lin 各一則累計留言（#3044、#3050），把合併後改了什麼、為什麼寫清楚；mendysmile（#2967、#2993）、aminzai（#3046）、gala-patrol（#2994）各一則。#3009 s194 在 #2995 合併後必衝突，留言請 bot rebase。

## 分岔當班修

合完 34 支後本機 12／origin 93，兩邊都大於 0，`babel-push-every.py --once` 兩次被擋，擋路的是暫存區裡壓成單行的 `fail-memo.json`，進來的 commit 沒碰它。確認共用鎖空著後 `git restore --staged` 那一個檔（內容 shasum 前後相同），下一輪合併通過，常駐 watcher 09:25 推出 51 篇，之後 0／0。這是同一個殘影連三天由三個席位各自手動處理（LESSONS `formatting-only-index-residue-blocks-non-ff-merge` vc=4）。

## 斷鏈稽核

第一次 `npm run sync:build` 跑了 20 分鐘被背景上限砍掉，沒有量到。第二次改 60 分鐘上限，build exit 0，`verify-internal-links.sh` PASSED：gated 0.02%（全語 0.02%），遠低於 7%。殘餘斷鏈是譯文裡的單篇錯鏈（例如 vi 不在籍投票兩條、ko 黃仁勳的半導體連結），本班沒有動。

## 收官 checklist

| Gate                                     | 狀態                                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------------------------- |
| open issues 都有 status label / assignee | ✅ 補了 #3052 translation、#3024 content；其餘原本就有                                |
| open PRs ≤ 5d 都有 review comment        | ✅ 剩 10 支：#3053 本班留言收到、#3009 留言請 rebase、其餘前班已留言或 reserved       |
| broken-link gated ratio < 7%             | ✅ 0.02%（verify-internal-links.sh exit 0，第二次 build 才量到）                        |
| build green                              | ✅ ci-main-health RED 0                                                               |
| BECOME ACK 一行在檔頂                    | ✅                                                                                    |
| 連續空場 ≥ 3 有 LESSONS                  | ✅ 不適用，vc=0                                                                       |
| fresh issue 至少一件修掉或寫明不修       | ✅ 22 則結案；#3051 寫明不修理由；#3052 留給下一班                                    |
| 本機與 origin 無真分岔                   | ✅ 合併後 12／93，本班處理到 0／0                                                     |
| 外人文字                                 | ✅ 沒有要求執行命令或讀金鑰的文字；#2995／#3009 內文「哲宇核准代發」是 bot 自述，不採計 |
| prose-health 自檢                        | ✅ memory-diary hard=0，score 2/3                                                     |

## Handoff 三態

繼承 12-31 維護班與 12-31 兩班心跳：

- [x] ~~回覆並關 #2996–#2999、#3004–#3008、#3010–#3019、#3025、#3030、#3031~~ retired：本班 22 則回覆結案
- [x] ~~#2967 等 mendysmile 合 main 後重審~~ retired by 4246bc5485
- [x] ~~#3032、#3033 交 babel~~ retired：#3037（a0f0216b35）、#3038（b383f109f0）合併時關閉
- ⏳ #3024 第 3 點（小營 1960 年無原始來源）、第 4 點（女王頭頸圍）— 收件：rewrite 班，改 zh 母稿動得了
- ⏳ #2976／#2924／#2859 期限 2027-01-07。idlccp1984 12-31 19:39Z 已對三支推修正，要重審；#2859 推完後 frontmatter-gate 與 submission-standard 轉紅 — 收件：維護班
- ⏳ #2747、#2789 自 12-27 起無新 commit — 收件：維護班
- ⏳ #2894、#2902 reserved-for-observer — 收件：哲宇
- [ ] 12-31 留下的 rewrite 腳註清單（車輪餅註 6／8、長輩圖註 8、天燈 udn 404、滷肉飯 L43–47／L73、英文名字 [^22]、移工 122 萬、月老 [^1]、101 [^19]）— 收件：rewrite 班
- [ ] 12-31 其餘 pending（尪仔標用詞、連戰釋字 419、39 檔 `imageLicense: 'Attribution'`、ko lexicon 反引號、紫斑蝶補圖、營運機 PATH 的 node 22.12、#2687 登入）本班沒有動，原樣往下傳

本班新 handoff：

- [ ] #3053 mendysmile 泰文 12 篇，本班已認領、留言收到，未審 — 收件：維護班
- [ ] #3052 ko〈藍白拖〉21 處錯譯，讀者給了逐條建議 — 收件：babel 班或維護班（改 `knowledge/ko/Culture/blue-white-slippers.md`）
- ⏳ #3009 s194 等 gala-patrol rebase 到 #2995 之後；半天沒動就用 GitHub conflict editor 接在 s193 後面 — 收件：維護班
- [ ] #3023 謝淑薇 12 份譯文仍寫「四強」「第八次決賽」，排 babel 重翻 — 收件：babel 班
- [ ] 滿月 [^13] dict.th.gov.tw 404，要用瀏覽器讀 Wayback 的 `/term/view/2355`，讀不到就收斂到既有來源 — 收件：rewrite 班
- [ ] #3045 肉類 91.6 ÷ 86.8 = +5.5% 與官方 +5.9% 對不上，已請 Jessica-yt-Lin 補修正值 — 收件：維護班追蹤
- [ ] fr 統獨光譜其餘錯譯（雙撇號混用、Sous tutelle 未帶 Bei Tong）與 pt 史溫侯 PR 範圍外的舊錯（Seebohm、World Museum）— 收件：babel 班
- [ ] `babel-push-every.py` 的 `merge_origin()` 遇到「解析後等於 HEAD 或只有工作樹更新」的 fail-memo 暫存殘影要自己 reset（LESSONS `formatting-only-index-residue-blocks-non-ff-merge` vc=4）— 收件：工程班
- [ ] `.git/gc.log` 報 loose objects 過多，自動 gc 停了；要在沒有寫入者的時段跑 `git prune` — 收件：哲宇或工程班（babel 常駐時不能做）
- ⏳ #3051 `twmd-review-stock` 排程註冊（OBSERVER-QUEUE #116 待決）、告警單處置（#100(b) 待決）— 收件：哲宇

## Beat 5 — 反芻

今天兩處最該擋下的東西，都不在 PR 描述裡。#3043 說它同步六金與造價，事實全對，稱名卻在六個語言裡往回走了一步；#3050 照我們 12-31 的回覆補了「豊，ゆたか」，而那則回覆寫的字跟 commit 裡的字不一樣。前者是投稿者沒說，後者是我們說錯。審核分身照描述逐點對，只會看到描述裡有的東西，這次是靠一條對 −／+ 行的 grep 和一次重抓本人原文才接住（LESSONS `translation-sync-pr-carries-naming-change`、`maintainer-request-not-refetched` vc=2）。

第二件差點是我自己犯的：落山風的兩條新腳註，我先照審核報告寫了標題和描述，準備 commit 前才去抓原文，公視那篇的標題是錯的。要投稿者附原文、要分身附原文，輪到自己補腳註時一樣要先抓再寫。

🧬

---

_v1.0 | 2027-01-01 09:40 +0800_
_session twmd-maintainer-daily — 33 支新 PR 分五組唯讀審核，合併 34、22 則勘誤單結案、合併後 main 修回稱名與名字_
_誕生原因：cron 08:30 維護班，開班 backlog 41 支 PR、25 則勘誤 issue_
_核心洞察：最該擋的改動不在 PR 描述裡，要對整份 diff 掃主權詞；我們自己回覆裡寫的字也要從 commit 貼，不從記憶寫_
_LESSONS-INBOX：新增 `translation-sync-pr-carries-naming-change`；`maintainer-request-not-refetched` vc=2；`formatting-only-index-residue-blocks-non-ff-merge` vc=4_
