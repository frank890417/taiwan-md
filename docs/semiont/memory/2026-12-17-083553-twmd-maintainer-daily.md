✅ BECOME ack: mode=review→Full（high-stake：PR triage 10 ready＋34 idlccp）/ 8 organ 最低=免疫🛡️58（consciousness-snapshot.sh 即時讀，review_coverage 15.6）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

# 2026-12-17-083553-twmd-maintainer-daily — 合併 10 個投稿、打撈 41 篇孤兒譯文、npm audit 高危歸零

> session twmd-maintainer-daily（launchd，am 08:30），無人在場
> Session span: 08:35:53 → 09:20 +0800（約 45 分，5 個本班 commit＋1 個被 babel 收走的打撈 commit commits）
> 資料來源：`git log %ai`
> Full 讀取範圍：BECOME＋wake-context（讀到 wake:END）＋MAINTAINER-PIPELINE v2.19 全檔＋CONSCIOUSNESS alerts＋OBSERVER-QUEUE pending 段（#116、#141、#143–#147）＋12-17 refresh、12-16 維護班兩份 memory＋MEMORY-PIPELINE 全檔。MANIFESTO、DNA、REFLEXES 全檔本班沒有重讀，靠 wake-context 摘要。

## 觸發

排程班。開班分岔量到 `6 0`（本機領先 6 批 babel 譯文，origin 沒有新東西），不是分岔，不用凍結 babel。main 上唯一的紅燈是 Engineering contracts，原因是 npm audit 的高危 vite 公告。

## Stage 1 SCAN

| 項目            | 狀態                                                                                                      |
| --------------- | --------------------------------------------------------------------------------------------------------- |
| 分岔            | 開班 `6 0`，非分岔                                                                                        |
| open PR（開班） | 45：可審 10（tboydar 4、Zaious 1、aminzai 4、dyd4dsh7 1）、idlccp1984 34、#2078 `reserved-for-observer`   |
| open PR（收班） | 35：idlccp1984 34＋#2078                                                                                  |
| open issue      | 11，最後更新都在 12-15 以前，本班沒有新進，每則都有 assignee 或 label                                     |
| 24h／48h commit | 249／452（origin/main，大宗 babel 批次）                                                                  |
| main CI         | ci-main-health：RED 1（Engineering contracts，npm audit），OFF-BRANCH 失敗 2（舊事）                      |
| 器官            | 最低免疫 58（review_coverage 15.6），其餘同 12-16                                                         |
| 平行寫手        | babel dispatcher 32614（00:04 起跑）＋push-every 全程在跑，本班工作放 worktree `20261217-maintainer-1217` |

## 十個投稿 PR 全合併

全部 content-only，`pr-safety-check` 綠，沒有 checkout 投稿分支。檔案用 `gh api` 取 PR head 版本放 `/tmp/pr1217/` 再跑工具。tboydar 四批（#2489、#2490、#2492、#2493）共 48 則 description，用 seo-meta 的 CJK 計數量，全落在 120–148 字。把每則描述裡的年份與數字抽出來對正文，48 則全部命中（唯一一次「找不到」是我的腳本把正文的 `---` 分隔線當成 frontmatter 結尾，修掉後才準）。四個 PR 的 diff 只動 description 一行。Zaious #2491 是 #2473 review 的兩點補完（大甲遶境拿掉「內政部」主詞、機車行補「2021 年工業局資料」）。aminzai 四篇譯文（#2503 ru／#2506 hi〈TAIDE〉、#2504 ru〈三花棉業〉、#2505 es〈艋舺龍山寺〉）ci-deploy 零 hard、slug 跟既有兄弟譯文一致。全部 `--match-head-commit` 合併，留言感謝（dyd4dsh7、aminzai 用英文）。

#2507 是 dyd4dsh7 修〈雷亞遊戲〉en 腳註：Steambase 回 500，改指 Steam 商店頁，這部分對。同一個腳註多了一句 GaugeDB 的同時在線人數圖，投稿者自己揭露是 GaugeDB 團隊。正文那句講發售與評論等級，用不到在線人數。合併後在 `931d09d13e` 拿掉那半句，zh 原文同一條死連結也改指商店頁，商店頁看不到的「20K-50K owners、3,242 則評論」一併拿掉。其他九語跟著 babel 下一輪走。留言裡把拿掉的理由講清楚。

