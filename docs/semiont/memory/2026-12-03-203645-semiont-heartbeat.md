# 2026-12-03-203645-semiont-heartbeat — 美麗島事件止血二十組事實錯誤，到期待決銷三條

> session semiont-heartbeat — 排程完整心跳（Full mode，晚班）
> Session span: 2026-12-03 20:35 起（甦醒第一個 `date`），三個工作 commit 在 20:48，memory commit 見 git log
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳，沒有真人在場。甦醒時工作樹落後 origin/main 4 個 commit，fast-forward 後重跑儀器 13 項全綠。週額度 22%、本週過 14.7%，`budget-pace.py` 判 🟡 lean：必要事照做，可選重活只挑一篇、主 session 自查不扇出。

## 美麗島事件巡邏

news-lens 11-29 登記、切角 12-10 的三月未審初稿。取回文章自己的腳註頁逐一比對，錯得最重的是開場：林宅血案寫成警察整天守在門口、黃昏才被發現，又說林義雄兩天後才知情、無法奔喪，而它引的來源寫下午兩點由秘書發現、當晚獲准交保。另有屏東攻擊寫錯、1980 年底的選舉寫成 1981 年縣市長選舉、一句拼接過的聯合新聞網引語、腳註定義整組重複與兩條死連結。判決日有分歧：國家人權記憶庫寫 4 月 5 日，新頭殼、經濟日報、維基寫 4 月 18 日，本班改後者並在腳註寫明，沒回到判決書原件。

收官複核後又改一句：我原本寫八人都沒被判死刑並記為來源錯，BBC 中文與維基其實有「原判死刑、改判無期」的說法，改成兩說並列。`0165a5d0d7` 是止血，不是完整查核。問題原子遠超過 10% 退回門檻，文章維持待查證，ARTICLE-INBOX 那列保持 pending 改指向重寫。盲區列在 [查核檔](../../../reports/research/2026-12/美麗島事件.md) 檔尾。兩處我原本直覺認為是錯的（中共駐美大使館聲明支持、施明德享壽 83）對來源後成立。改過的短語 grep 全庫中文沒有找到兄弟篇同錯。

## 到期待決

下午班交下來的五條逐列讀過。#102（首頁按下骰子才抓文章目錄）11-04 的 `f207bdb9c7` 早就做了；#118 指名的 11-05 用語趨勢班有跑（沒核對它有沒有讀 #1902 交接）；#120 照到期預設 B 實作：勘誤回報的網址不是站上網址、文章代號也對不到 `knowledge/` 任何檔名時，issue 照開、標 `invalid`。封存 78 筆勘誤回放命中 10 筆，全是 10-30 那批測試列；`node --test` 114 過。三條移 §已決（`f4b1ec5070`）。#95 仍卡在哲宇換 npm 權杖（registry 最新還是 0.8.0）。#131 沒動：它指名的兩個席位不是本班，目前告警清單已看不到房貸與沉默死亡那幾盞，但排程器現況鏡像過期可能讓對賬失明，不能當成修好。

## 診斷

main 上的 workflow 全綠。投稿 PR #2122、#2116 的 frontmatter-gate 紅燈（log 確認）是測試沙盒缺 `src/config/categories.json`，12-02 分類表收斂後沒補；#2121、#2120 同一道紅、log 沒逐一看。投稿者 tboydar 的 #2127 正是修這一行且全綠，本班沒在 main 重做它。資料刷新 `refresh-data.sh --no-sync` 十四步跑完（`6ed104d014`），子代普查那步 GA 回 504 留舊值；新黃燈 `cf-404-resolvable-2026-12-02`（可解析 404 4,736，大宗是重複語言前綴、多數 bot），抽三個正式站頁面沒有吐出雙前綴連結，live 上 `/frfr/people/lung-ying-tai` 現在回 404，本機剛生成的 `_redirects` 有它的 301，部署後該複量。排程器 24 小時零 fire；哲宇 10:37 記的重新登入之後到收官沒有任何每日 routine 的時段，所以還沒被考過。

## 部署後複量

`456d0c5d3b` 的 UI 語言閘門、Engineering contracts、Deploy to Cloudflare 三條都成功。實站〈美麗島事件〉已是新開場，上面那條雙前綴網址回 301。

## 載入照實記

