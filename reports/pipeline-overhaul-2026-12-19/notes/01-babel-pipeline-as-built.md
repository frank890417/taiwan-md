# 01 翻譯產線實際怎麼運作（實況筆記）

- 量測時間：2026-12-19 凌晨 00:50–01:10（台灣時間）
- 讀的程式碼：工作樹 `claude/verify-babel-179367`，HEAD `ca53230ec2`（＝基準 `de90517d8a` 再加一個報告 commit；`git diff --stat de90517d8a ca53230ec2 -- scripts/` 為空，實跑）
- 標記：**讀碼**＝讀程式碼得到的結論；**實跑**＝這次真的跑過指令驗證；**推論**＝從 git 紀錄或記憶檔推出來、沒有直接看到程序；**沒查到**＝查不到，不猜。
- 引用格式：`檔名:行號`，lang-sync 底下的檔省略目錄 `scripts/tools/lang-sync/`。
- 這份筆記只寫在工作樹裡，沒有碰主工作樹、沒有停或重啟任何程序。實跑用到的暫存檔都放在本次工作階段的暫存目錄（scratchpad），不在專案裡。
- 寫筆記期間，工作樹裡另外冒出兩個未追蹤檔 `scripts/tools/fact-ledger.py`、`tests/test_fact_ledger.py`（01:06 建立），不是本筆記的作者寫的，沒有碰、也沒有讀內容。

## 名詞對照

| 本文用詞                       | 指的是                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| 調度器（dispatcher）           | `babel-dispatch.py`，常駐的翻譯派工程式                                                    |
| worker                         | 調度器裡的一條派工執行緒，每條綁定一個翻譯模型端點                                         |
| wrapper                        | `babel-launch-wrapper.sh`，launchd 每次拉起調度器時先跑的啟動腳本                          |
| launchd                        | macOS 的常駐程序管理；調度器死掉會被它重新拉起來                                           |
| fleet                          | `~/Projects/muse-bot/fleet/` 的 GPU 機群控制面，決定地端 worker 用哪台機器、哪個模型       |
| routine                        | 排程自動起跑的 Claude 工作階段（例如每天 00:30 的 `twmd-babel-nightly`）                   |
| 模型順序（cascade）            | `translate.py` 依序嘗試的翻譯模型清單；調度器不用它                                        |
| 付費層（Tier 6／7）            | 要花錢的模型：Tier 6 Haiku、Tier 7 Gemini 付費版，只准接缺頁與被攔腰截斷的譯文，每夜有上限 |
| 翻譯機                         | 實際跑調度器的那台電腦（見第 0 節）                                                        |
| 缺頁（missing）                | 有中文、沒有這個語言的譯文                                                                 |
| 過期（stale）                  | 中文正文在譯文之後改過                                                                     |
| 只改附屬資料（metadata-stale） | 中文改了，但正文雜湊沒變（只動延伸閱讀、腳註網址之類）                                     |
| 閘門                           | 譯文進 commit 前必須通過的檢查                                                             |
| 隔離區                         | `.babel-quarantine/`，被擋下又沒有舊版可還原的譯文搬去的地方                               |
| 一輪（round）                  | 調度器排一次佇列、做到佇列見底為止；輪中會補貨，所以一輪可以跑很久                         |
| 補丁引擎                       | `patch-translate.py`，只重翻被中文改動碰到的章節                                           |
| 分段引擎                       | `structured-translate.py`，工具持有 Markdown 結構、模型只翻文字                            |
| 整篇引擎                       | `translate.py`，整篇送模型                                                                 |
| 委派層                         | 用 Claude 子代理翻譯的那條路（派工單＋人工收件）                                           |
| git 鉤子                       | `.husky/` 底下 commit、push 前後自動跑的腳本                                               |

---

## 0. 先更正一個前提：常駐翻譯程序不在這台機器上

任務說明寫「主工作樹 `/Users/cheyuwu/Projects/taiwan-md` 有常駐翻譯程序在跑」。這台機器（hostname `ChedeMacBook-Pro`）上查不到：

- `ps` 找不到任何 `babel-dispatch.py`、`babel-push-every.py`、`translate.py`（實跑）
- `launchctl list` 沒有任何 `taiwanmd.babel` 開頭的標籤，只有 `md.taiwan.sense-fetch`（實跑）
- `/tmp` 底下沒有 `babel-unified-*` 執行目錄，主工作樹的 `.taiwanmd/` 也沒有 `babel-push.log`、`babel-push-state.json`（實跑）

真正跑翻譯的是另一台機器 **mouhouse-macmini**（使用者 `musebase`，工作樹 `/Users/musebase/Projects/taiwan-md`）：

- 最近的 babel 批次 commit 結尾的 `Semiont-Node` 標記全是 `mouhouse-macmini`（實跑：`git log --grep='babel:'`）
- `babel-launch-wrapper.sh:24` 寫死 `cd /Users/musebase/Projects/taiwan-md`，routine 殼 `docs/semiont/routine-prompts/twmd-babel-nightly.md` 也是這個路徑（讀碼）
- 12-15、12-16、12-17 的維護班記憶都記錄「babel dispatcher＋push-every 全程在跑」；12-15、12-17、12-18 三班夜班記憶都寫「續命班：launchd 持有的 dispatcher 還在跑，沒有重啟、沒有另開一輪」（`docs/semiont/memory/2026-12-15-003300-twmd-babel-nightly.md:14-16`、`2026-12-17-003330-…:8`、`2026-12-18-004825-…:7`），指的是那台（推論）

所以下面凡是「現在實際在跑什麼」的說法，都是從 commit 訊息、commit 標記和記憶檔推出來的；那台機器上的程序清單、launchd 狀態、本機設定檔內容，本次**沒查到**。

---

## 1. 一份譯文從「中文變了／缺譯」到「出現在 origin/main」的步驟鏈

以現行 wrapper 路徑為準（理由見第 6 題：commit 的樣子只對得上 wrapper，對不上 `restart-vortex.sh`）。