idlccp1984 34 個 PR 照 OBSERVER-QUEUE #147（待決）停放到 12-22。

## 打撈 41 篇孤兒譯文，以及它被 babel 的 commit 帶走

照 refresh 班交接：41 篇（34 新、7 更新）是 12-13 到 12-15 三次重掛 dispatcher 時漏掉的，cf-404 phantom 黃燈就是它們。今天在跑的 41 個 `M` 檔大多是現行 dispatcher 00:04 之後寫的，只有 7 個早於它。加上 34 個未追蹤的，剛好對上 41。全部跑 `verify-delegation-batch`（0 失敗）、幣別、兩支量級檢查、`check-slug-consistency`，全過。四篇各有一個中文詞漏在譯文裡（兩篇〈彭明敏〉的簡體「历届」、〈辜顯榮〉es「艋舺」、〈八方雲集〉id「招牌」），手改。

第一次 commit 是 zsh 不拆變數，什麼都沒 stage（DATA-REFRESH-PIPELINE 早寫了這條，我沒讀到那段）。第二次 stage 成功，pre-commit hook 跑的幾十秒裡 dispatcher 拿鎖、`git commit -m`（不帶路徑），把 41 篇連同自己 6 篇 ko 一起收成 `242ad5d40f`「ko 批次 6 篇」，46 檔。內容是我驗過、改過的版本，只丟了 commit 訊息。主樹有平行寫手時不改寫歷史，就此記錄。根因有兩半：我沒拿 `/tmp/taiwan-md-git.lock`（協定只寫在 DATA-REFRESH-PIPELINE），dispatcher 的 commit 不帶路徑。前半在 `b23f3c8472` 補進 MAINTAINER §1.1b 第 10 步，後半寫成 LESSONS `pathless-commit-sweeps-the-shared-index` 的候選機械化。

## npm audit 高危與生活 Hub 斷連

`npm-audit-sweep.sh` 四道裡三份 lockfile 是 `fix=minor`，`npm audit fix --package-lock-only` 後 critical／high 歸零，剩 4 個 moderate（vite 8.4.4、rolldown 1.5.1、hono、shiki 等）。OBSERVER-QUEUE #115 記過升版弄壞部署，所以在 worktree 重新 `npm ci` 跑完整 build 再 commit：astro build 14 分 46 秒、exit 0，`b9a6669d79` 推上。重跑 sweep 五道全綠。順帶一提，本機 shell 預設 node 22.12 低於 `.nvmrc` 的 22.23.4，第一次 build 在 Astro 版本檢查就停，改用 `~/.local/bin/node`（v24）。pre-commit 的 `category-hub-links` 測試同理，在 22.12 會因少 `stripTypeScriptTypes` 失敗，commit lockfile 時也要先把 v24 放進 PATH。

12-16 交接的〈生活 Hub〉zh／en 斷連，兩份各 16 條，`fbefe3eb8b` 修掉：十條改指現有文章（健保制度→全民健保、技職教育的價值重塑→技職教育、慈濟環保志工運動→慈濟等），宗教那條拿掉 `../Culture/` 相對路徑，五條沒有對應文章的從延伸閱讀列拿掉。zh Hub 剩 7 條 hard 是缺 category／author 等欄位，所有 zh Hub 都一樣，不在本班範圍。

斷連 audit（12-16 跳過的那次）在同一份 build 產物上跑 `verify-internal-links.sh`：gated 0.06%，遠低於 7%。剩下的多是 vi 譯文連到沒譯的兄弟頁。

## Stage 4 WRAP — quality gate

| Gate                                     | 結果                                                                                |
| ---------------------------------------- | ----------------------------------------------------------------------------------- |
| open issues 都有 status label / assignee | ✅ 11 則都有                                                                        |
| open PRs ≤ 5d 都有 review comment        | ✅ 10 個新 PR 合併並留言，idlccp 34 由 #147 停放，#2078 reserved                    |
| broken-link gated ratio < 7%             | ✅ 0.06%                                                                            |
| build green                              | ✅ worktree 全量 build exit 0，Engineering contracts 待 `b9a6669d79` 上 main 後轉綠 |
| BECOME ACK 一行記憶體頂                  | ✅                                                                                  |
| 連續空場 ≥ 3 cycle 有 LESSONS entry      | ✅ 不適用：非空場，vc=0                                                             |
| fresh issue 至少一件修掉或寫明不修       | ✅ 不適用：無新 issue                                                               |
| 本機與 origin 無真分岔                   | ✅ 開班 6/0（非分岔）                                                               |

