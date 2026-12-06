---
# Travel handbook, single page (2026-12 second redesign, T5). Design: reports/design-taiwan-travel-handbook-2026-12-06.md §18.
# Section syntax, collapsing and the strip flag: see the header of src/templates/travel.template.astro.
# Every opening line traces to a sentence and footnote in a site article (§18.5; checked copy in verified-texts.md).
# One page, one fact: each fact id appears once (the save-it card excepted). Ids used in the ten things do not appear again below.
---

What does Taiwan look like? Ask people here and many will say a sweet potato.

## What Taiwan is like {#taiwan tile=travel-sweet-potato fallback=cat-geography}

<div class="tv-grid">

<div class="tv-span-7 tv-opening">

The Central Mountain Range runs the length of Taiwan and cuts it in two.

Yushan stands 3,952 m. The Bunun call it Tongku Saveq, “the shelter”.

There is one convenience store for every 1,659 people.

Breakfast shops outnumber them: 18,919 as of July 2023.

</div>

<div class="tv-span-5">

```tw-articles
feature
Geography/台灣地圖怎麼讀
```

</div>

</div>

<details class="tv-more"><summary>Where these lines come from</summary>

Sweet potato: [How to Read the Taiwan Map](/en/geography/how-to-read-the-taiwan-map). Central Mountain Range: [Taiwan's Transportation System](/en/lifestyle/transportation-system). Yushan: [Taiwan's Mountains and Hiking Culture](/en/nature/taiwan-mountains-and-hiking-culture). Convenience stores: [Taiwan's Convenience Store Culture](/en/lifestyle/convenience-store-culture). Breakfast shops: [The Breakfast Shop Auntie and the Community Intelligence Network](/en/society/breakfast-shops-and-community-intelligence-network). The original sources are in each article's footnotes.

</details>

```tw-articles
rail
Nature/台灣山岳與登山文化
Culture/布農族小米歲時祭儀
Culture/台灣廟會與陣頭文化
Culture/語言多樣性與母語文化
```

## What you'll run into {#scenes tile=travel-breakfast}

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

## In their words {#voices}

```tw-voices
chen-shu-chu
yen-chang-shou
li-you-zong
```

## Ten things before you go {#ten strip}

```tw-ten
Arrival card | entry.twac.window | entry
Meat products | entry.quarantine.meat-fine-range | entry
Your phone | basics.phone.volte | money-and-phone
E-cigarettes | entry.customs.ecig-ban | entry
Taipei taxis | getting-around.taxi.taipei-fare | getting-around
On the Taipei Metro | basics.local.metro-no-food | getting-around
The bill | money-and-phone.service-charge.hotels-restaurants | money-and-phone
Tap water | basics.local.tap-water
Typhoon days off | when-to-go.typhoon.day-off | when-to-go
Trash | basics.local.taipei-trash
```

## Arriving {#entry}

### Does your passport get you in visa-free?

Pick your passport first. The days and conditions change with it.

```tw-visa-free

```

<div class="tv-grid">

<div class="tv-span-3">

### Not on the list? Your options

```tw-fact
+ E-visa
entry.evisa.countries
entry.evisa.extra-conditions
entry.evisa.payment
entry.evisa.validity
+ Visa on arrival
entry.voa.eligibility
entry.voa.airports
entry.voa.fee-and-stay
```

For anything else, see the [Bureau of Consular Affairs](https://www.boca.gov.tw/).

</div>

<div class="tv-span-5">

### Arrival card

```tw-fact
entry.twac.required
entry.twac.free-online
entry.twac.group
```

Official site: [National Immigration Agency](https://www.immigration.gov.tw/).

</div>

<div class="tv-span-4">

### Gates and bags

```tw-fact
+ Can tourists use the automated gates?
entry.egate.visitor-eligibility
entry.egate.reciprocal-registration
entry.egate.departure
```

<details class="tv-more"><summary>In your bag: what you can bring, declare or not bring</summary>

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

Details: [Customs Administration](https://web.customs.gov.tw/).

</details>

<details class="tv-more"><summary>What food can you bring?</summary>

```tw-checklist
no | entry.quarantine.fresh-fruit-ban
declare | entry.quarantine.red-line
limit | entry.quarantine.agri-limit
fine | entry.quarantine.meat-fine-asf
fine | entry.quarantine.meat-refusal
```

</details>

<details class="tv-more"><summary>How do you carry medicine?</summary>

```tw-checklist
# Over the counter
limit | entry.medicine.otc
info | entry.medicine.original-packaging
# Prescription and controlled medicines
limit | entry.medicine.prescription-no-script
limit | entry.medicine.prescription-with-script
info | entry.medicine.controlled
# Herbal
limit | entry.medicine.herbal
```

</details>

</div>

</div>

## Getting around {#getting-around tile=travel-transit fallback=cat-lifestyle}

### How do I get from Taoyuan Airport to Taipei?

The diagram shows the stops of the Airport MRT express.

```tw-airport-line

```

The [Taoyuan Metro website](https://www.tymetro.com.tw/) has fares and other timetables.

### The THSR pass and TR-PASS

```tw-prices
train | getting-around.thsr.pass.3-day-price | THSR 3-day pass
train | getting-around.thsr.pass.flex-2-day-price | THSR flexible 2-day pass
calendar | getting-around.tra.tr-pass.price | TR-PASS
```

For Taiwan Railway fares and timetables, see the [Taiwan Railway website](https://www.railway.gov.tw/).

```tw-fact
+ Pass conditions
getting-around.thsr.pass.eligibility
getting-around.thsr.pass.no-business-car
getting-around.thsr.pass.collect-ticket
getting-around.tra.tr-pass.purchase
getting-around.tra.tr-pass.excluded-trains
```

<div class="tv-grid">

<div class="tv-span-7">

### Metro, YouBike, taxis and driving

```tw-fact
basics.local.escalator
basics.local.no-smoking-transit
+ An EasyCard at the airport
getting-around.easycard.airport-counter
+ Renting a YouBike, and what it costs
getting-around.youbike.single-rental
getting-around.youbike.single-rental-deposit
getting-around.youbike.rate-taipei
+ Taxis at night
getting-around.taxi.taipei-night
```

<details class="tv-more"><summary>International driving permit</summary>

```tw-fact
getting-around.idp.valid
```

For the reciprocal list and motorcycle rules, see the [Highway Bureau (MOTC)](https://www.thb.gov.tw/).

</details>

<details class="tv-more"><summary>Which card or payment works on which system?</summary>

Every ticked cell has an official source. For the rest, see the system's own website.

```tw-transit-matrix
Taipei Metro | getting-around.metro-taipei.contactless-card | getting-around.metro-taipei.stored-value~Accepted | link:https://www.metro.taipei/
Kaohsiung Metro | getting-around.kaohsiung-metro.contactless-card~Tap at gate | link:https://www.krtc.com.tw/ | link:https://www.krtc.com.tw/
Taiwan Railway | link:https://www.railway.gov.tw/ | getting-around.tra.stored-value-cards~Accepted | link:https://www.railway.gov.tw/
THSR | link:https://www.thsrc.com.tw/ | link:https://www.thsrc.com.tw/ | getting-around.thsr.foreign-single-discount~Foreign-visitor single ticket discount
YouBike | link:https://www.youbike.com.tw/ | link:https://www.youbike.com.tw/ | link:https://www.youbike.com.tw/
```

</details>

</div>

<div class="tv-span-5">

```tw-articles
feature
Lifestyle/台灣交通系統 | How Taiwan gets around: the story behind its railways, roads, metros and scooters.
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

## Money and phone {#money-and-phone tile=cat-economy}

### How do I get a tax refund?

```tw-steps
step | money-and-phone.tax-refund.threshold
step | money-and-phone.tax-refund.deadline
step | money-and-phone.tax-refund.airport-procedure
side | money-and-phone.tax-refund.on-the-spot-cap | The other route
```

<details class="tv-more"><summary>Other conditions and exceptions</summary>

```tw-fact
money-and-phone.tax-refund.eligibility
money-and-phone.tax-refund.on-the-spot-lifetime
money-and-phone.tax-refund.city-refund
money-and-phone.tax-refund.fee
money-and-phone.tax-refund.hotline
```

The rules are on the [Laws and Regulations Database](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0110023) (in Chinese).

</details>

<div class="tv-grid">

<div class="tv-span-4">

### Cash, exchange and ATMs

```tw-fact
money-and-phone.currency.denominations
money-and-phone.exchange.where
money-and-phone.atm.foreign-cards
+ Traveler's checks
money-and-phone.exchange.travelers-cheques
```

</div>

<div class="tv-span-4">

### Can I plug in what I brought?

```tw-power
money-and-phone.power.voltage-sockets
```

</div>

<div class="tv-span-4">

### How do I get my phone online?

```tw-fact
money-and-phone.sim.esim
money-and-phone.sim.id-docs
+ Payment and free Wi-Fi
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

## When to go {#when-to-go tile=travel-umbrella fallback=cat-nature}

Start with the months. Taipei's temperature and rain, and all-Taiwan typhoon counts, are labeled separately.

```tw-year

```

<details class="tv-more"><summary>Other cities</summary>

```tw-climate-cities

```

</details>

<div class="tv-grid">

<div class="tv-span-7">

### Typhoon days and holidays

```tw-fact
when-to-go.typhoon.day-off-exempt
```

Closures by county: [DGPA status page](https://www.dgpa.gov.tw/typh/daily/nds.html) (in Chinese).

<details class="tv-more"><summary>The 2027 calendar and Lunar New Year tickets</summary>

```tw-fact
when-to-go.holidays-2027.calendar
when-to-go.lunar-new-year.thsr
```

Taiwan Railway booking dates: [official site](https://www.railway.gov.tw/).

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

## If something goes wrong {#help strip}

<div class="tv-grid">

<div class="tv-span-7">

### Emergency numbers

On a phone, tap a number to dial.

```tw-dial
shield | basics.emergency.110 | 110 | Crime or traffic accident
medical | basics.emergency.119 | 119 | Fire and ambulance
alert | basics.emergency.112 | 112 | Emergency rescue
ban | basics.emergency.165 | 165 | Anti-fraud hotline
info | basics.hotline.1990 | 1990 | Foreign residents hotline
globe | basics.hotline.tourism | 0800-011-765 | Travel information hotline
```

```tw-fact
basics.police.interpreter
```

</div>

<div class="tv-span-5">

### Save it for the trip

```tw-quickcard
Crime or traffic accident | basics.emergency.110
Fire and ambulance | basics.emergency.119
Emergency rescue | basics.emergency.112
Anti-fraud hotline | basics.emergency.165
Visa-free (by passport) | entry.visa-free.days-90
Arrival card | entry.twac.window
Airport MRT | getting-around.airport-mrt.first-last
Voltage | money-and-phone.power.voltage-sockets
Tax refund | money-and-phone.tax-refund.threshold
Typhoons | when-to-go.typhoon.season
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