| #   | 步驟                                                                                                                                                                                                                                                              | 哪支程式、哪個函式                                                                                                                                                                                         | 標記 |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 1   | 中文母稿在 origin/main 上被改（任何 session 推的），或新增一篇                                                                                                                                                                                                    | （產線之外）                                                                                                                                                                                               | —    |
| 2   | 改動流進翻譯機的工作樹。兩個時機：(a) 每次調度器重生前，wrapper 先 `git fetch` 再跑 `babel-push-every.py --sync`，在共用鎖底下合併 origin；(b) push-every 每次要推之前先合併 origin                                                                               | `babel-launch-wrapper.sh:36-40`；`babel-push-every.py` `main()` 的 `--sync` 分支（:461-488）、`merge_origin()`（:333-371）                                                                                 | 讀碼 |
| 3   | 算「別台已經翻好」的去重清單，寫到 `.taiwanmd/babel-exclude.tsv`                                                                                                                                                                                                  | wrapper `:41` 呼叫 `babel-origin-exclude.py`；調度器跑起來後另有背景執行緒每分鐘看檔齡，超過 90 分鐘重算（`babel-dispatch.py` `refresh_exclusions_if_stale()` :1125、`start_exclusion_refresher()` :1252） | 讀碼 |
| 4   | 向 fleet 領地端 worker、算弱適配要跳過的語言、讀本機付費加掛檔，然後 `exec` 調度器                                                                                                                                                                                | wrapper `:46`（`fleetctl workers --profile babel`）、`:51`（雲端 nemo）、`:54`（`babel-weak-lanes.py`）、`:69-74`（`~/.config/taiwan-md/babel-extra-workers`）、`:77-84`                                   | 讀碼 |
| 5   | 每一輪開頭：重算翻譯狀態。`status.py` 讀**工作樹**，比對譯文 frontmatter 的 `sourceCommitSha`／兩個雜湊，分成 missing／stale／metadata-stale／fresh，寫回 `knowledge/_translation-status.json`                                                                    | `babel-dispatch.py` `refresh_status()` :956；`status.py` `classify()` :335-434                                                                                                                             | 讀碼 |
| 6   | 決定這輪顧哪些語言（沒給 `--langs` 就取 registry 啟用語言裡有缺口的）                                                                                                                                                                                             | `default_langs()` :966                                                                                                                                                                                     | 讀碼 |
| 7   | 合併跨產線的難篇記憶、載入排除清單與凍結清單（含暫不翻譯清單）                                                                                                                                                                                                    | `main()` :2705-2720；`load_exclusions()` :1150；`load_holds()` :1181                                                                                                                                       | 讀碼 |
| 8   | 每個語言排佇列：只收 missing／stale／metadata-stale；剔除排除清單、凍結清單、投稿者 PR 開著的、人翻的 stale（記提議）、超過 `--max-zh-bytes` 的；排序是「失敗次數沉底 → 五天新鮮窗 → 缺頁先於過期 → 中文修改時間新到舊」，累計失敗 ≥8 次的壓到最尾                | `build_worklist()` :1272-1396（排除在 :1321，投稿者保護在 :1323-1328）                                                                                                                                     | 讀碼 |
| 9   | 每語言取前 `10 × worker 數` 篇（付費層另多撈資格篇）                                                                                                                                                                                                              | `main()` :2731-2745                                                                                                                                                                                        | 讀碼 |
| 10  | 建 slug 表：任一語言既有譯文的檔名 → slug（en 優先），再用 `knowledge/_slug-map.json` 補空缺                                                                                                                                                                      | `build_slug_map()` :1399-1442                                                                                                                                                                              | 讀碼 |
| 11  | 每篇產一份派工單（一篇一組）：決定目標路徑、補 frontmatter 的五個來源欄位（`translatedFrom`／`sourceCommitSha`／`sourceContentHash`／`sourceBodyHash`／`translatedAt`），再問一次投稿者保護                                                                       | `run_prepare_batch()` :1445 → `prepare-batch.py` `main()`（slug 決定 :226-245，佔位欄位 :273-279，保護 :252）                                                                                              | 讀碼 |
| 12  | 丟掉 slug 解不出來的（`TBD-NEEDS-SLUG`），以及別的引擎剛寫過的（缺頁檔已存在 >1KB；過期檔 10 分鐘內被改過）                                                                                                                                                       | `collect_and_filter_groups()` :1463-1509                                                                                                                                                                   | 讀碼 |
| 13  | 各語言輪流交錯成一條佇列，多個 worker 執行緒同時去拿                                                                                                                                                                                                              | `interleave_by_lang()` :1512；`main()` :2758-2783                                                                                                                                                          | 讀碼 |
| 14  | worker 拿任務時再過一次硬篩：弱適配跳過的語言、即時去重＋凍結清單（**只有帶 `--exclude-file` 時才有**）、付費層資格與夜間上限；拿到後再問一次「這篇有沒有剛開的投稿 PR」                                                                                          | `TaskQueue.claim()` :915；`make_task_filter()` :2239-2292；`worker_loop()` :2419-2422                                                                                                                      | 讀碼 |
| 15  | 佇列空了不退場：從全庫待翻存量補貨（每語言最多 10 篇，本輪已排過的不再排），補不到就每 10 分鐘回來看一次                                                                                                                                                          | `topup_queue()` :2299；`worker_loop()` :2388-2414                                                                                                                                                          | 讀碼 |
| 16a | stale 且中文只動標點／空白：不叫模型，只把譯文的來源欄位升版，再過一次閘門                                                                                                                                                                                        | `process_task()` :1717 → `try_semantic_noop_bump()` :812-849（判斷在 `semantic-noop-check.py`，寫檔用 `bump-source-sha.py` `bump_one()`）                                                                  | 讀碼 |
| 16b | stale／metadata-stale：先量現行譯文沒改的章節有沒有舊錯；沒有就交章節補丁引擎；補丁說「不適用」(exit 2) 就退回整篇                                                                                                                                                | `process_task()` :1777-1797；`inherited_gate_defects()` :1586；`patch-translate.py`                                                                                                                        | 讀碼 |
| 16c | 中文腳註 ≥30 條：直接走分段引擎                                                                                                                                                                                                                                   | `process_task()` :1806-1822                                                                                                                                                                                | 讀碼 |
| 16d | 其餘：整篇引擎 `translate.py --group … --cascade <worker 綁定的單一 backend> --no-preflight`                                                                                                                                                                      | `process_task()` :1824-1838                                                                                                                                                                                | 讀碼 |
| 16e | 整篇引擎完全沒落檔、且 worker 是 nemotron ultra：換分段引擎救一次                                                                                                                                                                                                 | `process_task()` :1864-1887；`structured_fallback_policy()` :1659                                                                                                                                          | 讀碼 |
| 17  | 有產出才往下：prettier 正規化 → 補回 passthrough 欄位 → 修站內連結大小寫 → 修被 prettier 弄壞的圖說網址 → 修腳註格式                                                                                                                                              | `process_task()` :1926-1996                                                                                                                                                                                | 讀碼 |
| 18  | 收件閘門（第 2 題）。不過：有 HEAD 舊版就還原成舊版（被拒的那份留底），HEAD 沒有就搬進隔離區或刪掉；難篇帳加一                                                                                                                                                    | `verify_one()` :509-672；`restore_head_or_quarantine()` :715-780                                                                                                                                           | 讀碼 |
| 19  | 過了：記進 report.jsonl，放進該語言的待 commit 清單；同語言滿 `--commit-every` 篇或最早那篇放了 90 分鐘就 commit；另外每做完一篇就掃全部語言的零頭                                                                                                                | `process_task()` :2165-2181；`flush_stale_pending()` :2455                                                                                                                                                 | 讀碼 |
| 20  | commit：先寫難篇記憶、重算 `_translations.json` 與狀態檔，拿共用鎖，`git add` 本批路徑，**帶路徑** `git commit -- <本批路徑>`                                                                                                                                     | `do_commit()` :1525-1562；`git_lock_commit()` :401-496                                                                                                                                                     | 讀碼 |
| 21  | commit 時的 git 鉤子：lint-staged 跑 prettier、`test-frontmatter.mjs --staged`、譯文必有 `translatedFrom`；暫存區有 en/ja/ko/es/fr 以外的 md 時，再跑 frontmatter 自動修正與 article-health；commit 完 post-commit 對齊索引；prepare-commit-msg 蓋 `Semiont-Node` | `.husky/pre-commit:37-40, 121-139, 168-197`；`.husky/post-commit`；`.husky/prepare-commit-msg`                                                                                                             | 讀碼 |
| 22  | 推送：push-every 每 120 秒看一次，未推譯文 ≥50 篇或最舊未推 commit ≥3 小時，就 fetch、合併 origin、`git push origin HEAD:main`                                                                                                                                    | `babel-push-every.py` `one_pass()` :391-438、`push()` :374                                                                                                                                                 | 讀碼 |
| 23  | pre-push：全站 article-health（ci-deploy 設定）、UI 語言閘門、孤兒譯文閘門；過了才進 origin/main                                                                                                                                                                  | `.husky/pre-push:67-170`                                                                                                                                                                                   | 讀碼 |

---

## 2. 收件閘門：調度器對每份新譯文實際做哪些檢查

### 2a. 引擎寫檔之前（模型回來、落盤之前）

整篇引擎 `translate.py` `translate_one()` 自己擋的（讀碼，:974-1087）。擋下就不寫檔，調度器看到的是「沒產出」：

| 檢查        | 判準                                                | 處置                                                       |
| ----------- | --------------------------------------------------- | ---------------------------------------------------------- |
| 四段標記    | 回覆缺 `===TITLE===` 等標記                         | 不寫檔                                                     |
| 網址佔位符  | 每個 `⟦Un⟧` 必須恰好出現一次                        | 第一次失敗換「不藏網址」的路徑重翻一次，再失敗不寫檔       |
| imageAlt    | 中文有 imageAlt、回覆沒有 ALT 段                    | 不寫檔                                                     |
| frontmatter | 開頭／結尾分隔線、YAML 能解析、有 title             | 不寫檔（:1005-1015，跟 `fm_gate.py` 同一套判準的內建副本） |
| 腳註定義數  | 譯文 `[^n]:` 定義少於中文                           | 不寫檔                                                     |
| 輸出語言    | `script-presence-check.py` 的文字比例判準           | 不寫檔                                                     |
| 漏譯        | `cjk-leak-check.py` 同一把尺（`detect_cjk_leak()`） | 帶警告重翻一次，再失敗不寫檔                               |
| 翻一半      | 任一段剝掉合法中文後漢字 >50%（ja/ko 豁免）         | 帶警告重翻一次，再失敗不寫檔                               |
| 大小        | 寫出來 <1000 bytes                                  | 刪檔                                                       |

