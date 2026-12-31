# 2026-12-31-205800-client-signals-on — 疑似自動化扣除打開 client_signals

> session client-signals-on — 網站工程，主管派工
> Session span: 20:58 → 21:03 +0800（1 commit）
> 資料來源：`date`、GA4 Data API 查詢

## 觸發

上午那班（[china-bot-filter](2026-12-31-142411-china-bot-filter.md)）已把第二支中國爬蟲併成指紋 B（ga4-fingerprint-v2），留下 `USE_CLIENT_SIGNALS` 開不開待決。這次決定照研究建議打開。

## 開之前先量條件

- `instrumentation-audit.py --live`：GA4 有 28 個自訂維度，程式、SSOT、GA4 三方對齊。
- `client_signals` 逐日分布：12-10〜12-12 全是 (not set)；12-13 起每天有值，(not set) 第一天 11.7%、12-15 起 1.5% 以下、近一週 0.0–0.4%。帶旗標的主要是 `screen_1280x1200`（每天 1,700〜5,900 次瀏覽，大多與指紋 A 重疊）與 `webdriver`（每天約 40〜200）。

## 扣除前後

儀表板窗口（28 天，12-03〜12-31），`fetch-ga4.py --days 28` 實跑：

| 口徑 | 瀏覽 | 活躍使用者 |
| --- | --- | --- |
| 原始 | 333,205 | 261,213 |
| 只扣兩支指紋 | 216,231 | 145,462 |
| 再扣 client_signals（現行） | 214,184 | 139,442 |

client_signals 只多扣約 2,000 次瀏覽、6,000 位使用者，兩支指紋已經抓掉大部分。近 7 天（12-24〜12-30）逐日平均扣除後每天約 8,000 次瀏覽、5,400 位使用者，原始約 13,900 次。

## 改了什麼

`suspected_automation.py` 的 `USE_CLIENT_SIGNALS` 改成 True，定義 id 自動變成 `ga4-fingerprint-v2+client-signals`；說明補打開日期與 12-13 以前只靠指紋的但書。測試改成斷言預設打開。

## Handoff 三態

繼承自 [2026-12-31-142411-china-bot-filter](2026-12-31-142411-china-bot-filter.md)：

- [x] ~~`USE_CLIENT_SIGNALS` 開不開~~（本檔打開）
- [ ] 指紋 B 要不要改成版號清單 145.0.7632〜154.0.8037（收件：網站工程主管，定口徑）
- [ ] 合併後第一班刷新確認定義 id 是 `ga4-fingerprint-v2+client-signals`（收件：twmd-data-refresh-am）

## Beat 5 — 反芻

開關的前提寫在程式的說明裡，打開前照著量一次就夠，量到的是這個維度已經天天有值。

🧬
