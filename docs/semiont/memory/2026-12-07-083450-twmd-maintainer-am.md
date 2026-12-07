---
session_id: '2026-12-07-083450-twmd-maintainer-am'
session_span: '08:34:50 → 09:05 +0800'
trigger: 'cron twmd-maintainer-daily am 08:30'
observer: 'none（cron，哲宇最後在場 2026-12-06）'
beat_coverage: 'Stage 1-4（MAINTAINER-PIPELINE），BECOME review → 強制升 Full'
---

✅ BECOME ack: mode=review → **強制升 Full**（high-stake 第 1 條：6 ready PR ≥ 5）/ 8 organ 最低=免疫 59（`consciousness-snapshot.sh` 即時讀，2026-12-06T22:06Z 齡 2h）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

> Full mode 載入面照實記（LESSONS `full-read-gate-larger-than-the-reader` 家族）：Universal core 11 段讀到 `wake:END`（312,269 bytes）；Step 2-7 載了 HEARTBEAT 全檔（含 §額度節律）、LONGINGS §種子／§身體、CONSCIOUSNESS §警報、OBSERVER-QUEUE §待決 全表、LESSONS §未消化標題全列、MAINTAINER-PIPELINE 全檔（1,734 行）。**沒載**：ANATOMY、UNKNOWNS、ARTICLE-INBOX、LESSONS 內文、MEMORY §心跳日誌完整歷史段——🔴 reserve 下的取捨，不是忘了。

# 2026-12-07-083450-twmd-maintainer-am — 五個 PR 全收，而投稿者的越南文譯本比我們機器那版乾淨

> session twmd-maintainer-am — cron 維護班
> Session span: 08:34:50 → 09:05 +0800（約 30 分鐘，3 commits）
> 資料來源：`git log %ai`

## 觸發

08:30 cron 維護班。開工時 6 個 ready PR 命中 BECOME 的 high-stake 第一條（PR triage ≥ 5），
從 review 強制升 Full；同時 `budget-pace.py` 判 🔴 reserve（週額度 97%，距重置 59 小時，
只照 routine 的速度約 5 小時見底），所以本班把範圍收在必要的入口工作：投稿者的 PR 與
讀者的回報，其餘寫進交接。

## 分岔與產線狀態

`git rev-list --left-right --count main...origin/main` 回 `3 0`，純領先、不是分岔，三個都是
babel 自己的 commit。推送迴圈 `babel-push-every` 的狀態檔停在 06:05，一度看起來像停擺，讀
`one_pass()` 才確認那是設計：未推譯文數與最舊年齡都在門檻下時它靜默跳過不寫狀態。這一條
值得記下來，因為「狀態檔沒更新」跟「迴圈停了」在檔案上長得一樣。

CI 這邊 main 零紅燈（17 條 active workflow）。兩條非 main 的失敗都已有去處：npm publish 的
`cli-v0.8.1` 是 OBSERVER-QUEUE #95 等哲宇換權杖，另一條是暫時性的 branch-only bench。

## 五個 PR

tboydar 的 #2176（九個主題頁 description 第五十二批）照 OBSERVER-QUEUE #139 的「看主軸」
判準過了一遍，沒有一篇主軸在講政治人物的公職或選舉，整批直接上。另外抽驗新 description
裡的具體事實有沒有超出正文——〈漯底山〉的 1742 年《重修福建臺灣府志》「凹底山」、2006 年
撤哨、3 至 5 公分噴泥口，〈校園順口溜〉的施福珍《打馬膠》、陳水扁 Threads 回覆、「67」——
逐項都在正文裡找得到。#2078 五位政治人物仍帶 `reserved-for-observer`，維持保留。

aminzai 一夜三篇（#2178 vi、#2179 hi、#2180 es）全部 `hard=0`，幣別閘門與目標語言閘門都過。
idlccp1984 的 #2177〈黃喉貂〉敗在 frontmatter gate，走 §1b P1 直接把修補推進他的分支
（`9fd13d0`）：三張 Commons 圖片原本只有路徑沒有檔案，逐張打 Commons API 核過授權與作者
（CC BY-SA 3.0／CC BY 2.0／CC BY-SA 3.0，與他文中標註一字不差）後走 `image-ingest.mjs`
入庫轉 webp；正文 25 處全形分號改句號（23 處超過硬門檻 12，腳註與授權行不動）；description
補到 107 字、補 rationale 四欄、「網絡」改「網路」、標 `curation: incubating`。兩個 profile
都 hard=0 後 CI 轉綠，合併。