分段引擎、補丁引擎各有自己的段落級檢查（腳註引用集合、漏譯、長度比、網址集合），補丁引擎最後還自己跑一次 verify-translation／cjk-leak／article-health（`patch-translate.py` `run_verify_trio()` :600-636），不過就還原、exit 1（讀碼）。

### 2b. 調度器的硬閘門 `verify_one()`（每份有產出的譯文都過，含補丁與零成本升版）

順序照程式碼（`babel-dispatch.py:509-672`，讀碼）。「工具壞掉」指工具自己崩潰或沒輸出時的效果，這一欄各閘門不一致：

| 序  | 檢查           | 實作檔                                                 | 判準一句話                                                                                                                                                          | 命中後                                   | 分語言？                                 | 工具壞掉時                                                                     |
| --- | -------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 1   | 目標語言       | `target-language-check.py`                             | 整篇是不是目標語言、尾段有沒有漂成別種文字                                                                                                                          | 擋下（還原／隔離，下輪重派）             | 是（依路徑判語言）                       | 任何非 0 都擋（:535）                                                          |
| 2   | 結構與來源欄位 | `verify-translation.py --json`                         | 來源欄位、passthrough 欄位、長度比、腳註定義數、`##` 章節數（差 1 只警告）、http(s) 網址多重集合完全相同、圖片路徑存在、title/description/tags 有翻、無佔位符殘留等 | 任何 FAIL 擋下；WARN 放行                | 部分（ja/ko 用「跟中文逐字相同」判沒翻） | JSON 解析不了記成 fails=-1，擋（:551-554）                                     |
| 3   | 漏譯           | `cjk-leak-check.py`                                    | 正文連續 4 個以上漢字（非 CJK 語言），ja/ko 改用中文專用詞表；書目區正體放行、簡體擋                                                                                | 擋下                                     | 是（兩個分支）                           | 非 0 都擋（:559）                                                              |
| 4   | 正文簡體字形   | `cjk-body-simplified-check.py --strict`                | ja/ko 正文出現簡體字形                                                                                                                                              | 擋下                                     | **只跑 ja/ko**（:562）                   | exit 2 只印警告、放行（:572-575）                                              |
| 5   | 站上格式       | `scripts/tools/article-health.py --profile=pre-commit` | 腳註格式、站內連結目標、frontmatter 等硬項                                                                                                                          | 擋下                                     | 否                                       | **放行**：只認 stdout 有沒有 `passed=False` 字樣（:580），工具崩潰沒輸出就當過 |
| 6   | 裸幣別         | `currency-identity-check.py`                           | 新台幣寫成裸 yuan／rupiah 之類                                                                                                                                      | 擋下                                     | 是（vi 有獎牌豁免）                      | 只認 exit 1，其他放行（:589）                                                  |
| 7   | 量級           | `numeral-magnitude-check.py --fix-split`               | 萬／億換算錯量級；拆段數字能加回原值的先機械改寫                                                                                                                    | 擋下（只認 exit 1 且印出「處量級可疑」） | 是                                       | 放行（:608）；注意它**會改檔**                                                 |
| 8   | 退化重複       | `degenerate-repetition-check.py`                       | 同一串字無意義大量重複                                                                                                                                              | 擋下                                     | 否                                       | 只認 exit 1，其他放行（:623）                                                  |

命中後的處置一律走 `restore_head_or_quarantine()`（:715-780，讀碼）：HEAD 有舊版 → 寫回舊版（被拒的那份留到 `.babel-quarantine/rejected/`，每路徑最多 3 份，`keep_rejected_sample()` :678）；HEAD 沒有且是未追蹤檔 → 搬進 `.babel-quarantine/`；否則刪掉。同時複製一份到 執行目錄的 `quarantine/`（:2003-2009）。難篇帳加一並立刻寫回 `reports/babel/fail-memo.json`，失敗原因寫 `reports/babel/fail-reasons.json`（:2069-2123）；後端容量問題（429、斷網、額度用完）不算文章的帳（:2029-2045）。

**被擋下的那篇什麼時候重派**（讀碼）：要等**下一輪**。它已記在本輪的 `round_seen`，輪中補貨會跳過它（`topup_queue()` :2328、:2352）；只有付費層撞到容量問題時會把它從 `round_seen` 拿掉、本輪就交還給別的 worker（:2053-2057）。一輪因為補貨可以跑一整天，所以實際的重試間隔可能是一整天。

閘門之前先跑的機械修正（不擋，失敗只印一行）：prettier、`heal-passthrough-fields.py`、`article-health --fix` 的 link-target／link-url-mangle／footnote-format（`process_task()` :1926-1996，讀碼）。

另一個順序上的細節（讀碼）：第 7 道 `numeral-magnitude-check.py --fix-split` 會**改寫檔案**（把拆段數字合成完整整數）。第 1–6 道量的是改寫前的內容，改寫後只剩第 8 道（退化重複）會再讀到，verify-translation、漏譯、站上格式都不會重量一次。

### 2c. commit 時與推送時的閘門（不是調度器本身，但每批都會經過）

- pre-commit 的 article-health 與 frontmatter 自動修正只在「暫存區有 `knowledge/` 底下、**en/ja/ko/es/fr 以外**的 md」時跑（`.husky/pre-commit:168`，排除清單是寫死的五個老語言）。所以一批純 ja 的 commit，git 鉤子 這層不跑 article-health；一批 vi 的會跑。`translatedFrom` 檢查則對全部翻譯語言都跑（:121-139）（讀碼）。
- commit 被 git 鉤子擋下時：對本批每個檔跑 article-health，失敗的退暫存並還原／隔離，再試 commit 一次；再失敗就留在暫存區等人（`git_lock_commit()` :461-491，讀碼）。
- pre-push：全站 article-health ci-deploy 設定，有硬失敗就擋（`.husky/pre-push:107-116`，讀碼）。

### 2d. 三支指名確認的檢查器

`section-parity-check.py`、`cjk-adjacency-check.py`、`magnitude-conversion-check.py` **都沒有被調度器呼叫**。依據：讀 `verify_one()` 全文；另外用 Python AST 掃產線鏈上每支檔案程式碼裡的字串常數與 import（排除註解與 說明文字），三支都沒有出現（實跑）。

- `cjk-adjacency-check.py`：只在委派層用——`verify-delegation-batch.sh:90` 會跑，`write-agent-brief.py:380` 寫進派工單要 agent 跑。
- `section-parity-check.py`：全專案沒有任何程式呼叫它。它自己的說明寫明不接進閘門，因為 verify 的「差一節只警告」要一起改，屬閘門數值決定，交 OBSERVER-QUEUE（檔頭說明）。
- `magnitude-conversion-check.py`：只在 `numeral-magnitude-check.py` 的說明裡被提到。BABEL-VORTEX-LOOP v1.98 明寫「沒接進 `verify_one`」，存量與要不要接進 OBSERVER-QUEUE #101。

---

## 3. 存在於 lang-sync/ 但調度器從沒呼叫的檢查器

判定方法（實跑＋讀碼）：

1. 用 Python 語法樹掃產線鏈上每支檔案，只看程式碼裡真正出現的檔名字串與 import，排除註解和檔頭說明。產線鏈指調度器、三個翻譯引擎、prepare-batch、status、heal、push-every、八道閘門本身與 backends。
2. 另外 grep 了調度器每批都跑的 `scripts/tools/sync-translations-json.py` 和 `scripts/tools/article-health.py`：前者只在註解提到 `audit-quality.py`，後者沒有呼叫任何 lang-sync 檢查器。
3. 每支沒出現的，再去 grep `babel-pulse.py`、`verify-delegation-batch.sh`、`write-agent-brief.py`、`.husky/`、`.github/`、`docs/semiont/routine-prompts/`。
4. 有幾支被別的檢查器「提到」但不是呼叫，例如 `cjk-body-simplified-check.py` 只在說明表格與訊息字串裡提到 `cjk-residue-check.py`，逐一讀過確認。

**A. 委派層會跑、調度器不跑**（委派層＝Claude 子代理翻的那條路）

