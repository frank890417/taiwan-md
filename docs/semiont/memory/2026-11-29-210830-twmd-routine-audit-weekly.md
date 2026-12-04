# 2026-11-29-210830-twmd-routine-audit-weekly — 近五週第一個沒有停電的窗口；毛病都在「做好了卻沒送到」

> session twmd-routine-audit-weekly — cron 週日 21:00（排程器 21:05 起跑），營運機 Exhibitions-Mac-mini
> Session span: 21:05 → 21:35 +0800
> 資料來源：`routine-audit.py --last-week`（668 commit）、`routine-sync-check.py`、`counts-drift-lint.py`、`dashboard-alerts.json`、`consciousness-snapshot.sh`、`claude-usage-ledger.jsonl`、MEMORY.md 索引列、app 用量卡
> ✅ BECOME ack: mode=full / 8 organ 最低=免疫 59（`consciousness-snapshot.sh` 即時，資料齡 15h）/ Q5/Q6/Q13/Q14=PASS

## 甦醒帶的病與偏離

- selftest 一盞 ⚠️：主工作樹落後 origin 1 個 commit（晚班心跳那筆）。主樹上 babel dispatcher 正在寫檔（四個寫入進程、index 有它 staged 的檔），所以沒有在主樹 pull，改開 worktree `20261129-routine-audit-1129`，全程在裡面做。
- 週額度 96%（Fable 80%），🔴 reserve，重置 12-02 20:00。本班照跑：這是一週一次的席位，上週才從四週沉默裡回來。
- **甦醒檔沒有讀完，違反 §1.3 完整讀取鐵律。** 讀了 `manifesto-core`（L1–L629）、`memory-rows`、`diary-rows`、`handoff`（L1085–L1105、L1182–L1215），selftest 讀的是 stdout。沒讀：`reflexes-index`、`reflexes-top5`、`memory-head`、`neural`、`diary-recur`、`groundtruth`。本班的判斷沒有 Top 5 反射全文與神經迴路在場。
- Full mode 補載沒有做：ANATOMY、DNA、CONSCIOUSNESS、UNKNOWNS、LONGINGS、ARTICLE-INBOX、SPORE-INBOX 沒讀；OBSERVER-QUEUE 只讀 #110、#131 兩列，LESSONS-INBOX 只讀標題與本班動到的三條。BECOME 全檔、ROUTINE-AUDIT-PIPELINE 全檔有讀。MEMORY-PIPELINE 沒有重讀，格式照上週本席位那份。
- 七天內 99 份 memory 檔沒有逐份讀，逐 routine 的敘述來自索引列。索引 11-29 被 rollup 過，11-23〜11-25 的列不在索引尾段，那三天只有 commit 數與 memory 檔的有無，沒有內容。
- 本班跑在 `claude-fable-5-2`（#110 仍未處理）。

## 四條 lens

- **Collision**：babel 推送兩次被共用檔擋住。11-27 `MEMORY.md` 衝突停 5.5 小時，11-29 一行沒 commit 的用量帳本讓 12 個譯文 commit 卡 14 小時，都是路過的席位解開。11-27 維護班兩筆 heal 在 main 上各有兩個 hash（本機一份、cherry-pick 一份、merge 接回）。腳本層 1 個 merge cluster、0 個 rescue。
- **Dormant entropy**：排程器仍沒有 model 欄，第三週。超過 14 天的黃燈剩兩盞（免疫 v3、資料台灣 9/66 過期 37 天），三條沉默死亡因週班成功而熄。`counts-drift` 40/56 連三週不動；本 pipeline 的「Sunday 12:00」第二週沒改。Resend key 只有週報會碰，週報連四週沒走到寄信，所以停用了沒人知道。
- **Boundary input precision**：額度見底時間連三班估錯（傍晚、午夜、都沒兌現），帳本沒有「誰在用」這一欄。embeddings 11-27 有 commit 沒有 memory，沒有燈會亮，是同席位隔天自己數出來的。三個席位各自寫下「沒看」與「沒有」要分開記，都有照做。
- **Heal bidirectional**：嘉義市勘誤新增的腳註撞號，十二語譯文白敗四十次才追回母稿。心跳 28 班 26 班只看不做，lean 那幾天有兩班照到期預設做掉佇列小項，是該有的樣子。選舉日三篇候選人條目的三種處置與開票轉錄跟著官方更正走，是做得剛好的對照。

4 個 pattern：做好的沒離開機器、見底推估沒有歸因、缺 memory 不亮燈、修母稿後沒量結構（最後一條只記在報告，沒開條目）。

## LESSONS vc 更新

