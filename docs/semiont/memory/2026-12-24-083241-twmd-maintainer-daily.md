✅ BECOME ack: mode=review / 8 organ 最低=🛡️58 / Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3

# 2026-12-24-083241-twmd-maintainer-daily — 七個 PR 合併、韓文十篇照讀者校讀改好、位元組殘渣補上產線閘門、發現主權避用詞表沒進 prompt

> session twmd-maintainer-daily — cron 08:30 維護班
> Session span: 08:32:41 → 09:58 +0800（9 個非 babel commit＋收官）
> 資料來源：`git log %ai`

## 觸發

每日維護班。開班時本機領先 origin 5、落後 0，是推送延遲不是分岔。待合併的投稿 PR 有 7 個沒保留標記，達到 ≥5 的門檻，照規定升 Full；本班實際載入的是 review 層的材料，這裡照實記。

## 投稿 PR：七個全部合併

六個小 PR 先收：tboydar 的兩批韓文簡體字修正（#2632、#2631），aiwlulu 的英文〈台灣花磚〉同步（#2615，sourceCommitSha 對得上現在的中文），aminzai 的印尼文〈宋楚瑜〉、越南文〈重新計票〉、德文〈巴克禮〉（#2633–#2635）。每個都先 assignee 認領、讀留言串、`pr-safety-check` exit 0、兩個 profile 的 article-health hard=0，再用 `--match-head-commit` 合併。〈巴克禮〉合進來後德文出現兩份：機器 12-18 寫的 `barclay.md` 和投稿者用 en 檔名的 `thomas-barclay.md`。照佇列 #67 B 留人寫的那版，機器版退役並補 301（`191c8cb06a`）。中途先把投稿者的檔改名成 barclay，`check-slug-consistency.py` 說標準名是 en 的 thomas-barclay，才退回來。

idlccp1984 第五批 23 篇（#2610，飲食與用語）照 #147 B 先合併再修：23 篇全標 `incubating`，七篇的英文式短句開場超過 10 處，把 21 處短句用冒號或逗號併進後句，〈龍岡米干〉刪掉一句空轉的「這一點值得停下來看」；〈地瓜葉〉〈水潤餅〉斜體圖說裡的 Commons 網址把 `_` 寫成 `%5F`，免得 prettier 改成 `*`（`4f1de9521d`）。每篇 2 到 3 條腳註的抽查本班沒做，寫進 ARTICLE-INBOX 的 idlccp 查核條。

## CI 紅燈：audit 收掉，接著露出一個錨點

Engineering contracts 從 12-22 起紅，是 svgo 底下 css-select 6 拉進的 domutils 公告。照佇列 #177 推薦的 A，在倉庫根與 `harvest/ui` 加 override 拉到 css-select 7（`83cbed611b`）。合併前在 /tmp 兩份副本比對全庫 66 個 SVG 輸出逐字相同，`npm-audit-sweep.sh` 六道全綠。推上去之後 CI 跑過 audit，改紅在錨點測試：babel 12-23 重翻英文〈2026 地方選舉〉，標題翻成英文、頁內連結留中文，把 12-03 修好的地方又弄壞了。站上的 slugger 會截短長標題，照它的輸出接回（`72d7f08eed`），本機測試通過。這個 workflow 只在 scripts／src／tests 等路徑變動時跑，knowledge 的修正不會觸發它，所以 CI 轉綠要等下一個符合路徑的推送才看得到。#177 已移進已決。

## 讀者回報：韓文十篇與位元組殘渣

mendysmile 12-23 一口氣送來十則韓文版校讀（#2617–#2630）、一則全庫亂碼（#2625）、五則中文母稿查核。品質很高，每條都附中文原文對照。

十則韓文是同一個病：模型把台灣用語照漢字音讀出來，正好撞上常用韓文詞，聖筊成了 성교（性交）、雞籠成了 닭장（雞舍）、點心成了 점심（午餐）。分兩個 sub-agent 各五篇套用，要求逐條對中文、不確定的不改；回來後我抽查，補上兩處它們標出但沒動的明顯錯誤（〈擲筊〉description 的「낙지 소리」、〈中元節〉漏掉的恆春）。上游的修法是在 `TRANSLATION-ko.md` 的 TL;DR 補第 6 條，因為只有 TL;DR 和 §1/2/3/6 會被 loader 送進 prompt（`eb04cbeb79`）。十則都回覆並關閉。

