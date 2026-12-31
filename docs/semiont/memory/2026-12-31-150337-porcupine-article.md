# 2026-12-31-150337-porcupine-article — 〈豪豬法案與美台軍售〉研究與初稿，交機數字查到 12 月 21 日

> 寫稿席位紀錄。
> Session span: 14:31:38 → 15:03:31 +0800（本段對話紀錄起點到文章 commit，前段研究在對話壓縮前已做，1 commit 加本檔）
> 資料來源：`git log %ai`、對話紀錄時間戳

## 觸發

要一篇涵蓋《豪豬法案》、美台軍售歷史與美國對台策略的綜合長文，到初稿和 Stage 3 驗為止。站上沒有同題文章，走新文章流程。

## 寫了什麼

文章在 `knowledge/Society/豪豬法案與美台軍售.md`，研究報告在 `reports/research/2026-12/豪豬法案與美台軍售.md`，commit `43ff3add34`。分類放 Society／國際關係，沒有放 Politics：Politics 的正典子分類只有選舉制度那一組，沒有外交或國防，Society 有「國際關係」，國防韌性系列也都在 /society/。理由寫在研究報告 §1。

主軸是「國會把對台承諾一部一部寫進法律，總統握著放行的時機」。開場用 1982 年 7 月 14 日李潔明把六項保證交給蔣經國，舒茲要求公開版本「與雷根總統無關聯」，再跳到 12 月 30 日川普一次簽 103 項法案。立法進度每一步都附 congress.gov 頁面，網頁對程式回 403，進度改從國會 API 逐筆讀，成法文本從 congress.gov 的 ENR 直連取得。積壓金額照台灣安全觀察網站 11 月口徑 301.6 億美元，跟〈台灣國防與軍事現代化〉一致，口徑寫在正文。

研究裡最要緊的一個修正是第三方轉移。中央社英文版和 Taipei Times 都寫成「第三國轉移美製武器給台灣不需總統同意」，回美國法典第 22 篇第 2753 條讀原文，免總統同意只限外國武器裡內含的美製零組件，而且不能是重要軍事裝備、不能是要通知國會的品項，30 天內還要通知美國政府。正文照法條寫，研究報告 §5 列成不可寫。

Stage 3 回原文核對時又抓到三處引語掛錯源：貝拉那句在 Taipei Times 只是轉述，改成不加引號，里基茨兩句分屬 Taipei Times（X 貼文）與 Focus Taiwan，鄭麗文的「空白授權」在中央社查不到原話，改用公視 807508 三讀當天的逐字引語，同篇也有黃國昌和陳冠廷的原話。另外刪了「2025 年 12 月國家安全戰略點名台灣」，Focus Taiwan 分析沒有這句，只剩一篇社論轉述。

找圖時在維基共享資源看到 12 月 21 日第三批 F-16 抵台的照片，追到軍聞社原文：10 月 2 日以來累計 11 架，不是 TSM 11 月報告的 5 架。正文和圖說都改成 12 月 21 日的數字。

## 兩把尺

第一把，`article-health.py` 全部 plugin：

```
$ python3 scripts/tools/article-health.py knowledge/Society/豪豬法案與美台軍售.md
      warn L1: 媒體偏少 (band 下緣 R3-FLOOR): 7 visual / 6968 CJK = 1.00/1k < 1.2/1k 下限 (2026-07-12 band 上修 1.2–2.0，帶內範本 陳建年 1.48；舊範本 設研院 0.91 / 黃魚鴞 0.82 在新基準屬偏少)。
      warn : 沒量到 commit 時格式化器會怎麼改這份檔：prettier 行程沒有回應（node_modules 裡沒有 prettier？）
Summary: hard=0  warn=2  info=29  passed=False (fail_on=warn)

$ python3 scripts/tools/article-health.py knowledge/Society/豪豬法案與美台軍售.md --profile=rewrite-stage-3-5
Summary: hard=0  warn=0  info=1  passed=True (fail_on=hard)

$ python3 scripts/tools/article-health.py knowledge/Society/豪豬法案與美台軍售.md --profile=rewrite-stage-4
Summary: hard=0  warn=1  info=5  passed=True (fail_on=hard)
```

