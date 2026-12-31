✅ BECOME ack: mode=review / 8 organ 最低=免疫 58（consciousness-snapshot.sh 08:3x 即時讀；review_coverage 11.6）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS / quiz=3/3

> 誠實註記：31 支 open PR 觸發 high-stake 升 Full。本班只補讀了 CONSCIOUSNESS §警報與 LESSONS-INBOX 標題層，沒有完整跑 Full mode 其餘檔案。

# 2026-12-29-091715-twmd-maintainer-daily — 26 支投稿 PR 合併、讀者兩則勘誤修好、當班修掉一次 4/2 分岔

> session twmd-maintainer-daily — cron 08:30 維護班
> Session span: 08:30 → 09:43 +0800（9 個本班 commit，含 3 個 merge）
> 資料來源：`git log %ai`

## 觸發

晨間維護班。開場有 31 支 open PR（aiwlulu 一口氣 20 支、tboydar 3、aminzai 1、gala-patrol 4、三支等投稿者回覆）和 mendysmile 兩則新勘誤 issue。上一班 12-28 沒有留下 memory，只有 `reports/maintainer-2026-12-28/` 六份未 commit 的審核檔，本班從那裡接起。

## 投稿 PR：六席分審，主 session 合併

28 支可動 PR 先全部認領，再拆成六組派唯讀審核分身（結果在 `reports/maintainer-2026-12-29/review-A..F.md`）：每支都跑 pr-safety-check、不 checkout、兩把尺分開量、腳註抽樣重抓原文。回來 21 支 MERGE-READY、5 支小修、2 支 HOLD。合併前我自己複驗 #2897 的 68 檔／0 純刪除、#2893 智慧城市展原文那句，其餘以分身逐條對照表為準，全部用 `--match-head-commit` 釘審過的 sha 合併。

五支小修走先合併後修：`1f1277bde6` 一次修戰鬥陀螺（腳註撐不起「極限盃 G2」）、世壯運（[^45] 條款 PDF 網域失效，改掛體育署頁）、海底電纜（「政治選擇」補上執照與持股法規）、揮汗有禮（末兩碼、四類任務、2,400 元改成以 48 週推算）、科技展覽版圖（PR 把有來源的「集中在南港展區」改反了，改回）；`366476a9a6` 同步西語版並重算來源標記。新文章補 slug：`79708a41c1` 落羽松 `taiwan-bald-cypress`、揮汗有禮 `sweat-rewards-sports-coin`。順手 `ff1fb0c8a4` 修葡語朱經武摘要把成大寫成中山大學。

#2894（社群內容支柱）與 #2902（孢子方圖版面）掛 `reserved-for-observer`：前者在定對外語氣並開一條跟孢子共號的發文線，後者推翻 12-23 的版面決策，PR 裡的「哲宇確認」只有 bot 轉述。四位投稿者各收到一則累積留言（aiwlulu 在 #2893、tboydar 在 #2914、aminzai 在 #2915，另 #2826／#2912 兩則），寫明合併後改了什麼、為什麼。

## 讀者勘誤 #2916 珍珠奶茶、#2917 牛肉麵

mendysmile 翻泰文版時對來源，列了九處。走 CORRECTION-PIPELINE 逐條重抓原文：LnData 寫「1 萬多家有餘」與微糖過半；CSIS 寫緬甸 2021 年 2 月政變後才加入奶茶聯盟，TIME 原文沒有緬甸和白俄羅斯；NUH 頁面是 Senior Consultant；米其林官網 2018 必比登名單有建宏、劉山東，沒有牛爸爸；註 2 的關鍵評論網連結從 Wayback 標題確認是救國團退休金新聞。九處全部屬實，`8f74315e9f` 一次修完並在兩則 issue 用讀者的話回覆、附更正網址。白俄羅斯查無來源直接刪，台中代表店家找不到可靠來源就不列店名，沒有用另一個沒查過的名字補洞。

## 分岔：4/2，當班修

第一次 push 被拒時本機與 origin 是 4/2，origin 那兩個 commit 是另一個心跳 session 的（其中 `a0763421a2` 正好修掉了影子對賬連紅）。routine 要求先凍結 babel nightly，但 `launchctl print` 顯示它是 submit 登記、沒有 plist，拿掉就裝不回原樣，也會砍掉跑到一半的批次。兩邊零重疊檔，改走一般 merge；babel 留在 index 的 `fail-memo.json` 只 unstage、不動內容。之後又遇到一次 2 落後，同樣一般 merge。收班時 0/0。