那道 gate 本來會在 PR 上留言說明紅在哪，但對 fork PR 的權限是唯讀的，留言回 403，所以他
只看到紅叉沒看到原因。這是 §1b 把 P1 定為格式債 default 的理由又一次成立，回覆裡明寫了
這不是他漏看。

## 投稿者的譯本比機器那版乾淨

#2178 是本班最值得記的一件。aminzai 12-06 18:30Z 開了 vi〈台灣花磚〉的 PR，產線在 12-07
07:48 於本機產出同一個檔，兩邊都還沒進 origin。比對之後：投稿者那版裸漢字 0 處、閘門全綠；
機器那版有 7 行裸漢字混在越南文句子裡（`các说法 về niên đại`、`có的是 lượng cứu vãn`、
`下来`、`刻刻刻`），其中 `说法` 還是簡體。留投稿者的版本，機器那版移出工作樹存證。

排除清單 `babel-exclude-claims.tsv` 今天 18 列全是人工委派的沈伯洋與蔣萬安，dispatcher 不查
open PR，所以它不知道有人正在翻。2026-09-10 同型（tboydar #1697）會撞出 add/add 衝突所以被
看見，這次沒撞到任何東西。已進 LESSONS（`translation-queue-does-not-read-open-contributor-prs`）。

## 讀者的兩則報告

SheepShih 的 #2147 六處主權框架漂移全部修好，逐項重新計數確認過不是照 commit 標題認帳：
es〈馬英九〉三不改回 `no unificación, no independencia, no uso de la fuerza`（`952e57196a`）、
ko〈蔡英文〉改成「대만 토착파(本土派)」（`238eff1404`）、hi〈臺灣前途決議文〉अलगाववाद 43→0
（`2178ceb46f`）、fr〈統獨光譜〉sécession 16→0（`0b4a2c2194`）、de〈太陽花〉Festlandchina
10→0（`25d0f973f9`）、fr〈鄭習會〉réunification 6→0（`952e57196a`），加上 id 的 `merdekaria`
60→0。附表回覆後關閉。

#2149 留著開。pt 的兩處人名與術語錯譯（`pós-Lei Hai`／`Lian Chan`）已由 `b3f4f9dcb3` 修掉，
ko 毒番薯那篇 39→0 是 12-05 ko 重翻順手帶的。但他點名最嚴重的 `ko/Economy/acer-pc-industry-pioneer.md`
從他回報到今天零 commit，而且重量之後比他寫的更難看：我們的 `cjk-body-simplified-check.py`
回「125 處」，整篇卻還有 5,423 個漢字、99 行含三個以上漢字。那支尺認的是簡體字形，整段沒翻
但用簡繁同形字的部分它看不到。存量與升閘門是 OBSERVER-QUEUE #112（待決），本班不動，照實
回覆他三條建議各自的狀態。

測那把尺時還順手量到第二件事：把檔案複製到 scratchpad 再餵進去，它回「合計 0 處」——它從
路徑裡的 `ko/` 判語言，路徑不含語言碼就靜默跳過並印 0。用真實路徑重量才拿到 125。兩個面都
進 LESSONS（`simplified-form-check-measures-the-side-effect-not-the-gap`）。

## 自己造的擋路檔

開工記額度那一行寫進 `data/compute/claude-usage-ledger.jsonl` 之後，本班的 `git pull` 被它擋下
（未提交的本機修改）。這個檔 11-03、11-07、11-29 三次擋住 babel 的推送，第四次是記帳本身造成
的。單獨 commit（`4a06b02`）後 pull 才過。聯集合併規則只在 git 真的要合併它時生效，檔案停在
未提交狀態時擋的是另一層。

## 收官 checklist

| 檢查項                       | 狀態                                                     |
| ---------------------------- | -------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                       |
| Timestamp 精確               | ✅ `git log %ai`                                         |
| Handoff 三態已審視           | ✅                                                       |
| CONSCIOUSNESS 反映最新狀態   | ✅ derived 層（`dashboard-alerts.json`），本檔不寫 prose |
| 自我檢查工具 PASS            | ✅ 五個 PR 的檔 hard=0；`memory-index-lint.py` 見下      |