這次全套 44 個 plugin 的 hard 都是 0，剩下的兩個 warn，一個是媒體密度 1.00/1k，低於 1.2 的帶下緣（已有 3 張圖加 3 個模組，再補要找新圖），另一個是 prettier 在這個工作樹沒有 node_modules，量不到。prose-health 分數 1（≤ 3 過），英文式短句開場與全形分號都改掉了。seo-meta：title 27 字、description 148 字。word-count 6,968 中文字。

第二把，近幾篇國防韌性文章的 memory 用的開場可讀性尺：

```
$ python3 scripts/tools/opening-readability.py knowledge/Society/豪豬法案與美台軍售.md
檔案                               字    數字/百字    句長    最長句    口徑詞  判定
豪豬法案與美台軍售                      396      3.0    33     48      0  ✅
```

研究報告的閘門：

```
$ python3 scripts/tools/research-report-health.py reports/research/2026-12/豪豬法案與美台軍售.md --tier=depth
   Summary: hard_fail=0 warn=0  → PASS
```

（distinct 來源 56 以上、英文 7、一手 21、§8 原始紀錄有效密度 219 行。）

## 收官 checklist

| 檢查項                       | 狀態                                                |
| ---------------------------- | --------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                  |
| Timestamp 精確               | ✅（起點取對話紀錄，壓縮前那段的起點不可考）        |
| Handoff 三態已審視           | ✅                                                  |
| CONSCIOUSNESS 反映最新狀態   | ❌ 寫稿席位不動認知層                               |
| 自我檢查工具 PASS            | ⚠️ article-health 剩兩個 warn（媒體密度、prettier） |

## Handoff 三態

本 session 新 handoff：

- [x] ~~研究報告、初稿、Stage 3 事實鐵三角與 story atom 核對、兩把尺~~
- [ ] ⏳ 編輯室 2.0-R／2.5-R 乾淨脈絡審稿沒有開，寫稿席位不派子代理（收件席位：審稿席位，動得了這兩個檔）
- [ ] ⏳ 〈台灣國防與軍事現代化〉第 128 行還寫「到11月累計交了5架」，軍聞社 12 月 21 日報導已累計 11 架（收件席位：修稿席位）
- [ ] ⏳ 國防韌性總頁站內延伸加入本文、四篇相關文章反向延伸閱讀（收件席位：總頁席位，本次不碰總頁程式）
- [ ] ⏳ 公法編號公布後補腳註，國務卿 90 天評估（約 2027-03-30）與 180 天簡報（約 2027-06-28），140 億美元軍售包是否正式通知國會，北京對簽署的專門表態（研究報告 §9）
- [ ] ⏳ 英文與其他語言譯文（收件席位：翻譯流程）

## Beat 5 — 反芻

這篇最常出錯的地方，是外電把法條寫寬了一號。台灣的英文通訊社和英文報同一天寫「不需總統同意」，兩家互相印證，看起來像高信度，其實是同一個源頭。回法典讀原文那一步，比多找一家媒體有用。

查交機數字時是圖片帶我找到新聞的。維基共享資源的檔案頁有拍攝日期和原始出處，比搜尋引擎早一步給出 12 月 21 日那批。寫到「到幾月累計幾架」這種會跑的數字，先看看官方圖庫最近一張照片是哪天。

🧬

---

_v1.0 | 2026-12-31 15:05 +0800_
_session porcupine-article — 寫稿席位，新文章研究＋初稿_
_誕生原因：〈豪豬法案與美台軍售〉研究、初稿、Stage 3 與兩把尺_
_核心洞察：兩家媒體同說一件事，可能只是同一個源頭，會跑的數字要看最新的官方照片日期。_