| 檢查器                                    | 委派層哪裡用                                                |
| ----------------------------------------- | ----------------------------------------------------------- |
| `cjk-adjacency-check.py`                  | `verify-delegation-batch.sh:90`（列「需人審」不直接判失敗） |
| `untranslated-line-check.py`              | `verify-delegation-batch.sh:116`；派工單                    |
| `internal-link-check.py`（`--vs-source`） | `verify-delegation-batch.sh:97`；派工單                     |
| `name-consistency-check.py`               | `verify-delegation-batch.sh:126`；派工單                    |
| `restore-footnote-urls.py`                | 只寫在派工單要 agent 跑（`write-agent-brief.py:367`）       |
| `enrich-batch-targets.py --check`         | 派工單（`write-agent-brief.py:366`）                        |

反過來，委派層的整批驗證沒有跑調度器有的 `numeral-magnitude-check`（只寫在派工單）、`degenerate-repetition-check`、`cjk-body-simplified-check`（讀碼，`verify-delegation-batch.sh:74-126`）。**兩條路的閘門集合不一樣。**

**B. 只在監看儀器裡用、不擋任何譯文**

- `name-substitution-check.py`：`babel-pulse.py:303-307` 拿它算全庫「名人被頂替」篇數。

**C. 找不到任何程式呼叫，只能手跑**

`section-parity-check.py`、`magnitude-conversion-check.py`、`name-absence-check.py`、`person-fidelity-check.py`、`geo-fidelity-check.py`、`sovereignty-lexicon-check.py`、`numeral-conversion-check.py`、`numeric-event-check.py`、`retranslation-drift-check.py`、`cjk-residue-check.py`、`cross-lang-audit.py`、`audit-quality.py`、`babel-health.py`、`heading-level-align.py`、`verify-agent-batch.py`、`verify-delegation-batch.sh`（委派收件時手跑）、`verify-batch.py`（只有 routine 殼 `twmd-babel-nightly.md` 提到）。

說明：`check-hardcoded-langs.sh`、`check-language-registry-sync.sh` 有提到其中幾支，那是在查「有沒有寫死語言清單」，不是呼叫它們做檢查（讀碼）。

**反過來的情形**（實跑）：有幾支檢查器雖然調度器不拿來「檢查」，卻被**載進調度器的記憶體**。`bump-source-sha.py` 在模組層 import 了 `structured-translate`，後者又 import `verify-translation`、`cjk-leak-check` 等（見第 6 題）。這只影響「改了程式要不要重啟」，不影響閘門。

---

## 4. 批次與 commit

**一批幾篇**（讀碼）

- 每語言各自累計。成功篇數到 `--commit-every` 就 commit（`process_task()` :2179）。wrapper 給 10（`babel-launch-wrapper.sh:84`）；`restart-vortex.sh` 給 50（:130）；程式預設 50（`babel-dispatch.py:2540`）。
- 同語言最早那篇放了 90 分鐘也 commit（:2179、`flush_stale_pending()` :2455、輪末 :2789-2794），這次執行結束時全部收乾淨（:2831）。所以會出現 6、7、8 篇的小批。

**commit 訊息**（讀碼＋實跑）

- 格式：`🧬 [semiont] babel: {lang} 批次 {n} 篇（unified dispatcher, worker={worker 標籤用 + 連起來}）`（:448）；git 鉤子 擋下後重試成功的那次加「，post-quarantine retry」（:481）。
- **篇數多算 2**：`do_commit()` 在把清單交給 `git_lock_commit()` 之前，先把 `reports/babel/fail-memo.json` 和（存在時）`reports/babel/human-translation-stale.tsv` 加進清單（:1547-1550），而 `n_files = len(files)`（:424）。實跑核對最近 40 個 babel commit：訊息寫 12 篇的實際是 10 份譯文、寫 9 篇的是 7 份、寫 8 篇的是 6 份，全部是「譯文數＋2」。例：`ec10635461`「ja 批次 12 篇」動到 10 份 ja 譯文＋狀態檔。

**是否只帶本批路徑**（讀碼）

- 是。`59bf433127`（12-17 10:50）之後：`git add <本批路徑> + 兩個衍生 JSON`，再用 `_own_staged()`（:389-398）取「索引上真的有變動、而且是本批的那些」，`git commit -m … -- <這些路徑>`（:452-456）；索引上沒有本批的東西就不 commit、整批放回待 commit（:453-455 回 None，`do_commit()` :1553-1562 放回）。
- `a82597e9cc`（12-17 11:25）之後：commit 被 git 鉤子擋下時的隔離也只看本批自己的檔（:465）。
- 測試 `tests/test_babel_commit_own_paths.py` 只測 `_own_staged()` 這個篩選函式（三個案例），沒有測整段帶路徑 commit 與失敗回復（讀碼）。

**一個潛在的洞**（讀碼＋git 行為實跑，**沒有看到正式環境發生過**）

- `git add` 的路徑清單裡只要有一個檔不存在，git 會整個中止、什麼都不加（實跑：在 scratchpad 的空 repo 裡 `git add 不存在.txt a.txt` → exit 128，`a.txt` 也沒被加）。
- 接著 `git diff --cached --quiet` 回 0，`git_lock_commit()` 走 :444-445 回 `True`，被當成「沒東西要 commit、成功」。這批譯文就留在工作樹沒 commit，而 status.py 讀工作樹會算它們 fresh，之後不會再排進佇列（BABEL-VORTEX-LOOP §三重巡檢「落地」段描述的孤兒狀態）。
- 什麼情況會有路徑不存在：待 commit 期間有別的 session 在共用工作樹搬走或刪掉其中一份。觸發機率不高，但結果是靜默的。

**調度器寫了卻從不 commit 的檔**（讀碼＋git log 實跑）

- `reports/babel/fail-reasons.json`、`reports/babel/cascade-exhausted.json`：調度器每次失敗都寫，但不在 commit 清單裡。git log 顯示兩者最後一次被 commit 是 2026-09-27（`a37cd932d3`）。
- `docs/semiont/OBSERVER-QUEUE.md`：連兩夜同篇耗盡時調度器直接改這份檔（`append_observer_queue_row()` :1059-1116），同樣不 commit。這份檔常被別的 session 改，翻譯機那邊如果有未 commit 的改動，push-every 合併 origin 時會被擋（push-every 只會自己收帳本與兩個衍生狀態檔，`babel-push-every.py:255-266`）。翻譯機上目前是否真的髒著：**沒查到**。

**推送**（讀碼）

- 推送不是調度器做的（調度器全檔沒有 `git push`），是另一支常駐 `babel-push-every.py --watch`。
- 頻率：每 120 秒看一次（:446），未推譯文 ≥50 篇（:443）或最舊未推 commit 的 author time ≥3 小時（:444、:405-408）才動手。
- 動手：fetch → origin 領先就在共用鎖底下 `git merge --no-edit origin/main`（不 rebase）→ `git push origin HEAD:main`，走 pre-push、不加 `--no-verify`（:333-377）。推送本身不在鎖裡（:423）。只在主工作樹位於 main 分支時動作（:393-396）。
- 失敗處理：
  - 合併卡住：擋路的只有帳本或兩個衍生狀態檔 → 自己補 commit 再合併（:347-355）；衝突只在衍生狀態檔或「兩邊各新增同一份譯文」→ 照規則解（fail-memo 取大、狀態檔重算、add/add 留 origin 那份，:297-326）；其他一律 `merge --abort`、本輪不推、寫 `.taiwanmd/babel-push-state.json` 給 babel-pulse 讀（:359-367、:412-422）。
  - 推送被 pre-push 擋：記一行，下一輪重來；連續 5 次升級成 🔴（:431-438、:447）。
- 推送之前的「每 50 篇」與 SQUEEZE 文件 §Z3「不 push 中途」不一致（見第 12 節）。

---

## 5. 暫不翻譯清單 `knowledge/_slug-hold.json`

**結構**（實跑）：`{"_note": "...", "articles": {"中文路徑": "預先想好的 slug", ...}}`，現有 144 篇，檔名全是中文（沒有一篇能靠 「刪掉非英數字元」的退路 自己長出 slug）。`knowledge/_slug-map.json` 是 `{"中文路徑": "slug"}` 加一個 `_readme` 說明陣列，420 筆。

**現況**（實跑）：工作樹與這台主工作樹的 `_translations.json`、磁碟上所有譯文的 `translatedFrom`，都沒有任何一篇指向清單內的文章；清單與 `_slug-map.json` 沒有交集。

