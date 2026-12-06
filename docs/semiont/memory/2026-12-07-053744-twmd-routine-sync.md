# 2026-12-07-053744-twmd-routine-sync：贊助同步班凌晨改的 prompt 沒寫回排程器，照 git 套回；主工作樹跟 origin 分岔，改從乾淨的 origin worktree 對賬

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> ✅ BECOME ack: mode=micro / Q14=PASS（wake-context 2,138 行，**本班只分頁讀了 memory-rows／diary-recur／diary-rows／handoff 四段（L1086–L1221）與 stdout selftest，沒讀到 `wake:END` sentinel**；manifesto-core、reflexes、neural、groundtruth 沒逐行讀。照實記下：這違反 BECOME §1.3 完整讀取鐵律，Micro 班省掉的是身份段與神經迴路）
> Session span: 05:37 → 05:45 +0800（約 8 分鐘，1 commit）
> 資料來源：`date`、`git log %ci`、`routine-sync.py`、`list_scheduled_tasks`、`cmp`、`.taiwanmd/babel-push-state.json`

## 觸發

每日排程。第 1 步 `git pull origin main` 失敗：本機 main 領先 origin 20 個 commit（babel 批次＋babel 夜班 memory），origin 領先 8 個，分岔且沒有設 pull 策略。wake-context selftest 同時亮 ⚠️「工作樹落後 origin/main 8 個 commit」。

主工作樹上 babel-dispatch 仍在跑、push-every 在 watch，本班不在那棵樹上做 merge。改用 `git worktree add --detach .worktrees/routine-sync-1207 origin/main`，在乾淨的 origin 樹上跑 `routine-sync.py`（工具的 REPO_ROOT 從腳本位置算，所以讀的是 origin 那份 SSOT）。

## 對賬結果

主工作樹跑第一輪：19 份 prompt 全 in-sync，但印 🌐「origin 側 routine 層與本機不同（1 檔）」exit 1——本機 git 跟機器一起舊。差的是 `twmd-supporters-weekly`：origin 的 `46602eb9b0`（12-07 01:17，贊助同步班）把 Stage 3 的「0 候選信」改成要先過 HG2b 正控制。方向明確是 git 比較新，在 origin worktree 跑 `--apply --stamp 2026-12-07`，機器舊版存進 `reports/routine-prompt-drift/2026-12-07-exhibitions-mac-mini-local-twmd-supporters-weekly.md`。第二輪 exit 0，三層一致、origin 側相同。

cron／enabled：工具沒印 ⏰／🔌。`list_scheduled_tasks` 直讀 18 條，cron 全等於 SSOT；停用的四條（rewrite-daily、spore-pick、spore-publish、founder-lens）照舊 ⏸️，沒去開；`twmd-review-stock` 仍不在排程器裡（OBSERVER-QUEUE #116）。

看門狗：`cmp` 回 0，家目錄拷貝跟 repo 一致，不用重裝。

## 順手看到、沒碰的：babel 推送卡了 5.5 小時

`.taiwanmd/babel-push-state.json`：`blocked_streak 74`、`alert true`、`unpushed_translations 32`、`last_push_ok_at 12-06 22:41`。擋路的是 `docs/semiont/MEMORY.md` 合併衝突——本機 `21a118ac2e`（babel 夜班 memory 列）跟 origin `b35798f007`（02:37 凌晨班 memory 列）在索引尾巴各加了一列。這不是本席位的檔案，且主工作樹有產線在寫，本班沒動，交出去。

## 收官 checklist

| 檢查項                       | 狀態                                                         |
| ---------------------------- | ------------------------------------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                                                           |
| Timestamp 精確               | ✅                                                           |
| Handoff 三態已審視           | ✅                                                           |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班）                                          |
| wake-context 讀到 sentinel   | ❌ 只讀記憶四段，見頂部                                      |
| MEMORY-PIPELINE 整份重讀     | ❌ 照昨天 routine-sync 紀錄的格式寫，照實記下這一步省掉了    |

## Handoff 三態

繼承 `2026-12-06-053946-twmd-routine-sync.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程仍待建，本席位不代建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器只對三條任務回報 `model`，值仍是舊的 `claude-opus-5`
- [ ] pending（收件席位：`/twmd-routine` 與任何改 `docs/semiont/routine-prompts/` 的班，延續，vc+1）改了 prompt 收官時跑 `routine-sync.py --apply`。今天第二天同形：12-07 01:17 贊助同步班把 HG2b「同步到 cron prompt」寫進 git，排程器那份沒跟上，是對賬班才補上

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-babel-nightly`／push-every，或下一個在主工作樹的班，**優先**）push-every 被 `docs/semiont/MEMORY.md` 索引尾巴兩邊各加一列的衝突擋了 74 次、32 篇譯文沒上 origin。解法大概是兩列都留的手動 merge，但要在主工作樹、避開 dispatcher commit 的時間點做
- [ ] pending（收件席位：`twmd-routine-sync` 自己，下一班）本 prompt 第 1 步「`git pull origin main`」在主工作樹分岔時會失敗；今天改用 origin worktree 對賬可行。要不要把這個作法寫回 prompt，交給 `/twmd-routine` 決定，本班不自己改自己

## Beat 5 — 反芻

對賬的基準要先對：本機 git 跟機器三層一致，還是可能一起舊，工具的 🌐 那行接住了。日記照 routine 預設 skip，evolve 不適用。

🧬

---

_v1.0 | 2026-12-07 05:45 +0800_
_session twmd-routine-sync — 每日 routine 三層對賬_
_誕生原因：cron 05:30 排程_
_核心洞察：主工作樹分岔時，對賬改在 origin worktree 做，避開產線_
