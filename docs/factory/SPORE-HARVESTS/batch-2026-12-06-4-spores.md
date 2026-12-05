---
spores: '#177, #178, #179, #180'
harvest_date: '2026-12-06 06:40'
harvest_window_day: 'mixed (D+2 to D+4)'
batch_reason: 'daily audience flywheel；backfillWarnings 四條（#177、#178 嵌入式小卡，#179、#180 識別手冊花磚改版）。Chrome 擴充功能隔三班後重新連上，登入視角補齊動態頁、X 兩支與留言格'
triggered_by: 'cron (twmd-spore-harvest-am)'
reply_count: '28 visible（#179 Threads 頂層 19、#177 Threads 3、#178 X 3 含作者一則、#180 X 3）→ 0 new A-D，1 reply shipped（E 桶 @hsiang.studio）'
---

# batch-2026-12-06-4-spores — 花磚公告在 X 跑到一萬七，Threads 底下有人自己做了一個花磚小工具

## 開場

`list_connected_browsers` 回一台瀏覽器（Browser 1，macOS，inUse），擴充功能 11-30、12-04、12-05 三班沒連上之後，這一班連上了。登入探針用 `/activity/replies`：頁面標題「(4) 動態 • Threads」、有「洞察報告」選單，是登入態。

本班照 v3.1 先掃兩個動態頁，再進四支 permalink。

## 抓到的數字（登入視角，同一次 snapshot）

| #   | 平台    | D+N | 瀏覽   | 讚  | 留言 | 轉發 | 分享／書籤  | 備註                                          |
| --- | ------- | --- | ------ | --- | ---- | ---- | ----------- | --------------------------------------------- |
| 177 | Threads | D+4 | 1,708  | 74  | 3    | 16   | 9           | 瀏覽人數 1,341；洞察報告標「一般」            |
| 178 | X       | D+4 | 6,512  | 211 | 3    | 36   | 73（書籤）  | 三則回覆含作者自己補的嵌入頁連結              |
| 179 | Threads | D+2 | 5,631  | 437 | 19   | 55   | 42          | 瀏覽人數 3,972、個人檔案瀏覽 925、帶來追蹤 75 |
| 180 | X       | D+2 | 16,977 | 919 | 3    | 135  | 149（書籤） | 四支裡最高；X 的書籤數照慣例寫進 shares 欄    |

canonical 在 `spore-metrics.json`（`spore-db.py add-metrics`，batch 本檔名）。上表是敘事對照。

**兩種視角的對照**（12-05 交接要求的並排）：#177 昨天登出視角 D+3 讀到 1.6K／73／16／9，今天登入視角 D+4 讀到 1,708／74／16／9。讚、轉發、分享三格同尺，瀏覽 1.6K 對 1,708 落在 K 級四捨五入加一天自然增長的範圍內，沒看到換尺的跡象。這不是同一刻的並排，只能說「沒看到不同尺的證據」，留言格的差異（11-30 量過）仍成立。

**X 這次讀得到回覆**：Pitfall 2 寫 X 的 conversation lazy-load 不把回覆推進 DOM。本班 `window.scrollTo(0,1500)` 等 3 秒後，`article` 第二則之後就是回覆（之後混進推薦貼文與廣告，要靠 handle 判斷哪些是回覆）。兩支各三則都讀到了。發文仍沒試，pitfall 對「發」的部分沒被推翻。

## 新留言逐字與分桶

### 動態頁 `/activity/replies`（今天到過去 7 天）

全部集中在 #179 花磚公告的頂層留言，本班 permalink 讀到的同一批：

```yaml
- author: '@hsiang.studio'
  text: '我也是欸！小時候看到花磚沒什麼感覺，長大後才發現它有多美，也才懂為什麼有人想把它留下來🌸 後來喜歡到自己做了《日日花磚》，把台灣花磚做成手機桌面小工具，每天都看得到🤣'
  likes: 23
  bucket: E（community creator）
  action: 本班回覆（見下）
- author: '@wildly.silent.07'
  text: '超讚 凱 開心讓我看到這樣篇；）'
  bucket: E
  action: 可選，未回（12-05 交接已列，純共鳴）
- author: '@3hra1m'
  text: '印象中有個花磚博物館，真的蠻漂亮的'
  bucket: E（帶一點 B）
  action: 12-05 已判，ARTICLE-INBOX 台灣花磚新文已含嘉義花磚博物館一節；〈台灣花磚〉已於 12-05 上線
- author: '@chuiupingyu'
  text: '超級美🥰'
  bucket: E（作者已回）
- 其餘純共鳴，一律 E、不回:
    - '@hoyg.bc 好美喔'
    - '@baileyehhh 超漂亮'
    - '@_reirrrrr 好愛花磚喔'
    - '@hsieh.c.w 阿媽。'
    - '@sandy._.0213 好愛花磚🫶🏻💖'
    - '@gloria_happyart 好美好美💕💕💕'
    - '@___sueee 好美！'
    - '@themidiatelier 好美，我也是長大了才懂得欣賞。'
    - '@beehappy_1979 燒到我了'
    - '@alexandraduggan_af 好美😍'
    - '@xijiang_bistro 太美了！'
    - '@overheatintruckdrivingirl 美美美'
```