**在哪幾個地方被讀**（讀碼，全庫 grep 實跑）：

1. `babel-dispatch.py` `load_holds()` :1194-1199——併進凍結清單，鍵是 `("*", 中文路徑)`，所有語言、所有狀態一起擋。被兩個地方用：
   - 每輪開頭排佇列：`main()` :2715-2718 併進排除集合 → `build_worklist()` :1321 跳過。輪中補貨沿用這一輪開頭的那份快照（`_excl`，:2767、:2771）。
   - worker 拿任務時：`ExclusionCache.current()` :1233-1245 每次重讀。**但 `make_task_filter()` :2257 在沒給 `--exclude-file` 時整個不用這個快取**，那時凍結清單只在每輪開頭排佇列時生效。wrapper 有給 `--exclude-file`（:82）；`restart-vortex.sh` 的兩條產線和 routine 殼裡手動起跑的指令都沒給。
   - 讀檔失敗只印一行、該輪不擋（:1198-1199）。
2. `babel-preflight.py` `check_slug_registration()` :411-425——只讓清單內的檔不被算成「缺 slug」，並印出篇數（:610-611）。不擋任何翻譯。`scripts/tools/slug-gap-check.py`（PR 閘門）借用這支，也只是回報、不擋合併。
3. `rescue-orphans.py` :83-87——拒絕收編清單內文章的孤兒譯文。
4. 測試：`tests/test_babel_dispatch_hold.py:63-75`、`tests/test_slug_gap_check.py:82-89`。

**調度器派工時有沒有真的排除**：有，程式碼在 `build_worklist()` :1321（排佇列）和 `make_task_filter()` :2288（拿任務，限有 `--exclude-file`）。補丁路徑、零成本升版路徑都在 `process_task()` 裡，只有拿到任務才會走到，所以同樣被擋。另外清單內 144 篇目前全是 missing，本來也走不到補丁。

**可以繞過的路**（讀碼）：

| 路徑                                                                                                                  | 有沒有看清單 | 說明                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 舊程式碼的調度器                                                                                                      | 沒有         | 12-18 00:53 以前起跑的進程沒有這段。12-18 實際發生過：23:58 起跑的調度器帶舊程式跑到 08:28，清單內十篇翻出 83 份推上 main（`docs/semiont/memory/2026-12-18-083005-twmd-maintainer-daily.md:31`）。程式更新要等輪與輪之間才生效，見第 6 題                                         |
| 沒帶 `--exclude-file` 的調度器（restart-vortex.sh、routine 殼的手動指令）                                             | 只在每輪開頭 | 一輪可以跑一整天，中途加進清單的文章要等下一輪                                                                                                                                                                                                                                    |
| `prepare-batch.py --top N` 手動出派工單                                                                               | 沒有         | `get_top_stale_missing()` :116-135 直接從狀態檔挑 missing，清單內的文章就在裡面                                                                                                                                                                                                   |
| `translate.py --group`、`codex-translate.py`、`openrouter-translate.py`、`ollama-translate.py`、`openrouter-batch.sh` | 沒有         | 都吃 prepare-batch 的派工單。沒給 slug 表時清單內文章會拿到 `TBD-NEEDS-SLUG` 路徑，而這些腳本沒有一支拒絕這個佔位檔名（只有調度器的 `collect_and_filter_groups()` 會丟掉），會寫出 `knowledge/<lang>/<分類>/TBD-NEEDS-SLUG.md`。有用 `slug-suggest.py` 產 slug 表的話就是正常檔名 |
| `patch-translate.py`、`structured-translate.py` 單篇手跑                                                              | 沒有         | 補丁需要既有譯文，清單內目前沒有；分段引擎可直接翻                                                                                                                                                                                                                                |
| 委派層（`write-agent-brief.py`、Claude 子代理）                                                                       | 沒有         | 派工單是人或主 session 組的                                                                                                                                                                                                                                                       |
| 投稿者 PR                                                                                                             | CI 不擋      | `pr-frontmatter-gate.yml:188-189` 的 slug-gap-check 只回報。12-18 的 #2516、#2511 是維護班手動擋下的。一旦合進來，`build_slug_map()` 就能從那份譯文反推 slug；調度器仍會擋（`load_holds()`），其他路徑不會                                                                        |

**最後一道兜底**：`tests/test_slug_gap_check.py:82-89` 檢查清單內文章沒有 slug、沒有譯文。但 `python-tests.yml` 與 `engineering-checks.yml` 的觸發路徑都不含 `knowledge/**`（`python-tests.yml:3-55`、`engineering-checks.yml:4`），所以 babel 的純譯文 commit、投稿者的純譯文 PR 都不會觸發這個測試（讀碼）。

---

## 6. 常駐程序誰拉起來、程式更新怎樣才生效

**誰拉起來**（讀碼；翻譯機上的實際狀態沒查到）

- 調度器：launchd 標籤 `com.taiwanmd.babel.nightly`，用 `launchctl submit` 掛成常駐重生，執行 `/bin/bash babel-launch-wrapper.sh`，wrapper 最後 `exec` 調度器（`babel-launch-wrapper.sh:1-22、77-84`）。參數：fleet worker＋nemo＋弱適配跳過＋本機加掛檔、`--exclude-file .taiwanmd/babel-exclude.tsv --idle-sleep 600 --order forward --rounds 200 --commit-every 10`。佇列空時調度器自己睡 600 秒才退出，launchd 再拉起來（`babel-dispatch.py:2865-2867`）。
- 推送：launchd `com.taiwanmd.babel.push-every`（`babel-push-every.py:47-52`）。兩個都是 `launchctl submit` 掛的，檔內註解說重開機要重掛。
- 另一套啟動器 `restart-vortex.sh`：標籤 `com.taiwanmd.babel.fleet`／`.cloud`／`.vi`，分兩條產線（fleet 四語、雲端 nemo×4 六語），`--commit-every 50 --rounds 300`，沒有 `--exclude-file`（:21-26、115-173）。它會先 `pgrep` 殺掉所有 `babel-dispatch.py`（含 wrapper 那條，launchd 會再拉起來），但不移除 `com.taiwanmd.babel.nightly`，兩套同時存在就是重複產線。
- **現行用的是 wrapper**（推論）：
  - 12-19 的 `02f9199100` 是 en 批次、worker 同時有 `macm4max` 和 `nemo`。restart-vortex 的分軌下 en 只在 fleet 軌、nemo 只在雲端軌，不可能同一批。
  - 批次篇數「10＋2」對得上 `--commit-every 10`；routine 殼的手動指令也是 10，所以光看這點分不出來。
  - 能排除 routine 手動起跑的是記憶檔：12-15、12-17、12-18 三班都記「launchd 持有、沒有重啟、沒有另開一輪」。
  - 三者合起來，最符合的是 launchd `com.taiwanmd.babel.nightly` → wrapper。翻譯機上的 launchd 實況沒查到。
- routine `twmd-babel-nightly`（每天 00:30）：先巡檢，調度器在跑就不重啟，沒有才手動起一輪（routine 殼 Stage 0.5）。它手動起跑的指令跟 wrapper 不同（見第 12 節）；如果哪天是它起的，暫不翻譯清單就只在每輪開頭生效（第 5 題）。

**程式或規則更新之後怎樣生效**（讀碼）

1. **先要進翻譯機的工作樹**：只有兩個入口會把 origin 合進來——wrapper 每次重生前的 `--sync`，以及 push-every 每次推送前的合併（未推 ≥50 篇或 ≥3 小時）。routine 殼 Stage 0 也會 `git pull`。
2. **每篇重新啟動的子程序**（`translate.py`、`patch-translate.py`、`structured-translate.py`、`prepare-batch.py`、八道閘門、heal 與修正工具、`status.py` 的子程序呼叫）：進了工作樹，下一篇就用新版，不必重啟。
3. **載進調度器記憶體的模組**：要重啟才生效。實跑（只載入模組、不執行主程式）列出 lang-sync 目錄裡被載入的有 12 支：
   - 直接 import 的：`babel-dispatch.py` 本身、`langs.py`、`gitlock.py`、`status.py`、`contributor_guard.py`、`bump-source-sha.py`
   - 經 `bump-source-sha.py` 帶進來的：`heal-frontmatter-types.py`、`structured-translate.py`，以及它再帶進來的 `verify-translation.py`、`cjk-leak-check.py`、`openrouter-translate.py`、`cross_link_localizer.py`
   - 另有 `backends/` 子目錄八支

   自動偵測（讀碼）：啟動時記下 lang-sync 目錄內這 12 支的 SHA-1（`loaded_code_signature()` :171-190，只比同一層目錄，`backends/` 不在內）；第二輪起每輪開頭比一次，變了就在輪與輪之間收工、交給 launchd 用新程式重生（:2662-2669）。因此改 `verify-translation.py` 這種其實是用子程序呼叫的檔，也會讓調度器在輪間收工一次。

   **限制**：只在輪與輪之間比。輪中補貨讓一輪可以跑二十多小時（BABEL-VORTEX-LOOP v1.99 自己寫了），所以實際上常常要人手 `launchctl kickstart -k`。12-18 的清單事故就是這個限制。

