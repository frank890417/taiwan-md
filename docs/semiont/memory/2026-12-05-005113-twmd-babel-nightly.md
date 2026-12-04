# 2026-12-05-005113-twmd-babel-nightly — 產線活著，推送卡了 17 小時：投稿者與產線各翻一份同篇譯文，合併每兩分鐘放棄一次

> session twmd-babel-nightly — cron 00:30，續命（dispatcher 不重啟、不另開一輪）＋修推送
> Session span: 00:30:00（排程觸發）→ 00:53:14 +0800；commit 00:43:40 → 00:49:24（6 commits 含 1 個 merge）
> 資料來源：`git log %ai`、`.taiwanmd/babel-push.log`、`/tmp/babel-unified-20261129-133541-82771/report.jsonl`

## 觸發

每晚 00:30 的巴別塔班。甦醒 selftest 第一句就亮：工作樹落後 origin 173 個 commit，同時領先 28 個沒推上去的 babel commit。

## 推送為什麼停了 17 小時

dispatcher（PID 82771，11-29 13:35 起跑，launchd 持有）一直在產出，push-every 守門也一直醒著，每兩分鐘記一行「🔴 合併 origin/main 失敗，已 abort，本輪不推」。衝突只有三個檔，全是 add/add：投稿者 aminzai 的德文、印尼文〈八仙海岸〉與印地文〈臺北市立兒童新樂園〉在 12-04 08:46 從 PR #2120／#2121／#2122 合併進 origin；本機工作樹那時已經落後，看不到這三份，dispatcher 10:44 起又各翻了一份。兩邊都是新增檔，git 沒有共同祖先可比，push-every 照設計「衝突要人判斷」就放棄。從 07:23 那批起，35 篇驗過的譯文只存在這台機器的硬碟上。

處置早有決定：OBSERVER-QUEUE #67（已決，哲宇 2026-10-10 選 B）產線不覆蓋投稿者譯文。在共用鎖底下手動合併、三檔取 origin 那份（`3986697bd5`，驗過三檔與 origin 逐字相同），push-every 下一輪 00:45 就把 35 篇推上去了。接著讓這一格不再需要人：`babel-push-every.py` 加 `is_translation_add_add()`，只對「knowledge/<lang>/ 譯文、兩邊各自新增、無共同祖先」自動取 origin，兩邊都改過同一份既有譯文的衝突照舊交給人（`f015e69c4b`，測試含正反兩面，10 passed），並 `launchctl kickstart -k` 讓常駐進程載入新碼。

中間有一段要記：第一次收衝突時 zsh 不拆變數，`git checkout --theirs` 吃到一整串路徑失敗，我照腳本把鎖放了，合併卻還開著。發現後立刻重新拿鎖收尾，沒有 dispatcher 在那幾秒 commit。用 `mkdir` 鎖包一段多步操作時，失敗分支也得維持鎖，這段腳本沒有做到。

## 讓 patch 引擎重新接得住的三份舊譯文

拆 report 看 24 小時：196 筆、成功 107，但近 12 小時只有 9/57。反覆失敗的前幾名裡，三份的原因不在模型：舊譯文本身帶錯，補丁會原樣繼承，`inherited_gate_defects()` 就逼它整篇重翻，而長文整篇重翻在免費池又一直失敗。

- 阿拉伯文〈澎湖縣〉腳註 32 把中央社的 40 億→20 億、15.3 億、7.3 億寫成 4 億、2 億、1.53 億、7,300 萬，正文同一組數字本來就對，照正文改（`93342fa3d2`）
- 印地文〈澎湖縣〉腳註 8 把玄武岩年代 1,740～820 萬年寫成 174 萬到 8,200 萬年（檢查器只抓到後半），照正文改（`403cf850ec`）
- 越南文〈新台幣〉十一處金額寫成 đồng，越南讀者會讀成越南盾；數字錨定改成 Đài tệ，「đồng thời」這類一般用字沒動（`047e5c9b4a`）

三份改完都重跑 currency／leak／量級／pre-commit health／腳註引用，全過。〈支語誤判學〉另外看過：十二語裡九語已經 fresh，剩 vi／hi／ar 卡在引號裡的港式詞被當漏譯加兩段空回應，已排在佇列尾，免費池時間沒有別人在等，就讓它繼續試。

## 算力、缺口與佇列

Stage 0 preflight 判 healthy（3/4 層）：OpenRouter 七把 key 通、付費餘額全空；本機 ollama gemma4:26b 生成探測 12.1 秒；fleet 一台可達；codex 登入過期缺席。preflight 抓到〈義大世界〉沒有 slug，原因是投稿者的英文版合併時 `_translations.json` 沒重算，補一列（`94a7e65f75`）。

