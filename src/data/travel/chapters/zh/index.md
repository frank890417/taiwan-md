---
# 旅遊手冊單頁內容（2026-12 第二次改版，T5）。設計：reports/design-taiwan-travel-handbook-2026-12-06.md §十八。
# 段落語法、收合寫法、收邊磚列（strip）見 src/templates/travel.template.astro 檔頭。
# 開場與「台灣的樣子」每一句都對得到站上文章的原句與腳註（§18.5，主 session 核對稿 verified-texts.md）。
# 一頁一事實：同一個事實 id 只出現一次（速查卡除外）。行前十件事用到的 id，下面各段不再出現。
---

台灣像什麼？問台灣人，很多人會說「番薯」。

## 台灣的樣子 {#taiwan tile=travel-sweet-potato fallback=cat-geography}

<div class="tv-grid">

<div class="tv-span-7 tv-opening">

中央山脈縱貫南北，把這座島切成兩半。

玉山 3,952 公尺。布農族叫它 Tongku Saveq（東谷沙飛），意思是「庇護所」。

平均每 1,659 人就有一家便利商店。

早餐店更多：2023 年 7 月，全台有 18,919 家。

</div>

<div class="tv-span-5">

```tw-articles
feature
Geography/台灣地圖怎麼讀
```

</div>

</div>

<details class="tv-more"><summary>這幾句出自哪幾篇</summary>

番薯：〈[台灣地圖怎麼讀](/geography/台灣地圖怎麼讀)〉。中央山脈：〈[台灣交通系統](/lifestyle/台灣交通系統)〉。玉山：〈[台灣山岳與登山文化](/nature/台灣山岳與登山文化)〉。便利商店：〈[台灣便利商店文化](/lifestyle/台灣便利商店文化)〉。早餐店：〈[早餐店阿姨與社區情報網](/society/早餐店阿姨與社區情報網)〉。原始出處見各篇腳註。

</details>

```tw-articles
rail
Nature/台灣山岳與登山文化
Culture/布農族小米歲時祭儀
Culture/台灣廟會與陣頭文化
Culture/語言多樣性與母語文化
```

## 你會遇到的 {#scenes tile=travel-breakfast}

```tw-scenes
breakfast
convenience
fried-chicken
braised-pork-rice
trash-truck
scooter
temple
lantern
```

```tw-articles
rail
Food/夜市文化
Food/臭豆腐
Food/牛肉麵
Food/台灣手搖飲文化
```

```tw-articles
list
Lifestyle/台灣市場文化與傳統市場
Society/早餐店阿姨與社區情報網
Society/檳榔
Music/台灣KTV文化
```

## 他們這樣說 {#voices}

```tw-voices
chen-shu-chu
yen-chang-shou
li-you-zong
```

## 行前十件事 {#ten strip}

```tw-ten
入國登記表 | entry.twac.window | entry
肉製品 | entry.quarantine.meat-fine-range | entry
手機 | basics.phone.volte | money-and-phone
電子煙 | entry.customs.ecig-ban | entry
臺北計程車 | getting-around.taxi.taipei-fare | getting-around
臺北捷運上 | basics.local.metro-no-food | getting-around
帳單 | money-and-phone.service-charge.hotels-restaurants | money-and-phone
自來水 | basics.local.tap-water
颱風假 | when-to-go.typhoon.day-off | when-to-go
垃圾 | basics.local.taipei-trash
```

## 入境 {#entry}

### 你的護照，免簽嗎？

先選護照。免簽天數與條件會跟著變。

```tw-visa-free

```

<div class="tv-grid">

<div class="tv-span-3">

### 不在名單上，怎麼辦？

```tw-fact
+ 電子簽證
entry.evisa.countries
entry.evisa.extra-conditions
entry.evisa.payment
entry.evisa.validity
+ 落地簽證
entry.voa.eligibility
entry.voa.airports
entry.voa.fee-and-stay
```

