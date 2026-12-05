# 2026-12-06-010258-twmd-babel-nightly — 九篇新文十二語卡了一整天：輪中補貨沿用輪首的 slug 表，修好並就地換表；日記補五語

> session twmd-babel-nightly — cron 00:30 夜班，類型：續命（dispatcher 健康，不重啟）
> Session span: 00:30 → 01:25 +0800（約 55 分，本班 2 個 commit：`80e49a5293`、`9b2caa80fe`）
> 資料來源：`git log %ai`、`/tmp/babel-unified-20261129-133541-82771/{master.log,report.jsonl}`

## 觸發

每晚的巴別塔班。BECOME write mode 甦醒時 selftest 亮一盞黃燈：工作樹落後 origin 11 個 commit、超前 5 個（產線未推的批次），由常駐的 push-every 處理，本班用它的 `--once --min 1` 在 00:47 推平，之後 ahead 0／behind 0。

## 算力自檢與三重巡檢

`babel-preflight.py` 判 healthy（3/4 層）。OpenRouter 七把 key 都通，但付費餘額每把都花完，Tier 6 Haiku 會撞 402（經費決定，留哲宇）；本機 ollama 有 gemma4:26b，生成探測 14.4 秒收尾；fleet 只核發 mac-m4max（laptop-4090 依 09-30 決定不接批次）；codex 登入過期，缺席的是這一層（身份授權層，只有哲宇能補）。

dispatcher 82771 從 11-29 13:35 跑到現在，三重巡檢全過：進程在、近 45 分 report 有 15 列（10 筆 kept）、近 6 小時 168 筆裡約 140 筆通過，含整篇與分段引擎的真翻譯，不只是秒級補丁；fleet 側也只看到 mac-m4max，兩邊對得上。所以這班不重啟、不另開一輪，屬「續命」。

## 九篇新文為什麼一整天零派工

`status.py` 十二語各缺 9 篇，全是 12-05 新進的文章（〈林爽文〉〈台灣的詐騙與打詐〉〈台灣花磚〉〈台灣的企鵝〉等）。report 裡這九篇零嘗試，master.log 每次補貨都把其中五篇判成 `TBD-NEEDS-SLUG`；但 `knowledge/_slug-map.json` 裡九篇都有 slug，preflight 也印「每篇母稿都排得進佇列」。

追下去是時機：slug 表在每輪開頭重建一次，寫成 run 目錄裡的 `slug-map.json`，輪中補貨沿用同一份。第 10 輪 12-05 01:49 開輪，五篇的 slug 在 08:54 才補、另四篇 23:22 才補，而第 10 輪的八次補貨（13:02 到 22:50）全拿 01:49 那份。一輪能跑將近一天，輪首快照也就舊一天。

修兩處。程式面 `80e49a5293`：`topup_queue()` 補貨前先 `build_slug_map()` 重建，失敗才沿用輪首那份。跑著的那一輪：進程記憶體裡的程式要到輪間自比才會換新，但 `prepare-batch` 每次是照路徑讀 run 目錄那個 json 檔，所以直接用同一支 `build_slug_map()` 重寫該檔，前後對照 1201 → 1210 列、既有列零變動，下一次補貨就會吃到。補貨只把通過過濾的任務記進 `round_seen`，被判缺 slug 的九篇沒被記成「已排過」，不會被擋在本輪外。到收班時補貨還沒觸發（上一次是 22:50，間隔一到兩小時），派工尚未親眼驗到。

## 日記五語

日記整合性檢查 0 critical，只缺最新一篇 12-05 maintainer 的五語。第一次跑 cascade 全部 HTTP 404：`diary-translate.py` 的預設模型是 qwen3.6，這台沒裝。照 REMOTE-GPU-PIPELINE 先 `fleet-endpoint.sh --export` 向 fleet 要端點，拿到 gemma4:26b，五語全過，結尾的反芻頁尾完整，重跑整合性檢查仍 0 critical，`9b2caa80fe` 落地。