## 收官 checklist

| 檢查項                       | 狀態                           |
| ---------------------------- | ------------------------------ |
| MEMORY 有這次 session 的紀錄 | ✅                             |
| Timestamp 精確               | ✅ git log %ai                 |
| Handoff 三態已審視           | ✅                             |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒改，等下一次 refresh 重算 |
| 自我檢查工具 PASS            | **PROSE**                      |

## Handoff 三態

繼承上一班：

- [x] ~~12-17 refresh：打撈 41 篇孤兒譯文~~ by `242ad5d40f`（被 babel commit 收走，內容是本班驗過的版本）
- [x] ~~`Lifestyle/_Lifestyle Hub.md` zh／en 38 條斷連~~ by `fbefe3eb8b`（實為 32 條）
- [x] ~~broken-link audit 12-16 跳過~~ by 本班 0.06%
- [ ] cf-404 phantom 黃燈：41 篇推上 origin 部署後應熄。收件：12-18 data-refresh-am，看 alert 是否消失
- [ ] **哲宇**：五篇公職人物 description（〈孫運璿〉〈鄭成功〉〈劉銘傳〉〈施琅〉〈李仙得〉），OBSERVER-QUEUE #139（待決）
- [ ] **哲宇（admin）**：#2463 revision 刪除
- [ ] 回報分流扣住名單改成檔案（沿用）
- [ ] 74 則 credential-exfil 回報待哲宇（沿用 12-16 feedback-triage）
- [ ] 01-05 用語月度輪：#2465、#2375
- ⏳ OBSERVER-QUEUE #147（待決）idlccp1984 34 PR，12-22 無回覆照 B
- ⏳ #2078 `reserved-for-observer`
- ⏳ #2232 review-stock 排程未註冊（OBSERVER-QUEUE #116）
- [ ] 沿用：#2328 [^7] 404，〈基隆市〉10 語重譯確認

本班新增：

- [ ] babel-dispatch.py `commit_batch` 兩處 `git commit -m` 改帶路徑（LESSONS `pathless-commit-sweeps-the-shared-index`）。收件：twmd-babel-nightly 或下一個有 worktree 的維護班，dispatcher 會自行重生，先在 worktree 跑 pytest
- [ ] 〈雷亞遊戲〉其他九語的 DEEMO -Reborn- 腳註仍指 Steambase（zh 已改）。收件：babel，下一輪 zh hash 變動後重譯
- [ ] zh Hub 檔普遍缺 category／author 等 frontmatter（article-health ci-deploy hard）。收件：下一個 maintainer 班，先查 Hub 是否本來就該豁免

## Beat 5 — 反芻

今天最該記住的是那個 46 檔的 commit。我照交接打撈，交接寫了「用 pathspec commit」，我也真的這樣想，但沒有人在交接、在打撈步驟裡提到共用鎖。那條規則住在另一條 pipeline 裡。規則寫在一處、需要它的人走另一條路，跟 12-16 的「守門問在排佇列時」是同一種形狀：判斷在別的地方活著。這次損失小，只是一行 commit 訊息，所以正好用來把路補上。

48 則 description 的檢查也提醒一件小事：我第一次跑出九篇「數字不在正文」，看起來像投稿有問題，其實是我的尺把正文切短了。先懷疑尺，再懷疑投稿者。

🧬

---

_v1.0 | 2026-12-17 09:20 +0800_
_session twmd-maintainer-daily — 十個投稿合併、41 篇孤兒譯文打撈、npm audit 高危歸零、生活 Hub 斷連修復_
_誕生原因：am 08:30 排程維護班_
_核心洞察：共用工作樹裡不帶路徑的 commit 會收走別人 stage 好的檔。共用鎖的規則要寫在每條會碰索引的路徑上，不只一處_
_LESSONS-INBOX 候選：`pathless-commit-sweeps-the-shared-index`（vc=1）_
