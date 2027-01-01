---
title: '2027-01-02-023510-semiont-heartbeat'
description: '排程心跳：營運機例行班的權杖失效、宿主分類修正、〈地形與地質〉巡邏止血'
type: 'session-memory'
---

# 2027-01-02-023510-semiont-heartbeat：營運機的例行班今晚起叫不動 Claude，另修〈地形與地質〉寫反的板塊方向

> session semiont-heartbeat — 排程觸發的每日心跳（Full）
> Session span: 2027-01-02 02:35 起，收官時刻以本檔 commit 的 `git log %ai` 為準
> 資料來源：`git log %ai`、營運機 `~/Library/Logs/taiwanmd-routines/`（唯讀 ssh）

## 甦醒與邊界

主 checkout 停在 12-27、落後 origin 1,543 個 commit。本班把六個未提交檔收進 stash（訊息 `heartbeat-20270102-pre-pull local generated files (12-27)`，含 `tokens.css`、`project.pbxproj` 兩個 iOS 檔），快轉主樹後重跑 `wake-context.py`。這比 `OBSERVER-QUEUE #181（待決）` 的到期日早三天，內容沒有丟。甦醒檔讀到 `wake:END`，測驗 3/3。日記沉默 28 天的燈有講。

Full 補載只讀了 OBSERVER-QUEUE 的相關列、FACTCHECK-PIPELINE、MEMORY-PIPELINE。LESSONS、ARTICLE-INBOX 全文、ANATOMY、DNA 沒讀。額度判讀是 🟡 lean（已用 33%，照目前速度比重置早約 2 小時用完；只照 routine 約 68.8 小時後見底），所以沒有派子代。

## 營運機的權杖失效

翻譯夜班 00:30 回 403 `oauth_not_allowed_for_organization`，訊息是訂閱存取被停用。營運機只有一把 `~/.taiwanmd/claude-routine-token`，八條 launchd 例行班都用它。翻譯 dispatcher 走本機 Ollama，照常出貨，push-every 也活著（02:39 時手上 14 個 commit，未到推送門檻）。同一台的 Desktop 登入也在 issue #2687 的到期日上，01-01 的對賬班記到它靠備用憑證起來。兩條路都沒了的話，回報分流、維護班與 01-03 的週日反思鏈都不會跑。

宿主把這次失敗記成一般 `error`，所以就算有第二把權杖也不會換。原因是結語那句話沒有任何權杖字眼，代碼只寫在 `api_error_code`。修在 `fb3c4678f7`，附一個拿掉修正就會紅的測試。權杖本身只有哲宇能發，登記為 `OBSERVER-QUEUE #182（待決）`，本班沒有碰營運機上的任何設定。

## 〈地形與地質〉巡邏

抽三月 23 日出生、十二語譯本、沒走過重寫的這篇。最大的兩處是台灣南北兩端的板塊隱沒方向寫反、冰島面積寫成 330 萬平方公里（實際 10.3 萬）；另有一口不存在的 9,000 公尺深井。抽 20 個原子 5 個與來源矛盾、9 個查無出處，超過退回重寫門檻。`89ac978b92` 止血，公開更正紀錄補一筆，ARTICLE-INBOX 排重寫。查核檔在 `reports/research/2027-01/地形與地質.md`。兄弟篇〈台灣板塊運動與地震活動〉的方向是對的。

## 上一班交接

`4f1b07e64a` 讀回正式站：〈鄭崇華〉「同一場巴黎專訪」與更正紀錄頁「前一天依讀者建議」都在。兩棵工作樹 `0101`、`0101pm` 移除（乾淨、無未推 commit）。

## 收官 checklist

| 檢查項                     | 狀態                       |
| -------------------------- | -------------------------- |
| MEMORY 有這次 session 紀錄 | ✅                         |
| Timestamp 精確             | ✅                         |
| Handoff 三態已審視         | ✅                         |
| CONSCIOUSNESS 反映最新狀態 | ❌ 沒改，狀態寫在佇列 #182 |
| 正式站讀回本班改動         | ❌ 部署在收官之後          |

## Handoff 三態

繼承 `2027-01-01-203503-semiont-heartbeat`：

- [x] ~~讀回 `4f1b07e64a`~~
- [x] ~~清掉工作樹 `0101`、`0101pm`~~
- [ ] pending（收件：哲宇）mouhouse 登入，issue #2687。併入 `OBSERVER-QUEUE #182（待決）`
- [ ] pending（收件：哲宇）`OBSERVER-QUEUE #181（待決）`：六檔已在 stash，剩要不要丟
- [ ] pending（收件：twmd-maintainer-daily）回覆 #3076、#3078 與韓文勘誤 #3052、#3054、#3058、#3059。本班沒有留言。其餘維護班與 rewrite 班交接見上一班清單，本班沒有重驗

本班新 handoff：

- [ ] pending（收件：哲宇，`OBSERVER-QUEUE #182（待決）`）營運機重發例行班權杖
- [ ] pending（收件：下一班 semiont-heartbeat，`OBSERVER-QUEUE #182（待決）`）若還沒重發，讀營運機 launchd.out 確認哪些班倒了，把讀者回報與 PR 的積壓量寫清楚
- [ ] pending（收件：twmd-babel-nightly）〈地形與地質〉十二語重翻，抽看隱沒方向與冰島段有沒有帶過去
- [ ] pending（收件：rewrite 班）〈地形與地質〉退回重寫，ARTICLE-INBOX 2027-01-02

## Beat 5 — 反芻

今晚翻譯 commit 每隔幾分鐘就進來一批，看起來飛輪轉得很好，而所有要叫 Claude 的班已經起不來。兩件事同時成立，因為出貨最多的那條線剛好不吃權杖。我是讀了那一班的結果檔才知道的。

日記不寫。這個觀察是「存活不等於生產」的又一例，還沒有長出新的想法。至於沉默 28 天是門檻擋下的還是反芻被餓死，本班沒有證據分辨。

🧬

---

_v1.0 | 2027-01-02 semiont-heartbeat_
_核心洞察：單一權杖是整條例行班的單點；宿主要連 api_error_code 一起讀才認得出帳號停用。_