4. **wrapper 本身**：bash 每次重生都重讀，下一次重生生效；要改 launchd 掛的指令才需要重掛。
5. **push-every**：沒有自我比對程式碼的機制（全檔沒有類似函式），改了要手動重啟。
6. **資料與設定檔**：`_slug-hold.json`、`config/babel-hold.tsv` 每輪與每次拿任務都重讀；`--exclude-file` 依修改時間重讀；slug 表每輪與每次補貨重建；難篇記憶每輪合併。進了工作樹就生效，不必重啟。

---

## 7. frontmatter

**誰產生**（讀碼）：都是工具組，不讓模型寫 YAML。

- 整篇引擎：模型只回 TITLE／DESC／TAGS／ALT／BODY 幾段文字，`armor_post()`（`translate.py:802-835`）照中文欄位順序組回：title、description、tags、imageAlt 用譯文；其他欄位照中文原值複製（`render_field()`，保留布林、數字、日期等型別）；最後接上派工單帶來的五個來源欄位。
- 分段引擎：`translate_frontmatter()`（`structured-translate.py:555-675`），模型回一段 JSON，其餘同上；`validate_frontmatter_block()` :680 再驗。
- 補丁引擎：翻譯欄位語意有變或舊譯文帶債，就用分段引擎那支重翻 frontmatter；否則保留舊譯文的翻譯欄位、只換來源欄位（`patch-translate.py` :937-953、`rebuild_frontmatter_preserve_translation()` :493）。
- 零成本升版：`bump-source-sha.py` `bump_one()` :211 只改來源欄位。
- 事後：`heal-passthrough-fields.py` 把中文的 passthrough 欄位原字串（含原本的引號）抄回去（:78-115）；它的欄位清單是手抄一份，跟 `verify-translation.py` 的 `PASSTHROUGH` 目前完全相同（實跑比對）。

**引號與撇號**

- 工具寫的時候：`yaml_single_quote()`（`structured-translate.py:402-407`）一律用單引號包，裡面的撇號雙寫成 `''`，這是正確的 YAML 跳脫（讀碼）。三個引擎都用這一支。
- 但最後落在磁碟上的樣子是 prettier 決定的：`.prettierrc` 設 `singleQuote: true`，prettier 會把含撇號的值改成雙引號。實跑：把 `title: 'L''art de Taïwan'` 經 repo 的 prettier 設定格式化，輸出 `title: "L'art de Taïwan"`；tags 陣列裡的 `'l''île'` 變成 `"l'île"`。調度器在閘門前跑一次 prettier（:1926-1931），commit 時 lint-staged 再跑一次。
- 實跑盤點：fr 譯文的 title 有 639 行是雙引號、只有 2 行保留 `''`；全庫 15,706 份譯文 frontmatter 用 `yaml.safe_load` 解析，**0 份失敗**。2026-06 那 129 檔撇號斷 YAML 的問題，目前存量看不到。
- `status.py` 自己的 frontmatter 解析是逐行正則、只剝外層引號、不還原 `''`（`parse_frontmatter()` :62-75）；它只讀來源欄位（路徑與雜湊），所以目前不受影響（讀碼）。

**`fm_gate.py` 檢查什麼**（讀碼，:19-31）：開頭是 `---`、找得到結尾 `---`、`yaml.safe_load` 能解析、結果是有 `title` 的對照表。四項都過才回 ok。

- 只有三支舊腳本 import 它：`codex-translate.py:140`、`ollama-translate.py:125`、`openrouter-translate.py:437`。
- `translate.py` 沒 import 它，而是自己內建一份同樣的判準（:1005-1015）。調度器不直接用它；調度器這條路的 frontmatter 由 verify-translation 與 article-health 再驗。

---

## 8. 結構對齊：哪些是程式保證、哪些靠模型

**程式在構造上保證的**（讀碼）

- 網址（整篇引擎）：markdown 連結／圖片目標和裸網址全部換成 `⟦Un⟧` 才送模型，回來每個必須恰好出現一次才還原（`tokenize_urls()` :416、`restore_urls()` :469）。失敗時換一條只藏站內圖片 `/article-images/…` 的路徑重翻一次（`tokenize_article_images()` :451）。站內連結在送模型前就換成目標語言網址（`cross_link_localizer.localize_url()`）。
- wikilink：已解析的先轉成 markdown 連結，解析不到的降成純文字（`materialize_resolved_wikilinks()` :388、`cross_link_localizer.resolve_wikilinks()` :256）。
- frontmatter：工具組裝（第 7 題）。
- 分段引擎：腳註的編號與網址不送模型，只送標題與說明，條數、編號集合、網址在構造上相等；正文按 `##` 切塊，每塊驗腳註引用集合、不准自己長出定義行、長度比、漏譯、行內連結網址集合（`structured-translate.py` 檔頭 :9-27、`_validate_chunk()` 約 :1258-1290）。
- 補丁引擎：沒改的章節逐位元組保留；要求中文與譯文 `##` 數相等，組完後 `##` 數必須等於中文，不等就還原（`patch-translate.py:744-752、976-981`）。
- 落檔後的機械修正：passthrough 欄位、站內連結大小寫、圖說網址、腳註格式、拆段數字（第 2 題 2b）。

**靠模型自律、事後才檢查的**（讀碼）

- 章節：整篇與分段引擎都只在提示裡要求「不要增刪標題」（分段引擎 :1321-1324）。事後 verify 的章節數**差一節只警告、會放行**（`verify-translation.py:550-559`）。`section-parity-check.py` 量到「譯文比中文少一節」的大多是整章不見，但它沒接進閘門（第 2 題 2d）。
- 腳註：整篇引擎寫檔前只檢查「定義數不少於中文」，verify 再檢查「定義數相等」（:541-548）；正文引用位置對不對，沒有硬閘門（article-health 的 footnote-reference 在 pre-commit 設定是警告級，`babel-dispatch.py:1617-1625` 的註解）。
- 圖片：verify 只檢查「譯文裡出現的站內圖片路徑存在、且出現在中文裡」（後者只警告，`verify-translation.py:474-494`）；網址多重集合只算 http(s) 網址（`URL_PATTERN` :298-300），所以**譯文少掉一張站內圖片，verify 量不到**。整篇引擎因為圖片目標也被換成佔位符，掉了會在寫檔前被擋；分段引擎的行內連結檢查有沒有含圖片，沒細查。
- 連結：外部 http(s) 網址多重集合必須完全相同（verify 第 11 項）；站內相對連結不在這個集合裡，只靠 article-health 的 link-target 檢查目標存在。
- `restore-footnote-urls.py`：調度器沒用，只在委派派工單裡要求 agent 交件前跑。

---

## 9. 中文只改一句時走哪條路（`patch-translate.py`）

**路徑**（讀碼）：狀態是 stale →（只動標點空白的話先走零成本升版）→ 調度器先量現行譯文舊錯 → 交 `patch-translate.py`。補丁的單位是 `##` 章節，不是句子：那一句所在的整章送模型重翻，其他章原樣保留。只改到翻譯不到的 frontmatter 欄位時，機械複製、不叫模型。

**資格門檻**（任一條不符 → exit 2，調度器同一輪改走整篇重翻；讀碼，`patch-translate.py:651-790`）

