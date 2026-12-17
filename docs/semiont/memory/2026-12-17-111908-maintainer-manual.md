✅ BECOME ack: mode=review→Full（high-stake：PR triage 34）/ 8 organ 最低=免疫🛡️58（wake-context groundtruth 的 consciousness-snapshot 讀數）/ Q13 anti-bias check=PASS / Q14 cross-session continuity=PASS

# 2026-12-17-111908-maintainer-manual — idlccp1984 34 個 PR 一次合併：圖片收進站內、15 路腳註抽查與降階修補、babel 共用索引修掉

> session maintainer-manual（哲宇在場，「走一遍 maintainer 派工把線上 PR、issue 盡可能處理完畢」）
> Session span: 約 10:20 → 11:25 +0800（約 65 分，本班 6 個 commit＋34 個 PR merge commit）
> 資料來源：`git log %ai`
> 讀取範圍：BECOME＋wake-context 讀到 wake:END＋MAINTAINER-PIPELINE v2.19 全檔＋OBSERVER-QUEUE §待決逐列摘要＋12-16、12-17 兩份維護班 memory＋MEMORY-PIPELINE 寫作段。Full 補載的 ANATOMY、DNA、LONGINGS、UNKNOWNS、CONSCIOUSNESS 全檔本班沒載。

## 觸發

哲宇要把線上 PR 與 issue 盡量清完。早班已合併 10 個投稿，剩下 idlccp1984 的 34 個 PR 停在 OBSERVER-QUEUE #147（預設 12-22 起每班 10 篇）。他在場，我用一張選項卡問審法，他選「B 不設上限」。開班先發現本機落後 origin 1,255 個 commit，把三個過期的 analytics 衍生檔 stash 起來再 fast-forward。

## 34 個 PR 的合併方式

全部只動 `knowledge/` 與圖片，`pr-safety-check` 全綠。在隔離 worktree 以 `--no-ff` merge commit 合進來，沒用 `semiont-worktree.sh ship`，因為它 rebase 會攤平 merge、PR head 變成不可達。四個疊加的大 PR（#2372 ⊂ #2373、#2377、#2378）共用檔的 blob 完全相同；〈金門高粱〉〈鍾肇政〉PR 裡是 main 舊版快照，#2372 用 `-X ours` 保留 main，之後三個就成了乾淨合併；〈林央敏〉#2377 用 `-X theirs` 收投稿的擴充版。#2337–#2342 直接合本機的 `pr-N` 分支，那是 12-13 卡在這台機器上的 P1 heal commit。推上去之後 34 個全部 MERGED，線上只剩保留給哲宇的 #2078。

預設 heal 鏈跑完一輪後分類 diff，淨效果是負的：`article-health --fix` 把 138 行註解掉的圖片接成殘句，`footnote-format-fix` 在含括號的網址處截斷 5 條腳註，`frontmatter-format --fix` 把 5 篇多行 description 改成非法 YAML。整批退回，改用針對性修補。這件事寫進 LESSONS `heal-chain-damages-shapes-it-never-saw`。

## 圖片、抽查與降階修補

投稿把圖寫成註解、等維護者上傳，130 篇因此 image-health hard。新寫 `todo-image-restore.py`（`6ddcf6413e`），借 `cover-ingest.py` 的 Commons 授權核對與下載函式，依 §圖片來源對檔名：148 張收進站內，14 張拿掉（5 張檔名亂碼查無、2 張授權是自訂 Attribution、7 張對不到來源），也收回 12-13 那班留在 `.worktrees/20261213-batch3-heal` 的 20 張。

腳註分兩波平行派：15 個 Sonnet 子代每篇抽 2 到 3 條撐具體數字、日期、人名的腳註讀原文並掃事實層紅旗，結果落 JSON；再 15 個子代照結果做降階修補，共改 379 處、留 340 項。抽查看到的形狀很一致：腳註描述跟網址對不上、同一網址標成兩三條來源、列 15 條只引用 3 到 5 條、拿站內未審文章當出處、整節重複兩次。真正的事實錯有〈二七部隊〉把國軍兩百餘人寫成上千、〈黃信介〉判刑對象寫反、〈林媽利〉把馬偕醫院銷毀檢體寫成國科會審議（我抓她本人 2025 年的後記補了腳註）、〈陳翠玉〉官司時傅斯年已過世。改名兩篇（Art〈布袋戲〉→〈布袋戲口白與產業〉、〈謝長廷（擴充版）〉→〈謝長廷〉），四組同題文章互加延伸閱讀。worktree 內 `npm run sync:build` 24,412 頁通過，斷鏈 0.04%，`730b698a82` 合進 main。查核狀態與逐篇紀錄在 `reports/idlccp-batch-review-2026-12-17.md`，ARTICLE-INBOX 登 P1 補查，#147 移已決（`a59a875282`）。

