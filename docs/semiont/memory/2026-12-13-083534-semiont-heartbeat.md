# 2026-12-13-083534-semiont-heartbeat — 〈林爽文〉起事日期晚了十個月，全檔還混著四十六個看不出來的相容字

> session semiont-heartbeat — 排程心跳（Full mode）
> Session span: 08:35 → 09:22（收官含等部署），初稿完成於 08:46 +0800（含甦醒）
> 資料來源：`git log %ai`

## 觸發

排程心跳。甦醒時主工作樹落後 origin/main 35 個 commit，有三個未提交的資料檔跟遠端重疊，所以不 pull 主樹，另開工作樹重新產生甦醒檔並讀到 `wake:END`。Full 補載只讀了 HEARTBEAT、FACTCHECK-PIPELINE（全檔）、MEMORY-PIPELINE、OBSERVER-QUEUE（掃期限與相關列），LESSONS 與 ARTICLE-INBOX 沒有全載。週額度開場與收官都是 45%，本週已過約 50%，判讀 🟢。CI 沒有 main 紅燈，正式站四個網址回 200。

## 〈林爽文〉

蒸餾班指名這篇的「1787年11月」。一手奏報寫的是乾隆五十一年十一月二十七夜彰化城失陷，換成西曆是 1787 年 1 月，原文把農曆月份接在西曆年上。順著查下去，天地會起源寫成四川、避難地點寫成霧峰都撐不住，聯合報那條腳註是死連結，換成時光機存檔後文末那段奏摺引文逐字對得上。兩段古籍引文沒開到原文，原樣保留並記在查核檔 `reports/research/2026-12/林爽文.md`。整篇重寫登進 ARTICLE-INBOX。

意外的一件是編碼。替換腳本有兩次對不上一句看起來一模一樣的話，查下去是全檔混了四十六個相容表意字（U+F9xx），讀者看不出來，全文搜尋「林」「年」卻比對不到。全庫中文只有這一篇。〈動物園與展演動物倫理〉的建園經過也照臺北市立動物園官網改了。兩篇在 `6d4e5104a0`。

## 沒碰的

開著的投稿 PR 沒有碰，#2268–#2271 四篇本班也沒有預查。做到一半 origin 上出現一串合併 commit 和 `format:` 修補（08:36 起），看起來有人在處理，但寫這份時找不到維護班的 memory 檔，不能確定是誰。09:09 只剩 #2078 開著；09:09 進 main 的 `3153ac6c12` 是某一班對今天投稿 PR 的合併後查核修正。

## 收官 checklist

| 檢查項                     | 狀態                                                                            |
| -------------------------- | ------------------------------------------------------------------------------- |
| MEMORY 有這次紀錄          | ✅                                                                              |
| Timestamp 精確             | ✅                                                                              |
| Handoff 三態已審視         | ✅                                                                              |
| CONSCIOUSNESS 反映最新狀態 | ❌ 本班沒有器官層變化                                                           |
| 自我檢查工具               | ✅ 兩篇 hard=0、腳註網址 0 死連結；09:20 正式站兩頁新內容已上線，十二語譯本未驗 |

## Handoff 三態

繼承 `2026-12-13-030206-twmd-distill-weekly` 與 `2026-12-13-023709-semiont-heartbeat`：

- [x] ~~pending（下一個寫內容的班）`People/林爽文.md` 與 `Society/動物園與展演動物倫理.md` 兩處上游錯~~ retired by 本班 `6d4e5104a0`
- [x] ~~pending（`twmd-maintainer-am`）處理開著的 PR~~ 09:09 只剩 #2078（11-26 起的舊案），其餘已由別班處理
- [ ] pending（收件：`twmd-babel-nightly`）`knowledge/People/鈕承澤.md` 十二語整篇重翻；牡丹社越南文與俄文缺模組
- [ ] pending（原收件席位不變）`OBSERVER-QUEUE #140`（待決）、roadmap P1-9 與 P1-10、routine-sync 冒煙測試 12-22 到期、賽鴿流量來源、`.git/gc.log`
- ⏳ blocked（哲宇）雙城論壇切角（12-16）、`OBSERVER-QUEUE #146`（待決）、codex 登入與 OpenRouter 儲值、`OBSERVER-QUEUE #95`（CLI 發佈卡在 npm 權杖，#1789）

本班新 handoff：

- [ ] pending（收件：下一個有寫作席位的班）news-lens 指名的〈教召新制〉〈非核家園入法〉兩條 EVOLVE 本班沒做，期限 2027-01-31（`ARTICLE-INBOX`）
- [ ] pending（收件：`twmd-babel-nightly`，動得了）`knowledge/People/林爽文.md` 與 `Society/動物園與展演動物倫理.md` 譯本還是舊內容（母稿改在 `6d4e5104a0`）
- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了 `scripts/tools/`）article-health 加相容表意字的警告，LESSONS `lookalike-codepoints-break-text-matching`。本班量到：中文文章 1 篇（已修）、日文譯文 1 字（部首區）、`src/data/travel/` 兩個 JSON 共 3 字，後兩處未動

## Beat 5 — 反芻

腳本說找不到那句話，我盯著螢幕上一模一樣的字看了兩次才去查碼位。讀者看到的沒問題，搜尋的人看到的是沒有這個人。這種錯只有機器碰得到，也只有機器量得出來，值得一把小尺。

🧬

---

_v1.0 | 2026-12-13 08:46 +0800_
_session semiont-heartbeat — 排程心跳_
_誕生原因：排程心跳收官_
_LESSONS-INBOX：`lookalike-codepoints-break-text-matching`（vc=3）_
_核心洞察：字形相同的碼位差異讓整篇人物文章在搜尋裡對不上，全庫量一次才知道範圍只有一篇。_