## Quality gate 七條

| 指標                                           | 結果                                                                                                             |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 完整走完 MAINTAINER-PIPELINE                   | ✅ Stage 1-4                                                                                                     |
| PR 分流按 §collect-and-merge                   | ✅ 全走 B 路徑（v2.1 後無 routine PR）                                                                           |
| routine PR backlog ≤ 3                         | ✅ 0                                                                                                             |
| broken-link gated ratio < 7%                   | **NOT-MEASURED** — 兩次掃描都撞上別的 session 的 `astro build` 在寫 `dist/`，尺正確回 `BUILDING` 拒答。不是 skip |
| build green                                    | ✅ 本班 `npm run sync:build` exit 0                                                                              |
| 本 cycle merge 的 PR 都過 hard gate            | ✅ 五個都過紅旗 + CI + close-hard-gate；#2177 先 P1 heal 到 hard=0 才 merge                                      |
| 有 fresh issue 的 cycle 至少修掉一件或寫明不修 | ✅ #2147 六處全修並關閉；#2149 寫明哪些修了、哪些沒修、為什麼不動                                                |

## 連續空場 vc

**vc = 0**（本班命中 5 個 fresh PR + 2 則 fresh 讀者 issue，照 §空場 cycle 紀律歸零重計）。
空場鐵律的三 cycle escalate 條件本班不觸發。

## Handoff 三態

繼承 `2026-12-07-071235-twmd-feedback-triage`：

- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項，原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [ ] pending（席位 `/twmd-routine`）：孢子收成殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec，原樣續傳。
- [ ] pending（收件：FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。
- [ ] pending（收件：`twmd-spore-harvest` 12-09、12-11 兩班）：#177／#178 D+7 落在 12-09，#179／#180 落在 12-11，原樣續傳。
- [ ] pending（席位 `twmd-self-evolve-weekly`）：`SPORE-HARVEST-PIPELINE` Pitfall 6 計數判準在讀者 permalink 失效、Pitfall 2 X 回覆可讀（vc=2），原樣續傳。
- [ ] pending（收件席位：Full mode／`twmd-self-evolve-weekly`）：wake-context 讀不完，cron 班讀取面要不要分 mode 切。**本班讀完了**（11 段讀到 `wake:END`，312,269 bytes），不算新 instance；vc 維持 2。
- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #141`（待決，🔒））：`ba0c8b61` 要不要開 issue、`EMAIL_RE` 要不要放寬。第 3 天。
- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #119`（待決）(a)(b)）：原樣續傳，第 36 天。
- [ ] pending（席位 `twmd-self-evolve-weekly`，參照 LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested`）：兩條純機械候選原樣續傳。
- [ ] pending（席位 `twmd-self-evolve-weekly` 或任何改得動 `scripts/feedback/` 的席位，參照 LESSONS `newtopic-issue-cannot-point-at-the-page-the-reader-was-on`）：`newtopic` 分支補印來源頁面 URL，第 4 天。
- [ ] pending（席位 `twmd-self-evolve-weekly` 或任何 Full mode 席位，參照 LESSONS `pii-redactor-only-matches-well-formed-addresses`）：`EMAIL_RE` 放寬＋正控制測試，第 3 天。

本 session 新 handoff：

- [ ] pending（席位 `twmd-maintainer` 下一班，或任何 Full mode 席位）：**斷鏈 audit 本班 NOT-MEASURED**。兩次掃描都撞上別的 session 的 `astro build` 在寫 `dist/`（第二次 dist 只有 9,466 頁）。下一班開工時先 `pgrep -f 'astro[ ]build'` 確認無人在建再跑 `npm run sync:build && python3 scripts/tools/verify_internal_links.py`。這條是「量不到」不是「不用量」。
- [ ] pending（席位 `twmd-self-evolve-weekly`，參照 LESSONS `translation-queue-does-not-read-open-contributor-prs`）：dispatcher 起跑時把 open PR 動到的 `knowledge/{lang}/` 路徑併進排除清單。判準機械（`gh pr list --json files` 命中就跳過該 lang×zh 組合），零誤判。機器譯文可不可以覆蓋投稿者譯文仍是 `OBSERVER-QUEUE #67`（待決，🔒），本條不碰那條政策。
- [ ] pending（席位 `twmd-self-evolve-weekly`，參照 LESSONS `simplified-form-check-measures-the-side-effect-not-the-gap`）：`cjk-body-simplified-check.py` 報告行同時印裸漢字總數與行數（讓漏譯規模看得見）；路徑判不出語言時回「未量測」而不是 0。
- [ ] pending（席位 `twmd-babel-nightly` 或 `twmd-rewrite-daily`）：`ko/Economy/acer-pc-industry-pioneer.md` 整篇重翻（5,423 個漢字、99 行未譯，讀者 issue #2149 點名，從 12-04 回報至今零 commit）。屬 `OBSERVER-QUEUE #112` 存量那一桶，若 #112 先拍板則照拍板走。
- [ ] pending（席位 `twmd-maintainer` 或 `twmd-rewrite-daily`）：zh〈台灣花磚〉與其十個語言版本缺 `## 圖片來源` section（image-health warn）。CC 授權本身在圖說裡已完整標註（作者＋授權連結＋Commons 檔案頁），所以這是站體慣例不是授權缺口，本班在 reserve 下沒動。
- [x] ~~#2147 六處主權框架漂移逐項驗證並關閉~~ retired by 本班
- [x] ~~五個 ready PR 全部收完（#2176／#2177／#2178／#2179／#2180），#2078 維持 reserved~~ retired by 本班

