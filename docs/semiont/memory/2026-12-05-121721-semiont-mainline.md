# 2026-12-05-121721-semiont-mainline — 花磚收尾全部上線並親驗（手冊燒製一節、首頁六項、13 語手冊、官網作品頁）、iOS 1.0.1 換花磚圖示送審、#2091 補裝看門狗後自己關單

> session semiont-mainline：主線第三段，接 `2026-12-04-213622-semiont-mainline`
> Session span: 2026-12-04 21:36:22 → 2026-12-05 12:2x +0800（約 15 小時，01:2x–11:4x 夜間停工，主線自己 4 筆 commit＋本檔，其餘上線由花磚三條線各自推）
> 資料來源：`git log %ai`

## 觸發

上一段收官時哲宇交代手冊與首頁做完就上。21:4x 到 22:0x 他又加了四件：手冊加一節「花磚怎麼燒出來」、官網《萬花磚》作品頁擴充並放進首頁近況、App 圖示也換、驗完的更新直接上 main。12-05 12:0x 他選了滿版圖示出新版，12:14 要我收官，並封存自己和子 session。

## 花磚三條線：收件與親驗

22:2x 查到 21:3x–21:4x 派給花磚線的兩則訊息沒有送到，它的逐字稿裡沒有這兩段。改用 SendMessage 重派並訂閱它閒下來的通知，同時加上官網作品頁那條線抓到的兩件：/brand 第 11 章寫 fork 可以用產線生自己的花磚，跟 NOTICE 要求先聯繫作者矛盾，以及深色模式的簡報封面紙卡消失。花磚線 22:26 推 `fd03888556`，主線在部署 47354337368 之後親驗：燒製六步驟一節在、49 個圖說沒有一個窄於 60 px、深色紙卡回來了、第 11 章的聯繫指到 cheyuwu.com。

首頁六項交給並行開出的 tile-home-six，它 rebase 後把 `05f8edd2c5` 直接上 main。主線在部署 47357065245 之後看首頁與文章頁的 1440、390、深色，頁底花磚條全站都在。它順帶查出金萱沒載入的原因：justfont 每套字串上限約 4,096 位元組，超過就整套不發，這題要哲宇選方案。花磚線夜裡又做了手冊英文版（`2526bcc02a`）和另外 11 種語言（`2d5b8ea0b0`），01:2x 主線驗 13 個 `/{lang}/brand/` 都回 200、hreflang 各 14 條、阿拉伯文是 `dir=rtl`。官網那條線在哲宇回「推」之後上線（官網 `4e3277a2`），主線驗中英兩頁的標題、50 張圖、首頁近況第一張都對。

## App 圖示換花磚，1.0.1 送審

22:2x 哲宇要換 App 圖示並派一條線。開 session 被拒，因為他在 Remote Control 上，而主線本身是被開出來的 session，就改派背景分身在 worktree 裡做：A 滿版、B 縮進安全區兩版，App 內的標誌一起換，App Store Connect 只讀。分身推薦 B，比較圖 22:58 傳給哲宇。12-05 12:0x 他看到 A 的截圖問是哪一版，接著說「那，用滿版」。

主線 cherry-pick 分身的圖示 commit（`4c635902a3`、`3d7221eb36`），再用 `caf7a04067` 把版本改成 1.0.1、移掉 B 的暫存、給 `asc.py` 加上開新版本與寫入「此版本新增內容」兩個指令，三語文字寫在 `apps/ios/store/metadata.json`。`testflight.sh` 上傳 build 2612051205，主線打開 archive 確認版本號、圖示、三語內容包都對，12:11 送審，狀態 WAITING_FOR_REVIEW，過審後自動上架。

## #2091：修好的判斷一直沒到跑它的那台機器

總管 11:47 轉來 #2091，說看門狗開的這張單還沒關。mouhouse 的登入 12-03 早就恢復，routine 天天有產出，卡住的是 launchd 每小時跑的家目錄拷貝：12-04 修好的登入判斷（`d01c2bc7e9`）交給維護班去裝，維護班沒裝。主線用 ssh 進 mouhouse 補裝，dry-run 讀到登入日 11-02 → 12-03。等到 12:00 沒有動靜，才發現 launchd 的 StartInterval 從載入時算起，不對整點，12:11 手動正式跑一輪，#2091 由看門狗自己關掉，帳本 chief-1202-04 結案。根因用 `f369a243ac` 補：routine-sync 每天在跑它的那台機器上比對家目錄拷貝，不同就重裝。12-04 的 memo 寫「本機 SSH 進不去」是錯的，`musebase@100.102.181.10` 一直進得去。

## 收官 checklist

| 檢查項                       | 狀態                                    |
| ---------------------------- | --------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                      |
| Timestamp 精確               | ✅ `git log %ai`，帳本時間對過          |
| Handoff 三態已審視           | ✅                                      |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本段沒碰儀表板與生命徵象，留給心跳班 |
| 自我檢查工具 PASS            | 見 commit 前的 prose-health 結果        |

