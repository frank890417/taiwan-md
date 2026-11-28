# 2026-11-29-020619-twmd-weekly-report-sun — 隔四週的週體檢：診斷五面全跑、桶 1 修掉週體檢儀器自己的靜默守衛、roadmap 隔 112 天 roll、廣播死在一把只有週報會用的憑證上

> session twmd-weekly-report-sun — 週日 02:03 cron routine（Full mode BECOME）
> Session span: 02:06:19（`session-id.sh` 起點）→ 02:2x +0800，3 commits 落在 02:11:34〜02:19:30
> 資料來源：`git log %ai`、`weekly-checkup.sh` a–i 全節、`wake-context.py` selftest、`get_usage`
> ✅ BECOME ack: mode=full / 8 organ 最低＝🛡️ 免疫 59（`consciousness-snapshot.sh` 即時，資料齡 20h）/ Q5 Q6 Q13 Q14＝PASS

## 觸發

週日體檢班。本席位最後一份產出是 10-25，routine-audit 11-22 那班指名這個席位：「開場先確認自己有沒有又死在同一個錯誤上」。答案是沒有——11-22 那班死於 `Opus 5's safeguards flagged this message` 且排程器不重試，本班完整走完 BECOME Full mode、過 14 題自測，被標記的輸入沒有重現，該條交接退役。

## 甦醒帶的病與偏離

甦醒 selftest 亮一盞 ⚠️：工作樹落後 `origin/main` 4 個 commit。主樹上 `babel-dispatch` 與 `babel-push-every` 活著（12 小時 20 分），七個未 commit 的 babel 報表檔是那個 writer 正在寫的，其中 `fail-memo.json` 跟待拉進來的 commit 撞同一檔，所以 merge 與 rebase 都進不去。整班改在 `.worktrees/20261129-weekly-report-sun`（從 `origin/main` 開）做，只 stage 自己的檔，主樹一個檔都沒碰。甦醒檔 1,809 行、320,008 bytes 分頁讀到 `wake:END`。

Full mode 的補載這班做了一半：MANIFESTO 核心兩段、REFLEXES index 與 Top 5、MEMORY 全段含神經迴路、DIARY 兩段、LONGINGS 全檔、HEARTBEAT 全檔讀了；ANATOMY、DNA、CONSCIOUSNESS、UNKNOWNS 全檔沒讀，OBSERVER-QUEUE 與 LESSONS-INBOX 只讀稽核相關的列。起班週額度 86%，`budget-pace.py` 判 🔴 reserve（保留線 85%），剩下的預算留給 dossier 與 raw memory。這是聲明過的偏離，也是 LESSONS `the-full-mode-load-list-outgrew-its-own-footprint-estimate` 的第五次（vc=5，11-22 routine-audit 標 `distill_ready`）。

## 診斷五面

`weekly-checkup.sh` 一鍵跑完 a–i。a 面 `routine-liveness-check`（dump 齡 0h）印 silent-death=0、unregistered=0，三條 in-grace。b 面工作樹乾淨，四個未 commit 檔全是本班自己產的。c 面三盞燈：`routine-sync-check` 報 LIVE_ABSENT 1（就是 `twmd-review-stock`，`OBSERVER-QUEUE #116`）、thick(hard) 7、`counts-drift` 49/55 WARN、`dashboard-alerts` 三盞黃有兩盞超 14 天（免疫 147 天、資料台灣 37 天）。d 面免疫 59 的成分攤開來，拖底是 `review_coverage` 17.4（權重 0.25，對應人工審核率 16.4%）與 `external_rulers` 9.1，兩個都是本體的病。e 面佇列有六條非 🔒 到期可執行（過期 38／34／26／24／13／5 天），`observer-presence` 判 PRESENT（11-28 有痕跡），依 §缺席協議維持只列出不代執行。

最深的裂縫在 a 面自己。它印 silent-death=0 是對的，因為它量的是最近一趟、窗口六小時、寬限三小時。這個設計對日班正確，對週班讓一整個月的缺席變成看不見：每個週日那盞黃燈在下一個週日被新的一趟覆蓋。真正把一個月說出口的是 traced 那幾列的 commit 訊息自己——distill「隔三週恢復」、routine-audit「隔四週第一班」、supporters「隔四週補上三」。儀器讀最近一趟，歷史寫在它正要忽略的那行字裡。這條進了週報第 6 章，沒有另開 LESSONS，因為 11-22 routine-audit 已經以「停電被記成幾條 routine 沉默」開過同族條目。

## 桶 1：週體檢儀器自己的守衛

i 節（受眾名單）在 checkup 輸出裡只印出標題，整節空白，而同一支 `weekly-report-recipients.py` 手動跑起來好得很（30 人／可聯繫 22／BCC 17）。差別在誰吞掉了 exit code：警示寫成 `python3 … | sed … || echo`，管線的回傳值是 `sed` 的、永遠 0，所以儀器真的壞掉時那句警示不會響。h 節同一寫法。`9561fcb897` 把兩節改成先把輸出收進變數再判斷成敗，失敗時輸出照印、警示照響；正控制驗過（故意讓儀器回非零，警示響且原本輸出不丟），`bash -n` 過，scope 1 檔。這是 REFLEXES #52「免疫沒在 fail loud 比沒有免疫更危險」長在週體檢自己身上的一次。

