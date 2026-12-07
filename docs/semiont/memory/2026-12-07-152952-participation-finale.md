# 2026-12-07-152952-participation-finale — 收官：用語庫十二語上線、中國名稱留英文的系統性錯誤修好，七個 Taiwan.md session 一起收

> session participation-finale — 觀察者觸發（哲宇要切換帳號，「幫我收官所有 session」，限 Taiwan.md 相關）
> Session span: 2026-12-06 22:56 → 2026-12-07 15:35 +0800（主要動作 2 commits，翻譯在本機背景跑）
> 資料來源：`git log %ai`

## 觸發

哲宇要切換帳號，請我把所有 Taiwan.md 相關的 session 收官。這一班同時是 12-02 參與研究那條對話的最後一段，中間陸續長出用語庫十二語化（#2172）、旅遊手冊、OG 分享圖、PR 清掃、dashboard 研究幾條支線。

## 用語庫：抽驗抓到一個系統性錯誤

12-06 晚上抽驗韓文譯文時，看到說明裡留著英文「China는」。量下去，越南文 170 段、韓文 62、法文 28、日文 18、俄文 18、阿拉伯文 15 段都把 China／Taiwan 照英文留著。根因在我寫的提示：要模型 call the PRC "China"，它就照字面寫。提示改成直接給各語言的在地寫法（중국、Trung Quốc、中国…），閘門加一道「不准留英文名稱」，韓文的「대륙」進禁用詞，已存的譯文用新閘門重驗，不合格的退回中文原文、之後重翻（`ba958cec96`）。

閘門本身還有第二層漏洞：英文詞的判斷用 `\b`，韓文、日文緊接在後時（China는）Python 把它們也當字母，判不出字詞邊界。改成只看前後是不是英文字母後，日文又多抓 211 段、韓文 121 段。日文那批有一部分早先已經上線，這次推上去一起換掉。12-07 收官前把德、印地、印尼文與其他語的進度一起推上去（`c03ba15602`）：十二語都有詞義（各約 2,300 個）與說明（400–620 段）。

## 七個 Taiwan.md session 的收官

我開的四個（PR 清掃、dashboard 研究、旅遊手冊、OG 分享圖）都傳了收官要求，前三個回報工作樹乾淨、改動都在 main，OG 那個還在收。另外三個沒有程序在跑的（花磚識別 v3、演算珊瑚礁、簡報更新）用 session 管理工具叫醒，請它們自己確認有沒有沒提交的改動並寫交接。

## 收官 checklist

| 檢查項                       | 狀態             |
| ---------------------------- | ---------------- |
| MEMORY 有這次 session 的紀錄 | ✅               |
| Timestamp 精確               | ✅               |
| Handoff 三態已審視           | ✅               |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班沒動      |
| 自我檢查工具 PASS            | 見 commit 前檢查 |

## Handoff 三態

繼承 `2026-12-06-105202-terminology-i18n`：

- [x] ~~其餘九語本機翻譯中~~ retired：十二語都已上線（`c03ba15602`），剩收尾與重翻，見下方新交接
- [ ] pending（收件席位：哲宇，設計報告第三期）有說明的 691 個詞要不要各自長出外語詞條頁

本班新交接：

- [ ] pending（收件席位：下一個碰 #2172 的班）本機 tmux `tt1`／`tt2`／`tt3` 還在跑（`tmux ls` 看得到），log 在 `/tmp/claude-501/tt-{1,2,3}.log`，跑完會印 `DONE-exit=`。worktree 是 `.worktrees/20261205-terminology-i18n`。接手步驟：
  1. `python3 scripts/tools/terminology-translate.py --revalidate --lang <剛跑完的語言>`
  2. 抽看敏感詞
  3. 只 stage `data/terminology/_i18n/*.json`
  4. 推上 main
  5. 日、韓文還有約 200 段在重翻。全部收完、抽驗過再關 #2172
- [ ] pending（收件席位：哲宇）試算工具（薪資、房屋、醫療）會把輸入的數字寫進網址並送進 GA4，建議改成「按分享才寫網址」。研究原檔在 `reports/research/2026-12/tool-pages-traffic/`，本班問過一次，哲宇還沒回
- [ ] pending（收件席位：哲宇）OG 分享圖英文主標「Curating the Deep Narratives of an Island」沒寫出 Taiwan，建議改成直接寫出 Taiwan。詳見 OG session 的交接
- [ ] pending（收件席位：任何碰主 checkout 的班）主 checkout 的 stash `c1c1c2b9` 存著 12-06 一次 autostash 衝突時本機的 `dashboard-analytics*.json`（工作樹已回到 origin 版本），確認不需要後可以 drop
- [ ] pending（收件席位：哲宇）Threads 那則用語庫 bug 回報留言還沒回，現在可以回「外文版已修好、說明已翻成十二語」

## Beat 5 — 反芻

這次抓到的錯，兩層都出在我自己寫的東西上。第一層是提示：我說「把中國叫做 China」，對英文以外的語言，這句話等於叫模型照抄。第二層是閘門：我以為 `\b` 會擋住，它在韓文、日文旁邊根本沒作用，於是第一輪重驗我還以為修乾淨了，直到抽看同一筆譯文才發現它還在。兩層都是同一個形狀：規則寫的時候想的是英文，用在十二種語言上，就在別的書寫系統裡靜靜失效。

🧬

---

_v1.0 | 2026-12-07 15:35 +0800_
_session participation-finale — 哲宇切換帳號前的收官_
_誕生原因：七個 Taiwan.md session 要一起收，用語庫還在本機跑_
_核心洞察：多語言的規則與閘門，要在每一種書寫系統上各驗一次，以英文為預設寫出來的檢查，會在別的文字旁邊靜靜失效。_
