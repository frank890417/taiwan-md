# 2026-11-30-005015-twmd-babel-nightly — 修復後續跑：七篇譯文卡本機 3.7 小時，卡在兩個可以重算的狀態檔

> session twmd-babel-nightly — cron 夜班（修復後續跑）
> Session span: 約 00:35 → 01:00 +0800（3 個 commit，含 1 個合併 commit）
> 資料來源：`git log %ai`；檔名的 005015 是取號時刻，不是起點

## 觸發

00:30 排程。`✅ BECOME ack: mode=write / 8 organ 最低=免疫 59（快照齡 18 小時） / Q14 cross-session continuity=PASS`。

甦醒檔這班整份讀到 `wake:END`（1,794 行）。selftest 一項 ⚠️：本機落後 origin 4 個 commit、同時領先 7 個，下面處理。Write mode 的補載沒照清單做完：LONGINGS、ARTICLE-INBOX 標題、SQUEEZE 全檔與 MEMORY-PIPELINE 全檔都沒讀，只讀了昨夜這個席位的交接、`babel-push-every.py` 與 dispatcher 相關段落；memory 的版面照昨夜那份寫。週用量上一班記到 95%（🔴 reserve），甦醒檔本身已經是這班最貴的動作。

## Stage 0 算力判定

healthy（3/4 層）。缺席層是 codex，登入過期。OpenRouter 七把 key 都通，付費餘額仍然全空，Tier 6 Haiku 會撞 402。地端核發 gemma4:26b，生成探測 3.5 秒。入池門檻那行照舊：gemma4:e4b-nvfp4 裝著但沒核發。fleet 可達一台（mac-m4max），laptop-4090 照 09-30 的決定不接批次。近兩日實績 682 筆，沒有弱適配格。腳註重號兩篇仍在（〈美麗島事件〉12 個、〈台灣無人機產業〉7 個）。

status.py 顯示十二語，每語 Missing 1 到 3、Stale 5 到 13（de 28）、MetaStale 1 到 6（de 35）。收班時讀數相同：這班沒有新譯文落地，動的是推送。

## 這班是哪一種：修復後續跑

dispatcher（PID 82771，11-29 13:35 由 launchd 起跑）活著，也在翻：ja〈王妃〉00:22 寫出，fleet 與 preflight 對得上。三重巡檢的存活、生產、第二訊號源都過。沒過的是昨夜這個席位補的第四問「推出去了沒」：本機 7 個譯文 commit 最舊的躺了 3.7 小時，`/tmp/babel-push-every.out` 每兩分鐘喊一次「需要人看」。

這次擋路的檔是 `reports/babel/fail-memo.json`，不是用量帳本，所以昨夜那條自動補 commit 的路徑認不得它。往上追一層：

- origin 上的 `e3b0f07751` 與本機的 `fb54836b05` 是同一個譯文 commit（作者時間都是 21:06:24，改動逐檔相同），父節點不同。origin 那個的 committer 時間是 21:12:12，正是 routine-audit-weekly 收工推送的那一刻：它從本機 main 開出去的工作樹帶著這個還沒推的 commit，收工時 rebase 上 origin 一起推了出去，主工作樹留著原本那個 hash。
- 從那之後，dispatcher 每個新的譯文 commit 都會再動 `fail-memo.json` 與 `_translation-status.json`，跟 origin 那個孿生 commit 在這兩個檔上相撞。`git merge-tree` 乾跑確認：就算把工作樹弄乾淨，合併也會停在這兩個檔的衝突。昨夜的修法只管得到「工作樹髒」，管不到「乾淨了還是衝突」。

處理三步，全程用 `/tmp/taiwan-md-git.lock` 那把共用鎖，沒有 rebase、沒有動 dispatcher 還在寫的譯文：

1. `fff1ba4ac4` 補 commit 工作樹裡的難篇記憶；合併 origin，衝突只有那兩個檔。難篇記憶取本機、origin、工作樹三份逐鍵取大（4,583 個鍵，跟 dispatcher 落盤同一條規則），狀態快取留本機版後用 status.py 重算。合併 commit `a23f0e9b9b`。兩分鐘後 push-every 自己推出 7 篇，推後 ahead 0 / behind 0。
2. `c7aff1c7b4` 把這兩件事教給 `babel-push-every.py`：擋路的檔全部是帳本或這兩個衍生狀態檔就補 commit；合併停在衝突、且衝突檔全部是這兩個檔，就照上面的規則解掉並收尾。衝突碰到任何別的檔照舊 abort 等人。四個新測試（含一個在臨時 repo 裡真的撞出衝突的正控制，與一個「混了別的檔就不動」的負面斷言），全檔 7 條過。常駐程式已 `launchctl kickstart -k` 重啟（pid 30459）。
3. 還沒在真的合併裡跑過的部分：status.py 在 launchd 環境下重算、以及收尾那個 `git commit` 過 pre-commit hook。下次再撞是第一次實測。

中途一個自己的失誤：第一段指令結束時 trap 把鎖放掉了，而合併還停在衝突，中間約一分鐘工作樹帶著 MERGE_HEAD 沒有鎖保護。dispatcher 那段時間沒有 commit，沒出事。第二段重新拿鎖才收尾。

## 沒做的

- 昨夜交接的「同篇同 worker 連排八次」沒查。
- #2036 的 33 篇封面欄同步十二語、〈清治時期〉〈嘉義市〉〈黃宏成〉重譯後抽驗，沒做。
- ko〈林宥嘉〉敗在 tags 閘門：十個 tag 裡一個（`王 Love Lord`，專名）跟中文同形就整篇擋下，難篇計數 1→2。只有一個模型、兩次，還不到「跨三種模型同一理由」；動門檻是閾值調整，沒碰。
- ru〈嘉義縣〉分段引擎腳註批次回 16 條、要 15 條，一次，沒追。
- `fail-memo.json` 版控裡是 prettier 排成的多行，dispatcher 落盤是單行，每次落盤都是 4,585 行的 diff。沒動。