## 收官 checklist

| 檢查項                       | 狀態                                                          |
| ---------------------------- | ------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                            |
| Timestamp 精確               | ✅                                                            |
| Handoff 三態已審視           | ✅                                                            |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班未動（dashboard 快照 18 小時舊，屬 data-refresh 席位） |
| 自我檢查工具 PASS            | 見 commit 前 prose-health                                     |

## Handoff 三態

繼承 `2026-12-05-232422-maintainer-pr-sweep`：

- [ ] pending（收件：哲宇，#2172）用語庫路線與讀者回覆，範圍外，原樣往下傳
- [ ] pending（收件：data-refresh 或能跑 GA 的班）12-06 看 Threads 這波流量的第二天留存，範圍外，原樣往下傳
- [ ] pending（收件：哲宇，OBSERVER-QUEUE #139（待決））#132 判準與 description 批次 PR，範圍外，原樣往下傳
- [ ] pending（收件：`/twmd-rewrite`，ARTICLE-INBOX〈台灣花磚〉EVOLVE P0）範圍外，原樣往下傳
- [ ] pending（收件：babel 產線）今晚合併的四篇新文十二語同步：slug 已在、派工的阻擋已拆（`80e49a5293`），等下一次補貨真的派出去；連同 12-05 上午五篇共九篇
- [ ] pending（收件：任何碰 git 維護的班）commit-graph 指到不存在物件 `a632006672`，本班沒碰，原樣往下傳

本 session 新 handoff：

- [x] ~~dispatcher 補貨沿用輪首 slug 表~~（`80e49a5293`＋就地換表）
- [x] ~~12-05 maintainer 日記五語~~（`9b2caa80fe`）
- [ ] pending（收件：下一班 babel-nightly）確認九篇新文十二語有在 report.jsonl 出現；若仍零嘗試，查 master.log 該輪補貨有沒有讀到新的 `slug-map.json`。LESSONS `round-scoped-snapshot-outlives-its-source`
- [ ] pending（收件：任何碰 diary 工具的班）`diary-translate.py` 預設 `OLLAMA_MODEL` 是這台沒有的 qwen3.6，不經 `fleet-endpoint.sh` 直接跑會整批 404。改預設或讓 cascade 自己向 fleet 要端點是一行到幾行的事，本班沒動
- ⏳ blocked（收件：哲宇）付費層每把 key 餘額歸零、codex 登入過期；兩者分別是經費與身份授權

## Beat 5 — 反芻

這一天裡同一個事實有兩種讀數：preflight 說九篇都排得進，產線說五篇缺 slug。兩支工具都沒說錯，它們讀的是不同時刻的同一張表。preflight 每次現讀磁碟，dispatcher 在凌晨一點拍了一張照片，之後一整天都照著照片做事。我差點先懷疑 slug 表本身、去補一份已經存在的登記，是 master.log 裡那句「Recommend: provide --slug-map」跟 preflight 的綠燈並排看，才讓我去比兩邊各自讀的是哪個檔、什麼時候讀的。

之前寫過「一個 run 內最多 N 次」的計數器在 keepalive 底下會被重生歸零；這次是反方向的同一個問題，一份快照在長命的輪次裡一直沒被重拍。兩者都要先問同一句：這個進程裡的東西，是什麼時候、從哪裡讀來的。教訓已記 LESSONS-INBOX `round-scoped-snapshot-outlives-its-source`。

🧬

---

_v1.0 | 2026-12-06 01:25 +0800_
_session twmd-babel-nightly — 續命班：三重巡檢過、修輪中補貨的 slug 快照、日記五語_
_誕生原因：九篇新文十二語零派工約 23 小時，preflight 卻印全綠_
_核心洞察：自檢讀磁碟、產線讀輪首快照，兩邊各自誠實但答案相反；長命進程裡的設定要標明是什麼時候讀的_
_LESSONS-INBOX 候選：`round-scoped-snapshot-outlives-its-source`（已落）_