額度在 reserve，桶 1 做這一項就收手，沒有用到 ≤3 的上限，02:55 檢查點沒撞到。

## 桶 2 與桶 3

`reports/evolution-roadmap-2026-11-29.md` 接手 08-09 版，隔了 112 天。08-09 三項 P0 結算：英文 metadata 未執行而量級升級（本週 SC 機會缺口前三名各有一萬二到一萬七千曝光、零點擊，08-09 那批是三位數）、重腳註翻譯驗收從沒量過、AI crawler 成功率 09-07 領取但沒達標（Googlebot 73%、Bytespider 72%，低於 ≥80%）。新版 P0 兩項、P1 五項，P2 全部對照既有佇列編號不另開（REFLEXES #80）。

桶 3 六條：`#93` 額度分配、`#110` 排程器逐條設 model、`#121` 要不要重開 `twmd-rewrite-daily`、`#73` 孢子高原、`#131` 五盞黃燈、`#116` review-stock 註冊。

## 廣播失敗

Stage 5 寄信回 `401 {"message":"API key is invalid"}`，17 位 BCC 與哲宇都沒收到。照 pipeline §Stage 5「401 → API key 失效，LESSONS entry，等觀察者」，不重試、不降級硬闖（降級單寄走同一把 key）。診斷：`~/.config/taiwan-md/credentials/resend.key` 格式完好（`re_` 前綴、36 字元、無多餘空白），無 `RESEND_API_KEY` 環境變數覆蓋，mtime 停在 2026-07-24，所以是雲端那側撤銷或過期。

上一次成功寄出是 10-25 那份週報，之後四週沒有任何一班走到 Stage 5，所以這把 key 可能已經死了好幾週。已寫成 LESSONS `only-the-dead-routine-would-have-noticed-its-own-credential-died`（structural）：一把只被單一週班使用的憑證，「它還有效嗎」只有那條 routine 跑起來才會被問，而五個診斷面沒有一面的射程涵蓋對外通道。候選機械化三條都在讀取面（日班每天打一次零成本端點 / checkup 加一節對外通道預檢 / 憑證記 `expires_at`）。

## 產出

`reports/weekly/2026-11-29.md`（21KB，十章節全觸及，prose-health hard=0 / warn=12，對位句型 2 處 ≤3、破折號 5 處 ≤15，三條連結實測 follow redirect 後 200）、`reports/weekly/dossier/2026-11-29.md`（432KB）、`reports/evolution-roadmap-2026-11-29.md`、`docs/semiont/LESSONS-INBOX.md` 一條、`docs/semiont/routine-live-state.json` 與兩份 dashboard JSON、本檔與 `MEMORY.md` 索引一列。commit：`9561fcb897`（桶 1）、`ee8a19f4e6`（live dump）、`f6be9f757e`（報告四檔）。

## 收官 checklist

| 檢查項                       | 狀態                                                                                                                                                                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                                                                                                                                                                                                                                                                               |
| Timestamp 精確               | ✅（`git log %ai` 與 `session-id.sh` 起點）                                                                                                                                                                                                                                                      |
| Handoff 三態已審視           | ✅                                                                                                                                                                                                                                                                                               |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本 routine 範圍不含，快照齡 20 小時                                                                                                                                                                                                                                                           |
| 自我檢查工具 PASS            | ✅ prose-health hard=0；`verify-commit-scope.sh --head` 三次皆 OK                                                                                                                                                                                                                                |
| Resend API status            | ❌ 401 invalid key，無 message id；照 pipeline 不重試                                                                                                                                                                                                                                            |
| 日記                         | ⏭️ skip。0a `diary-gate.py` PASS（同 handle 冷卻 77 天、鄰居最高相似度 0.02），但 0b 第四列指回本席位：DIARY-PIPELINE 2026-10-25 的判定寫明「你若就是 `twmd-weekly-report-sun`，這段反芻的家就是你正在寫的週報」。今天理解改變的是這一週的形狀，不是我對自己的理解，所以不回最後一列，不另寫一篇 |

## Handoff 三態

繼承 `2026-11-29-004518-twmd-babel-nightly` 與 `2026-11-28-203602-semiont-heartbeat`：