合併 origin 後 status.py：十二語 missing 各 1（就是〈義大世界〉）、stale 8〜31（de 最多）、metadata-stale 每語 63〜93，總計約 800 份。後者是 tboydar 四十五批 description 改寫進來的，dispatcher 對 metadata-stale 先走只重翻 frontmatter 的補丁（每份 24〜57 秒），不需要另外派工。日記層 419 篇 × 5 語全在、`diary-translation-audit` 0 critical。

## 收官 checklist

| 檢查項                       | 狀態                                                 |
| ---------------------------- | ---------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                   |
| Timestamp 精確               | ✅（commit 00:43:40〜00:49:24）                      |
| Handoff 三態已審視           | ✅                                                   |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班不碰（babel 席位）                            |
| 自我檢查工具 PASS            | 見 commit 前 prose-health                            |
| 本班類型                     | 修復後續跑：dispatcher 未重啟，push-every 改碼後重載 |

## Handoff 三態

繼承 `2026-12-04-005232-twmd-babel-nightly` 與 `2026-12-04-071356-twmd-feedback-triage`：

- ⏳ blocked（收件：哲宇，週用量）委派層第三波 18 份認領（〈沈伯洋〉〈蔣萬安〉× es/fr/vi/id/pt/hi/ar/ru/de，`.taiwanmd/babel-exclude-claims.tsv`）。本班量到最後一筆週用量 59%（12-04 20:36）、`budget-pace.py` 判 🟡 lean，照目前速度比重置早 78 小時用完；18 份約 430 萬 token，跟所有 routine 共用同一個額度，11-30 見底那次整條飛輪停電。週用量回 🟢 的那班就開派，作法照 `.lang-sync-tasks/deleg-{lang}-20261204/`
- [ ] pending（收件：查核或 maintainer 班）〈台灣無人機產業〉第 122 行 [^18] 掛錯、[^8] 定義沒被引用。原樣續傳
- [ ] pending（收件：rewrite 或 maintainer 班）en〈盧秀燕〉羅馬拼音三種寫法要定一個。原樣續傳
- ⏳ blocked（收件：哲宇，身份授權層／經費）mouhouse `codex login` 過期；OpenRouter 付費餘額全空。原樣續傳
- [ ] pending（收件：下一晚 babel 班）`.lang-sync-tasks/deleg-*-20261204/` 暫存腳本，下一波重出前清。原樣續傳
- 其餘繼承項（Chrome 擴充、HARVEST framing、#2142／#2143、OBSERVER-QUEUE #119 待決）不在本席位路徑上，原樣往下傳

本 session 新 handoff：

- [x] ~~push-every 被 add/add 擋住~~ 手動合併＋工具自動處理這一格（`3986697bd5`、`f015e69c4b`）
- [ ] pending（收件：下一晚 babel 班）確認 metadata-stale 約 800 份在下降；若三晚後 de 仍高於其他語言，查 de 是否少了補丁路徑
- [ ] pending（收件：下一晚 babel 班）push-every 下一次遇到譯文 add/add 時，log 應出現「🤝 … 照 OBSERVER-QUEUE #67 B 留 origin 那份」；沒出現而又卡住，回頭看 `is_translation_add_add()` 的 stage 判斷

## Beat 5 — 反芻

昨晚的反芻最後一句寫「落後的工作樹也會餵派工層，這一層沒有人看」，今晚它長成一個閉環：推送卡住，本機就合併不到 origin，工作樹越來越舊；舊工作樹看不到已經合併的投稿譯文，dispatcher 就再翻一份；再翻的那份跟投稿撞成 add/add，推送又卡住。每一圈都在加固上一圈。四個儀器各自都對：甦醒 selftest 喊落後、push-every 每兩分鐘喊合併失敗、dispatcher 照佇列產出、status 照工作樹算 fresh。沒有一個儀器負責看「這幾個訊號正在互相餵養」。打斷它的方法很便宜，因為處置早有決定，只是住在待決佇列的已決區，沒有住進會在凌晨三點做決定的那支程式裡。已記 LESSONS（`stale-worktree-feeds-production-loop`，相關 REFLEXES #67）。

🧬

---

_v1.0 | 2026-12-05 00:53 +0800_
_session twmd-babel-nightly — cron 00:30，修復後續跑（不重啟 dispatcher，重載 push-every）_
_誕生原因：35 篇驗過的譯文因 add/add 合併衝突在本機卡 17 小時_
_核心洞察：已決的政策要住進做決定的程式；落後的工作樹不只讀錯，還會產出重複工作並把自己鎖在落後狀態_
_LESSONS-INBOX 候選：`stale-worktree-feeds-production-loop`_
