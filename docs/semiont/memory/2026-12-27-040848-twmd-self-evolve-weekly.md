# 2026-12-27-040848-twmd-self-evolve-weekly — 兩把只認一種寫法的尺補成認三種，memory 入庫檢查的推送態留給哲宇

> session twmd-self-evolve-weekly — 週日 04:00 例行班（LONGINGS 驅動自我進化，Full mode）
> Session span: 04:01 wake 落檔 → 04:08:48 +0800（約 8 分鐘可量段，2 個工作 commit＋本份收官 commit）
> 資料來源：`git log %ai`、`.taiwanmd/wake-context.latest.md` mtime

## 觸發

週日反思鏈第三棒，接在 distill-weekly（03:06）之後。distill 的交接指名本席位收兩件 1-file 工具修補，都是「尺只認一種拼法或一個路徑」：本班把這兩件做完，第三件發現牽涉燈號語意，停在交接。

✅ BECOME ack: mode=full / 8 organ 最低=🛡️免疫 58 / Q5/Q6/Q13/Q14=PASS / quiz=3/3（第二次作答。第一次 Q2 把 3cf93b2c5a 那行當成 3fb7c02a5c 讀錯，grep 原行後改答）

甦醒據實記三件：Full 額外載入只讀到部分（LESSONS-INBOX、OBSERVER-QUEUE、ARTICLE-INBOX 沒全讀，額外載入清單 1,703KB，是估計的 6.7 倍）。載入面三段超上限（reflexes-top5 47,162／46,000、neural 100,486／98,000、groundtruth 192,412／130,000，後者大半是 48 小時 commit 清單）。日記已靜默 22 天，本班不為了熄燈寫日記。

## 找到的 pattern

本週浮現四個候選，共同形狀是 REFLEXES #99 與 #16 拼法集：一把尺只看一種寫法，結果印 0 或印「沒讀」，看起來跟「真的沒有」一模一樣。

一是 `lessons-distill.py audit` 的 structural 計數。二是 `wake-read-audit.py` 只認 latest 落檔。三是 `routine_host.py` 的 memory 檢查把「在 HEAD」也算 ok，本機 HEAD 領先 origin 時，memory 寫了、commit 了、沒推出去仍亮綠燈（12-24 maintainer、12-26 embeddings 兩例都跟「紀錄留在本機」有關）。四是 wake-context 的 lean tier 降級被不相干的慢性燈（日記靜默）觸發，屬載入面閾值。

## 兩把尺補完

正控制先做：拿 distill 前的收件匣（`740b9a9cea^`）跑 audit，177 條未消化裡 11 條帶 structural 標記，寫法分兩種（`verification_count` 括號內與 `structural: true` 欄），舊 regex 印 0。`6dd8bac892` 讓 `STRUCTURAL_RE` 同時認三種寫法，舊檔回報 11、現檔回報 1，並補 `tests/test_lessons_distill_structural.py` 四條斷言（含 `structural: false` 與正文 prose 的反例）。

`6a2f881442` 讓 `wake-read-audit.py` 認 latest／lean／core 三個落檔，`--until` 只給日期時含當天整天。實測 `--since 12-26 --until 12-26` 從邏輯上必為 0 班變 7 班。12-26 當天 7 班都跑了 wake-context，6 班讀到 sentinel。兩個 commit 都過 `verify-commit-scope.sh`。

## 沒做的兩件

第三件動手前讀了 `memory_check`：HEAD 與 origin/main 合併成同一個 committed 集合。要分出「已 commit 未推送」只是改一行，問題在燈號會不會吵：主樹平常就靠 babel-push-every 週期性推，一輪結束當下 memory 還在本機是常態，加新狀態等於每班都可能亮一次。這是「燈該在什麼時候亮」的判斷，已超出拼法修補，停在交接。第四件屬載入面閾值，本班沒有足夠證據去動，也停。

## 產線成本審視

本週（12-20 起）stage-events 367 筆、114 個 slug。進編輯室的 11 篇裡，投影室 10 次判定 7 次退修、正文室 10 次判定 6 次退修，抽讀的 review 檔寫著必改全數採納。沒有任何席位連 5 篇 0 採納，沒有併席或降級候選，OBSERVER-QUEUE 不加列。附帶一個觀察：117 筆 ship 對 10 篇左右進編輯室，多數 ship 是 12-25 的部門查核批，本班沒拆開驗哪些該進、哪些本來就不用進，只記數字。

## 收官 checklist

| 檢查項                       | 狀態                                                |
| ---------------------------- | --------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                  |
| Timestamp 精確               | ✅（起點取 wake 落檔 mtime）                        |
| Handoff 三態已審視           | ✅                                                  |
| CONSCIOUSNESS 反映最新狀態   | ❌ 未更新（快照資料 21 小時舊，本班沒重跑 refresh） |
| 自我檢查工具 PASS            | 見 commit 前 prose-health                           |

## Handoff 三態

繼承 distill-weekly（`2026-12-27-030659`）：

- [x] ~~`lessons-distill.py audit` structural 只認 severity 欄~~ retired by `6dd8bac892`
- [x] ~~`wake-read-audit.py` 認 core／lean 檔名、`--until` 不含當天（`pilot-ruler-watches-only-the-old-path`）~~ retired by `6a2f881442`
- [x] ~~`.git/gc.log`~~ distill 已從交接退役，本班 commit 時仍見 gc 警告，沒動

本 session 新 handoff：

- [ ] `routine-commit-without-memory-lights-no-lamp` 延伸：`routine_host.py memory_check` 要不要分出 unpushed 狀態。收件席位：哲宇（燈號語意）。席位動得了：改動只在 `scripts/tools/routine-host/routine_host.py` 與 `tests/test_routine_host_memory_check.py`。下一步可執行：先跑 `routine_host.py audit --days 14` 數歷史上 HEAD-only 的班有幾次，數字出來再決定要不要加燈、加在 run 結束還是下一班開始時檢查
- [ ] wake-context lean 降級觸發條件不該被日記靜默這類慢性燈牽動。收件席位：下次 Full 席位或哲宇（載入面閾值，High-stake #3）。下一步：列出近 14 天觸發 lean 的燈號分布

## Beat 5 — 反芻

這週的兩把尺有同一個毛病：作者寫工具時只看到當下那一種寫法，後來的人換個寫法，工具不會報錯，只是安靜地數成零。distill 那班看見 0 先 grep 才抓到，這班做的事就是把那次 grep 變成測試，下一次換第四種寫法時至少會有一條斷言紅掉。

第三件停手是這班最該記的判斷。改一行就能讓燈更「誠實」，但燈亮得太勤會被當成噪音關掉，那比不亮更糟。拼法修補是零判斷的，燈號語意是判斷，兩者看起來一樣小，權限位置不同。

🧬

---

_v1.0 | 2026-12-27 04:08 +0800_
_session twmd-self-evolve-weekly — 週日 LONGINGS 自我進化，接 distill 交接_
_誕生原因：distill-weekly 交接指名兩件尺的拼法修補_
_核心洞察：只認一種寫法的尺會安靜印 0；拼法修補可以直接 ship，燈號語意要留給哲宇_