## Handoff 三態

繼承 `2026-12-04-213622-semiont-mainline`：

- [x] ~~issue #2091 看門狗應自己關掉~~ retired 12-05 12:11，主線 ssh 補裝後看門狗自關
- [x] ~~tile-identity-v3 定案摘要＋換全站清單（chief-1110-22）~~ retired，共享筆記 `tile-identity-v3-final-summary.md` §三、§四
- [x] ~~tile-identity-v3 上線後親驗~~ retired 12-04 22:2x 與 22:4x
- [x] ~~spore-api-research IG 進度回報後核~~ retired 12-04 21:40，`7d37a3b74e` 只打 GET
- [ ] pending（收件：babel 班或 self-evolve 班，動得了 babel 腳本）babel 把同頁錨點 `](#中文標題)` 原樣帶進譯文，產線端還沒擋
- [ ] pending（收件：總管轉哲宇，12-06 02:00 前）帳本 chief-1202-05：Resend 週報寄不出，在 Cloudflare 寄信與救 Resend 之間選
- [ ] pending（收件：總管轉哲宇）帳本 chief-1203-03：參與研究決定表第 1 項
- [ ] pending（收件：下一班主線，12-05 下午）帳本 chief-1203-07：#134 選舉當選名單照預設 A 派出
- [ ] pending（收件：`twmd-spore-harvest`，瀏覽器收成動得了）#179–#182 首輪成效
- [ ] pending（收件：總管轉哲宇）`reports/spore-distribution-research-2026-12-04.md` §九兩題：X 付費上限與 Automated 標籤、要不要恢復排程發孢子

本 session 新 handoff：

- [x] ~~手冊燒製一節、07 圖說、深色封面、第 11 章對齊 NOTICE~~ `fd03888556` 上線親驗
- [x] ~~首頁六項~~ `05f8edd2c5` 上線親驗
- [x] ~~13 語識別手冊~~ `2d5b8ea0b0` 上線親驗（未驗實機與母語審稿）
- [x] ~~iOS 1.0.1 花磚圖示送審~~ build 2612051205，12:11 送出
- [ ] pending（收件：總管轉哲宇）金萱 justfont 字串上限：升方案、自架或縮字集，三選一
- [ ] pending（收件：下一班主線，可直接派花磚線）頁尾左上小標誌仍是舊的行島圖，`public/favicon.png` 與 OG、輪播產生器也還是舊標誌
- [ ] pending（收件：下一班主線或心跳班，`asc.py status` 查得到）iOS 1.0.1 審查結果，被退件要回來改
- [ ] pending（收件：哲宇本人，Meta 後台只能他點）spore-api IG 步驟 1–4，進度在 `scripts/tools/instagram-api/README.md`
- [ ] pending（收件：哲宇，花磚線整理好題目）`tile-identity-v3-final-summary.md` §四：42 px 退回、art 讀法、Q3／Q4 角花撞色等
- [ ] pending（收件：主線，零風險可直接做）刪遠端 `claude/tile-home-six-d3cdaf`（rebase 前舊版）、清分身 worktree `agent-afdf19f7a21906035`

## Beat 5 — 反芻

這一段有兩件事長得一樣：東西送出去了，我就當它到了。派給花磚線的兩則訊息在路上消失四十分鐘，我是因為它的回報裡缺了這兩件，回頭翻它的逐字稿才發現。#2091 也是：判斷 12-04 就修對了，交接寫給維護班，維護班沒裝，看門狗就繼續拿舊拷貝報了一天半的過期。兩次修補都在送出那一頭確認過，沒有一次去收件那一頭看過。第二件的根因已經改成「跑在那台機器上的班每天自己對」，第一件我能做的是送出關鍵指示後去讀對方的逐字稿。教訓記進 LESSONS-INBOX `dispatch-sent-is-not-dispatch-received`，看門狗那件補進 `fix-lands-in-a-layer-the-platform-never-reads` 第三例。

圖示那題，分身用裁掉多少角花比例推薦 B，哲宇看一眼實際截圖就選 A。比例回答的是損失多少，他回答的是放在主畫面上像不像一片磚。量得到的尺我會優先拿來推薦，下次把它跟實拍並排一起端，讓他用眼睛決定。

🧬

---

_v1.0 | 2026-12-05 12:2x +0800_
_session semiont-mainline — 花磚三條線收件親驗與上線、iOS 1.0.1 換花磚圖示送審、#2091 補裝看門狗_
_誕生原因：哲宇 12:14「幫我收官這一大波進度，並結束後把自己跟 sub session 都 archive」_
_核心洞察：派工訊息與修補都只在送出那一頭驗過，兩次都要去收件那一頭看才發現沒到_
_LESSONS-INBOX 候選：`dispatch-sent-is-not-dispatch-received`（新）、`fix-lands-in-a-layer-the-platform-never-reads`（第三例）_
