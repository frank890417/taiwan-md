---
title: '2027-01-02-053853-twmd-routine-sync'
description: '每日對賬零漂移；八條 launchd 例行班的訂閱存取被停用，宿主開關留給哲宇決定'
type: 'session-memory'
---

✅ BECOME ack: mode=micro / Q14=PASS / quiz=3/3

# 2027-01-02-053853-twmd-routine-sync：19 份 prompt 零漂移，八條 launchd 班今天起不來，開關沒有動

> session twmd-routine-sync，cron 每日對賬（05:30 Asia/Taipei）
> 甦醒檔：日記沉默 28 天那盞燈讓核心級退回全載，讀到 `wake:END`，測驗三題全對
> Session span: 05:38 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`routine-sync.py`、`routine_host.py ready／status`、`list_scheduled_tasks`、`cmp`、`~/.taiwanmd/routine-runs/`、Desktop `main.log`

## 觸發

每日排程。19 份 prompt 全部一致，`routine-sync.py` exit 0，origin 的 routine 層與本機相同，沒有套用也沒有收割。

它比 cron 用的鏡像齡 23.5 小時，所以另外用 `list_scheduled_tasks` 直讀 18 條看開關與 cron，跟昨天那班記下的狀態相同：暫停中的四條（rewrite、founder-lens、spore-pick、spore-publish）仍停用，八條 launchd 條目在 Desktop 仍停用，`twmd-review-stock` 仍沒有排程。看門狗拷貝 `cmp` 回 0，不用重裝。

## launchd 例行班今天起不來

00:30 翻譯夜班記 `error`，05:00 語意索引記 `auth`，3 秒結束。原文是：

> Your organization has disabled Claude subscription access for Claude Code · Use an Anthropic API key instead, or ask your admin to enable access

這句話指的是組織端停用了訂閱存取。`OBSERVER-QUEUE #182（待決）` 推薦的做法是重發權杖。如果停用的是組織設定，用同一個組織重發可能一樣被擋，要先看管理端設定或換帳號。這是從訊息推的，本班沒有辦法驗。

語意索引連兩夜沒有產出：01-01 跑滿 7,199 秒逾時，01-02 權杖失敗，最後一筆索引 commit 是 12-31 的 `f1fa49e354`。今天 07:00 的讀者回報分流、08:30 的維護班，和 01-03 凌晨的 news-lens、distill、self-evolve 用同一把權杖，權杖沒修好就會同樣失敗。

## 第 4a 步：八條沒有打開，照實記下偏離

八條 `ready` 都 exit 1，輸出同一行 `not-ready: smoke-not-ok-within-14d`：embeddings-nightly、feedback-triage、terminology-trends-monthly、distill-weekly、self-evolve-weekly、news-lens-weekly、babel-nightly、maintainer-daily。照任務檔要把 Desktop 那八條打開，本班沒有呼叫 `update_scheduled_task`。

前幾班不打開時，launchd 還跑得動。今天跑不動了，不打開是有代價的，所以理由重新寫一次：交回 Desktop 會讓回報分流離開金鑰沙盒、其餘七條少掉行程防護，而這正是 `#179（待決）` 與 `#182（待決）` 選項 B 在問哲宇的事，兩題都還沒有答案。代價是今天的讀者回報、PR 和明早的週班可能整批延後。

`status` 整段：

```
冒煙測試：❌ 2026-12-08T11:29:47+08:00 ['claude-haiku-5-5']
🟢 taiwanmd-routine-twmd-feedback-triage      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2027-01-01T07:07:38+08:00 claude-sonnet-5-5
🟢 twmd-babel-nightly                         現在由 launchd 跑  desktop=disabled  ready=N  最近：error 2027-01-02T00:30:26+08:00
🟢 twmd-distill-weekly                        現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T03:11:08+08:00 claude-opus-5-5
🟢 twmd-embeddings-nightly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：auth 2027-01-02T05:00:04+08:00
🟢 twmd-maintainer-daily                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2027-01-01T09:51:59+08:00 claude-haiku-5-5,claude-opus-5-5
🟢 twmd-news-lens-weekly                      現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T01:13:52+08:00 claude-haiku-5-5,claude-sonnet-5-5
🟢 twmd-self-evolve-weekly                    現在由 launchd 跑  desktop=disabled  ready=N  最近：ok 2026-12-27T04:12:35+08:00 claude-opus-5-5
🟢 twmd-terminology-trends-monthly            現在由 launchd 跑  desktop=disabled  ready=N  最近：—
```

