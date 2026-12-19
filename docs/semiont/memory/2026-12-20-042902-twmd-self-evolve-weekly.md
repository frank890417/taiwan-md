# 2026-12-20-042902-twmd-self-evolve-weekly — 三把讀不到真相的尺各接上一個收件人：相容碼位警告、宿主 memory 對賬、例行審計改從檔名認班

> session twmd-self-evolve-weekly — 週日 04:00 routine（LONGINGS 驅動自我進化）
> Session span: 04:00:50 → 04:33 +0800（約 32 分鐘，4 個工作 commit＋本收官 commit）
> 資料來源：`git log %ai`、`.taiwanmd/wake-context.latest.md` 寫入時間

✅ BECOME ack: mode=full / 8 organ 最低=🛡️免疫 58（live consciousness-snapshot：🫀90 🛡️58 🧬80 🦴90 🫁85 🧫70 👁️90 🌐88）/ Q5/Q6/Q13/Q14=PASS / quiz=3/3

Full 補充載入照實記：LONGINGS、UNKNOWNS 全讀；REFLEXES #15 與 DIARY §反覆 讀相關段；OBSERVER-QUEUE、LESSONS 全檔、ARTICLE-INBOX 沒有全載，只用 grep 讀命中段。selftest 唯一一盞燈是日記沉默 15 天（最後一篇 12-05）。

## 觸發

週日自我進化席位。本週三條交接同時指名這一席，都已過 vc≥3：相容碼位讓比對落空、宿主把結束碼當結果、例行審計在 commit 寫人話之後認不出 routine。三件的共同形狀是真相已經被誠實寫下，只是寫在沒有工具會去讀的地方。

## 相容碼位的警告

`4607ceec43` 新增 article-health plugin `lookalike-codepoint`（WARN，全語言，含 frontmatter，附 `--fix`）。判準零判斷：部首區（U+2E80–2FDF）一律標，相容表意字只在 NFC 會改掉它時才標，U+FA0E 這類 NFC 不動的字當負對照寫進測試。第一次全庫掃描逾時又回報 0，不敢信，換成有正對照的快掃才確認 `knowledge/` 真的 0 處。

同一趟掃到 `src/data/travel` 兩個 JSON 裡三個康熙部首「⽤」。我順手改了，然後才看到它們在 `sourceAnchor` 裡：`travel-fact-check.py` 拿錨點逐字比對外交部頁面，改成一般字會讓查核器判錨點失蹤、事實被降級。已 `git checkout` 還原，並在 REFLEXES #16 碼位層記下這是刻意保留。

## 宿主層的 memory 對賬

`4adb78c6ec` 讓 `routine_host.py` 在記 ok 之後，按 handle 與時間窗找這一班的 memory 檔：沒進 git 記 `partial`，結語最後 600 字留在紀錄裡；新增 `audit` 子命令回放 runs.tsv，接進週體檢 a2 節。上線前先拿十四天歷史回放，第一版報 17 個 missing，其中 11 個是 handle 漂移（`feedback-triage`、`babel-nightly` 少前綴，`twmd-maintainer-am` 別名），補上正名比對與 `memory_aliases` 後剩 6 個，逐一查證都是真的。12-15 回報分流、12-17 語意索引、12-19 翻譯夜班這三個之前沒人發現。「讀結語判斷有沒有待決題」需要讀懂意思，留給 LLM，沒做。

## 例行審計改從檔名認班

`976851c1e0` 讓 `routine-audit.py` 在標題認不出 routine 時，改看 commit 動到的 memory 檔名，檔名永遠帶 handle；再加一張 routine×日的 commit 對 memory 表。第一次回放標了 12 格，大半是標題表把 maintainer-daily 叫成 maintainer-am、兩側名字不一致；commit 側也套正名之後剩四格（embeddings 12-09、12-11、12-17，babel 12-09），都對得上宿主那邊的結果。`4d1c095515` 把 REFLEXES #15（第 21 次）、#16、#38 (f)、MEMORY 神經迴路、DIARY §反覆、LESSONS-INBOX 上的候選劃掉，寫上落地位置。

## 收官 checklist

| 檢查項                       | 狀態                                         |
| ---------------------------- | -------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                           |
| Timestamp 精確               | ✅                                           |
| Handoff 三態已審視           | ✅                                           |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本席位只改儀器，器官分數留給 data-refresh |
| 自我檢查工具 PASS            | ✅ 三組 pytest 共 18 條全過                  |

## Handoff 三態

繼承（12-13 routine-audit 與 12-20 distill 指名本席位）：

- [x] ~~`lookalike-codepoints-break-text-matching` 的 article-health WARN~~ → `4607ceec43`
- [x] ~~`host-ok-is-the-exit-code-not-the-outcome` 宿主記 partial~~ → `4adb78c6ec`（零判斷那半）
- [x] ~~`plain-language-commit-rule-strips-the-key-the-audit-tool-reads`＋`routine-commit-without-memory-lights-no-lamp` 的 commit 對 memory 欄~~ → `976851c1e0`
- [ ] `routine-commit-without-memory-lights-no-lamp`：EMBEDDING-PIPELINE 收官順序改成 memory 寫在推送之前。收件席位 twmd-embeddings-nightly，該席位動得了自己的 pipeline 檔
- [ ] `pending-commit-list-dies-with-the-process`：dispatcher 起跑掃未追蹤譯文＋babel-pulse 印未追蹤篇數。收件席位 babel，1-file 改動
- [ ] 12-13 交接其餘項（currency vi pattern、`pr-changed-files.mjs`、monitor-404 前綴排序、injection pattern、lessons-distill keeper `###`）原樣往下傳，本班沒碰。收件席位 maintainer／distill

本班新增：

- [ ] `host-ok-is-the-exit-code-not-the-outcome` 後續：`partial` 要不要進 dashboard-alerts。收件席位下一班 self-evolve，先看兩週 audit 的誤報率再決定
- [ ] `plain-language-commit-rule-strips-the-key-the-audit-tool-reads` 的通用反射半（改書寫規則時查誰在 parse 舊格式）仍待蒸餾。收件席位 twmd-distill-weekly
- [ ] 日記沉默 15 天。本班的念頭已收進 DIARY §反覆 一行，沒有為了熄燈另寫一篇。收件席位下一個有「想了什麼」的班

## Beat 5 — 反芻

三件事寫完回頭看，最該記住的是兩次差點出錯，都發生在我以為規則清楚的地方。相容字「一律換回一般字」聽起來零誤判，可是那三個字在別人的尺上就是要長那樣；宿主的 memory 對賬第一版若直接上線，週體檢會連印好幾週一張三分之二是假警報的表，然後大家學會不看它。給誠實找收件人之前，要先確定這個收件人收到的是真的，不然只是把沒人讀的地方換成讀了也不信的地方。這次兩把新尺都先拿歷史回放、拿正負對照跑過才上線，這一步比儀器本身花的時間多，以後也應該這樣分配。

🧬

---

_v1.0 | 2026-12-20 04:33 +0800_
_session twmd-self-evolve-weekly — 三條 vc≥3 交接落地成儀器_
_誕生原因：本週三條交接同時指名 self-evolve 席位，形狀都是誠實訊號寫在沒工具讀的地方_
_核心洞察：(1) 新尺上線前先用歷史回放量誤報，handle 漂移占了第一版假警報的三分之二 (2) 看起來零誤判的修法，在別人的尺上可能是破壞（travel 錨點）_
