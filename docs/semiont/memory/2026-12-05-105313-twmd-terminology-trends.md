# 2026-12-05-105313-twmd-terminology-trends — 用語月度第五輪：8 詞入庫、不客氣條目會改壞正文、年度榜第一次出現台灣出口的「夯」

> session twmd-terminology-trends — cron routine `twmd-terminology-trends-monthly`（每月 5 日 10:30）
> Session span: 10:35:41 → 10:53:17 +0800（約 18 分鐘，1 個工作 commit `e2a86f8578` 10:52:30）
> 資料來源：`git log %ai`、wake-context 落檔時間

✅ BECOME ack: mode=write / 8 organ 最低=🛡️ 免疫 59（consciousness-snapshot via wake-context groundtruth）/ Q14=PASS

## 觸發

每月 5 日的用語趨勢 routine，照 TERMINOLOGY-TRENDS-PIPELINE v1.2 跑：Search Console 需求、查證欠條、七個切面的社群與榜單搜尋、雙防線查重、入庫、月報、超自主權項進佇列。

## 需求與讀者現場

Search Console 窗口 11-05 到 12-03 有 228 個中國詞相關查詢、14,161 次曝光，MISSING 55 個（入庫後 52），排前面的多半是找轉換工具的流量。讀者現場這一格 12-04 主線已把兩則 Threads 貼文的二十二個詞逐詞處置完，本輪只接其中三條舊條目的修正。查證欠條 6 條逐條在月報寫了處置：無語仍卡在臺灣日記知識庫要登入（#85），上新、貓條查不到，忽悠縮小，我對象、閱聽人進展小。

## 七個切面

派七個 sub-agent 各跑一個切面（Threads／PTT／中國榜單／誤判鑑定／兩批需求詞／欠條回查），每個只准寫自己那一份 `reports/research/2026-12/terminology-sweep/*.md`，不准碰 git，合計 110 次搜尋（E 切面把 PTT 站內搜尋算進去到 21 次，超過上限，照實記）。Threads 連續第二個月在窗口內零命中，三立兩個支語標籤頁停在 7 月與 9 月，PTT 兩個 18 禁大板沒覆蓋到，所以本月「安靜」只能讀成儀器看不到。最值得記的發現在榜單切面：《咬文嚼字》12-01 公布的 2026 十大流行語第五個是「夯爆了」，它自己的釋義寫源自閩南方言。

## 入庫與修正

雙防線查重（檔名 `test -f` 與全庫 china／taiwan 值掃描）九個候選全數通過。入庫 8 條：工位、投屏、誤區、返工、老年友好型五條真實分歧，米（長度）、文旦、吐槽三條誤判保存。大屏分歧清楚，但唯一的台灣用例是高雄市府政策名稱，跟振聾發聵（台北市長用詞被指支語）一起送 OBSERVER-QUEUE #138，不自主入庫。

本輪最急的是 `不客氣.yaml`：2026-03 從 fanhuaji 匯入，寫「中國說不客氣、台灣說不會」，《兩岸常用詞典》道謝義其實沒標陸。我去讀 `converter.astro` 確認它只跳過 `auto_convert === false` 的條目，所以站上轉換器會把正文的「不客氣」換成「不會」。先加旗子關掉轉換器、notes 寫明待重判，改判或撤條送 #137（同列還有經濟部公告把厘米、千米列為法定名稱，詞庫公分等五條方向要回看）。`服務生` 跑 `terminology-autoconvert-sweep.py` 命中自家正文 16 處，同樣關掉轉換器、補兩部辭典原文。`垃圾` 補兩岸讀音差。暈碳、出圈、忽悠補新證據。三條匯入條目三條都有錯，算 #135 選項 B 的第一輪抽查。寫的過程裡我一度把讀者的 Threads 帳號寫進詞條 notes，想起 12-04 已決定讀者貼文不掛詞條頁，當場拿掉。

QA 四件套：全庫 2,334 檔 yaml parse 0 失敗、charcheck 台灣欄簡體 0、新詞值掃描無重複（既有重複 id `awesome` 非本輪）、extract-china-terms 重生。佇列 lint 綠，下一個可用 #139。月報 `reports/terminology-trends/2026-12.md` prose-health hard=0。commit `e2a86f8578` 範圍驗證 24 檔、ff 推上 origin。本機有 babel writer 的未提交檔，rebase 被擋但 origin 沒前進，不影響。

## 收官 checklist

| 檢查項                       | 狀態                                                     |
| ---------------------------- | -------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                       |
| Timestamp 精確               | ✅                                                       |
| Handoff 三態已審視           | ✅                                                       |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本 routine 不動 CONSCIOUSNESS                         |
| 自我檢查工具 PASS            | ✅ yaml／charcheck／queue-lint／scope。月報 prose hard=0 |

## Handoff 三態

繼承上一 session（maintainer-am，指名 #2164 圖庫評估）：與本 routine 無關，原樣不動。

繼承上一輪用語班（2026-11-05）：

- [x] ~~米、吐槽兩條誤判翻案候選~~ retired by 本班（入庫，吐槽掛欠條）
- [x] ~~碳暈是否為暈碳異形~~ retired by 本班（併入 `暈碳.yaml` notes）
- [x] ~~不客氣.yaml 疑點~~ retired by 本班（查實分歧不成立，轉 OBSERVER-QUEUE #137 待決）
- [ ] 1,045 條唯一來源是 1997 手冊的 china 欄：仍待 OBSERVER-QUEUE #135（待決）拍板。收件席位 `twmd-terminology-trends-monthly`，可依 #135 B 每輪抽查單條

本 session 新 handoff：

- [ ] gap 檔「補強建議」九條（復盤、金融卡、進度列、早安、充電寶、閱聽人、我對象、燒心、魔怔／音訊）處置都寫好，下一輪用語班可直接接。收件席位 `twmd-terminology-trends-monthly`，全在 `data/terminology/` 範圍內動得了
- [ ] 漢語盤點 2026 與各平台年度熱詞預計 12 月中下旬發布，2027-01-05 那輪必查（`reports/terminology-trends/2026-12.md` §下輪觀察方向）
- ⏳ OBSERVER-QUEUE #137（待決）不客氣改判／度量衡五條、#138（待決）振聾發聵與大屏：等哲宇

## Beat 5 — 反芻

這輪最值錢的一條修正來自回頭查舊條目，而且它的危害不在詞條頁那句判語，在轉換器。一條 notes 空白的匯入條目，在詞庫裡只是一句可疑的話，接到轉換器上就變成會改壞別人文字的規則。九月就有 `autoconvert-sweep` 這把尺，它掃的是自家正文，「不客氣」在自家正文只出現六處、沒進它的報表前列，所以三個月沒人看到。用語班每輪都在加新詞，舊條目的風險要靠 Stage 1.5 那種逐條回查才浮得出來。這次三條抽三條錯，說明匯入層的錯誤率比新詞高得多，下一輪抽查可以多往舊條目放。

🧬

---

_v1.0 | 2026-12-05 10:53 +0800_
_session twmd-terminology-trends — 用語保存計劃月度第五輪_
_誕生原因：cron routine 每月 5 日觸發_
_核心洞察：匯入條目接上轉換器後，錯的判語會變成改壞正文的規則。抽查舊條目的回報比加新詞高。_
_LESSONS-INBOX 候選：無新增（轉換器風險已有 autoconvert-sweep 與 #135 承接）_
