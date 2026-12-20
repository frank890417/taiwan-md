---
title: "NVIDIA in Taiwan: The World's Most Valuable Company, Without Making a Single Chip Itself"
description: "At Computex in May 2025, Jensen Huang appeared in his signature leather jacket as the backdrop lit up with the logos of 55 Taiwanese companies—an American firm publicly identifying an entire island's industry as its own body. From that 1996 letter to Morris Chang to a market capitalization exceeding $5 trillion and the Taipei City Government allocating NT$4.434 billion to clear land for it, NVIDIA has effectively deposited its entire existence in Taiwan. Consequently, Taiwan holds the switch that the world cannot turn off, yet gross margins are only 5%, utilities are being drained, and war risks are staked on the island: being inseparable from them does not mean Taiwan is in control."
date: 2026-06-22
category: 'Technology'
tags:
  [
    'NVIDIA',
    'NVIDIA',
    'Jensen Huang',
    'AI',
    'Semiconductors',
    'TSMC',
    'Supply Chain',
    'Silicon Shield',
    'Artificial Intelligence',
    'Computex',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: false
researchReport: 'reports/research/2026-06/NVIDIA在台灣.md'
relatedDiary: ['2026-06-22-143854-nvidia-taiwan']
image: '/article-images/technology/computex-jensen-huang-2016.webp'
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/NVIDIA在台灣.md'
sourceCommitSha: '0167b3f7ea'
sourceContentHash: 'sha256:94109025627100ea'
sourceBodyHash: 'sha256:0d136597d665ffbd'
translatedAt: '2026-12-20T17:34:27.628030+00:00'
---

# NVIDIA in Taiwan: The World's Most Valuable Company, Without Making a Single Chip Itself

> **30-Second Overview:** NVIDIA was once the most valuable company on Earth; on October 29, 2025, its market capitalization surpassed US$5 trillion, making it the first in history[^1]. However, by December 2026, its stock price had halved from its October high, with a market cap of approximately NT$2.86 to NT$3.31 trillion, losing its position as the world's most valuable company[^72]. Yet, it does not own a single wafer fab; every AI chip is manufactured by TSMC, and every AI server is assembled by Foxconn, Quanta, or Wistron—Taiwan handles 90% of global AI server manufacturing[^2]. This interdependence is so deep that NVIDIA has become TSMC's largest customer (accounting for 19% of revenue)[^3], and its chip architecture is ultimately dictated by the packaging yields in Taiwan[^4]. The issue is that holding someone else's lifeline and sharing in the profits are two different things: NVIDIA enjoys a gross margin of 75%, while Taiwanese ODM manufacturers see only 5% to 8%[^5]. This article explores how this unequal relationship grew into what it is today.

![Jensen Huang speaking on the Computex Taipei stage, wearing his signature dark top, with a large projection screen behind him and an audience seated below](/article-images/technology/computex-jensen-huang-2016.webp)
_Jensen Huang speaking at Computex Taipei in 2016. Since 2023, he has returned to this exhibition almost every year to announce NVIDIA's latest AI chips, seated before the entire Taiwanese supply chain that manufactures these chips for him. Photo: NVIDIA Taiwan, 2016._

May 19, 2025, Taipei Nangang Exhibition Center. Wearing his signature leather jacket, Jensen Huang took the stage at the Computex keynote. Behind him, a massive backdrop lit up with a logo wall: Advantech, Motiga, Delta Electronics, Gigabyte, Quanta, Wistron, Wiwynn, Foxconn, MediaTek, TSMC, UMC... one after another, finally settling on the logos of 55 Taiwanese companies[^6]. Including the thank-you video shown at the venue, a total of 122 Taiwanese companies were named[^6].

That was the first time Taiwanese people "saw" their entire industry being called out, one by one, by a single American company.

The pride was real, but that wall contained an unstated question: every logo on that wall works for this American company, while the true power lies with the person who displayed the wall, not those upon it.

<div
  class="video-embed"
  style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;"
>
  <iframe
    src="https://www.youtube.com/embed/TLzna9__DnI"
    title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2025 (Official Full Video)"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
    loading="lazy"
    allowfullscreen
  ></iframe>
</div>

_Full version of Jensen Huang's COMPUTEX keynote on May 19, 2025 (NVIDIA official channel). It was during this speech that the logo wall featuring 55 Taiwanese companies was revealed, and NVIDIA announced its intention to establish an overseas headquarters in Taipei._

## A Company That Makes Nothing Becomes the Most Valuable on Earth

NVIDIA is the ultimate embodiment of the "fabless" semiconductor model. It designs chips, but it does not build factories, buy lithography machines, or produce a single wafer. An empire with a $5 trillion market cap owns not one single wafer fabrication plant of its own.

It has outsourced the entire act of manufacturing to an island across the Pacific.

![Microscopic magnification of an NVIDIA Ampere GA102 GPU chip die, showing dense circuit structures](/article-images/technology/nvidia-ampere-ga102-die.webp)
_Micrograph of an NVIDIA Ampere GA102 chip die, produced using TSMC's 8nm process. NVIDIA designed it, but every single dense line on this chip was etched by factories in Taiwan. Photo: Fritzchens Fritz, CC0._

Its most profitable chips (H200, Blackwell, and the upcoming Rubin) all rely on TSMC's 3nm and 4nm processes[^7]. In its annual report to the U.S. Securities and Exchange Commission (SEC), NVIDIA explicitly acknowledges this concentration: the company's supply chain is primarily concentrated in the Asia-Pacific region, utilizing wafer foundries such as TSMC to produce semiconductor wafers[^8]. This statement is written in legal filings submitted by the company to the SEC. In other words, NVIDIA itself identifies Taiwan as its largest source of geopolitical risk.

Making the chips is not enough. For a GPU to become a functional computing unit, it must first undergo advanced packaging and then be installed into servers. TSMC's CoWoS packaging is currently a global bottleneck; NVIDIA alone consumes approximately 60% of CoWoS capacity (Taiwanese media estimates this is even higher, at 70%)[^9]. Once packaged, the chips are handed over to Taiwanese companies for assembly: Foxconn's Ingrasys produces GB200 NVL72 rack systems—with Yushan Securities estimating its market share in AI rack assembly exceeds 40%[^10]; Quanta manufactures cloud servers, holding over half of the market share in the top 50 data centers[^11]; and Wistron's new AI plant in Zhubei is entirely booked by NVIDIA orders[^12].

```tw-stat
75.0% | NVIDIA FY2025 Full-Year Gross Margin | SEC Annual Report
19%   | NVIDIA's share of TSMC 2025 revenue | Has surpassed Apple to become the largest customer
~90%  | Taiwan's share of global AI server manufacturing | Reaches 100% when including US-brand suppliers
~60%  | NVIDIA's share of TSMC CoWoS packaging capacity | Taiwanese media estimates at 70%
Source: NVIDIA SEC 10-K, TrendForce, MIC (Institute for Information Industry), Ministry of Economic Affairs
```

Taiwan accounts for 90% of global AI server manufacturing; if US-brand suppliers are included, the figure is 100%[^2]. This means that almost every physical machine performing AI computation on Earth has passed through Taiwanese hands.

When you layer these numbers together, the core contradiction emerges: **the most valuable company in the world manufactures nothing, because its entire physical existence is hosted in Taiwan**. Taiwan is a switch it cannot turn off.

However, holding someone's lifeline and sharing in their profits are two different things. The next wall lies behind those 55 logos.

## Behind the Logo Wall Lies the Bottom of the Smile Curve

Manufacturing has a cliché known as the "smile curve": high at both ends and low in the middle. Those who control the two ends—branding, design, and core technology—reap rich profits, while those responsible for the middle section of "assembly and manufacturing" face the thinnest margins. Taiwan's position is precisely in that middle section.

NVIDIA's gross margin for FY2025 was 75.0%, a figure it reported to the SEC[^5]. During the same period, the gross margins of Taiwanese companies assembling its servers were as follows: Foxconn 6.18%, Quanta 4.78% (its lowest in nearly 15 quarters), Wistron 5.21%, and Wiwynn 7.2%[^13]. NVIDIA's profit margin is approximately twelve times that of Foxconn and sixteen times that of Quanta.

```tw-bars
Who Takes the Profit: Gross Margins in the AI Supply Chain (%)
*NVIDIA | 75.0 | Design, Brand, CUDA Ecosystem
Delta Electronics | 37.0 | Power, Cooling (Technology end)
Unimicron | 21.3 | ABF Substrate (Technology end)
Wiwynn | 7.2 | Server Assembly
Foxconn | 6.18 | Rack System Assembly
Wistron | 5.21 | Server Assembly
Quanta | 4.78 | Cloud Server Assembly
Source: NVIDIA SEC 10-K, various company earnings calls (FY2025–FY2026 quarters)
```

There is a counterintuitive truth hidden in this chart: among Taiwanese companies, the closer they are to pure "assembly," the thinner their margins; the closer they are to "technology," the higher their margins. Delta Electronics, which produces power supplies and cooling systems, has 37%, while Unimicron, which makes ABF substrates, is estimated at 21.3%[^14]. The difference is not about "whether it is a Taiwanese company," but rather "where you stand on the curve." In the assembly segment, margins remain thin regardless of who performs the work.

> 📝 **Curator's Note**: In May 2026, Morgan Stanley calculated an even sharper figure—the value-added gross margin for ODM manufacturers at the full system level dropped from 2.7% for the previous generation GB300 racks to 1.9% for the next-generation VR200[^15]. This means that every time NVIDIA releases a more powerful new chip, Taiwanese companies must invest more capital while seeing lower profit margins. As this supply chain moves forward, the bottom of the curve is being pressed even flatter. The logo on the wall looks glorious, but the profit margin at the bottom of the curve is meager; both can be true at once.

Pride and cost pull in opposite directions along the same chain. Due to the AI explosion, Taiwan's economic growth rate in 2025 was approximately 7.37%, the fastest in fifteen years, placing it among the global leaders[^16]. However, Jiang Min-hua, a scholar studying Taiwan's economy, pointed out a chilling figure: most people in Taiwan have not felt the benefits of this prosperous economy[^16]. The top 10% of earners take home 48% of all income in Taiwan, while the bottom 50% receive only 12%[^16]. Converted, the per capita income of the top 10% is twenty times that of the bottom 50%.

An op-ed by _The Reporter_ in June 2026 described this K-shaped divergence more concretely: "the directly employed population in the main growth chains of AI, semiconductors, and electronic supply chains accounts for less than 10% of the total employed population"[^17]. A person working in the food and beverage industry with a total monthly salary of NT$38,484 earns only 34.6% of what someone in the electronic components manufacturing industry makes[^17]. The AI dividend is real; it is simply concentrated in the hands of capital and a few engineers, while most people watch from outside the wave.

This is the first layer of meaning behind "being indispensable does not mean having the final say": Taiwan holds the switch, but only receives 5%.

## Taiwan Once Caught It, and Almost Ruined It

To understand how this asymmetrical relationship began, one must go back to the late 1990s, when NVIDIA was still racing against death.

Founded in 1993, NVIDIA faced bankruptcy several times in its early years. When it launched the RIVA 128 graphics chip in August 1997, the company had "only one month's salary left" in its accounts [^18]. During those days, Jensen Huang would open every monthly company meeting with the same English maxim: "Our company is only thirty days away from bankruptcy" [^18]. This phrase later became an internal belief within NVIDIA, but it was never spoken in Chinese.

What truly pulled NVIDIA out of that crisis was a US$5 million infusion from SEGA, not Taiwan [^19]. This point must be clarified first, because the saying "Taiwan saved NVIDIA" is often told too romantically.

The role Taiwan played was something else: the lifeblood of manufacturing. Around 1996, a 32-year-old Jensen Huang wrote a letter to TSMC founder Morris Chang, asking if TSMC could act as a foundry for NVIDIA's chips [^20]. TSMC's Mi Yu-chieh later recalled in 2025 that this "deep cooperation began at a critical moment, in 1997," when "Morris Chang personally contacted NVIDIA founder Jensen Huang to respond to NVIDIA's request for foundry services" [^21]. In 1998, the two parties officially signed a contract, and TSMC became NVIDIA's primary foundry [^20]. This division of labor—"design in Silicon Valley, manufacturing via TSMC"—from then on anchored NVIDIA's physical existence to this island.

> 💡 **Did you know?**: Legend has it that when Jensen Huang received the call from Morris Chang, he excitedly shouted to those around him to be quiet because it was Morris Chang calling [^22]. This scene is a secondhand account and the tone may not be exact, but it captures a truth: back then, that small company on the brink of collapse treated a single phone call from TSMC as a life-saving rope.

However, that rope almost became a noose: in 1998, an error in one of TSMC's chemical processes led to a large batch of NVIDIA chips being scrapped, nearly dragging the company down once again [^23]. So, a more honest way to put it is: Taiwan was not NVIDIA's "bankruptcy savior"; Taiwan is its "manufacturing lifeblood"—a lifeline that is bidirectionally bound. Taiwan has caught it, and has also nearly ruined it. Symbiosis is never a one-way act of gratitude.

The following story is more familiar to everyone. In 2006, NVIDIA released CUDA, a decision that almost everyone at the time thought was madness. In 2012, graduate student Alex Krizhevsky used two NVIDIA GTX 580 graphics cards in his parents' bedroom to train AlexNet, slashing the error rate of ImageNet image recognition from 26% to 15.3% [^24]. This moment proved that the GPU is the engine of deep learning. In 2022, ChatGPT ignited the world's hunger for computing power, and NVIDIA's market capitalization has since rocketed upward like a missile.

```tw-timeline
1993 | NVIDIA founded in Silicon Valley | Jensen Huang and two others, making graphics chips
1996 | Jensen Huang writes to Morris Chang | Seeking TSMC foundry services; official contract in 1998, physical connection to Taiwan established
2006 | CUDA released | Turning GPUs into general-purpose computing platforms; viewed as a crazy decision at the time
2012 | AlexNet trained on two GTX 580s | Proved GPU = deep learning engine
2022 | ChatGPT arrives | Global demand for computing power explodes, NVIDIA market cap takes off
2025 | Market cap exceeds US$5 trillion | First in history; same year announces establishment of overseas headquarters in Taiwan
Sources: 《The Nvidia Way》, Acquired podcast, Wikipedia, CNBC
```

From a small company thirty days away from bankruptcy to the first US$5 trillion company in history—every single chip in between was made in Taiwan.

![Jensen Huang holding an RTX Blackwell GPU during his 2025 CES keynote speech](/article-images/technology/jensen-huang-ces-2025-blackwell.webp)
_Jensen Huang holds up the next-generation Blackwell GPU at CES 2025. From a founder who had to say "we are only thirty days away from bankruptcy" at every monthly meeting, to holding this chip that the whole world is fighting over—and it still must be made in Taiwan. Photo: Pronoia, CC0._

## Does Irreplaceability Have an Expiration Date?

This leads to a question that must be faced honestly: Is Taiwan's "irreplaceability" permanent, or does it have a time limit?

In the short term, the boundary is so hard there is almost no room for maneuver: From 2025 to 2027, NVIDIA's most advanced AI GPUs—from manufacturing to final packaging—are 100% tied to TSMC's CoWoS-L production lines within Taiwan[^25]. TSMC controls approximately 90% to 92% of the world's advanced processes below 5nm, and its advanced packaging capacity exceeds the combined total of all its competitors[^26]. As Professor Chou Yuntsai of NTUST stated plainly: diversifying TSMC's foundry services in the short term is unfeasible; building a new cutting-edge wafer fab takes three to four years and costs over US$10 billion[^27].

The strongest engineering evidence is not found in any report, but in NVIDIA's own product designs. The next-generation Rubin Ultra was originally planned to use a "four-die" packaging, but TrendForce noted in April 2026 that four dies would cause the packaging area to expand to 7.5 to 8 times the limit of a reticle, "seriously dragging down yield and increasing costs," so the design "is now shifting to a dual-die architecture"[^4]. This sentence bears careful reading: it is the physical constraint of Taiwan's packaging yield that, in turn, dictates what NVIDIA's chips must look like. Even the world's most powerful chip design company must alter its designs around Taiwan's yields; this has become a bottleneck at the physical level, so rigid that there is no room for negotiation.

However, a "short-term hard boundary" does not mean "forever." Taiwan has had painful lessons from the past.

In 2002, Taiwan promoted the "Two Trillion Twin Stars" industrial policy, where display panels and DRAM (memory) were once considered irreplaceable lifelines of national protection. The result? Due to a lack of core technology and R&D investment of only 6%—far lower than the 10% to 21% seen in South Korea, Japan, the US, and Europe—these two industries were hollowed out by South Korea and China. A later retrospective by United Daily News was poignant: "The once-glamorous panel manufacturers and semiconductor memory makers suffered massive losses a few years later due to international market oversupply. Netizens mockingly called them 'Mao Shan Dao Shi' (a pun on _mao san dao si_, meaning gross margins of only 3% to 4%), turning the 'Two Trillion Twin Stars industry' into a 'Two Trillion Heartbreaking Industry'."[^28]

> ⚠️ **How is this different from panels and DRAM?**: Panels and DRAM were hollowed out back then because Taiwan did not control the core technology, making it easy for anyone to catch up. The moat for AI looks much deeper—TSMC truly controls process IP, and the CoWoS packaging yield combined with ecosystem stickiness cannot be replicated simply by throwing money at it for three or five years. But this is no reason for Taiwan to rest easy. SMIC has already claimed mass production of 5nm, though its yield is only one-third of TSMC's and costs are 50% higher, trailing by about five years[^29]. But in the tech industry, five years is not forever. Treating "being deeply relied upon" as "permanent security" is exactly the mistake made by those in 2002.

After 2028, cracks will begin to appear. NVIDIA's investment of approximately US$5 billion into Intel in December 2025 was truly aimed at "ensuring priority access to Intel's advanced packaging capacity in the United States," intended for use with the Feynman architecture in 2028[^30]. TSMC's Arizona packaging plant, AP1, is expected to mass-produce in 2028[^31]. Taiwan's Powertech has developed PiFO packaging to compete with CoWoS-L; with production costs approximately 30% lower, "multiple US AI chip companies" are already rushing to work with them[^32]. These represent real loosening of the grip, though they have not yet entered the primary supply chain for NVIDIA's most advanced GPUs.

One figure best illustrates the subtlety of the current situation: TrendForce estimates that the CoWoS supply-demand gap will shrink from its current level of approximately 20% to about 10% by the end of 2026[^33]. However, the gap is narrowing because TSMC is expanding its own capacity, not because alternative suppliers are filling it[^33]. In other words, as of today, this bottleneck can still only be resolved by Taiwan itself.

Irreplaceability is an engineering fact, but it has a hard boundary written around the year 2028. Taiwan's chips have an expiration date.

## NT$4.334 Billion: A City Clears Land for a Multi-Trillion Dollar Company

If gross margin is an abstract balance of power, then the events that unfolded in the Beitou Shilin Technology Park (Beitou-Shilin Tech Park) in Taipei during the second half of 2025 represent the sharpest slice of that scale.

The story begins in 2021: at that time, the Taipei City Government put two plots of land in the Beitou-Shilin Tech Park, T17 and T18 (totaling 3.89 hectares), up for auction as 50-year surface rights. Shin Kong Life was the sole bidder and won with a bid of NT$4.4 billion[^34]. For the next three years, that land sat idle, overgrown with weeds.

In May 2025, Jensen Huang announced at Computex that NVIDIA's overseas headquarters, "Constellation," was eyeing the Beitou-Shilin Tech Park as its location[^35]. But a problem arose: the surface rights to that land were still held by Shin Kong Life, and public surface rights cannot be transferred directly. NVIDIA, Shin Kong Life, and the Taipei City Government were deadlocked over this plot for five months[^36].

The final solution was for the Taipei City Government to pay Shin Kong Life to exit. On November 12, 2025, the Taipei City Council passed a termination fee of NT$4.434 billion without objection; the city government would pay this to Shin Kong Life to reclaim the land[^37]. The exact figure is NT$4,434,064,085[^37].

```tw-figure
NT$4,434,064,085
The termination fee paid by the Taipei City Government to Shin Kong Life to reclaim the land in the Beitou-Shilin Tech Park for NVIDIA (Passed by Council on 2025/11/12)
Taipei City Council, CNA, iReally News
```

The termination bill submitted by Shin Kong Life ignited the Council. When Kuomintang (KMT) Councilor You Shu-hui received the bill, she wrote: "When I saw that within Shin Kong Life's 8-page bill, even expenses for weeding, environmental maintenance, logo adjustments, and scrivener fees were to be reimbursed by the Taipei City Government, I could only smile bitterly. Environmental maintenance seems like something a tenant should originally do, right? Even the logo adjustment costs from the merger of Taishin and Shin Kong Life are to be paid by the Taipei City Government? This is truly mind-boggling... _sigh_ three times for the helplessness."[^38] Ultimately, however, she voted in favor, adding a remark that perfectly captured the atmosphere of the room: "The bill provided by Shin Kong Life is inconceivable, but we must prioritize the bigger picture"[^38].

A rare sight appeared in the Council that day: the Blue (KMT), Green (DPP), and White (TPP) parties were uncharacteristically harmonious; the Democratic Progressive Party (DPP) caucus even shouted, "Support NVIDIA, sign the contract as soon as possible"[^39]. A single plot of land and one foreign company brought political parties that usually bite each other into unison.

> 📝 **Curator's Note**: It is worth pausing to look at this power structure. To allow a multi-trillion dollar company to settle, a city's government and council mobilized public funds, crossed party lines, and overcame all obstacles to clear a piece of land occupied by a previous tenant. NVIDIA did not pay this NT$4.334 billion; the Taipei taxpayers covered it first (of which Shin Kong Life's own costs and taxes already paid totaled NT$1.441 billion, which is then broadly absorbed by NVIDIA)[^40]. "Being indispensable does not mean having the final say" takes on its most concrete shape here: when you need someone to stay too much, you end up paying the bills they shouldn't have to pay.

## Is the Headquarters a Brand or Deeply Planted Roots?

What exactly has NVIDIA given to Taiwan? This must be viewed through two different lenses to avoid miscalculation.

One is the "brand": The Constellation headquarters, modeled after the "Starship" design of its US headquarters, will accommodate approximately 4,000 people. On December 3, 2026, the continuous diaphragm wall design passed the second review, with construction expected to begin in 2027; the design for the entire area will undergo separate review processes[^41][^73]. Looking at this alone, questioning whether "the headquarters is just a PR stunt" is not without merit.

The other is "roots that were planted long ago." NVIDIA did not just arrive in Taiwan in 2025. It has had an office in Neihu, Taipei, for a long time, with an existing staff of approximately 1,800 (this is a media estimate, not an official figure) [^42]. In 2021, it was approved by the Ministry of Economic Affairs for the "AI Innovative R&D Center Project," involving a total investment of NT$24.3 billion and government subsidies of NT$6.7 billion, with plans to hire a new R&D team of 1,000 people between 2022 and 2027[^43]. In November 2025, it established "NVIDIA Taiwan Classic Co., Ltd.," increasing its capital from NT$1 billion to NT$3.3 billion—this is an independent legal entity capable of paying taxes and holding assets autonomously[^44].

Therefore, the truth regarding the "establishment of the headquarters" lies in between: the substantial R&D roots are indeed planted, and a tax-paying subsidiary has been established, but that highly anticipated Constellation headquarters remains on the drawing board. Both aspects must be addressed in full.

## The Island Drained by This Supply Chain

Beyond the glory and the invoices, there is another bill to be paid—one paid by every person living on this island: water, electricity, air, and unaffordable housing.

![Exterior of TSMC's Taichung plant, a gray building facade with the TSMC logo](/article-images/technology/tsmc-taichung-factory.webp)
_TSMC's Taichung plant. The physical form of every generation of NVIDIA GPUs is shaped in plants like these, while the water and electricity drawn by these facilities represent another bill this island is paying. Photo: Briáxis F. Mendes, CC BY-SA 4.0._

First, look at electricity. In 2025, TSMC's global electricity consumption reached 28.77 billion kWh, with Taiwan plants accounting for approximately 25.8 billion kWh—about 9.1% of Taiwan's total electricity consumption. Renewable energy accounts for 11.4% of the electricity used by Taiwan plants; it is necessary to distinguish between global and Taiwan-specific figures here, rather than dividing the global volume by Taiwan's total[^45][^74]. S&P Global predicts that by 2030, TSMC's electricity consumption could reach 23.7% of Taiwan's total[^45]. In other words, by then, nearly one out of every four units of electricity in all of Taiwan may be consumed by this single company.

```tw-line
TSMC's share of Taiwan's electricity: One company draining nearly 1/4 of an island's power (%)
Year | Share
2023 | 8.96
2030 | 23.7
Source: S&P Global, TSMC CSR Report
```

Carbon emissions follow suit: Greenpeace's April 2025 report, _Shadows Behind the Chip Prosperity_, calculated that global electricity consumption for AI chip manufacturing surged from 218 GWh to 984 GWh, an increase of over 3.5 times. In Taiwan alone, electricity consumption skyrocketed to 375.8 GWh, "accounting for as much as 38% of the global total"[^46]. Because TSMC relies heavily on fossil fuels, its AI chip manufacturing carbon emissions reached as high as 185,700 metric tons of CO2 equivalent; Greenpeace directly named it a "carbon emission champion" in AI chip manufacturing[^46].

What about NVIDIA itself? Greenpeace gave it an F rating. The report stated that NVIDIA's "supply chain emissions have nearly doubled over the past three years, surging from 3.51 million tons in 2022 to 6.91 million tons in 2024," and that it is "merely shifting the carbon emissions and pollution of its supply chain onto other parts of the world"[^46]. In other words, the valuation and glory are credited to NVIDIA, while the carbon emissions and pollution remain in Taiwan's skies.

Water is also an issue: TSMC uses over 200,000 tons of water daily, and the 81,000 tons of water supplied daily by four reclaimed water plants in Tainan are "almost entirely given to TSMC"[^47]. The cost falls on farmland: farmlands in the Chianan region had to suspend irrigation twice, in 2021 and 2023, to yield water to the semiconductor industry[^48]. Manufacturing a single 12-inch wafer requires 8,327 liters of water[^49], and on this island, there were once farmers' fields that ceased cultivation just so chips could have water.

Then there is housing. After NVIDIA announced it would establish its headquarters in the Beitou Science Park (Beishi Ke) area, real estate prices in that vicinity began to move. The Taipei City Industrial Development Bureau estimates that the permanent resident workforce in Beishi Ke could reach 60,000 people, but according to 591 statistics, there are only about 1,476 available residential units (residential land accounts for only 13.8% of the entire area)[^50]. With 60,000 people competing for 1,476 units, one can imagine where prices are headed: reports indicate that transactions for new projects in the core areas of Beishi Ke have already broken NT$1.5 million per _ping_[^51].

It is important to distinguish between two different things here to avoid miscalculating the anxiety. According to the Real Estate Transaction Records, the highest residential building transaction in Xilin District in 2025 was NT$570,400 per square meter, which converts to approximately NT$1.88 million per _ping_ (No. 39 Jihe Road, total price NT$447 million)[^52]. However, these sky-high prices belong to luxury mansions in Tianmu and downtown Xilin, which is a different matter from Beishi Ke itself; the news reports of new projects in Beishi Ke breaking NT$1.5 million per _ping_ refer to a different set of figures. These two numbers should not be conflated. Regardless, both point toward the same feeling: growth is happening right on my street, yet I cannot afford it.

> ⚠️ **"Why are prices rising when the company hasn't even broken ground?"**: The backlash from local residents is very real. Some developers have privately noted that because the amenities and living functions in the park area are poor, "many employees are unwilling to move there... and even after moving, one-third of employees resign due to inconvenient transportation"[^53]. Anonymous opinions on PTT are even more blunt: people are tired of the old TSMC investment themes, and now they are just switching to NVIDIA themes[^54]. A headquarters that hasn't even started construction has already driven up local housing prices—this is the version of K-shaped divergence closest to the dinner table. We must be honest in our hopes: it is true that AI has made Taiwan visible to the world, but it is also true that the water and electricity are being drained and the housing is unaffordable; both must be included in the story.

## It's Not Just Taiwan That Can't Live Without It

Taking a wider view, a much larger phenomenon emerges: in the relationship between NVIDIA and Taiwan, this "indispensability" is bidirectional, even multidirectional. Even those across the Taiwan Strait are caught within this structure.

![Taipei Nangang Exhibition Center Computex exhibition hall, wide aisles lined with information technology vendor booths and crowds of people](/article-images/technology/computex-nangang-floor-2015.webp)
_The Computex exhibition hall at the Taipei Nangang Exhibition Center. Every June, buyers from around the world flock to this venue for products made by this Taiwanese supply chain—Taiwan is never the only one that can't live without it. Photo: NVIDIA Taiwan, CC BY 2.0._

This is the concept of the "Silicon Shield": Taiwan controls the chips that the entire world needs, and thus this indispensability becomes a layer of protection. But the Silicon Shield is always double-edged. It is both an amulet and a powder keg tied to the island. Academia refers to these two sides as the "Silicon Shield" and the "Silicon Trap": the same level of concentration can deter aggression, but it can also conversely become an incentive for aggression or a single point of failure[^55].

A sharper debate was ignited in 2021 by an article from the U.S. Army War College, which advocated for an extreme "scorched earth/nest destruction" strategy: if China invades Taiwan, it would be worth destroying its own semiconductor industry to ensure the aggressor gains nothing. However, opposing voices are equally powerful: even if such a move successfully deters China in the short term, this economic self-harm might only delay aggression until the day China can produce its own semiconductors; furthermore, the people of Taiwan themselves are unlikely to believe that destroying their own industry serves their interests[^56]. This is not a judgment call for Taiwan to make, but it hangs real and heavy behind every discussion regarding whether "Taiwan has leverage."

The Silicon Shield is even being diluted by TSMC itself. To diversify geopolitical risks, TSMC has invested US$165 billion in expanding capacity in the United States[^57]. An August 2025 headline from _MIT Technology Review_ read: "Taiwan's Silicon Shield May Be Weakening"[^58]. The concern is that moving production capacity abroad will dilute Taiwan's leverage on home soil, making countries like the U.S. feel that Taiwan is no longer as worth defending[^58]. However, Bonnie Glaser of the German Marshall Fund also reminds us that this ecosystem is not easily moved: the ecosystem created by Taiwan is truly unique—the result of a talent pool, culture, and Taiwanese law working in concert—and cannot be easily replicated anywhere else[^59]. Paul Triolo, a researcher of Chinese technology, put it more bluntly: when it comes to cutting-edge manufacturing, Arizona is nowhere near that level, and never will be[^60].

And nothing illustrates the asymmetry of this dependence better than a political moment.

On May 29, 2024, Jensen Huang said publicly in Taiwan: "Taiwan is one of the most important countries in the world."[^61] A few days later, on June 2, during a speech at National Taiwan University, he described "Taiwan as an unsung hero, but a pillar of the world"[^62].

```tw-quote
Taiwan is an unsung hero, but a pillar of the world.
Jensen Huang | NVIDIA CEO, NTU Computex Speech, 2024
```

Eighteen days later, Chen Bin-hua, a spokesperson for China's Taiwan Affairs Office, responded: "Regarding such extremely erroneous remarks, people and netizens in the mainland have expressed strong dissatisfaction. Taiwan has never been a country... we hope he goes back and studies his lessons properly."[^63]

But another detail is telling: Central News Agency noted at the time that while many Chinese financial media outlets reported on Jensen Huang's visit to Taiwan, there was "no mention of Jensen Huang stating 'Taiwan is an important country,' seemingly omitting a sensitive issue that is usually considered a 'top priority'"[^64]. In other words, while official channels issued stern protests, the financial media chose to mute the topic.

> 📝 **Curator's Note**: This silencing reveals the true location of power. China needs NVIDIA's chips; therefore, even when Jensen Huang says the things Beijing finds most unacceptable, mainland media chooses not to report or amplify them, fearing they might damage their relationship with this "AI Godfather." There is a widely circulated saying: "China needs NVIDIA, but NVIDIA does not need China"[^65]. In this relationship, even the massive market across the Taiwan Strait is, to some extent, being held by the supply chain of an American company. This is precisely the peculiar position of the island of Taiwan: the whole world, including the party that most wants to change its status, cannot live without the chips made here. However, "the world cannot live without you" and "therefore you are safe and in control" remain two very different things. The author does not draw a political conclusion for Taiwan, but this tension itself is something every reader should weigh for themselves.

## Indispensable Does Not Mean In Control

Returning to that logo wall of 55 companies.

Every name on that wall is real: they are the physical embodiment of the global AI revolution. Without them, a $5 trillion NVIDIA could not deliver a single chip. This indispensability is an engineering fact, not a rhetorical device. Taiwan has every reason to be proud of this.

But looking at the journey so far, the glory, the valuations, and the decision-making power fall into the hands of those who built that wall; meanwhile, the 5% gross margins, the depleted water and electricity resources, the skyrocketing housing prices, and the war risks staked on the island fall upon the names written on the wall. Taiwan holds a switch that the world cannot turn off, but that does not mean Taiwan calls the shots. Furthermore, this leverage has an expiration date written around 2028.

Taiwan is not standing still: in 2025, Lai Ching-te proposed making Taiwan one of the "top five global computing centers" and developing "Sovereign AI" [^66]; Foxconn is building a national supercomputer in Kaohsiung using 10,000 Blackwell chips [^67]; and the Executive Yuan's "Ten New Major AI Construction Projects" will invest over NT$100 billion with a target output value of NT$15 trillion [^68]. This represents an ambition to grow from "manufacturing for others" into "computing for oneself": climbing one step up from the bottom of the smile curve.

However, the road ahead is long: Taiwan's own large language model, _TAIDE_, has been described as being at a "high school student" level, while international giants have already reached "graduate student" proficiency [^69]. While the South Korean government purchased 260,000 GPUs in one go, Taiwan is still locked in tug-of-war over land parcels and contract termination fees [^70]. From answering a single phone call from Morris Chang to handling the computing power of the entire world, it has taken Taiwan nearly thirty years to reach that wall. But standing on the wall and taking back the pen are two different things.

That wall will continue to glow: at the next Computex, more logos will appear behind Jensen Huang. In 2026, he revealed that NVIDIA's annual expenditure in Taiwan has reached approximately US$150 billion, compared to only US$10 billion to US$15 billion five years ago [^71]. The question of "how important is Taiwan" has long been answered. The harder question Taiwan must answer is: when the whole world cannot live without what you make, how do you turn being "indispensable" into "calling the shots."

The names on the wall are increasing. Whether the person holding the pen will change to one of their own—that is a pen Taiwan has only just begun to reach for.

---

**Further Reading**:

- [Jensen Huang: From a Boy Sweeping Toilets to the Leather-Jacketed Emperor of a $5 Trillion Empire](/en/people/jensen-huang) — The personal life history of NVIDIA's founder; this article only touches on it, but his Tainan roots and growth story are here.
- [Semiconductor Industry](/en/technology/taiwan-semiconductor-industry) — Why Taiwan became the global center for chip manufacturing; this article provides more complete context regarding the supply chain.
- [Taiwanese Companies: TSMC](/en/economy/tsmc) — The "Protector of the Nation" that manufactures every single chip for NVIDIA, and the other side of its resource depletion.
- [Morris Chang: The Recipient of That Letter, and the Foundry Empire He Built](/en/people/tsmc-morris-chang) — The founder of TSMC, the man who received that letter from Jensen Huang in 1996.
- [Computex: Of the Three Major International Computer Shows, Two are Held Elsewhere, and the Remaining One is in Taipei](/en/technology/computex) — NVIDIA used to occupy only a small corner within partner booths; those Taiwanese factories behind the booths are the people CEOs come to see in Taipei every year.
- [AI Artificial Intelligence Industry](/en/technology/artificial-intelligence-industry) — From manufacturing NVIDIA chips to building an AI ecosystem, Taiwan's position in the AI wave.
- [Taiwan's AI Development and Future Strategy](/en/technology/artificial-intelligence-development-strategy) — Sovereign AI, _TAIDE_, and Taiwan's national ambition to climb up from OEM manufacturing.
- [Taiwan Tech Storytelling: A 100-Point Chip, a 60-Point Microphone](/en/technology/taiwan-tech-storytelling) — Two ways of telling the story of the same chip: how Taiwanese tech can learn from the "story premium" earned by NVIDIA.
- [Taiwanese Companies: Foxconn](/en/economy/foxconn-precision-industry) — The manufacturing giant assembling 40% of the world's AI racks, the largest hand at the bottom of the smile curve.

## Image Sources

- [Jensen Huang at Computex Taipei](https://commons.wikimedia.org/wiki/File:Jensen_Huang_at_Computex_Taipei_20160531c.jpg) — Photo: NVIDIA Taiwan, 2016, CC BY 2.0 (hero, Jensen Huang speaking on the Computex stage)
- [NVIDIA Ampere GA102 GPU die](<https://commons.wikimedia.org/wiki/File:Nvidia@8nm@Ampere@GA102@GeForce_RTX_3090@S_TW_2032A1_SNNB9W.000_GA102-300-A1_DSC06025-DSC06107_(50740715646).jpg>) — Photo: Fritzchens Fritz, CC0 (micrograph of chip die)
- [Jensen Huang holding RTX Blackwell at CES 2025](<https://commons.wikimedia.org/wiki/File:Jensen_Huang_-_RTX_Blackwell_-_Nvidia_Keynote_-_CES_2025_Las_Vegas_(3).jpg>) — Photo: Pronoia, CC0
- [TSMC factory in Taichung](https://commons.wikimedia.org/wiki/File:TSMC_logo_on_Taichung_factory_building.jpg) — Photo: Briáxis F. Mendes, CC BY-SA 4.0
- [Computex Taipei at Taipei Nangang Exhibition Center](https://commons.wikimedia.org/wiki/File:Computex_Taipei_at_Taipei_Nangang_Exhibition_Center_20150602.jpg) — Photo: NVIDIA Taiwan, 2015, CC BY 2.0
- Video: [NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2025](https://www.youtube.com/watch?v=TLzna9__DnI) — NVIDIA official YouTube channel

## References

[^1]: [NVIDIA becomes first company to hit $5 trillion market cap](https://www.cnbc.com/2025/10/29/nvidia-5-trillion-market-cap.html) — Reported by CNBC on October 29, 2025, NVIDIA became the first company in history to surpass a $5 trillion market capitalization, driven by demand for AI computing power.

[^2]: [Taiwan accounts for 90% of global AI server market](https://technews.tw/) — Data from the Ministry of Economic Affairs and MIC (Market Intelligence & Consulting Institute) shows that Taiwan's server industry shipments originally accounted for over 80% of the global market, while production, assembly, and OEM/ODM for AI servers now account for 90%. Including US-brand suppliers, this reaches 100%, driven by US clients requiring production outside of China.

[^3]: [TrendForce: NVIDIA becomes TSMC's largest customer](https://www.trendforce.com/) — TrendForce data from June 1, 2026, indicates that 'Customer A' (NVIDIA)'s revenue contribution to TSMC rose from 12% in 2024 to 19% in 2025, surpassing Apple (which dropped from 22% to 17%) to become the largest customer. Primary source: TSMC 2025 Annual Report (investor.tsmc.com).

[^4]: [TrendForce: Rubin Ultra adopts dual-die architecture](https://www.trendforce.com/news/) — TrendForce analysis from April 1, 2026, states that quad-die packaging would expand the area to 7.5–8 times the reticle limit, 'severely dragging down yield and increasing costs.' Consequently, the design shifted to a dual-die architecture. AI will occupy 36% of 3nm capacity in 2026, compared to only 5% in 2025. Packaging yield physical limits directly determine chip architecture.

[^5]: [NVIDIA FY2025 10-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581025000023/nvda-20250126.htm) — NVIDIA's FY2025 annual report filed with the U.S. Securities and Exchange Commission, showing a full-year GAAP gross margin of 75.0% (compared to 72.7% in FY2024).

[^6]: [Summary of Jensen Huang's Computex 2025 Speech: Logo wall of 55 Taiwanese companies](https://money.udn.com/money/story/5612/8750451) — A compilation by Economic Daily News, listing verbatim the 55 Taiwanese companies mentioned on the Computex 2025 stage backdrop (including Advantech, Mirets, Delta Electronics... TSMC, UMC, Unimicron, Wistron, Wiwynn, Chung Tai), with additional reports stating that including the thank-you video, the total reached 122 companies.

[^7]: [NVIDIA's reliance on TSMC's 3nm and 4nm processes](https://www.ainvest.com/news/) — Industry analysis shows that NVIDIA's most profitable chips—H200, Blackwell, and Rubin—rely entirely on TSMC's 3nm and 4nm processes, creating bottlenecks in both manufacturing and packaging.

[^8]: [NVIDIA FY2025 10-K Supply Chain Concentration Disclosure (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581025000023/nvda-20250126.htm) — Original text from NVIDIA's annual report: "Our supply chain is mainly concentrated in the Asia-Pacific region. We utilize foundries, such as Taiwan Semiconductor Manufacturing Company Limited, or TSMC... to produce our semiconductor wafers." The Risk Factors section lists the geographical concentration of suppliers, wafer fabrication, and OSAT (Outsourced Semiconductor Assembly and Test) as a geopolitical risk.

[^9]: [TSMC CoWoS capacity and NVIDIA's share](https://www.financialcontent.com/article/tokenring-2025-12-26-tsmc-boosts-cowos-capacity) — Data from FinancialContent and SiliconAnalysts indicates that NVIDIA accounts for approximately 60% of TSMC's CoWoS capacity (SiliconAnalysts estimates about 595,000 wafers). Taiwanese media reports this reached 70% in 2025, with the top three customers (NVIDIA, Broadcom, AMD) collectively accounting for over 85%.

[^10]: [Foxconn's AI rack assembly market share exceeds 40%](https://vocus.cc/) — Eurasia Research estimates that Foxconn (Ingrasys) is responsible for the GPU modules, switch boards, compute boards, and cabinet systems of the GB200 NVL72, with a market share exceeding 40%. Its plant in Tainan was recognized by the World Economic Forum as the world's first AI server lighthouse factory (December 2023).

[^11]: [Quanta holds over half of the market share in top 50 data centers](https://www.artificialintelligence-news.com/news/ai-servers-transform-taiwan-manufacturing-giants/) — AI News reports that Quanta (QCT) is responsible for L10 and L11 integration, holding over 50% market share among the top 50 cloud data centers, making it the world's second-largest server assembler.

[^12]: [Wistron's new AI plant in Zhubei fully booked by NVIDIA orders](https://vocus.cc/) — Industry reports state that Wistron is responsible for HGX/DGX, and its new AI campus plant in Zhubei has been 'completely booked by strong orders from NVIDIA.'

[^13]: [Taiwanese companies' AI server gross margin earnings call data](https://www.cnyes.com/) — FY2025–FY2026 quarterly earnings calls: Foxconn Q1 FY2026 gross margin 6.18% (AI servers accounted for over 50% of cloud network revenue); Quanta 4.78% (a quarterly decrease of 1.54 percentage points, a nearly 15-quarter low); Wistron 5.21%; Wiwynn 7.2% (compared to 9.4% in the same period last year).

[^14]: [Gross margins of Taiwanese tier-2 suppliers (Eurasia Research)](https://vocus.cc/) — Taiwanese companies closer to the technology end actually have higher margins: Delta Electronics (power/cooling) holds over 60% market share in AI server power supplies, with a Q1 FY2026 gross margin of 37%; Unimicron (ABF substrate) holds over 70% market share in AI ASIC substrates and is currently the sole supplier for NVIDIA CoWoP boards, with an estimated gross margin of 21.3%.

[^15]: [Morgan Stanley: Declining Value-Added Gross Margins for ODM Assembly](https://newtalk.tw/) — Newtalk cites a Morgan Stanley report from May 22, 2026, stating that the value-added gross margin for ODM full-system assembly declined from 2.7% for GB300 to approximately 1.9% for VR200; meanwhile, the value-added amount per ODM rack increased from approximately US$108,000 for GB300 to US$149,600 for VR200. Note: This refers to full-system assembly value-added gross margin, which is a different dimension from overall company gross margins (5–7%).

[^16]: [Taiwan Insight: Most People Do Not Feel the Benefits of Taiwan's Prosperous Economy](https://taiwaninsight.org/) — Min-Hua Chiang from the University of Nottingham wrote on January 12, 2026: "most people in Taiwan did not feel the benefits of the thriving economy." "The top 10% earners in Taiwan received 48% of total income, whereas the bottom 50% only received 12%." The estimated economic growth rate for 2025 is 7.37%, placing it in the global top tier.

[^17]: [The Reporter: K-shaped Divergence Under the AI Prosperity](https://www.twreporter.org/) — An op-ed by Wang Ying-da in The Reporter on June 11, 2026: "Directly employed personnel in the main growth chains of AI, semiconductors, and the electronics supply chain account for less than 10% of the total workforce." "The total monthly salary per person in the catering industry is NT$38,484, which is only 34.6% of that in the electronic components manufacturing industry." The proportion of electronics-related industries in manufacturing revenue rose from 58.0% to 64.7%.

[^18]: ["The Nvidia Way": Only Thirty Days Away from Bankruptcy](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Based on Tae Kim's 2024 work and the Acquired/Sequoia podcast, NVIDIA's internal motto is "Our company is thirty days from going out of business" (used to open monthly company meetings); in August 1997, when the RIVA 128 was shipped, the company had only about one month's worth of wages left. This is an English motto and has no verbatim Chinese version.

[^19]: [SEGA's US$5 Million Saved NVIDIA](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Based on the Acquired podcast and early NVIDIA historical records, it was a US$5 million payment from SEGA in the late 1990s that truly rescued NVIDIA from its financial crisis, rather than Taiwan, clarifying the romanticized narrative that "Taiwan saved NVIDIA."

[^20]: [Jensen Huang Wrote to Morris Chang Seeking Foundry Services](https://www.ettoday.net/) — ETtoday reports that around 1996, Jensen Huang wrote to TSMC founder Morris Chang, asking "whether TSMC could manufacture NVIDIA's first chip," and in 1998, the two parties officially signed a cooperation agreement, making TSMC its primary foundry.

[^21]: [TSMC's Mi Yu-chieh: Deep Cooperation Began in 1997](https://technews.tw/) — TechNews reported on May 19, 2025, that TSMC's Mi Yu-chieh recalled: "The deep cooperation began at a critical moment, which was 1997. TSMC founder Morris Chang personally contacted NVIDIA founder Jensen Huang to respond to NVIDIA's request for foundry services."

[^22]: [The Scene of Jensen Huang Answering Morris Chang's Call (Second-hand Account)](https://www.businessweekly.com.tw/) — A manga adaptation excerpt from Business Weekly recounts that when Jensen Huang received a call from Morris Chang, he shouted to those around him, "Everyone! Quiet down! It's Morris Chang calling!" This is a second-hand account and the tone may not be precise.

[^23]: [A 1998 TSMC Process Error Nearly Ruined NVIDIA](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Based on the Acquired podcast and early NVIDIA historical records, a chemical process error at TSMC in 1998 caused a large batch of NVIDIA chips to be scrapped, nearly dragging the company down again—confirming the two-way symbiotic framework that "Taiwan is the manufacturing lifeline rather than a bankruptcy savior."

[^24]: [AlexNet Trained Using Two GTX 580s](https://en.wikipedia.org/wiki/AlexNet) — According to Wikipedia and Tom's Hardware, in 2012, Alex Krizhevsky used two NVIDIA GTX 580 graphics cards in his parents' bedroom to train AlexNet, reducing the ImageNet image recognition error rate from 26% to 15.3%, leading the runner-up by 10.8 percentage points, proving GPUs are deep learning engines. CUDA was released in 2006.

[^25]: [Blackwell/Rubin 100% Reliant on Taiwan's CoWoS-L](https://finance.biggo.com/news/) — Industry analysis (citing the Financial Times) states that from 2025 to 2027, NVIDIA's most advanced AI GPUs are 100% bottlenecked by TSMC's CoWoS-L production lines within Taiwan, from manufacturing to final packaging.

[^26]: [TSMC Controls Approximately 90–92% of Global Advanced Processes](https://www.csis.org/analysis/countering-chinas-challenge-american-ai-leadership) — CSIS analysis shows that TSMC produces approximately 92% of the world's most advanced (below 5nm) semiconductors, with advanced packaging capacity exceeding the sum of all competitors; nearly 90% of its customers rely on Taiwan, including Apple, Amazon, Google, NVIDIA, and Qualcomm.

[^27]: [NTUST's Yuntsai Chou: TSMC Foundry Diversification Impossible in Short Term](https://www.sciencedirect.com/) — ScienceDirect 2025 research by Yuntsai Chou (National Taiwan University of Science and Technology): "Taiwan's supply chain would be particularly vulnerable to a quarantine initiated before 2027" "Diversifying TSMC foundries is not feasible in the short term. Building a new leading-edge fab takes 3–4 years and costs $10B+." TSMC aims for mass production of 2nm in Arizona by 2030.

[^28]: [United Daily News: The 'Two Trillion Twin Stars' Become a 'Two Trillion Heartbreaking Industry'](https://udn.com/) — United Daily News reviews the 'Two Trillion Twin Stars' policy: "The panel manufacturers and semiconductor memory manufacturers that once flourished saw massive losses after a few years due to international market oversupply, leading netizens to mock them as 'Mao Shan Taoists' (a pun on Mao San Dao Si, meaning gross margins of only 3% to 4%), turning the 'Two Trillion Twin Stars Industry' into a 'Two Trillion Heartbreaking Industry'." The panel and DRAM sectors were hollowed out due to R&D investment being only 6% (far lower than the 10–21% in Korea, Japan, USA, and Europe).

[^29]: [SMIC's 5nm Yield Only One-Third of TSMC's](https://technews.tw/2025/03/28/) — TechNews report on March 28, 2025: "For the same manufacturing process, SMIC's 5nm wafers are 50% more expensive than TSMC's, and yields are only 33% of TSMC's because they only use DUV equipment," having claimed mass production in December 2025, lagging by approximately five years.

[^30]: [NVIDIA Invests $5 Billion in Intel to Secure Packaging Capacity](https://www.intel.com/) — In December 2025, NVIDIA acquired approximately a 5% stake in Intel, with the true purpose being to "ensure priority access to Intel's advanced packaging capacity in the United States," evaluated for use with the 2028 Feynman architecture to respond to TSMC's CoWoS bottlenecks. This is a long-term hedge, not a short-term replacement.

[^31]: [TSMC Arizona Packaging Plant AP1 to Mass Produce in 2028](https://www.tomshardware.com/) — Industry reports state that TSMC's Arizona AP1/AP2 packaging plants will break ground in early 2026, with AP1 expected to mass produce in 2028. Currently, 100% of chips (including those manufactured in Phoenix, Arizona) must still be shipped back to Taiwan for packaging. Amkor's Arizona plant is set for mass production in early 2028.

[^32]: [PTI's PiFO Packaging Benchmarked Against CoWoS-L](https://www.trendforce.com/news/) — TrendForce, November 10, 2025: "PiFO advanced packaging technology—benchmarked against TSMC's CoWoS-L—has emerged as the industry's top alternative", featuring better heat dissipation with glass substrates and production costs approximately 30% lower; several US AI chipmakers are rushing to seek assistance, with orders already booked through 2027. However, the recipients are "other US AI chipmakers," not explicitly NVIDIA's main GPUs.

[^33]: [TrendForce: CoWoS Gap Narrowing via TSMC's Own Capacity Expansion](https://www.trendforce.com/news/) — TrendForce, June 15, 2026: "the CoWoS supply-demand gap is expected to narrow significantly from around 20% currently to about 10% by the end of 2026", with monthly capacity potentially reaching a record high of 120,000 to 140,000 wafers in 2026. The method for narrowing the gap is TSMC's own expansion, not replacement suppliers filling the void.

[^34]: [Shin Kong Life Won T17/T18 Surface Rights in Beitou Technology Park in 2021](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA: In 2021, the Taipei City Government auctioned the surface rights for Beitou Technology Park T17 and T18 (totaling 3.89 hectares) for 50 years (removing the investment proposal requirement). Shin Kong Life was the sole bidder, winning T17 for NT$2.8 billion and T18 for NT$1.6 billion (totaling NT$4.4 billion), which remained idle for three years.

[^35]: [Jensen Huang Announces Constellation Headquarters to Settle in Beitou Technology Park at Computex 2025](https://focustaiwan.tw/business/202505190009) — Focus Taiwan: At Computex in May 2025, Jensen Huang announced that NVIDIA's overseas headquarters, "Constellation," is eyeing the Beitou Shilin Technology Park, with an investment exceeding NT$40 billion, construction starting in 2026, operation in 2030, and providing over 10,000 jobs.

[^36]: [NVIDIA, Shin Kong Life, and Taipei City Government Deadlocked for Five Months](https://news.pts.org.tw/article/777650) — PTS: Because the T17/T18 surface rights in Beitou Technology Park are held by Shin Kong Life, and public-use surface rights cannot be transferred directly, the three parties were deadlocked over land acquisition for about five months.

[^37]: [Taipei City Council Passes NT$4.434 Billion Termination Fee](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA: On November 12, 2025, the Taipei City Council passed without objection a termination fee of NT$4,434,064,085 (NT$4.434 billion) to be paid by the city government to Shin Kong Life to reclaim the land; surface rights were canceled on December 28.

[^38]: [You Shu-hui Criticizes Shin Kong Life's Termination Bill](https://www.nextapple.com/) — ETtoday (verified via WebFetch): KMT Councilor You Shu-hui stated verbatim: "When I saw that within Shin Kong Life's 8-page bill, even costs for weeding, environmental maintenance, logo adjustments, and scrivener fees must be reimbursed by the Taipei City Government, I could only smile bitterly... Even the logo adjustment costs from the merger of Taishin and Shin Kong Life are to be paid by the Taipei City Government? Truly mind-boggling... _sighs three times in helplessness_." Subsequent comment: "The bill provided by Shin Kong Life is absurd, but the bigger picture must take precedence."

[^39]: [Law in Plain Language: Council Parties Harmoniously Pass Termination Agreement](https://plainlaw.me/) — Law in Plain Language movement, "On November 12, the Taipei City Council deliberated and passed the NT$4.434 billion termination fee proposal; during the process, all parties were harmonious, with the Democratic Progressive Party caucus even shouting 'Support NVIDIA, sign the contract as soon as possible,'" while Speaker Tai Shih-chin "had no objections and recorded it for the record," followed by applause from the floor.

[^40]: [Analysis of the NT$4.434 Billion Termination Fee Composition](https://www.nextapple.com/) — ETtoday News and outsourced accountants for the Taipei City Government calculated that Shinju originally paid approximately NT$3.3 billion (due to 3 years of non-construction), while the proposed termination bill was NT$4.47 billion (including weeding fees, logo adjustment fees, and fencing fees); after accountants deducted NT$40 million, it was set at NT$4.434 billion, of which Shinju's own costs and already paid taxes totaling NT$1.441 billion will be broadly absorbed by NVIDIA.

[^41]: [Urban Development Committee Passes Constellation Starship-style Headquarters Design](https://www.cna.com.tw/news/) — CNA, January 26, 2026: T17 (2.29 hectares) and T18 (1.6 hectares) will be merged, with the building coverage ratio increasing from 50% to 70%, a floor area ratio of 300%, and a height of 119.5 meters; the design mimics the American headquarters' 'Starship' shape, featuring an 80% green coverage rate with a capacity for approximately 4,000 people, scheduled to break ground in late 2026 and open in 2030.

[^42]: [NVIDIA Currently Has Approximately 1,800 Employees in Taiwan](https://www.digitimes.com/news/a20250519PD231/) — Media outlets such as Digitimes estimate that NVIDIA's Neihu office in Taipei (No. 8 Jihu Road) currently has approximately 1,800 employees and operates three branch companies; this is a media estimate and not an official figure.

[^43]: [NVIDIA AI Innovation R&D Center Project](https://focustaiwan.tw/business/202505190009) — Focus Taiwan and the Ministry of Economic Affairs: NVIDIA was approved for the 'AI Innovation R&D Center Project' in 2021, with a total investment of NT$24.3 billion and government subsidies of NT$6.7 billion, aiming to hire a new R&D team of 1,000 people between 2022 and 2027.

[^44]: [Establishment of NVIDIA Taiwan Classic Co., Ltd.](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA: NVIDIA established 'NVIDIA Taiwan Classic Co., Ltd.' in November 2025, increasing its capital from NT$1 billion to NT$3.3 billion; it is an independent legal entity capable of autonomous tax payment and asset holding.

[^45]: [S&P: TSMC's Electricity Consumption Could Reach 23.7% of Taiwan by 2030](https://theinitium.com/20250912-international-tsmc-energy-explainer/) — The Reporter and S&P Global: TSMC's electricity consumption in 2023 was 24.775 billion kWh, accounting for 8.96% of Taiwan (16.2% of the industrial sector); in 2024, consumption reached 27.456 billion kWh with renewable energy at only 14.1%; S&P predicts electricity consumption could reach 23.7% of Taiwan's total by 2030.

[^46]: [Greenpeace: 'Shadows After the Chip Glory'](https://www.greenpeace.org/taiwan/press/44037/) — Greenpeace report dated April 10, 2025 (verbatim): Global electricity consumption for AI chip manufacturing increased from 218 GWh to 984 GWh (a more than 3.5-fold annual increase); Taiwan's electricity consumption surged to 375.8 GWh, "accounting for as much as 38% of the global total"; TSMC's AI chip carbon emissions reached 185,700 metric tons, making it a "carbon emission champion"; NVIDIA was rated F; supply chain emissions increased from 3.51 million tons to 6.91 million tons over three years, "merely shifting the supply chain's carbon emissions and pollution onto other parts of the world."

[^47]: [Tainan Reclaimed Water Almost Entirely Allocated to TSMC](https://theinitium.com/20250912-international-tsmc-energy-explainer/) — The Reporter: TSMC's daily water usage exceeds 200,000 tons (Hsinchu Science Park 56,000; Central Taiwan Science Park 53,000; Southern Taiwan Science Park 99,000); the four reclaimed water plants in Tainan provide 81,000 tons per day, which is "almost entirely allocated to TSMC."

[^48]: [Chia-Nan Farmland Suspended Irrigation Twice in 2021 and 2023 to Provide Water for Semiconductors](https://theinitium.com/) — Reports from The Reporter and others: Farmland in the Chia-Nan region had irrigation suspended twice in 2021 and 2023 to divert irrigation water for use by the semiconductor industry.

[^49]: [One 12-inch Wafer Requires 8,327 Liters of Water](https://www.greenpeace.org/taiwan/) — Greenpeace and industry data: Manufacturing one 12-inch wafer requires approximately 8,327 liters of water.

[^50]: [60,000 Jobs in Beishi Science Park Compete for 1,476 Residential Units](https://house.udn.com/house/story/123590/8769929) — Economic Daily News Real Estate: The Taipei City Department of Economic Development estimates the resident workforce in the Beishi Science Park could reach 60,000; however, 591 statistics show only about 1,476 available residential units, with residential land accounting for only 13.8% of the entire area.

[^51]: [New Projects in Core Beishi Science Park Areas Exceed NT$1.5 Million per Ping](https://www.ctee.com.tw/news/20260603701575-430601) — Commercial Times report from June 2026: Transaction prices for new projects in core Beishi Science Park areas have exceeded NT$1.5 million per ping; "60,000 people competing for 1,500 units," with locals worrying about Neihu-style traffic jams and questioning "how prices can rise when the company hasn't even broken ground."

[^52]: [Actual Price Registration: Shilin District Residential Highest Transaction at NT$1.88 Million per Ping](https://lvr.land.moi.gov.tw/) — Ministry of the Interior Real Estate Transaction Price Query Service: In 2025, the highest transaction for a residential building in Shilin District was NT$570,400 per square meter (approximately NT$1.88 million per ping, located at No. 39 Jihu Road, with a total price of NT$447 million), with multiple entries exceeding NT$1.5 million per ping. Note: These are luxury residences in Tianmu and Shilin urban areas, not within the Beishi Science Park itself.

[^53]: [Industry: Poor Amenities in the Park Cause One-Third of Employees to Resign](https://house.udn.com/house/story/123590/8769929) — United Daily News Real Estate citing an anonymous industry source: "Due to poor amenities, many employees are unwilling to move to the park with the company... even after moving, one-third of employees resign due to inconvenient transportation"; Transportation Bureau Director Hsieh Ming-hung stated that the city is evaluating adding three new operational routes for Beishi Science Park.

[^54]: [PTT Anonymous Public Opinion: Switching to NVIDIA Themes](https://www.ptt.cc/) — PTT anonymous discussions (untraceable to individuals, used as anonymous public opinion): "Previously, the TSMC effect was getting old; now they've just switched to NVIDIA themes." "A lot of engineers in Neihu live in other counties; if NVIDIA comes to Taipei Knowledge Park, will everyone move in? The logic doesn't hold up."

[^55]: [Debate on Silicon Shield vs. Silicon Trap](https://www.researchgate.net/) — A 2025 ResearchGate study titled "Silicon Shield or Silicon Trap?" explores the duality of Taiwan's chip concentration, acting as both a deterrent protection (Silicon Shield) and an incentive for aggression/single point of failure (Silicon Trap).

[^56]: [Counterarguments to Broken Nest / Scorched Earth Strategies](https://thenewslens.com/) — The News Lens and US Army War College Parameters (McKinney & Harris, 2021) regarding the "Broken Nest" discourse and counterarguments: "Economic self-harm, even if successful in deterring China in the short-term, may only delay Chinese aggression until China can meet domestic semiconductor production goals" and "it is unlikely that the Taiwanese public would view such a sabotage as in the country's own interests".

[^57]: [TSMC US Expansion: US$165 Billion](https://www.foreignaffairs.com/) — TSMC announced a total investment of US$165 billion (US$65 billion plus US$100 billion) to expand facilities in Arizona, USA, to diversify geopolitical risks.

[^58]: [MIT Technology Review: Taiwan's Silicon Shield May Be Weakening](https://www.technologyreview.com/) — MIT Technology Review, August 15, 2025, "Taiwan's silicon shield could be weakening": "Now some Taiwan specialists and some of the island's citizens are worried that this 'silicon shield,' if it ever existed, is cracking." Expressing concern that the relocation of production capacity dilutes Taiwan's local leverage.

[^59]: [Bonnie Glaser: Taiwan's Ecosystem Is Difficult to Replicate](https://www.technologyreview.com/) — MIT Technology Review quoting Bonnie Glaser of the German Marshall Fund: "The ecosystem they created is truly unique. It's a function of the talent pipeline, the culture, and laws in Taiwan; you can't easily replicate it anywhere."

[^60]: [Paul Triolo: Arizona Will Never Reach That Level](https://www.technologyreview.com/) — MIT Technology Review quoting technology policy expert Paul Triolo on TSMC's Arizona plant: "Arizona ain't that yet, and never will be."

[^61]: [Jensen Huang: Taiwan Is One of the Most Important Countries in the World](https://www.cna.com.tw/) — Multiple reports from CNA; on May 29, 2024, Jensen Huang stated publicly in Taiwan: "Taiwan is one of the most important countries in the world."

[^62]: [Computex 2024 NTU Speech: Taiwan Is an Unsung Hero and a Pillar of the World](https://www.tbotaiwan.com/) — Full transcript of Jensen Huang's 2024 Computex speech at NTU, including the closing video verbatim: "Taiwan is an unsung hero, yet it is a pillar of the world." "Thank you, Taiwan!" "Taiwan is the hub of our most precious partners; everything at NVIDIA starts here."

[^63]: [Taiwan Affairs Office's Chen Bin-hua Responds to Jensen Huang's Remarks](https://zh.wikinews.org/) — Wiki News: China's Taiwan Affairs Office spokesperson Chen Bin-hua (18 days after the incident): "Regarding such extremely erroneous remarks, people and netizens in mainland China have expressed strong dissatisfaction. Taiwan has never been a country... I hope he takes time to study his lessons."

[^64]: [CNA: Mainland Media Silences Jensen Huang's 'Taiwan is an Important Country' Remark](https://www.cna.com.tw/) — CNA, June 3, 2024: "Local financial media have made many related reports, yet there is no mention of Jensen Huang stating that 'Taiwan is an important country,' appearing to omit a sensitive issue usually regarded as a 'top priority.'"

[^65]: [Expert: China Needs NVIDIA, But NVIDIA Does Not Need China](https://www.voacantonese.com/a/china-s-media-turned-a-blind-eye-to-jensen-huang-s-statement-20240607/7646642.html) — Voice of America Cantonese, quoting expert commentary analyzing how the silencing of Jensen Huang's "Taiwan is an important country" remarks by Chinese financial media reflects the asymmetric relationship that "China needs NVIDIA, but NVIDIA does not need China."

[^66]: [Lai Ching-te: Top Five Global Computing Hubs and Sovereign AI](https://www.bnext.com.tw/article/79391/sovereign-ai) — Digital Age: In October 2025, Lai Ching-te proposed the goal of making Taiwan one of the "top five global computing hubs" and developing "Sovereign AI."

[^67]: [Foxconn to Build National Supercomputer with 10,000 Blackwell Chips](https://blogs.nvidia.com.tw/blog/foxconn-ai-factory-tsmc-taiwan-nvidia/) — NVIDIA Taiwan Blog: Foxconn (Big Innovation Company) is building a national supercomputer in Kaohsiung using 10,000 Blackwell chips with over 90 exaflops of performance, collaborating with TSMC and the National Science and Technology Council to create Taiwan's first AI factory.

[^68]: [Executive Yuan's New Top Ten AI Infrastructure Projects](https://iknow.stpi.niar.org.tw/post/Read.aspx?PostID=21832) — STPI iKnow: The Executive Yuan's "New Top Ten AI Infrastructure Projects" plans to invest over NT$100 billion before 2040, aiming for an output value of NT$15 trillion.

[^69]: [TAIDE is like a high schooler, while international giants are at the graduate level](https://www.cw.com.tw/article/5137534) — CommonWealth Magazine: Taiwan's local language model TAIDE is described as being "like a high schooler, whereas international giants have reached the graduate level." TAIDE's entire annual budget is even less than the single training cost of an international model; TAIDE started with 9 units (72 chips) of H100.

[^70]: [South Korean government procures 260,000 GPUs](https://www.cw.com.tw/) — CommonWealth Magazine and industry reports: The South Korean government directly procured 260,000 GPUs, contrasting with Taiwan's relative hesitation in policy decision-making.

[^71]: [Jensen Huang at Computex 2026: Annual spending in Taiwan is approximately US$150 billion](https://cryptobriefing.com/nvidia-150b-taiwan-silicon-shield-ai/) — Cryptobriefing and Reuters: At Computex 2026, Jensen Huang revealed that NVIDIA's annual spending in Taiwan is approximately US$150 billion (compared to only US$10–15 billion five years ago). Vera Rubin supply chain partners have doubled, including 150 Taiwanese companies; TSMC produces approximately 90% of the world's most advanced processes.

[^72]: [CNA — NVIDIA Market Capitalization](https://www.cna.com.tw/news/afe/202612160014.aspx) — In December 2026, NVIDIA's market capitalization was approximately US$2.86 to US$3.31 trillion, no longer being number one globally; the five-trillion mark was a historical event on October 29, 2025.

[^73]: [CNA — Taipei Science Park Urban Planning Review](https://www.cna.com.tw/news/afe/202612030153.aspx) — On December 3, 2026, the urban planning review approved the continuous diaphragm wall, with construction estimated to begin in 2027.

[^74]: [Digitimes — TSMC Electricity Consumption](https://technews.tw/2026/08/24/tsmc-global-power-consumption-climbs-2025-28-8-billion-kwh-10-percent-taiwan-annual-total/) — In 2025, global electricity consumption was 28.77 billion kWh; Taiwan's plants consumed approximately 25.8 billion kWh, accounting for about 9.1% of Taiwan's total.