其他情況看[外交部領事事務局](https://www.boca.gov.tw/)。

</div>

<div class="tv-span-5">

### 入國登記表

```tw-fact
entry.twac.required
entry.twac.free-online
entry.twac.group
```

官方網站：[移民署](https://www.immigration.gov.tw/)。

</div>

<div class="tv-span-4">

### 通關與行李

```tw-fact
+ 觀光客能用自動通關嗎？
entry.egate.visitor-eligibility
entry.egate.reciprocal-registration
entry.egate.departure
```

<details class="tv-more"><summary>行李：能帶、要申報、不能帶</summary>

```tw-checklist
free | entry.customs.alcohol
free | entry.customs.tobacco
free | entry.customs.general-allowance
declare | entry.customs.cash-ntd
declare | entry.customs.cash-foreign
declare | entry.customs.cash-rmb
declare | entry.customs.gold
no | entry.customs.drugs-banned
```

細節看[關務署](https://web.customs.gov.tw/)。

</details>

<details class="tv-more"><summary>食物能帶嗎？</summary>

```tw-checklist
no | entry.quarantine.fresh-fruit-ban
declare | entry.quarantine.red-line
limit | entry.quarantine.agri-limit
fine | entry.quarantine.meat-fine-asf
fine | entry.quarantine.meat-refusal
```

</details>

<details class="tv-more"><summary>藥品怎麼帶？</summary>

```tw-checklist
# 非處方藥
limit | entry.medicine.otc
info | entry.medicine.original-packaging
# 處方藥與管制藥品
limit | entry.medicine.prescription-no-script
limit | entry.medicine.prescription-with-script
info | entry.medicine.controlled
# 中藥材
limit | entry.medicine.herbal
```

</details>

</div>

</div>

## 交通 {#getting-around tile=travel-transit fallback=cat-lifestyle}

### 從桃園機場怎麼進台北

圖上是機捷直達車停的站。

```tw-airport-line

```

[桃園捷運官網](https://www.tymetro.com.tw/)有票價與其他班次。

### 高鐵周遊券與臺鐵 TR-PASS

```tw-prices
train | getting-around.thsr.pass.3-day-price | 高鐵 3 日券
train | getting-around.thsr.pass.flex-2-day-price | 高鐵彈性 2 日券
calendar | getting-around.tra.tr-pass.price | 臺鐵 TR-PASS
```

臺鐵票價與班次看[臺鐵官網](https://www.railway.gov.tw/)。

```tw-fact
+ 周遊券的使用條件
getting-around.thsr.pass.eligibility
getting-around.thsr.pass.no-business-car
getting-around.thsr.pass.collect-ticket
getting-around.tra.tr-pass.purchase
getting-around.tra.tr-pass.excluded-trains
```

<div class="tv-grid">

<div class="tv-span-7">

### 捷運、YouBike、計程車與開車

```tw-fact
basics.local.escalator
basics.local.no-smoking-transit
+ 在機場買悠遊卡
getting-around.easycard.airport-counter
+ YouBike 怎麼租、怎麼算錢
getting-around.youbike.single-rental
getting-around.youbike.single-rental-deposit
getting-around.youbike.rate-taipei
+ 計程車夜間
getting-around.taxi.taipei-night
```

<details class="tv-more"><summary>國際駕照</summary>

```tw-fact
getting-around.idp.valid
```

互惠名單與機車規定，請看[交通部公路局官方頁](https://www.thb.gov.tw/)。

</details>

<details class="tv-more"><summary>哪張卡、哪種付法能搭什麼</summary>

打勾的格子都有官方出處；沒打勾的請看該系統官網。

```tw-transit-matrix
台北捷運 | getting-around.metro-taipei.contactless-card | getting-around.metro-taipei.stored-value~可用 | link:https://www.metro.taipei/
高雄捷運 | getting-around.kaohsiung-metro.contactless-card~感應過閘 | link:https://www.krtc.com.tw/ | link:https://www.krtc.com.tw/
臺鐵 | link:https://www.railway.gov.tw/ | getting-around.tra.stored-value-cards~可用 | link:https://www.railway.gov.tw/
高鐵 | link:https://www.thsrc.com.tw/ | link:https://www.thsrc.com.tw/ | getting-around.thsr.foreign-single-discount~外籍單程票優惠
YouBike | link:https://www.youbike.com.tw/ | link:https://www.youbike.com.tw/ | link:https://www.youbike.com.tw/
```

</details>

</div>

<div class="tv-span-5">

```tw-articles
feature
Lifestyle/台灣交通系統 | 台灣人每天怎麼移動：鐵路、公路、捷運與機車的來龍去脈。
```

</div>

</div>

```tw-articles
list
Lifestyle/台灣捷運發展史
Lifestyle/台灣機車文化
Lifestyle/台鐵鳴日號
```

```tw-articles
rail
Lifestyle/台灣高鐵
Lifestyle/台灣的公車系統
Lifestyle/台灣YouBike文化與城市微交通革命
Food/台灣鐵路便當
```

## 錢與連線 {#money-and-phone tile=cat-economy}

### 買東西怎麼退稅？

```tw-steps
step | money-and-phone.tax-refund.threshold
step | money-and-phone.tax-refund.deadline
step | money-and-phone.tax-refund.airport-procedure
side | money-and-phone.tax-refund.on-the-spot-cap | 另一條路
```

<details class="tv-more"><summary>退稅的其他條件與例外</summary>

```tw-fact
money-and-phone.tax-refund.eligibility
money-and-phone.tax-refund.on-the-spot-lifetime
money-and-phone.tax-refund.city-refund
money-and-phone.tax-refund.fee
money-and-phone.tax-refund.hotline
```

辦法條文在[全國法規資料庫](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0110023)。

</details>

<div class="tv-grid">

<div class="tv-span-4">

### 現金、換錢與 ATM

```tw-fact
money-and-phone.currency.denominations
money-and-phone.exchange.where
money-and-phone.atm.foreign-cards
+ 旅行支票
money-and-phone.exchange.travelers-cheques
```

</div>

<div class="tv-span-4">

### 帶來的電器能直接插嗎？

```tw-power
money-and-phone.power.voltage-sockets
```

</div>

<div class="tv-span-4">

### 手機怎麼上網？

```tw-fact
money-and-phone.sim.esim
money-and-phone.sim.id-docs
+ 付款與免費 Wi-Fi
money-and-phone.sim.payment
money-and-phone.wifi.itaiwan
```

</div>

</div>

```tw-articles
rail
Economy/夜市經濟學
Technology/台灣行動支付
Food/茶葉蛋
Food/台灣小吃
```

## 什麼時候來 {#when-to-go tile=travel-umbrella fallback=cat-nature}

先看月份。臺北的氣溫與雨量、全台的颱風次數，分開標示。

```tw-year

```

<details class="tv-more"><summary>其他城市</summary>

```tw-climate-cities

```

</details>

<div class="tv-grid">

<div class="tv-span-7">

### 颱風假與連假

```tw-fact
when-to-go.typhoon.day-off-exempt
```

各縣市即時狀況：[人事行政總處「天然災害停止上班及上課情形」](https://www.dgpa.gov.tw/typh/daily/nds.html)。

<details class="tv-more"><summary>2027 年行事曆與春節車票</summary>

```tw-fact
when-to-go.holidays-2027.calendar
when-to-go.lunar-new-year.thsr
```

臺鐵訂票日期：[臺灣鐵路公司官網](https://www.railway.gov.tw/)。

</details>

</div>

<div class="tv-span-5">

```tw-articles
list
Culture/大甲媽祖遶境
Culture/東港迎王船
```

</div>

</div>

```tw-articles
rail
Nature/颱風
Culture/端午節
Culture/中秋
Culture/中元節
```

## 出事了 {#help strip}

<div class="tv-grid">

<div class="tv-span-7">

### 緊急電話

在手機上點號碼就能撥。

```tw-dial
shield | basics.emergency.110 | 110 | 報案、交通事故
medical | basics.emergency.119 | 119 | 火警、緊急救護
alert | basics.emergency.112 | 112 | 緊急救難
ban | basics.emergency.165 | 165 | 反詐騙專線
info | basics.hotline.1990 | 1990 | 外來人士生活諮詢
globe | basics.hotline.tourism | 0800-011-765 | 旅遊諮詢熱線
```

```tw-fact
basics.police.interpreter
```

</div>

<div class="tv-span-5">

### 存下來，旅途上用

```tw-quickcard
報案、交通事故 | basics.emergency.110
火警、緊急救護 | basics.emergency.119
緊急救難 | basics.emergency.112
反詐騙專線 | basics.emergency.165
免簽（依護照） | entry.visa-free.days-90
入國登記表 | entry.twac.window
機場捷運 | getting-around.airport-mrt.first-last
電壓 | money-and-phone.power.voltage-sockets
退稅 | money-and-phone.tax-refund.threshold
颱風季 | when-to-go.typhoon.season
```

</div>

</div>

```tw-articles
list
Lifestyle/台灣醫療與全民健保
Society/台灣的詐騙與打詐
Society/地震
Technology/地震預警系統
```