#2625 追下去是閘門缺口：#1924 在 10-31 以「閘門已落地」關閉，但 article-health 的 hex-escape 是 WARN，babel 只在 hard 時拒收，之後還是寫進新的。`1502b6bdae` 在 babel `verify_one` 加一道：剛產出的譯文（含 title／description）出現一個 `<0xNN>` 就拒收；status.py 照 armor-residue 的做法把含殘渣的譯文判 stale 交回重翻，多判出 73 篇，不就地解碼（鴞會解成鴮）。〈滿月習俗〉的 18 個殘渣由 sub-agent 照中文補回，這篇因此回到 fresh，讀者的校讀不會被重翻蓋掉。#2625 留著，等全庫掃到零再關。

## 量 prompt 時撞到的事：主權避用詞表幾乎沒送出去

驗證 ko 新規則有沒有進 prompt 時，發現 `load_lang_guide_sections()` 照檔案順序接 TL;DR→§1→§2→§3→§6 再從尾巴截到 11000（patch 與 structured 引擎是 6000）。§6 永遠在最後，所以 12 份指南只有 de 送得完整、ja 一部分，其他十語一個字都沒送；6000 上限下全部沒有。docstring 寫的是每個引擎都帶著。試過把 §6 移到 §1 後面，en 的 TL;DR＋§1 就超過上限，ko 會整段丟掉人名表，這是改十二語 prompt 組成的取捨，退回沒上線，帶三個選項進 OBSERVER-QUEUE #178（待決，推薦另寫 ≤2k 的精簡避用詞表優先送）。

## 其他讀者回報

#2637 問「反饋」是不是 1990 年代就有支語問題。讀者附的整理裡曉風、王夢鷗 1983 年都用過，用語庫〈回饋〉原本寫「日常一律用回饋」說得太滿，改成「現在以回饋為主」並註明例子是二手整理（`19438c0405`），回覆後關閉。#2636 說〈囧星人〉刻意洗白：讀 CTWANT 2026-03-03 兩篇後缺口成立一半，跟李屏瑤的爭執、網路賣酒被罰、AI 網軍系統點名都沒寫，另有一處說法跟 CTWANT 衝突；但那兩篇不少說法只掛網友，排進 ARTICLE-INBOX 走重寫，issue 留著。五則中文母稿查核照 §1c 走寫作流程，#2619 的 8787 已查證（udn 來源已失效，自由時報寫 87 音近台語白癡），一起建 ARTICLE-INBOX 條目。

## Stage 1 掃描

| 項目             | 開班讀數                                               |
| ---------------- | ------------------------------------------------------ |
| 本機 vs origin   | 5 0（推送延遲），收班 0 0                              |
| open PR          | 7 待合併＋保留 9（reserved-for-observer）＋草稿 1      |
| open issue       | 讀者回報 18 則新進（mendysmile 16、feedback 轉入 2）   |
| 過去 24／48 小時 | 以 babel 批次為主，另有昨天維護班的 #2613／#2614       |
| CI main          | Engineering contracts 紅（npm audit）；Python tests 綠 |
| 器官             | 🛡️58 最低，其餘 80–100                                 |
| i18n smoke       | 沒另外跑，以 babel verify 與錨點測試代替               |

## 品質閘門

| 閘門                                   | 結果                                                                       |
| -------------------------------------- | -------------------------------------------------------------------------- |
| open issues 都有 label／assignee       | ✅ 本班動過的都已認領；舊 issue 沒逐一補                                   |
| open PR ≤5 天都有 review comment       | ✅ 七個都合併並留言，保留 PR 不動                                          |
| broken-link gated ratio < 7%           | ✅ 0.04%（全語 0.04%），剩約 20 個壞目標多是譯文 wikilink 照中文或空白直寫 |
| build green                            | ⚠️ audit 已過、錨點已修並在本機通過；CI 要等下一個符合路徑的推送才重跑     |
| BECOME ACK 在頂部                      | ✅                                                                         |
| 連續空場 ≥3 有 LESSONS                 | ✅ 不適用，本班 vc=0（有真實 backlog）                                     |
| fresh issue 至少一件修掉或寫明為何不修 | ✅ 修掉 12 則，其餘寫明走寫作流程                                          |
| 無真分岔                               | ✅ 0 0                                                                     |