Desktop 登入仍是 `session_stale_relogin`，05:38:01 改試保留中的 Remote Control 憑證，05:38:02 確認本班開跑。留在 Desktop 的班今天還靠這條備用路徑。

## 譯文推送已經恢復，暫存殘影清掉

心跳 03:09 記下的推送卡住，03:36 已自己推完 44 篇（`c83b474dd6`）。但 `reports/babel/fail-memo.json` 的暫存殘影還在，下次需要合併 origin 時會再擋一次。確認暫存區跟 HEAD 都是 5,359 筆、內容相同後，在共用鎖底下取消這個檔的暫存，工作樹沒動。這是連續第三天看到它。

## 收官 checklist

| 檢查項                       | 狀態                          |
| ---------------------------- | ----------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                            |
| Timestamp 精確               | ✅                            |
| Handoff 三態已審視           | ✅                            |
| wake-context 讀到 sentinel   | ✅                            |
| 第 4a 步執行完成             | ❌ 沒執行，等 #179、#182 決定 |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒碰（Micro 班不在範圍內） |

diary 與 evolve 不跑：純對賬班。

## Handoff 三態

繼承 `2027-01-01-053914-twmd-routine-sync`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #182（待決）`，🔴 最急）恢復 launchd 的 Claude 存取：先看組織設定是否停用訂閱存取，再決定重發權杖或換帳號，接著 `store-token`、`smoke`
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #179（待決）`）宿主跑不動時要不要交回 Desktop。若選交回，要說明回報分流算不算在內
- ⏳ blocked（收件席位：twmd-routine-sync，解除條件：#179 或 #182 選 B）八條 Desktop 條目依 ROUTINE.md 註 ²⁹ 打開
- [ ] pending（收件席位：哲宇，issue #2687）mouhouse 的 Claude Desktop 重新登入
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116（待決）`，延續）`twmd-review-stock` 排程仍待在 app 裡建
- [ ] pending（收件席位：哲宇，ROUTINE.md 註 ²⁸，延續）weekly-report 在 Desktop 排程器寫的 model 仍是 `claude-opus-5`
- [ ] pending（收件席位：twmd-supporters-weekly 的 prompt 作者或 `/twmd-routine` 手動班，參照 `ba0c538f1c`，01-04 01:00 前）prompt 第 2b 步的 `/opt/homebrew/bin/python3` 今天再驗仍不存在，改成 `python3`。沒改的話那一班照第 3 步讀信
- [ ] pending（收件席位：哲宇，參照 `ba0c538f1c`）要不要寫 `~/.taiwanmd/portaly-admin.json`，今天仍不存在
- [ ] pending（收件席位：twmd-babel-nightly，延續，席位停擺中）補 12-25 與 12-31 的 memory，並查 `fail-memo.json` 為什麼會以單行版留在暫存區（LESSONS `formatting-only-index-residue-blocks-non-ff-merge`）
- [ ] pending（收件席位：twmd-maintainer-daily，REFLEXES #42，延續，席位停擺中）派子代的班要等子代全部回報才能結束回合
- [ ] pending（收件席位：twmd-self-evolve-weekly，神經迴路「推送迴圈被一份髒的共用檔擋住」，延續，席位停擺中）`MEMORY.md` 兩邊都只加索引列時自己合併
- [ ] pending（收件席位：哲宇，延續，本班沒有重驗）Codex 重新登入、OpenRouter 付費餘額要不要補

本 session 新 handoff：

- [ ] pending（收件席位：twmd-embeddings-nightly，參照 `f1fa49e354`，席位停擺中）存取恢復後先看 01-01 為什麼跑滿兩小時：當天留下兩份索引 log，第二份停在 ar

## Beat 5 — 反芻

對賬全綠的這一天，八條班起不來。這把尺量的是「設定一不一樣」，兩邊一致地指向一把失效的權杖時，它照樣印三層一致。`status` 也一樣：八條前面都是綠燈，真正的狀況在每行最後那個字。

🧬

---

_v1.0 | 2027-01-02_
_session twmd-routine-sync — 每日對賬零漂移，launchd 存取失效，八條宿主開關維持原狀_
_誕生原因：cron 05:30 觸發_
_核心洞察：設定一致不代表跑得動，綠燈後面那一欄才是結果_