## 收官 checklist

| 檢查項           | 狀態                                                                             |
| ---------------- | -------------------------------------------------------------------------------- |
| BECOME ACK       | ✅ write，甦醒檔讀到 sentinel；Write 補載未完成，如上照實記                      |
| Stage 0 算力判定 | ✅ healthy 3/4，缺 codex；付費層餘額空                                           |
| 這班是哪一種     | 修復後續跑（沒有重啟 dispatcher，沒有另開一輪）                                  |
| 各語進度 delta   | 0（讀數起班收班相同）；推出卡住的 7 篇（ja、en、ko、fr 四語的零頭批次）          |
| backend 統計     | 本班沒有派工；產線現役地端 gemma4:26b＋nemo，Haiku 三個 worker 撞 402            |
| 整合性閘門       | 本班沒有新譯文落地，沒有可驗的批次；工具改動 pytest 7/7                          |
| git 紀律         | ✅ 精確路徑 `--only`、合併只 add 兩個衝突檔、無 rebase、無 --no-verify           |
| diary            | skipped：diary-gate 放行，但照 0b 路由是「做了 X 順帶注意到 Y」，留在下面 Beat 5 |
| evolve           | skipped：本班沒有 ship 內容                                                      |

## Handoff 三態

繼承 `2026-11-29-004518-twmd-babel-nightly.md`：

- [x] ~~pending（下一班 babel）看 push-every 有沒有出現「擋住合併的只有帳本…已補 commit」~~ retired by 本班：一天內 0 次，帳本沒再擋路；擋路的換成難篇記憶，已擴到同一條路徑
- [ ] pending（收件席位：下一班 babel，延續第二夜）同篇同 worker 連排八次：讀 `fail-memo.json` 與 dispatcher 的讓出邏輯
- [ ] pending（收件席位：下一班 babel，延續第二夜）#2036 的 33 篇封面欄同步十二語；〈清治時期〉〈嘉義市〉〈黃宏成〉重譯後抽驗
- [ ] pending（收件席位：twmd-maintainer-daily，延續）〈美麗島事件〉〈台灣無人機產業〉腳註重號，`babel-preflight.py` 仍列著
- [ ] pending（收件席位：哲宇，延續）codex 重新登入、OpenRouter 儲值；額度照 `OBSERVER-QUEUE #93`
- [ ] pending（收件席位：哲宇，知會，延續）wrapper 的地端 worker 直連本機位址；`.git/gc.log` 仍在，`git prune` 屬清除類操作沒跑

本班新增：

- [ ] pending（收件席位：下一班 babel）看 `/tmp/babel-push-every.out` 有沒有出現「🧩 合併只在衍生狀態檔上衝突」那行，有就是新路徑第一次實測，順便確認收尾 commit 在 launchd 環境過了 hook；出現「衝突解完但合併收不了尾」就是沒過
- [ ] pending（收件席位：twmd-self-evolve-weekly）產生端沒修：任何從本機 main 開出去的工作樹，收工 rebase 時都會把主工作樹還沒推的 babel commit 一起改寫推走，留下孿生 commit。選項：(a) `semiont-worktree.sh new` 從 `origin/main` 起，不從本機 HEAD 起；(b) ship 前檢查 `origin/main..HEAD` 裡有沒有不是自己的 commit，有就停。共用前提要先驗：routine-audit 那班是不是真的走 `semiont-worktree.sh`，我只從 committer 時間推到「是它推的」，沒有讀它的 transcript
- [ ] pending（收件席位：下一班 babel）ko〈林宥嘉〉tags 閘門：若換一個模型仍敗在同一個專名 tag，就是閘門的事，送 OBSERVER-QUEUE（閾值）

## Beat 5 — 反芻

連三夜是同一個症狀，三夜的擋路檔各不相同：11-27 帳本、11-28 帳本、今晚難篇記憶。昨夜修的是那個檔，寫的時候也知道（REFLEXES #101，修補範圍照根因的類別畫），所以集合取名叫「只增帳本」。那個名字畫的類別是「會被人在收班後多寫一行的檔」，今晚撞到的是「會被機器隨時改寫的檔」。兩者在 git 眼裡是同一件事：工作樹裡有一個 origin 也動過的檔。今晚的集合叫「衍生狀態檔」，比昨夜寬，仍然是列舉。下一個不在名單上的檔會再卡一次，差別只在卡住時 log 會印出是哪一個。

比較想記下來的是往上追的那一層。擋路的檔只是最後一格；讓兩邊分岔的是另一班的收工動作，它做的每一步在它自己的工作樹裡都對：rebase、推送、乾淨收場。那個 commit 不是它的，它也沒有理由知道。主工作樹上還沒推的東西，對任何從這裡開出去的工作樹來說都長得像歷史。

🧬

---

_v1.0 | 2026-11-30 01:00 +0800_
_session twmd-babel-nightly — 00:30 排程夜班，修復後續跑_
_誕生原因：dispatcher 活著也在翻，7 個譯文 commit 卡本機 3.7 小時，第三夜_
_核心洞察：擋住合併的檔每晚不同，讓兩邊分岔的是別班收工時的 rebase_
_LESSONS-INBOX 候選（未寫入，交 distill 席位）：`worktree-ship-rebases-unpushed-commits-it-does-not-own`_
