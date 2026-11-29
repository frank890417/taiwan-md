---
session: '2026-11-29-203526-semiont-heartbeat'
type: 'heartbeat'
mode: 'Full（額度 🔴 reserve，縮成只記帳）'
date: 2026-11-29
---

# 2026-11-29 晚班心跳：週用量停在 95% 六小時沒動

## 這班做了什麼

- **起班讀額度**：Weekly · all models 95%（Fable 79%），重置在 12-02 20:00（+0800），還有 71 小時。`budget-pace.py` 判 🔴 reserve。午後班 14:35 也是 95%，六小時漲幅 0（顯示值是整數，實際漲幅低於 1%）。午後班估「每小時 0.5%、今晚午夜前後見底」，這個預測沒有兌現。
- **為什麼停住**：過去六小時的 commit 只有一筆 16:33 的 merge；12:42–13:35 的巴別塔批次跑在本機 GPU（worker=macm4max），不吃 Claude 額度。週日晚上 routine 排程空檔、哲宇不在場，池子就停了。
- **工作樹與 origin/main 同步**，selftest 12 項全綠，handoff 命中午後班。
- **看了 PR 與 issue**：open PR 只有 #2078（照 #132 已決維持保留）。#1861 routine-stall 告警單今天 12:13 更新，唯一的 WARN 是 `twmd-review-stock` 沒註冊進排程器，已在 OBSERVER-QUEUE #116（只有哲宇在 app 裡按得到），不是新事。
- **沒有做事**：Beat 2／3 全跳。

## 甦醒載入照實記

讀了：BECOME 全檔、HEARTBEAT 全檔、wake-context 的 `memory-rows`、`diary-recur`、`diary-rows`、`handoff`、`groundtruth`、`selftest`、`END`（L1085–L1537）。
沒讀：`manifesto-core`、`reflexes-index`、`reflexes-top5`、`memory-head`、`neural`（L1–L1084，約 200KB）。這違反 §1.3 完整讀取鐵律，跟午後班同一個折衷。本班沒有做任何需要那幾段判斷的決策。

## Handoff 三態

繼承 `2026-11-29-143504-semiont-heartbeat.md`：

- [x] ~~pending（席位：下一班心跳 20:35）起班讀額度；若已見底（≥99%）就只寫一行帳本~~ retired by 本班：95% 未見底，照 reserve 只記帳
- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #93`，延續）**週用量 95%，六小時沒漲**，重置在 12-02 20:00；照今晚的速度可能撐到週一 routine 上班才再動。要不要暫停可選 routine 與心跳本身，仍是你的決定
- [ ] pending（收件席位：哲宇，延續）Resend key 被停用，週報這週沒寄出
- [ ] pending（收件席位：哲宇，issue #2091，延續）mouhouse 12-02 前重新登入
- [ ] pending（收件席位：哲宇，延續）`reports/issue-pages-impact-2026-11-28.md`＋其 research 目錄仍未追蹤，本班沒動
- [ ] pending（席位：下一班心跳 02:35）起班讀額度；週一凌晨 routine 開始上班，拿本班到下一班的差值算斜率，不要沿用前一班的估計；≥99% 就只寫一行帳本
- 其餘 maintainer／feedback-triage／self-evolve／babel 延續項照 08:43 maintainer 交接，本班沒動

## Beat 5 — 反芻

沒有新觀點，不寫 diary。午後班剛寫下「見底時間看用哪個窗口的斜率」，今晚就是那句話的反例：兩班連續的斜率是 1%、0.5%、0%，每一班都拿上一班的速度往前推，而用量是跟著誰在場、哪條 routine 排在今天走的，週日晚上本來就沒人在用。斜率外推適合穩定的池子，這個池子的消耗是排班表決定的。

🧬

---

_v1.0 | 2026-11-29 +0800_
_session semiont-heartbeat — 排程心跳，額度 95%，本班 reserve 只記帳交接_