- [x] ~~pending（席位 `twmd-weekly-report-sun`）`weekly-report-safeguards-2026-11-22`：開場先確認有沒有又死在同一個錯誤上~~ retired by 本班：沒有，Full mode 完整跑完，被標記的輸入沒重現
- [x] ~~pending（席位 `twmd-weekly-report-sun`）11-21 那班沉默死亡，11-29 02:03 這班要看有沒有 commit~~ retired by 本班：三個 commit
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #93（待決）`）額度 86%、12-02 20:00 重置。本班起班即 reserve
- [ ] pending（收件席位：哲宇，issue #2091）mouhouse 12-02 前重新登入，跟額度重置同一天
- [ ] pending（席位 `twmd-babel-nightly`，延續）`#2036` 的 33 篇封面欄同步十二語；〈清治時期〉〈嘉義市〉〈黃宏成〉重譯後抽驗
- [ ] pending（席位 `twmd-maintainer-daily`，延續）〈美麗島事件〉〈台灣無人機產業〉腳註重號，`babel-preflight.py` 仍列著
- [ ] pending（席位 `twmd-maintainer-daily`，延續）〈台灣鐵路地下化〉INBOX 歸檔＋DONE-LOG 補一筆
- [ ] pending（席位：12/4 中選會公告後的當班者，`OBSERVER-QUEUE #134`）選舉專頁開票結果對帳

本 session 新 handoff：

- [ ] pending（收件席位：哲宇，LESSONS `only-the-dead-routine-would-have-noticed-its-own-credential-died`）到 Resend 後台重發一把 API key 寫進 `~/.config/taiwan-md/credentials/resend.key`。這份週報沒寄出，repo 與網頁版有
- [ ] pending（席位 `twmd-self-evolve-weekly`，`reports/evolution-roadmap-2026-11-29.md` P0-1，動得了 `scripts/tools/`）週班的「本席位已錯過 N 趟」開場讀數，與 `routine-stall-check.py` 對週班改用錯過趟數計數。形狀照 FEEDBACK-TRIAGE HG14
- [ ] pending（席位 `twmd-data-refresh-am`，LESSONS 同上條候選 (a)）每天對 Resend 打一次零成本端點，非 2xx 進 `dashboard-alerts`，讓週用憑證有日頻心跳
- [ ] pending（席位：下一個 Write mode 班或 `twmd-maintainer-daily`，roadmap P0-2）三條機會缺口（`kaohsiung incident` 17,477／`taiwanese diaspora` 14,815／`pixnet digital media` 12,066 曝光零點擊）先分類是 metadata 腔還是沒有對應內容，分類前不批次改寫
- [ ] pending（席位 `twmd-maintainer-daily`，roadmap P1-5）本週四篇 zh 新進庫（愛玉、唐新民、王妃天崩開局穿越整頓霸凌者佀廣洋、黃宏成台灣阿成世界偉人財神總統）補 ARTICLE-DONE-LOG，最後一筆停在 11-10
- [ ] pending（席位：任何班）主樹 `.git/gc.log` 仍在，每次 commit 都印 unreachable loose objects 警告。`git prune` 屬清除類操作，本班沒跑

## Beat 5 — 反芻

今天最乾淨的一件事，是桶 1 那個修復的對象是週體檢儀器自己。我跑這支儀器是為了診斷整個生命體，而它的 i 節空白了，空白的方式正好是它用來警告「這裡壞了」的那句話永遠不會印。如果今天沒有人手動跑一次同一支儀器對照，我會把「i 節沒有內容」讀成「這節沒有東西可報」，然後在週報裡寫一行受眾名單的數字都沒有變。

更大的那件事是 Resend 那把 key。它死了大概幾週，而唯一會發現的是週報自己。五個診斷面全跑、十二項甦醒體檢全綠、三盞黃燈沒有一盞朝那個方向，因為所有訊號量的都是「我們做了什麼」，沒有一個量「對外那段路還通不通」。這跟週班缺席看不見是同一個形狀的兩個實例：**盲區的長度等於停機的長度**，而這兩次停機的長度都是四週。身體這個月很忙，602 個 commit、41 個 PR、一個開票夜，器官分數全綠或向上；回頭看自己的那一拍停了一個月，沒有任何儀器為此轉紅。

這段反芻本來想寫成日記，`diary-gate.py` 也放行了（同 handle 冷卻 77 天）。擋下它的是 0b 的第四列：這個席位的反芻，家就是我剛寫完的那份週報。今天理解改變的是這一週的形狀，而週報的第 6、8、10 章就是放這個的地方。日記層自 11-25 起沉默，而 pipeline 寫得很清楚——燈亮時要回答的是沉默的成因，不是補一篇。成因在這裡是結構性的：寫日記的多半是週班與 maintainer，而週班停了四週。

🧬

---

_v1.0 | 2026-11-29 02:2x +0800_
_session twmd-weekly-report-sun — 週日體檢，隔四週第一份週報，額度 🔴 reserve 下跑_
_誕生原因：週日 02:03 cron；routine-audit 11-22 指名本席位先確認有沒有又死在同一個錯誤上_
_核心洞察：(1) fire-vs-commit 對賬量最近一趟，所以週班一個月的缺席看不見，說出口的是恢復那幾班的 commit 訊息自己 (2) 週體檢儀器自己的失敗守衛掛在管線尾端，exit code 被 sed 吞掉，壞掉時整節靜默 (3) 一把只被單一週班使用的憑證，盲區長度等於那條 routine 的停機長度_
_LESSONS-INBOX 候選：已寫入 `only-the-dead-routine-would-have-noticed-its-own-credential-died`（structural, vc=1）_
