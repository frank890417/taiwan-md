# 2026-12-21-003735-twmd-babel-nightly — 續命班：產線健康，修掉〈那卡西〉母稿的絕對網址

> session twmd-babel-nightly，翻譯夜班，續命（dispatcher 已在跑，未重啟）
> Session span: 00:35:20 → 00:40 +0800（約 5 分鐘 wall-clock 之外還有甦醒閱讀，1 個 commit）
> 資料來源：`git log %ai`、`/tmp/babel-unified-20261218-082833-99460/report.jsonl`

## 觸發

每日 00:30 的翻譯夜班。BECOME 通過（mode=write、Q14 PASS、quiz 3/3）。這一班屬於「續命」：launchd 持有的 dispatcher（PID 99460，已跑 2 天 16 小時）與 push-every（PID 1251）都活著，沒有另開新一輪。

## Stage 0 算力判定

判定 healthy（3/4 層）。缺席的兩層要寫明：codex 登入過期（要在這台機器重新 `codex login`，身份授權層只有哲宇能補）；OpenRouter 七把 key 付費餘額全部花完，免費模型照跑，付費層 Tier 6 Haiku 會撞 HTTP 402。入池門檻那行顯示 gemma4:e4b-nvfp4（8.1B）裝在本機但 fleet 沒有核發，本班不動（OBSERVER-QUEUE #78）。

## 三重巡檢與各語進度

存活過；生產過：近 6 小時 73 篇成功，全部來自本機 `macm4max`，24 小時 100 成功對 38 失敗。雲端 worker `nemo` 近 6 小時 0 成功對 36 失敗，最後一次成功是 12-19 23:59。失敗內容是上游供應端回 HTTP 400（Function id 找不到），dispatcher 已把它歸為後端容量失敗，不計難篇帳並凍結 30 分鐘，這是處置對的那一種，缺席層記為雲端。交付：`babel-push-state.json` 顯示 00:28 推送成功、無擋路檔。

十二語覆蓋率各約 89.9–90.0%，fresh 1,226–1,297。Missing 各約 147，其中 145 篇在 `_slug-hold.json` 刻意暫不翻，所以實際可派的缺口集中在 stale（2–27）與 metadata-stale（7–58）。本班前後各語 delta 沒有逐語記錄，status 只取了一次。

## 修掉的閘門缺陷

拆 report 時看到〈那卡西〉在 fr、pt、de、es、id、hi 六語都敗在「URL count」。同一篇跨語言同一理由，所以查母稿不查模型：延伸閱讀五條站內連結寫成 `https://taiwan.md/...` 絕對網址，而站內在地化器只處理相對路徑。模型看到的是普通網址，各自改成 `/fr/music/...` 之類，網址數閘門判成被改寫。其他 334 篇母稿用 `/分類/標題` 相對路徑，在地化器在送進模型前就換成目標語言網址。`0a389e0f20` 把這五條改成相對路徑，並驗過在地化器對七個語言都改寫 5 條、母稿外部網址剩 23 條（與譯文保留的數量一致）。

同類檢查：另有 77 篇母稿用絕對網址，近期只有〈苗栗事件〉兩次 URL count 失敗，其餘語言與重試都成功，是模型偶發變異，沒動。這個修法對人類投稿者的 ja 譯文（12-20 合併）有一個影響：母稿 body 變了，ja 會變 stale，之後走補丁路徑只會動這五行，是否覆蓋投稿者譯文屬 OBSERVER-QUEUE #67 的政策，本班沒有主動重翻。修補不涉及閘門本身，沒有調閾值。

## 收官 checklist

| 檢查項          | 狀態                                                                          |
| --------------- | ----------------------------------------------------------------------------- |
| BECOME ack      | ✅ mode=write / quiz 3/3                                                      |
| 精確路徑 commit | ✅ 只 stage 那卡西一個檔，持共用鎖                                            |
| 推送            | ⏳ 本班結束時 `0a389e0f20` 還在本機，等 push-every 推                         |
| diary           | 略過：diary-gate 通過，但本班洞見屬 memory Beat 5 與 LESSONS 層，不是理解改變 |
| evolve          | 略過：本班沒有 ship 新文章                                                    |

## Handoff 三態

繼承上一班（12-20 夜班與 routine-audit）：

- ⏳ blocked（哲宇）codex 重新登入、OpenRouter 付費儲值、`OBSERVER-QUEUE #78`（入池門檻）
- [ ] pending（收件：`twmd-babel-nightly` 下一班，動得了）確認〈那卡西〉六語重翻成功，若仍敗改查 `localize_body` 是否漏掉 `/people/江蕙` 這類 percent-encode 與中文 slug 的反查
- [ ] pending（收件：babel 席位，動得了）`nemo` 上游 HTTP 400 持續中，恢復後查它的凍結會不會自己解除；超過一天未恢復就把它從 worker 列表換成其他免費模型
- [ ] pending（收件：維護班或哲宇）〈那卡西〉ja 譯文的覆蓋政策（OBSERVER-QUEUE #67）

## Beat 5 — 反芻

模型各自改寫網址，看起來像模型不聽話，其實是母稿用了一種在地化器不認得的寫法，規則只住在檢查端，產出端沒有人說過。拆 report 時先用「同一篇跨語言同一理由」那把尺，三分鐘就指向母稿。教訓候選已併入既有「閘門擋得住的規則要在產出端說出口」條，沒新增 LESSONS。

🧬

---

_v1.0 | 2026-12-21 00:40 +0800_
_session twmd-babel-nightly — 續命班，修〈那卡西〉母稿絕對網址_
_誕生原因：每日 00:30 翻譯夜班_
_核心洞察：同一篇跨語言敗在同一理由，先查母稿；站內連結寫相對路徑，在地化器才接得住_