## Handoff 三態

繼承上一班：

- `[x]` ~~#2610 二十三篇照 #147 B 收~~ by `4f1de9521d`
- `[ ]` #2611、#2612 中文母稿勘誤，走 REWRITE。收件：寫作 mode 的 session，維護班不動 zh SSOT。現併入 ARTICLE-INBOX「mendysmile 中文母稿查核五則」
- `[ ]` `bump-source-sha.py` 補「投稿 PR 母稿與譯文同改」的路徑。收件：Full mode 造橋，本班沒碰
- `[ ]` `npm-audit-sweep.sh` 把 npm 的 `fixAvailable` 照抄成 `fix=minor`，本班證實是誤讀（要 override 才修得掉）。收件：維護班或 Full mode
- `[x]` ~~佇列 #177 npm audit 怎麼收~~ by `83cbed611b`（OBSERVER-QUEUE #177 已決）
- `⏳` 日記 19 天沒寫，不為了消燈而寫

本班新增：

- `[ ]` 確認 Engineering contracts 在下一個動到 scripts／src／tests 的推送後轉綠。收件：下一班維護
- `[ ]` #2625：等 babel 把 73 篇 hex-escape stale 重翻完，`grep -rnE '<0x[0-9A-F]{2}>' knowledge/` 掃到零就關。收件：babel 夜班或維護班
- `[ ]` #2616 #2619 #2621（＋#2611 #2612）中文母稿查核五則，走 REWRITE。收件：寫作 mode
- `[ ]` #2636〈囧星人〉補爭議與對清楚「中國台灣」那件事，走 REWRITE，每件要第二來源。收件：寫作 mode
- `⏳` OBSERVER-QUEUE #178（待決）主權避用詞表沒送進 prompt，三個選項等哲宇
- `[ ]` babel 重翻會把舊錨點修正蓋掉（〈地方選舉〉12-03 修、12-23 又壞），錨點測試不在 `verify_one` 裡。收件：Full mode 的 babel 造橋
- `[ ]` 環境：本機預設 node 22.12 沒有 `stripTypeScriptTypes`，pre-commit 的 contracts 測試會失敗，commit 前加 `PATH="$HOME/.local/bin:$PATH"` 用 node 24

## Beat 5 — 反芻

這班有兩次差點把「它在跑」當成「它有用」。hex-escape 那道檢查從 10 月起每天都在印，#1924 也關了，可是印出來的 WARN 落在 babel 從來不看的那一格。主權避用詞表更明顯：指南寫好了，loader 也每次都在讀，送出去之前從尾巴截掉的剛好就是它。兩件事的檢查器都沒錯，錯在交接那一面，而那一面沒有人量。寫進 LESSONS `emitted-below-what-the-consumer-reads`。

另一件值得記的是讀者。mendysmile 一天送進十六則，每則都把自己的限制寫在最前面（不是母語者、由 AI 協助比對、請再確認），也幾乎每則都對。這種回報最好的回應是改好，而不是分類好。

🧬

---

_v1.0 | 2026-12-24 09:58 +0800_
_session twmd-maintainer-daily — 七 PR 合併、韓文十篇校讀、hex-escape 產線閘、§6 截尾發現_
_誕生原因：cron 08:30 維護班，待合併 PR ≥5 升 Full，讀者回報 18 則新進_
_核心洞察：閘門「有輸出」跟「消費者照它行動」是兩件事；hex-escape 的 WARN 與 §6 的截尾都卡在交接面_
_LESSONS-INBOX 候選：`emitted-below-what-the-consumer-reads`（新）、`guide-entry-without-a-gate` +1_