1. 中文檔存在、既有譯文存在
2. 現行譯文不是人翻的、沒有開著的投稿 PR（不符是 exit 3，見下方問題 5）
3. 既有譯文確實是目標語言
4. 譯文 frontmatter 能解析；`sourceCommitSha` 是合法雜湊、而且在 git 裡找得到那一版中文
5. 既有譯文對「它自己翻的那版中文」沒有網址或腳註定義數的舊債
6. 舊版到現在的 diff 不為空、能解析出改動範圍
7. 中文與譯文的章節數、`##` 數相等
8. 改動對得到某一章或 frontmatter
9. 腳註定義放的章節規劃得通
10. 被碰到的章節字數合計 ≤ 全文 50%

調度器那邊還有兩道（`babel-dispatch.py:1777-1797`）：

- `inherited_gate_defects()`：現行譯文已帶漏譯／幣別／站上格式／腳註引用／ja-ko 簡體／（對當初來源版本的）量級問題 → 跳過補丁、直接整篇
- 同一篇補丁被拒滿 5 次 → 跳過補丁、直接整篇

**已知問題**

1. 粒度是章節（讀碼）：中文改一句，整章重翻。每章一次模型往返；文件實測「碰 1 章省 95%、碰 4 章跟整篇打平」（BABEL-VORTEX-LOOP §Stale 時代的路線圖）。
2. 小修散在多章（被碰章節 >50%）就整篇重翻（讀碼）。整篇重翻可能把沒改的章換壞（10-03〈台灣社區與里文化〉日文「社區」被換成「社協」98 處），檢查工具 `retranslation-drift-check.py` 只能手跑（BABEL-VORTEX-LOOP §事實修正推到十二語之後）。
3. 沒改的章原樣繼承舊錯（讀碼）。`inherited_gate_defects()` 只量列出的六類；名字頂替、語意錯不會被發現，補丁後整篇照樣被標成 fresh。
4. 任何一章翻不過就整篇退回重翻（2026-10-23 起，:915-932）；腳註定義所在章失敗也一樣（:900-906）。只有全部章節都失敗才回 exit 1。
5. exit 3（投稿者保護拒絕原地改）在調度器沒有專門處理：:1792 只把 2 當「不適用」，3 會被當成補丁產出（讀碼）。結果：
   - 理由被記成「no output written by translate.py (exit=3)」（:1911）
   - 難篇帳加一
   - worker 連續硬失敗計數加一，連三次會被凍 30 分鐘（:2148-2161）

   補丁傳給 guard 的狀態寫死是 `"stale"`，但 `contributor_guard._check()` 對 stale 和 metadata-stale 一視同仁（`contributor_guard.py:299`）；排佇列時又已用同一個 guard 擋過，拿任務前也再問過一次開著的 PR（`worker_loop()` :2420-2422）。所以只有「兩次詢問之間剛好有人開 PR」這種窄縫會觸發，推論少見。實際發生次數沒查到。

6. 驗兩次（讀碼）：補丁自己跑一次 verify-translation／cjk-leak／article-health，回到調度器再跑完整八道。
7. 補丁會在譯文旁邊寫 `.patch-metrics.json`（:1037-1041）。已被 `.gitignore:230` 排除，但會堆積：這台主工作樹就有 175 個（實跑）。
8. 句子級的補丁目前沒有自動路徑（讀碼）。`diff-patch-prepare.py` 是行級設計，要靠 Sonnet 子代理，不在調度器裡。文件建議網址或單句事實修正用「手動換那一行＋bump 十一語」（BABEL-VORTEX-LOOP v1.96 結尾）。

---

## 10. 各層模型現況

**調度器不吃 `translate.py` 的預設模型順序**（讀碼）：每個 worker 綁一個 backend，傳 `--cascade <那個 backend>`（`process_task()` :1835-1837）。`DEFAULT_CASCADE_ID`（`translate.py:91`：codex → `openrouter:nvidia/nemotron-3-super-120b-a12b:free` → ollama → fleet）只影響直接手跑 `translate.py`。

**wrapper 這條實際編組**（讀碼）

- 地端：fleet 依 `--profile babel` 白名單核發，每台最多 1 個，沒合格模型就 0 個（wrapper :43-47）
- 雲端：`nemo=openrouter:nvidia/nemotron-3-ultra-550b-a55b:free`（:51）
- 付費：本機加掛檔 `~/.config/taiwan-md/babel-extra-workers`（:69-74），註解舉的例子是 `--worker-tier6 haiku1=anthropic:claude-haiku-5-5 --tier6-nightly-cap 120`
- 已停：laguna 全語停用（:48-50）

**從 commit 推出來的實際產出**（實跑 git log，推論）：12-05 以後的 babel commit 訊息裡，worker 標籤只出現三個——`macm4max` 1,398 次、`nemo` 1,039 次、`haiku1` 38 次。`haiku1` 依日期是 12-08 七次、12-09 八次、12-10 兩次、12-13 十四次、12-14 七次，**12-14 之後沒有再出現**。

**各層狀態**

| 層                                            | 狀態                         | 依據                                                                                                                                                                                                            |
| --------------------------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 地端 `macm4max`（fleet 節點 mac-m4max）       | 在產出                       | commit 標記。它跑的是哪個模型：**沒查到**（記憶檔只提到翻譯機本機的 gemma4:26b 探測）                                                                                                                           |
| 雲端 nemotron-3-ultra 免費版                  | 在產出                       | commit 標記                                                                                                                                                                                                     |
| Tier 6 Haiku（直連 Anthropic，SQUEEZE v4.16） | 12-14 之後沒有產出           | 原因沒查到：可能是額度用完、到了夜間上限，或加掛檔被拿掉                                                                                                                                                        |
| OpenRouter 付費                               | 餘額用完                     | 七把 key 都能驗證，但付費餘額全空（`docs/semiont/memory/2026-12-15-003300-twmd-babel-nightly.md:10`、`2026-12-17-003330…:15`、`2026-12-18-004825…:11`）。免費的 nemo 不受影響；走 OpenRouter 的 Tier 6 會撞 402 |
| codex                                         | 登入過期                     | 要哲宇在翻譯機上 `codex login`（同上三份記憶檔）。codex 不在 wrapper 的 worker 裡，只影響手跑預設模型順序                                                                                                       |
| 預設模型順序 第二層 nemotron-3-super 免費版   | 據報已下架（404）            | `2026-12-18-004825-babel-nightly.md:24,36`；`translate.py:91`、`openrouter-batch.sh` 預設模型、`openrouter-translate.py` 仍指向它（讀碼）                                                                       |
| Tier 7 Gemini 付費                            | 沒有任何使用紀錄             | commit 標記；設定沒查到                                                                                                                                                                                         |
| gemma4:e4b-nvfp4（8.1B）                      | 裝在翻譯機本機、fleet 不核發 | OBSERVER-QUEUE #78，記憶檔                                                                                                                                                                                      |

---

## 11. 文件記載過的閘門假陽性家族

「假陽性家族」＝閘門把合格譯文誤判成不合格的一類情形。

**2026-07-24 那三族**（都在 `cjk-leak-check.py`；出處 `docs/semiont/memory/2026-07-24-174300-vortex-babel.md:19`、`docs/semiont/MANIFESTO.md:425`）

| 族                               | 誤判長相                                                                                      | 修法                                                | 現行程式                              | 回歸測試                                                                                                    |
| -------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 全形括號的人名註記               | 括號豁免只認半形 `()`，`（李安）` 這類全形括號裡的中文原名被當漏譯                            | 豁免改成全形半形都認                                | `LEGIT_ZH_SPANS[0]`（:83）            | 沒找到專門測試（全量 grep `tests/`）                                                                        |
| ja/ko 中文專用詞表收了日文常用字 | 表裡有「的／了／一個／淘汰」，日文「言語的」「完了」「自然淘汰」被判漏譯，健康 ja 檔 3/3 誤判 | 從詞表拿掉這幾個                                    | `ZH_ONLY_MARKERS`（:53-59）已無這些字 | 沒找到專門測試；只有反方向的 `test_ja_still_flags_zh_marker_in_body`                                        |
| 書名號作品名                     | 《》〈〉裡的作品原名不在豁免，歌詞、詩刊類文章反覆被擋                                        | 加書名號豁免（30 字上限），同時加「」『』短引語豁免 | `LEGIT_ZH_SPANS[1]`、`[2]`（:84-85）  | 沒找到專門測試；只有 09-23 那族（目標語言引號）的 `test_work_title_in_target_language_quotes_is_not_a_leak` |