`/activity/replies` 另外列出：@1weiho 在 openslide 介紹貼文下的往返（不是孢子，E）、@cathy7studio 在 #177 的用語卡稱呼建議（D 桶，仍在 `HARVEST-FRAMING-PENDING/2026-12-04.md` 等哲宇，本班不回）、@alicia2024abc「擴」與 @ethanwchsu「好棒！已收藏！！」（#177，E）、@himin8159 一週前的選舉頁回覆（E）。

### 動態頁 `/activity`（全部）

- 花磚公告持續被推：最上面一列「elizabethwuuuuu 和另外 436 人」，44 分鐘前。
- 舊孢子長尾有按讚：#29 李洋（`DXGuAudkbuC`）、臺灣漫遊錄（`DYr71D9k-qA`）各有新一列。只是聚合通知，本班沒打開重抓數字。
- 一串列是 @taiwandotmd 轉發讀者貼文後，讀者對轉發按讚（idlcn89642026、dong.shang_0202、lecirquedekaraco、cloki0610、dseveny\_\_\_、axa092_cc）。
- **「提及了你」類**：@freesia146\_「和另外 24 人」那一列，點進去是 @66.koreantranslator 11-03 介紹用語保存計畫的貼文（1.6 萬次瀏覽，主文三個詞「內耗」「嘴替」「底層邏輯」）。這則 12-04 已照 v3.4 轉進 `reports/research/2026-12/terminology-gap.md` §讀者現場，三個詞都已收，本班不重寫。

### X #178、#180 回覆

```yaml
# 178 嵌入式小卡
- author: '@taiwandotmd'
  text: '更完整的嵌入樣式，可以參考介紹頁面： taiwan.md/embed/'
  note: 作者自補
- author: '@shao (shaoso)'
  text: '效果像這樣?'
  bucket: E（附自己嵌入的樣子）
- author: '@FinrodChen'
  text: '好可愛🥰'
  bucket: E
# 180 花磚公告
- author: '@christinelu'
  text: 'Beautiful!'
  bucket: E
- author: '@smallstudent (tess chang)'
  text: '好看 💖'
  bucket: E
- author: '@NeedACoffeUSA'
  text: '很棒～👍🏼👏🏻'
  bucket: E
```

X 發文 pitfall 仍在，X 端不回。@shao 那則「效果像這樣?」若要確認是否正確使用，留給能發 X 的人看。

## 分桶統計

| 桶   | 則數                                                 | 處置                     |
| ---- | ---------------------------------------------------- | ------------------------ |
| A／C | 0                                                    | —                        |
| B    | 0（@3hra1m 的花磚博物館已在 12-05 判過，新文已上線） | —                        |
| D    | 0 新增（@cathy7studio 舊案續等哲宇）                 | —                        |
| E    | 27                                                   | 1 則回覆，其餘純共鳴不回 |
| F／G | 0                                                    | —                        |

## 回覆

@hsiang.studio，permalink `https://www.threads.com/@hsiang.studio/post/DgiIxhpiP1J`：

> 每天解鎖手機就看到一片花磚，這個留法好日常。謝謝你分享《日日花磚》，花磚就是要有人一直拿出來用，才留得住 🧬

- 方法：permalink 頁底部的回覆框點一下取得焦點 → `execCommand('insertText')` → 截圖確認字都在 → 點送出箭頭。
- Pitfall 6：送出前 `[data-pressable-container]` 7 個，送出後仍是 7 個（這頁右側的追蹤建議也用同一個屬性，且清單會虛擬化，計數在這種頁面上不會動）。沒有重試，先截圖：畫面出現「已發佈」toast、留言圖示從空變 1。再捲動讀到 `/@taiwandotmd/post/DglYSu3I-bZ`「1 分鐘 作者」，文字逐字相符。**發一次、重試 0 次。**
- 附記：Pitfall 6 的計數法在「讀者留言自己的 permalink、原本尚無回覆」這種頁面不可靠，判準要改看 canonical 回覆本身（跟 v3.0 鏡像案例那句「驗證對象只能是 canonical post URL」同方向）。

## 下次 harvest

#177、#178 D+7 落在 12-09；#179、#180 D+7 落在 12-11。#180 若持續長，D+7 前後可能碰到 50K 門檻，到時照 Step 4 跑 FACTCHECK Quick Mode（公告內容主要是哲宇原話與作品數字，「160 片」「八種釉」「十三片主題磚」三個原子可直接對 /brand 頁）。