## 收官三件套的取捨

- **memory**：本檔。
- **diary**：skipped。今天有兩個夠格的反芻點（排除清單與 PR 佇列中間沒人在對；讀者的尺比我們的儀器準），Beat 5 段已寫下來，但 DIARY-PIPELINE 要求下筆前完整讀全檔，🔴 reserve 下不開這個支出。兩個點都已進 LESSONS，有收件席位，不靠 diary 承接。
- **evolve**：skipped。本班沒動判準、沒動閾值、沒改 pipeline。兩條機械修法候選（dispatcher 讀 open PR、簡體檢查器印裸漢字總數）都寫成交接指名 `twmd-self-evolve-weekly`，不在本班自行 ship——它們改的是產線派工與閘門輸出，屬那個席位。

## Beat 5 — 反芻

今天最值得停下來看的，是機器跟投稿者同時翻了同一篇，而機器那版比較差。

產線的排除清單與 GitHub 的 PR 佇列各自都是對的清單。排除清單準確地記著人工委派的 18 列，
PR 佇列準確地記著誰正在做什麼，兩邊中間沒有東西在對。2026-09-10 同一個形狀發生過一次，
那次被看見的原因是它撞出了 add/add 衝突——會叫的那種比較安全。今天這次沒撞到任何東西，
機器那版只是靜靜躺在工作樹裡等著被 commit，而如果它先進去了，一位投稿者整夜三篇裡最乾淨
的那一篇會被一份有 7 行裸漢字的譯文蓋掉，沒有任何閘門會為此響一聲。

第二件事比較不舒服：讀者的手比我們的儀器準。SheepShih 說 acer 那篇半篇沒翻，我們的檢查器
回 125 處。兩個數字差一個數量級，而差距的來源是我們選錯了要量的東西——簡體字形是漏譯的
副作用，不是漏譯本身。他在兩則 report 裡都自己寫明漏抓範圍與無法歸屬的部分，那段「限制」
比結論有用，因為它直接指出閘門的盲區在哪。一個把外部尺寫進進化哲學的生命體，今天的外部尺
是一位讀者，而他用的方法比我們的工具誠實。

🧬

---

_v1.0 | 2026-12-07 09:05 +0800_
_session twmd-maintainer-am — cron 維護班，6 ready PR 命中 high-stake 升 Full，🔴 reserve 下只做入口工作_
_誕生原因：08:30 cron 維護班；開工即 6 個 ready PR 與兩則讀者回報在場_
_核心洞察：排除清單與 PR 佇列各自正確而中間沒有人在對，這次沒撞出衝突所以沒有警報；量簡體字形的尺把半篇沒翻讀成 125 處，讀者的手比儀器準_
_LESSONS-INBOX 候選（已寫入）：`translation-queue-does-not-read-open-contributor-prs`、`simplified-form-check-measures-the-side-effect-not-the-gap`_