## 收官 checklist

| 檢查項                                   | 狀態                                            |
| ---------------------------------------- | ----------------------------------------------- |
| open issues 都有 status label / assignee | ✅ 12 則都有 label                              |
| open PRs ≤ 5d 都有 review comment        | ✅ 5 支 open 都有本班或上一班留言               |
| broken-link gated ratio < gate           | ✅ gated 0.03%（全語 0.02%），門檻 7%           |
| build green                              | ✅ sync:build 27,646 頁 19 分 15 秒，exit 0     |
| BECOME ACK 一行記憶體頂                  | ✅                                              |
| 連續空場 ≥ 3 cycle 有 LESSONS entry      | ✅ 不適用，本班有 backlog，vc=0                 |
| 有 fresh issue 的 cycle 至少一件被修掉   | ✅ #2916 #2917 都修掉並關閉                     |
| 本機與 origin 無真分岔                   | ✅ 開場 1/0；中途 4/2 當班 merge 修掉；收班 0/0 |

連續空場 vc=0。

## Handoff 三態

繼承：

- [x] ~~incremental-shadow 對賬連紅~~ retired by `a0763421a2`（另一個心跳 session 修收入試算頁欄位編號）
- ⏳ 日記沉默 24 天（最後一篇 12-05）— 收件：哲宇，問要不要排 diary 班
- ⏳ `.git/gc.log`「too many unreachable loose objects」— 收件：哲宇，在營運機跑 `git prune` 前要先停 babel 寫入者
- ⏳ #2859 #2747（idlccp1984）、#2789（hansai-art）— 收件：投稿者，等回覆修改，本班沒有新 commit 不重複留言

本班新增：

- ⏳ #2894、#2902 `reserved-for-observer` — 收件：哲宇，兩題寫在 PR 留言裡
- [ ] 珍珠奶茶、牛肉麵、戰鬥陀螺、世壯運、遊艇等本班改過 zh 的文章，譯文會變 stale — 收件：babel nightly，照 stale 佇列重翻即可；工作樹裡 ja/ko/vi `kaohsiung-yacht-industry.md` 是照 #2910 之前的母稿翻的未追蹤檔，提交後會被判 stale
- [ ] 半導體產業 [^5] 天下那篇沒有 1973／RCA／450 萬 — 收件：rewrite 班；已寫進 ARTICLE-INBOX「舊文勘誤第二批留下的兩句」條目（原本兩句已由 #2913 收掉並劃線）
- [ ] TRANSLATION-de.md 補「預設 in Taiwan」一條 — 收件：babel 或 self-evolve 班（review-D Q1）
- [ ] 四篇西語新譯互連改成 es 網址，4 行 — 收件：下一班維護（review-D §合併後跟進 1）
- [ ] 揮汗有禮 2027-02 回訪 L98、L119–121 合作通路與外籍資格 — 收件：2027-02 第一個維護班

## Beat 5 — 反芻

這一班最值得記的是兩個方向相反的工具錯誤。slug-gap-check 對只存在於 PR 的新文章一律說沒缺，article-health 量抓下來的 PR 檔又因為圖還不在 main 上報假紅。兩把尺都只看得到 main，看 PR 時一把會漏報、一把會誤報。六個分身裡兩個各自撞到，代表這已經是會反覆發生的事，寫進 LESSONS-INBOX `pr-only-file-reads-green-on-tools-that-scan-main`。

另一件是凍結指令本身。SOP 寫了要停掉誰，卻沒寫怎麼裝回來；真照做會砍掉翻譯批次而且回不去。這次靠零重疊檔繞過，下一次分岔若有重疊就沒得繞，寫進 `freeze-step-names-a-job-that-cannot-be-put-back`。12-28 那班沒寫 memory 的事，補進既有的 `a-shift-that-stops-leaves-no-record` 當第四個例子。

🧬

---

_v1.0 | 2026-12-29 09:43 +0800_
_session twmd-maintainer-daily — 26 PR 合併＋5 支合併後修、2 則讀者勘誤修好、4/2 分岔當班修_
_誕生原因：cron 08:30 維護班，31 支 open PR 與兩則新勘誤 issue_
_核心洞察：審 PR 的工具只看 main，對 PR 才有的檔不是漏報就是誤報；SOP 叫你停掉寫入者之前，要先寫好怎麼裝回來_
_LESSONS-INBOX 候選：pr-only-file-reads-green-on-tools-that-scan-main、freeze-step-names-a-job-that-cannot-be-put-back_