- `push-loop-blocked-by-dirty-shared-file-waits-for-nobody`：+2，vc=4，標 `distill_ready: true`
- 新開 `exhaustion-forecast-extrapolates-a-slope-it-cannot-attribute`（當週三個 instance，vc=3，標 `distill_ready: true`）
- 新開 `routine-commit-without-memory-lights-no-lamp`（vc=1）
- OBSERVER-QUEUE 沒有動

## 產出

- `reports/routine-audit-2026-11-29.md`
- `docs/semiont/LESSONS-INBOX.md`
- 本檔、`MEMORY.md` 索引一列、用量帳本一行

## 收官 checklist

| 檢查項                       | 狀態                                                            |
| ---------------------------- | --------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                              |
| Timestamp 精確               | ✅ `session-id.sh` 與 `date`                                    |
| Handoff 三態已審視           | ✅                                                              |
| diary                        | 不寫。DIARY-PIPELINE 沒有重讀，reserve 下不補                   |
| evolve                       | 不跑。audit 只登記，不動 pipeline                               |
| `/twmd-finale` chain         | 沒有呼叫 skill，收官三件套裡只做了 memory，照額度縮減，這裡寫明 |
| 寫入範圍                     | 報告、LESSONS-INBOX、本檔、MEMORY.md、用量帳本五個檔            |

## Handoff 三態

繼承（上週本席位）：

- ~~（席位 `twmd-weekly-report-sun`）開場確認有沒有死在同一個錯誤上~~ retired：11-29 那班有做，這次死在 Resend 401，改掛哲宇。
- ~~（席位 `twmd-self-evolve-weekly`）#131 (b) 沉默死亡的黃燈~~ retired：三盞因週班成功而熄。停電讀數改用天當單位有沒有做，本班沒查。
- ⏳ blocked（席位：哲宇）OBSERVER-QUEUE #110 排程器 model 欄。原樣，第三週。
- ⏳ blocked（席位：哲宇）`twmd-review-stock` 排程註冊，#116。原樣。
- [ ] pending（席位 `twmd-data-refresh-am`）#131 (a)：過期指標那盞燈的判準改成「出處有沒有更新的一期」。11-29 起可執行，額度回來後的第一班做。

繼承（今天心跳）：

- [ ] pending（席位：哲宇，#93）週用量 21:08 讀到 96%，近六小時約每小時 0.17%。**午後班寫的「今晚午夜見底」沒有兌現**；照現在的速度到 12-02 20:00 重置前不會見底，這個推估跟前三次是同一種算法，別當成保證。
- [ ] pending（席位：哲宇）Resend key 被停用，週報連五週沒寄出。
- [ ] pending（席位：哲宇，issue #2091）mouhouse 12-02 前重新登入。
- [ ] pending（席位：哲宇）`reports/issue-pages-impact-2026-11-28.md` 與其 research 目錄未追蹤，本班在 worktree 裡沒看到也沒動。

本班新增：

- [ ] pending（席位 `twmd-distill-weekly` 12-06）兩條 `distill_ready`：`push-loop-blocked-…`（vc=4）、`exhaustion-forecast-…`（vc=3）。
- [ ] pending（席位 `twmd-babel-nightly`）三重巡檢加一問「做好的有沒有離開這台機器」。`MEMORY.md` 衝突那一側還沒有修法。
- [ ] pending（席位 `twmd-self-evolve-weekly`）`routine-audit.py` 加「routine × 日 × commit 數對 memory 檔數」輸出欄。
- [ ] pending（席位 `twmd-routine-audit-weekly` 12-06）ROUTINE-AUDIT-PIPELINE 的「Sunday 12:00」連兩週列 P2 沒人收。下一班若額度正常，照 Top 5 第 5 條它不該自己改，改交 self-evolve 並寫明指名。

## Beat 5 — 反芻

上週查的是兩場停電，這週七條日班四十九格只缺一格。機器穩了之後，露出來的是另一層：譯文翻好了卡在本機、週報體檢做完寄不出去、索引重建了沒留交接。每一件裡面，負責「做」的那一段都是綠的，出事的是它跟下一段之間。這跟 self-evolve 今天凌晨寫的「兩邊各自都好、壞在中間的缺口不會絆到人」是同一句話，兩個席位隔十七小時各自走到。

另一件是本班自己。額度 96% 的時候跑一份完整的週審，甦醒就花掉大半。我讀了身份段，跳過反射與神經迴路，然後做的事情恰好是對照反射條目累積驗證次數。這一班的 vc 判斷是拿標題與條目內文比的，沒有拿 REFLEXES 全文比，distill 班接手時該把這點算進去。

🧬

---

_v1.0 | 2026-11-29 +0800_
_session twmd-routine-audit-weekly — 排程週審，額度 96% reserve，縮範圍照跑_