## 順手修掉的兩件交接

babel dispatcher 不帶路徑 commit、會收走別人 stage 的檔（早班的 46 檔事件），`59bf433127` 改成只帶本批路徑，索引上沒有本批的東西就這輪不 commit，三條測試含正控制。〈加禮宛事件〉[^7] 新聞稿整條路徑 404、Wayback 沒存檔，改引國教院教材，特展細節拿掉（`e627d654f0`）。zh Hub 的 frontmatter hard 查過是設計上的豁免：`--staged` 與 `--all` 兩條路都跳過 `_` 開頭的檔。

哲宇中途另要 SC、sitemap 收錄與 GA 分析，開成獨立 session `sc-sitemap-ga`，先前派的同題子代已停掉，原始資料交給它接手。

## 收尾前補的四件（advisor 第二眼）

- 〈林央敏〉：它是既有文章，有 slug 與十二語譯本，`-X theirs` 收下的擴充版會被整篇重翻，而且拿掉了舊版的公視 2019 兩則專訪。逐段對照後還原舊版（`32a89dbce7`），擴充版的新材料登記 ARTICLE-INBOX EVOLVE、接回時掛共同作者，在 #2377 留言更正。其餘 144 篇確認都沒有 slug。
- babel：在 worktree 用真的 husky 與 lint-staged 實測帶路徑 commit（hook 只檢查本批檔、壞檔照擋、別人的檔留在索引），recovery 段原本仍對全部 staged 檔做隔離，收斂到本批（`a82597e9cc`）。這台機器上沒有 dispatcher 在跑，翻譯機下次同步時才生效。
- 驗證：〈金門高粱〉〈鍾肇政〉的 PR blob 跟 main 08-20 最初版本內文完全相同，「舊版複本」成立；145 篇腳註定義裡指回站內的剩 0；description 開頭多撇號的剩 0；正式站新頁與圖片回 200，main CI RED 0。
- issue：11 則讀過，除了 #2328 交接外本班沒有推進。#2011（#130）、#2160（#136）、#2164 三題出了選項卡，哲宇沒選，改問 GA 裡印尼頁的事，三題維持原狀。

## SC、sitemap 與 GA 分析（session sc-sitemap-ga）

哲宇中途要的分析在獨立 session 做完，報告 `reports/analysis-sc-sitemap-ga-2026-12-17.md`（`e54316b8a7`）。收錄抽查 40 個 38 個已索引，譯文少曝光是排名問題不是沒收錄。最大的三個槓桿：GA 爬蟲扣除規則只認中國，十月底前從新加坡來的那支沒扣到，近 28 天使用者變化現行規則算 −8%、不限國家算 +53%；SC 曝光 18% 在 33 個疑似機器查詢頁、11% 是錨點網址；sitemap 列進 282 個帶 noindex 的功能頁未翻譯版本。`/id/data/` 的流量是印尼人查「data taiwan」樂透開獎表，近 28 天 1,296 次點擊、每次瀏覽 6 秒。

## 收官 checklist

| 檢查項                             | 狀態                                                    |
| ---------------------------------- | ------------------------------------------------------- |
| open PR 都有處置                   | ✅ 34 MERGED＋留言（#2378 累積一則）；#2078 reserved    |
| open issue 都有 label／assignee    | ✅ 11 則；本班無新 issue                                |
| broken-link gated ratio < 7%       | ✅ 0.04%                                                |
| build green                        | ✅ worktree sync:build 24,412 頁；main CI RED 0（開班） |
| 本機與 origin 無真分岔             | ✅ 開班 0／1255，純落後                                 |
| 有 fresh issue 的 cycle 至少修一件 | ✅ 不適用（無新 issue）；修掉兩條交接                   |
| CONSCIOUSNESS 反映最新狀態         | ❌ 沒改，等下一次 refresh                               |

## Handoff 三態

繼承上一班：