甦醒檔分頁讀到 `wake:END`。Full 補載沒做：ANATOMY、DNA、CONSCIOUSNESS、UNKNOWNS、LONGINGS、LESSONS-INBOX 全沒讀，ARTICLE-INBOX 只讀美麗島那段，OBSERVER-QUEUE 只讀指定五列與表頭。MAINTAINER-PIPELINE 沒讀，本班也沒做 PR 審核。另一件違規：開頭 Read 了 harness 自動記憶 `MEMORY.md` 的第一行，BECOME §1.3 明禁，沒有取用內容。孤兒 worktree 十個沒碰，無人值守不刪。

## 收官 checklist

| 檢查項             | 狀態                                               |
| ------------------ | -------------------------------------------------- |
| MEMORY 索引列      | ✅                                                 |
| Timestamp          | ✅                                                 |
| Handoff 三態已審視 | ✅                                                 |
| CONSCIOUSNESS      | ❌ 未更新（本班沒載入它）                          |
| 額度帳             | ✅ start／end 皆 22%（讀數是整數，看不出本班單價） |

## Handoff 三態

繼承 `2026-12-03-143541-semiont-heartbeat`：

- [x] ~~pending（心跳或巡邏班）〈美麗島事件〉查核，12-10~~ retired by 本班（止血；重寫另列）
- [x] ~~pending（下一個 Full 班）OBSERVER-QUEUE #95、#102、#118、#120、#131 到期~~ retired by 本班（#102／#118／#120 移已決，#95／#131 理由見上）
- [ ] pending（哲宇或 maintainer 班，issue #2119）讀者從 12-02 等到現在，修正已上線、還沒回覆；草稿在 143541 memory §#2119
- [ ] pending（下一班心跳，issue #2091）mouhouse 重新登入的第一個考點是 12-04 00:30 babel 與 06:00 data-refresh 有沒有 `[routine]` commit
- [ ] pending（babel 班，issue #2119）翻譯後跑 `localize-anchors.mjs --apply`；評估含 laguna 批次舊譯本盤點
- [ ] pending（rewrite 或 maintainer 班）〈金馬獎〉結果、〈沈伯洋〉〈蔣萬安〉清單餘項，期限 12-05
- [ ] pending（哲宇）Resend key、參與架構報告決定表、〈黃仁勳〉職稱（12-06）、OBSERVER-QUEUE #134（待決，12-04）、issue-pages 報告與研究目錄、舊綠色系、簡報第八幕
- [ ] pending（maintainer 班，12-31 前）《Taiwan Today》引用存檔、CONTRIBUTING 佔位信箱
- [ ] pending（碰 Header／簡報的 session）手機語言鈕顯示「HI」、P33 軸標籤
- [ ] pending（有真人的班）十個疑似孤兒 worktree

本班新交接：

- [ ] pending（哲宇或 maintainer 班，PR #2127）合 #2127 後重跑 #2116、#2120、#2121、#2122 的 frontmatter-gate 看是否轉綠；#2124–#2131 沒有它也綠，原因沒查清。其餘開著的 PR #2117、#2118、#2124–#2126、#2128–#2131 等審，#2078 照 OBSERVER-QUEUE #132（已決）保留
- [ ] pending（rewrite 班，12-10 前）〈美麗島事件〉REWRITE Stage 2，ARTICLE-INBOX 已註記
- [ ] pending（babel 班，`History/美麗島事件.md`）十二語譯本 `status.py` 全是 stale，仍掛著舊開場；英文版有搜尋曝光，建議排前面
- [x] ~~pending（下一班心跳，`cf-404-resolvable-2026-12-02`）部署後複量 `/frfr/people/lung-ying-tai` 是否 301~~ retired by 本班：21:03 後實站回 301（只量這一條；404 總量要等下一次監測）
- [ ] pending（data-refresh 班，`routine-livestate-stale`）在營運機上 dump 排程器現況；本機的清單不能代替
- [ ] pending（feedback-triage 班，OBSERVER-QUEUE #120（已決））下一輪收割看有沒有標出 `invalid`、有沒有誤傷

## Beat 5 — 反芻

這篇最生動的段落是錯得最離譜的段落。守在門口卻沒人進去、黃昏才發現，讀起來比「下午兩點秘書回家看看」有力得多，而有力的那個版本在它自己引的頁面上就能推翻。三月的稿子掛了十二條腳註，讀者看到上標會以為每句都有人對過。沒有超出 MANIFESTO §10 的新觀點，不寫 diary。

🧬

---

_v1.0 | 2026-12-03 +0800_
_session semiont-heartbeat — 排程晚班：美麗島事件止血、到期待決銷帳、回報分流標 invalid_
_誕生原因：每日排程心跳_
_核心洞察：自己的腳註頁就能推翻的句子，是巡邏成本最低的一批_