同日的配套：隔離前存證（被拒的譯文留在 執行目錄，`process_task()` :2000-2009），以及 `salvage-quarantined.py` 從 git 歷史救回 49＋2 篇。

**實跑手動回歸**：在 scratchpad 寫四個樣本餵 `cjk-leak-check.scan_file()`，結果：

- en 全形括號註記：0 命中
- en 書名號作品名：0 命中
- ja「言語的…自然淘汰…一個…完了」：0 命中
- 正控制 en 正文夾「台灣半導體產業的發展」：照樣抓到

三族目前沒有回歸，但這個結論是這次手跑的結果，不是測試在守。

**其他記載過、能對到測試的家族**（讀碼；只列查得到出處的）

| 日期  | 家族                                                                                                                       | 修在哪                                                                                 | 測試                                                                                                                                                                                                     |
| ----- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 07-27 | 第十三族：verify 的 frontmatter 解析不還原 `''`，`'No Man''s Land'` 被判 passthrough 漂移（BABEL-VORTEX-LOOP §第十三家族） | `verify-translation.py`                                                                | 沒找到含 `''` 案例的測試                                                                                                                                                                                 |
| 07-30 | ja tags 專有名詞跟中文同形，被 60% 門檻永久誤殺（v1.48）；09-26 再改成只擋整組照抄（v1.60）                                | `verify-translation.py` tags 檢查                                                      | `test_verify_translation.py:74-94`（四個 ja tags 案例）                                                                                                                                                  |
| 09-05 | 參考資料區中文來源標題被當漏譯（OBSERVER-QUEUE #23）                                                                       | `cjk-leak-check.py` 書目區                                                             | `test_cjk_leak_check.py:58-230`                                                                                                                                                                          |
| 09-23 | 譯者把作品名改用目標語言引號（« »、„ “、“ ”）                                                                              | `cjk-leak-check.py`                                                                    | `test_cjk_leak_check.py:373-399`                                                                                                                                                                         |
| 09-26 | 樂團名「草東沒有派對」含「沒有」被判漏譯；漢字黏拉丁字母檢查對日文照掃（v1.58 (e)）                                        | `cjk-leak-check.py`、`cjk-adjacency-check.py`                                          | `test_proper_noun_containing_zh_marker_is_not_a_leak`、`test_adjacency_check_skips_cjk_script_languages`                                                                                                 |
| 09-26 | 量級檢查三個假陽性：西葡 `mil` 前綴、孿生數字、空白分節（v1.59 (b)）                                                       | `numeral-magnitude-check.py`                                                           | `tests/test_numeral_magnitude_check.py`                                                                                                                                                                  |
| 10-08 | 量級閘門上線第一版拿錯路徑，檢查器讀不到檔也回 exit 1，每篇都被擋（v1.95）                                                 | `babel-dispatch.py:598` 補 `knowledge/` 前綴；只認 exit 1 加「處量級可疑」字樣（:608） | `tests/test_babel_dispatch_inherited.py:76-85` 測「工具崩潰回 exit 1 不算量級缺陷」（測的是補丁前預檢那支）；`verify_one()` 傳路徑加前綴這件事沒找到專門測試（grep 了 `tests/test_babel_dispatch_*.py`） |
| 10-10 | vi「đồng」是銅牌不是越南盾（v1.97 (b)）                                                                                    | `currency-identity-check.py`                                                           | `tests/test_currency_identity_vi.py`                                                                                                                                                                     |

**文件之間對「幾族」說法不一**：

- SQUEEZE v4.6 寫 07-24「兩個假陽性家族」
- 07-24 記憶與 MANIFESTO §14 寫「三族」
- REFLEXES #83 寫「一天內四個」
- `cjk-leak-check.py:75` 註解寫「七個」
- CONSCIOUSNESS 07-26 列寫「九個假陽性家族現形」

統計口徑不同（只算 07-24、算到 07-25、算全部閘門），沒有一份統一清單。

---

## 12. 文件與程式碼不一致（以程式碼為準）

1. **SQUEEZE-MODELS-MAX-PIPELINE** ASCII 圖寫 Tier 2 是 `gpt-oss-120b:free`；程式碼 `translate.py:91` 是 nemotron-3-super（據報也已下架）。而且調度器根本不用這條模型順序。
2. **SQUEEZE** §Z3／Hard Gate 表寫「不 push 中途」「每 ~50 fresh local commit（不 push）」；程式碼由 push-every 每 50 篇或 3 小時就推。Hard Gate 表描述的是舊的 Z0–Z6 流程，沒有 `verify_one()` 的八道。
3. **SQUEEZE** v4.13 寫 Tier 6/7「缺 key 顯示未配置」、每夜上限 10／3；v4.16 改直連 Anthropic，wrapper 註解舉的加掛上限是 120。翻譯機上實際設多少：沒查到。
4. **lang-sync `README.md`** 說只投射 en/ja/ko/es/fr，主流程寫「prioritize-batch → translate.py → verify-batch」、cascade「codex→gemini→openrouter→ollama」；完全沒列 `babel-dispatch.py`。
5. **lang-sync `CRON-ROUTINE.md`** 描述 2026-05 的每小時 Sonnet 英文批次，寫死已不存在的 worktree 路徑，用 `git add knowledge/en/` 整個目錄——跟現行「只加本批路徑」相反。
6. **BABEL-VORTEX-LOOP** 有三處對不上：
   - §三重巡檢與報告面板以「fleet／cloud 兩條產線」為準（`restart-vortex.sh` 的編組），現行 wrapper 只有一個調度器
   - §重啟有成本寫「只有 babel-dispatch.py 自身的修改才真的需要重啟」，實際上 lang-sync 目錄裡共 12 支載在調度器記憶體裡（第 6 題），改任何一支都會觸發輪間收工
   - frontmatter `current_version: v2.01`、H1 寫 v1.55
7. **routine 殼 `twmd-babel-nightly.md` §執行**的手動起跑指令跟 wrapper 有四處不同：
   - fleet 用 `--format babel`，不套白名單；殼自己的註解也承認這點
   - 雲端 worker 是「DEFAULT_CASCADE 的模型」，即據報下架的 super
   - 沒有 `--exclude-file`，所以拿任務時不即時檢查暫不翻譯清單
   - 沒有 `--idle-sleep`
8. **`babel-dispatch.py:1176-1177`** 註解說暫不翻譯清單「claim 前就擋」；實際只在有 `--exclude-file` 時才在拿任務時擋（:2257）。測試 `test_exclusion_cache_without_exclude_file_still_honours_holds` 測的是快取本身，不是這段接線。
9. **`babel-dispatch.py` 檔頭說明** 說閘門是 verify-translation＋cjk-leak＋cjk-body-simplified＋article-health 四道；`verify_one()` 實際是八道（它自己的 說明文字 是對的）。
10. **`verify-translation.py` 說明文字** 列 16 項、說 passthrough 含 subcategory；程式碼另有圖片路徑、欄位未遺漏、佔位符殘留等檢查，`PASSTHROUGH` 不含 subcategory。
11. **`babel-dispatch.py:73-79` 難篇記憶的註解**說記憶透過 git 在各機器之間流動。`fail-memo.json` 確實隨批次 commit；同樣進版控的 `fail-reasons.json`、`cascade-exhausted.json` 卻自 09-27 起沒再被 commit。
12. **TRANSLATION-PIPELINE** Hard Gate 表與 ASCII 圖完全沒有 babel／調度器這條路，字數比門檻寫 0.55（現行用 `ratio-bands.json` 與 status 的 0.5 截斷線）。

---

## 13. 沒查到的

- 翻譯機（mouhouse-macmini）上的實際程序清單、launchd 標籤狀態、`babel-extra-workers` 內容、`fail-reasons.json`／`OBSERVER-QUEUE.md` 是否有未 commit 改動——**第 4、6、10 題相關部分**
- `macm4max` worker 跑的模型；`haiku1` 12-14 之後消失的原因；Tier 7 是否有設定——**第 10 題**
- exit 3 誤記成「沒產出」在正式環境發生過幾次——**第 9 題**
- 「git add 有一條路徑不存在 → 整批靜默沒 commit」是否真的發生過——**第 4 題**
- 分段引擎的行內連結檢查是否涵蓋站內圖片——**第 8 題**
- 提交時 `article-health --staged --check=frontmatter-format --fix` 的實際作用範圍（是否含老五語的已暫存檔）——**第 7 題周邊**