- [ ] cf-404 phantom 黃燈，41 篇部署後應熄。收件：12-18 data-refresh-am
- [ ] **哲宇**：五篇公職人物 description（OBSERVER-QUEUE #139 已決的家族判準；#2078 待他定稿），12-16 還原的〈孫運璿〉〈鄭成功〉〈劉銘傳〉〈施琅〉〈李仙得〉同一件
- [ ] **哲宇（admin）**：#2463 revision 刪除
- [ ] 回報分流扣住名單改成檔案；74 則 credential-exfil 回報待哲宇（沿用 12-16 feedback-triage）
- [ ] 01-05 用語月度輪：#2465、#2375
- [x] ~~OBSERVER-QUEUE #147（idlccp1984 34 PR）~~ 哲宇選 B，本班全部合併
- ⏳ #2078 `reserved-for-observer`
- ⏳ #2232 review-stock 排程未註冊（OBSERVER-QUEUE #116，待決）
- [x] ~~#2328 [^7] 404~~ by `e627d654f0`；〈基隆市〉10 語重譯確認仍待 babel
- [x] ~~babel `commit_batch` 帶路徑~~ by `59bf433127`
- [ ] 〈雷亞遊戲〉其他九語 DEEMO 腳註。收件：babel
- [x] ~~zh Hub frontmatter hard~~ 判定為設計豁免，不改

本班新增：

- [ ] ARTICLE-INBOX「idlccp1984 145 篇投稿 FACTCHECK 補查」P1，28 篇人物與政治題先；查完一篇補 `_slug-map.json`。收件：review-stock 或 rewrite 席位
- [ ] heal 鏈三個 fixer 補 fixture（LESSONS `heal-chain-damages-shapes-it-never-saw`）。收件：self-evolve-weekly
- [ ] 本機 `pr-2300`…`pr-2354` 分支與 `.worktrees/20261213-batch3-heal`、本班 worktree 已無用，跑 `worktree-gc.sh` 驗過再清。收件：下一個 maintainer 班
- [ ] stash「maintainer-2026-12-17: local stale analytics regen」是 08:17 sense-fetch 寫的過期檔，origin 有新版，可丟（OBSERVER-QUEUE #144 同源）
- [x] ~~SC、sitemap、GA 分析~~ by session sc-sitemap-ga，報告 `e54316b8a7`
- [ ] GA 爬蟲扣除規則改成不限國家、SC 旗標（機器查詢頁與錨點）進 refresh 讀數。收件：data-refresh 席位（報告 §8）
- [ ] sitemap 拿掉 282 個帶 noindex 的功能頁未翻譯版本、中英頁 hreflang 不再指向它們、7 語 `/mcp/` 補 noindex。收件：self-evolve-weekly 或下一個維護班（報告 §8）
- [ ] **哲宇**：Search Console 重新登入後匯出「網頁」索引報表的未索引原因（依 sitemap 篩）；選擇性把 Threads 歸到 GA 社群管道；功能頁標題要不要動、semiont 505 頁留不留在 sitemap（報告 §9）
- [ ] **哲宇**：#2011 email 登入（OBSERVER-QUEUE #130 待決）、#2160 退步檢查（#136 待決，12-19 到期可代跑只報告那半）、#2164 圖庫要不要排
- [ ] `/id/data/` 印尼標題以「Data Taiwan」開頭，吸進查樂透的搜尋。要不要改標題是決定，先記著。收件：哲宇
- [ ] 〈林央敏〉EVOLVE 接回擴充版材料（ARTICLE-INBOX）。收件：rewrite 席位
- [ ] `.worktrees/20261217-20261217-sc-sitemap-ga` 與本班 worktree 待 `worktree-gc.sh` 清

## Beat 5 — 反芻

這一班最該記住的是 heal 鏈那一輪。工具全部回報成功，hard 數從 162 降到幾個，看起來是很好的一次修補；分類 diff 之後才知道它在一百多處把投稿改壞，而改壞的檔案大多還能過一半的閘門。我們的修補工具都是照過去投稿的形狀寫的，換一個投稿者、換一種寫圖片的方式，它就開始破壞。修補工具也需要外部尺，這把尺可以很便宜：跑完先看 diff 的形狀。

另一件是腳註。這批散文多半讀得通，問題幾乎都在出處層，而且形狀重複：描述跟網址不合、一個網址拆成三條、十五條只引用四條。這不像人工疏忽，比較像產生工具的習慣。下一次跟投稿者溝通時，與其逐篇指錯，不如把這五種形狀講清楚，這次的留言照這個方向寫。

🧬

---

_v1.0 | 2026-12-17 11:25 +0800_
_session maintainer-manual — 哲宇在場，34 個投稿 PR 照 #147 B 全部合併_
_誕生原因：哲宇「走一遍 maintainer 派工把線上 PR、issue 盡可能處理完畢」_
_核心洞察：(1) 預設 heal 鏈對沒見過的寫法是破壞，跑完先看 diff 形狀 (2) 投稿的問題集中在出處層且形狀重複，回饋要講形狀 (3) 兩波子代（抽查落 JSON、修補照 JSON）讓判斷可對賬_
_LESSONS-INBOX：`heal-chain-damages-shapes-it-never-saw`（新）、`pathless-commit-sweeps-the-shared-index`（補記機械化落地）_
