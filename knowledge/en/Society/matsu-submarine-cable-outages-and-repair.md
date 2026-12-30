---
title: 'Matsu''s Submarine Cable Outages and Repairs: Backup Can Be Built, but the Repair Ship Still Waits in a Foreign Queue'
description: 'Both of Matsu''s submarine cables failed in February 2023, and one LINE message took fifteen minutes to send. When both failed again in 2025, residents could still pay by card: microwave backup had grown to 12.6 Gbps and satellites were added. Repairs have not sped up. Taiwan waits for foreign repair ships and calm seas, and domestic cable repairs average 108 days.'
date: 2026-12-30
category: 'Society'
tags:
  [
    'Submarine Cables',
    'Matsu',
    'Communications Resilience',
    'Whole-of-Society Defense Resilience',
    'Chunghwa Telecom',
    'Ministry of Digital Affairs',
    'Gray Zone',
  ]
subcategory: '社會韌性'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-30
lastHumanReview: false
readingTime: 14
researchReport: reports/research/2026-12/馬祖海纜斷線與修復.md
image: '/article-images/society/dongyin-harbor-village-2017.webp'
imageCredit: '大頭家族'
imageLicense: 'CC BY-SA 2.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg'
curation: incubating
rationale:
  why_this_hook: 'Open with a LINE message that took fifteen minutes to send in 2023, then the 2025 double failure when card payments still worked, so readers first feel what the backup investment achieved before seeing the repair queue that was never fixed.'
  whats_excluded: 'No landing stations, equipment rooms, microwave sites, or break-point distances, and no list of cables currently out of service (sensitive facilities; link to the Ministry of Digital Affairs page when needed). The international cable network and geopolitics belong to the Submarine Cables article. War-game and exercise inferences are out of scope. The claim that a Korean company withdrew from a 2023 repair tender rests on a single "reportedly" and is not used.'
  where_it_hedges: 'The 2023 figure of "4 months and 23 days" for No. 2 comes only from former deputy minister Herming Chiueh in an interview. The vessels behind the 2023 double failure are only the NCC''s "preliminary suspicion." The Hong Tai 58 account stops at the court''s finding of indirect intent and does not extend to who may have directed it. Chunghwa Telecom and the ministry describe the same cable''s status differently, and both are shown.'
  whos_pushing_back: 'Readers who think the core issue is deliberate Chinese sabotage and find the attribution too cautious; readers who take the official "unaffected" at face value and think the article amplifies local complaints; readers who think the government should build its own repair ship, and those who think that would be a waste.'
translatedFrom: 'Society/馬祖海纜斷線與修復.md'
sourceCommitSha: '73287583ad'
sourceContentHash: 'sha256:193baf00deb45d7b'
sourceBodyHash: 'sha256:a2f1c0d5acc83d39'
translatedAt: '2026-12-30T17:10:00+08:00'
---

# Matsu's Submarine Cable Outages and Repairs: Backup Can Be Built, but the Repair Ship Still Waits in a Foreign Queue

![Dongyin's harbor and the village on the hillside above it, an orange tugboat crossing the harbor in the foreground, blue sea on a clear day](/article-images/society/dongyin-harbor-village-2017.webp)
_Dongyin, the northernmost of the Matsu Islands, in the summer of 2017. When the cables were damaged in the spring of 2026, it ran on microwave links alone for more than twenty days. Photo: 大頭家族, CC BY-SA 2.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg)._

In February 2023, Lii Wen (李問), a Matsu resident who chairs the Democratic Progressive Party's Lienchiang County chapter, described what sending a message was like at the time: "Just one text message on LINE took 15 to 20 minutes to get through."[^1]

That winter, the two submarine cables linking Taiwan's main island to Matsu broke one after the other within six days. Online banking stopped, electronic payments failed, and hotel booking sites would not load. Residents bundled in coats gathered outside Chunghwa Telecom's service office just to catch a slightly faster Wi-Fi signal.[^1]

Two years later, in February 2025, the same two cables failed again, one after the other. This time, the Ministry of Digital Affairs press release said local residents could "continue to use ATM withdrawals, credit cards, online transactions, and other services needed for daily life" while repairs were underway.[^2]

> **30-Second Overview:** Matsu communicates with Taiwan's main island through two submarine cables (Taiwan-Matsu No. 2 and No. 3), and a third was added in September 2026. When both cables failed in 2023, the backup microwave link carried only 2.2 Gbps, about a quarter of normal peak usage, and Matsu spent nearly 50 days in which typing meant waiting. The government then paid to expand microwave capacity and deploy satellite terminals. When both cables failed again in 2025, microwave capacity of 12.6 Gbps exceeded the usual peak of 9.5 Gbps, and officials said service held. The backup layer has been rebuilt. How quickly the cables themselves are repaired still depends on when a foreign repair ship can be scheduled and when the weather allows it. Taiwan has no repair ship of its own, domestic cables are repaired after international ones, and the average domestic repair takes 108 days.

## Operator Says "Fiber Fault," Ministry Says "Cable Cut," for the Same Cable

The first difficulty in reading cable news is that the same event comes with several descriptions.

A submarine cable carries more than one optical fiber. When a trawl net or an anchor damages a few fibers, the rest can still carry traffic; this is a "fiber fault" (芯線障礙). In October 2025, the trawl net of a Chinese fishing boat snagged an anchor hook left on the seabed by an old shipwreck and, in the struggle, destroyed "two of the fibers" in the Taiwan-Matsu No. 2 cable. That is the wording the court judgment used.[^3] Only when none of the fibers can carry traffic is it called a "cable cut" or "total failure." After a total failure, traffic shifts to microwave or satellite. Service continues but bandwidth falls short: pages load slowly and videos buffer, which is "degraded service." The "internet blackout" that headlines often use applies only when users can send or receive nothing at all.

The trouble is that different people use these four terms. Early on January 22, 2025, the Taiwan-Matsu No. 2 cable developed a fault. The Ministry of Digital Affairs held a press conference that morning and said both Taiwan-Matsu cables appeared to have suffered "natural deterioration."[^4] A later press release stated that No. 2 had experienced repeated "fiber breaks" since October 2024 and that the remaining fibers could still sustain communications.[^2] Chunghwa Telecom's timeline for the same cable listed partial fiber breaks on September 22, 2024, and January 22, 2025, a total failure only on February 16, and said that after the total failure "communications between Taiwan and Matsu were not affected."[^5] On October 6, 2026, No. 2 failed once more. Chunghwa Telecom's notice said a "fiber fault occurred,"[^14] while the row for the same cable on the same day in the ministry's fault status table read "cable cut."[^26]

> 📝 **Curator's Note**
> When you see "the cable is cut," ask three questions first. Were a few fibers lost, or the whole cable? Is there a second cable along the same route? How many people can the backup bandwidth carry? The answers decide whether island residents spend those days with "a bit slow" or with "fifteen minutes to send a message." Operator notices, ministry press releases, local reporters, and residents often answer different questions, so every status word has to be read alongside who said it.

## Microwave Backup Grew From 2.2 to 12.6 Gbps

In 2023, the No. 2 cable broke first, on the evening of February 2, leaving Matsu with the No. 3 cable. At noon on February 8, No. 3 broke as well,[^6] and Matsu was left with microwave alone.

Microwave sends signals from one antenna to another without crossing the seabed, but its bandwidth is far smaller. The microwave link between Taiwan and Matsu carried only 2.2 Gbps at the time. Chunghwa Telecom expanded it to 3.8 Gbps on an emergency basis in March, still far below Matsu's normal peak usage of 8 Gbps; the wait for a text message shrank from fifteen minutes to one or two minutes.[^1] The No. 3 cable was not repaired until March 31, so the period of degraded service lasted roughly 50 days.[^1]

After that, backup became engineering that someone paid for. Chunghwa Telecom built new microwave stations, and in December 2023 it raised microwave bandwidth from Taiwan to Matsu to 10.6 Gbps, which the company said was enough to back up all Taiwan-Matsu traffic.[^7] Starting in 2023, the Ministry of Digital Affairs also subsidized telecom operators to build four more pairs of microwave systems.[^8] By the time No. 2 failed completely again in February 2025, microwave capacity stood at 12.6 Gbps, above Matsu's usual traffic peak of 9.5 Gbps, with priority given to government agencies, banks, and hospitals.[^2]

```tw-bars
Microwave backup between Taiwan and Matsu grew more than fivefold in three years
February 2023, both cables down | 2.2 Gbps
March 2023, emergency expansion | 3.8 Gbps
December 2023, new microwave stations online | 10.6 Gbps
*February 2025, both cables down again | 12.6 Gbps | above the usual peak of 9.5 Gbps
Sources: PTS P# News Lab, iThome citing Chunghwa Telecom, Ministry of Digital Affairs press release
```

Satellites form the third layer. By September 2026, the ministry had deployed nine OneWeb low-Earth-orbit terminals and one SES medium-Earth-orbit terminal in Matsu, and planned for Amazon Leo low-Earth-orbit service to begin in the second quarter of 2027.[^8] Kenny Huang (黃勝雄), chairman and CEO of the Taiwan Network Information Center (TWNIC), considers Matsu's two cables adequate backup for each other under normal conditions: "If one breaks, the other can carry 100% of the load, but if both break together it's a very different story; (data traffic) is effectively zero." He is cautious about what satellites can do: "Has any country anywhere switched its traffic from submarine cables to satellites? Commercially, it has never happened."[^9] A figure from the U.S. Federal Communications Commission offers a reference point: satellites account for 0.37% of U.S. international communications capacity.[^10] Satellites keep the government and critical institutions connected in the worst case. They cannot carry an island's everyday internet use.

In September 2026, Minister of Digital Affairs Lin Yi-jing (林宜敬) looked back on this period. He said Matsu had "experienced two total failures of its submarine cables," in 2023 and 2025, and that the second time, because microwave had been expanded in advance and satellites deployed, "there was no internet blackout."[^11]

## Officials Said Service Was Unaffected While Beigan's Township Office Waited on Its Documents

Which layer "unaffected" refers to depends on where you stand.

On the morning of January 22, 2025, Beigan Township chief Wu Chin-ping (吳金平) told a PTS reporter: "After the cable broke, our document system and things like that lagged and got slower online. If there's an important official document, we can't see it and handle it right away, and that's a real problem." In the same report, Matsu resident Chou Hsiao-ma (周小馬) said the internet had gone down for a while and was now being held up by microwave, "but if everyone uses the internet at peak hours, there might still be a little impact."[^4] The official line that day was that microwave provided full backup. Both accounts were true: cash withdrawals, card payments, and basic internet access were preserved, while the document system and peak-hour use slowed down.

![Administrative map of the Matsu Islands, with Nangan, Beigan, Juguang, and Dongyin townships shown in different colors; Dongyin sits in the upper right, separated from the other three by open sea](/article-images/society/lienchiang-county-map-2019.webp)
_Lienchiang County's four townships and five main islands. Dongyin lies farthest north, separated from Nangan and Beigan by a stretch of sea. Which cable segment breaks determines which township is hit first. Map: Momocalbee, CC BY-SA 4.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lienchiang_County_Map.svg)._

In 2026 the gap opened in Dongyin. The No. 2 cable failed completely on March 7,[^12] and the segment of No. 3 linking Dongyin to Beigan was also damaged. For more than twenty days, internet and communications in Dongyin Township "relied entirely on the microwave backup system," and cable television could not return to normal until both cables were repaired. On May 21, Chen Tzu-lin (陳子驎), speaker of the Dongyin Township Council, led council members to Chunghwa Telecom's Dongyin service center to ask about repair progress.[^13] No. 2 was not restored until May 25, 79 days after the total failure.[^12] That same year, Chunghwa Telecom's fault notices for both No. 3 and No. 2 stated that "traffic was rerouted immediately and customer service was not affected."[^14]

Read together, these accounts show that the backup was designed to protect critical services and ordinary internet use, and it did. Television signals, high-bandwidth use, and smooth peak-hour performance were never part of what the backup promised. The official "unaffected" measured the former; the Dongyin council cared about the latter. This article found no systematic speed-test records from the outage periods, so how much slower things actually got can only be pieced together from local reporting and the words of the township chief and residents.

## Repair Ships Come From Abroad, and Domestic Cables Wait Their Turn

However well the backup holds, it only holds. What actually gives Matsu its internet back is the moment the cable is hauled onto a ship, spliced, and returned to the seabed, and Taiwan cannot decide how soon that moment comes.

Taiwan has no cable repair ship of its own. Chunghwa Telecom belongs to two cable maintenance arrangements, the Yokohama zone and the Southeast Asia and Indian Ocean zone, which together have "six cable ships that can come to Taiwan for repairs," registered in countries such as Japan, South Korea, and Singapore. If several cables in the same zone fail at once, they queue according to the maintenance rules.[^9] In January 2025, the TPE international cable off Taiwan's northeast coast broke. The Japanese repair ship KDDI Ocean Link arrived on January 13 and finished the repair on the evening of January 20. At the same time, the two Taiwan-Matsu cables had requested the Singapore-registered Cable Retriever, whose progress depended on sea conditions.[^9]

International cables are repaired faster because they are jointly owned by multiple telecom carriers, and those carriers also jointly fund the repair fleet. Former Deputy Minister of Digital Affairs Herming Chiueh (闕河鳴) put it this way: "The shareholder structure of the cables and the repair ships is almost the same, so when repair schedules are drawn up, they get higher priority." Domestic cables belong entirely to Chunghwa Telecom and so rank lower.[^9] During the total failure of the Taiwan-Matsu link in May 2022, other cables jumped ahead in the repair queue, and several crew members on the repair ship contracted COVID-19 and were quarantined, which pushed the repair back further.[^9] For the 2023 failure, Chiueh said the No. 2 cable "took 4 months and 23 days to repair."[^9] That figure currently has only his interview as a source, and this article did not find any Chunghwa Telecom or ministry announcement of that year's repair completion date.

```tw-bars
Days from total failure to repair on the Taiwan-Matsu cables
2022 No. 2 | 6 days | the other cable was already down, and the ship had been booked in advance
2023 No. 3 | 51 days
2025 No. 3 | 46 days
2025 No. 2 | 26 days
*2026 No. 2 | 79 days | Dongyin relied on microwave alone for more than 20 of them
Sources: CNA, PTS, Ministry of Digital Affairs press releases, CNA citing Chunghwa Telecom, United Daily News. Days are repair date minus total-failure date
```

The day counts in this table bear no relation to the backup expansion. By 2025 microwave capacity was sufficient, and the No. 3 cable still took 46 days to repair. In 2026, with Taiwan-Matsu No. 4 almost finished, No. 2 still took 79 days. In 2026 the ministry launched three projects to speed up cable repairs, with about NT$27.94 million in subsidies, aiming to cut repair time to 64 to 86 days against a baseline average of 108 days for domestic cables.[^8] The global benchmark comes from a different population: the industry publication SubTel Forum found a global average repair time of 40 days in 2023, with repair times lengthening year by year because the repair fleet is not growing as fast as the number of cables.[^10]

## One Repair Costs NT$18 Million, and About Seventy Percent Goes to the Ship

How much a repair costs used to be known only from The Reporter's estimate: around NT$10 million to NT$20 million for one domestic cable repair.[^9] In March 2026, a civil judgment from the Tainan District Court broke a single repair down line by line.

That was the Hong Tai 58 case. At 3:03 a.m. on February 25, 2025, Chunghwa Telecom's equipment room received notice that the Taiwan-Penghu No. 3 cable had been cut, and at 3:24 a.m. it notified the Coast Guard Administration.[^15] Chunghwa Telecom later sued the captain for damages, and the court recognized repair costs in seven categories:[^15]

```tw-bars
What one submarine cable repair costs (damages awarded in the Hong Tai 58 case, NT$)
*Cable repair ship | 13276256
Escort vessel | 1845333
Pilotage, tugboats, and shipping agency | 1822089
Equipment transport | 610000
Equipment-room testing staff | 373696
Staff aboard the cable ship | 186848
Cable and splicing materials (after depreciation) | 108176
Source: Taiwan Tainan District Court Civil Judgment, 2025 Chung-Su No. 233 (March 24, 2026)
```

The seven items total NT$18,222,398. Chartering the repair ship alone accounts for 73%, and the escort vessel and the shipping agency costs each add about another 10%. The materials were the cheapest part. The cable was completed in 2014 and had passed its ten-year service life by the time it broke, so more than NT$1.18 million in materials counted for just over NT$108,000 after depreciation.[^15] In other words, most of the money for a cable repair pays for the ship to make the trip, which is also why the queue matters so much.

Who should pay is disputed. Chunghwa Telecom Chairman Chien Chih-cheng (簡志誠) has said building the company's own repair-ship team "probably would not make economic sense," and the company would like the government to subsidize repair costs for domestic cables. Chiueh responded: "Right now the backup microwave and the backup satellites are 100% paid for by the government. Submarine cables are a money-making business to begin with. Having the government pay for them as well might run counter to the original purpose of privatizing Chunghwa Telecom."[^9] So far there are two cases of the party responsible paying compensation: the court ordered damages in the Hong Tai 58 case,[^15] and the captain of the Min Lian Yu 60138 settled with Chunghwa Telecom and paid compensation during the investigation.[^3]

## The Court Found Intent but Did Not Find Who Gave the Orders

When a cable breaks, what people most want to know is who broke it. How far the public record can answer that differs from case to case.

The Hong Tai 58 is a Togo-flagged cargo ship whose captain and crew are all Chinese nationals. The Tainan District Court found that the waters were a designated no-anchoring warning zone and that the ship's electronic chart marked the cable's position, yet the captain ordered the anchor dropped. The anchor did not hold, the hull "wandered in a zigzag pattern," and the Taiwan-Penghu No. 3 cable broke while the coast guard was driving the ship away and the anchor was being raised. The court found that he acted "with indirect intent to damage the cable," and in June 2025 sentenced him to three years in prison; the appeal was rejected at the second instance and the verdict is final.[^16][^15] In court, the captain said: "I did fail in my duty, but I did not intend to damage the cable."[^16]

Hsu Shu-han (徐書翰), the Tainan District Prosecutors Office prosecutor who handled the case, ran forensic examinations on the crew's phones and found no conversations involving national security or politics. As for who the shareholders behind the shipowner are, he said, "that won't be found in Taiwanese records."[^9] What the court confirmed, then, is that the captain knew damage was possible and let it happen. Whether anyone directed him is a question the judicial process never reached.

![The "Northernmost Frontier of the Nation" stele on Dongyin, standing on a viewing platform at the edge of a sea cliff, with latitude and longitude coordinates marked on the ground and a gray sea in the distance](/article-images/society/dongyin-northernmost-frontier-2019.webp)
_The "Northernmost Frontier of the Nation" (國之北疆) stele on Dongyin. The northern tip of the territory under Taiwan's effective control lies close to the Chinese coast, and the attribution of cable incidents is often argued over on this stretch of sea. Photo: Viy4092, CC BY-SA 4.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Northernmost_Frontier_20190425.jpg)._

The Chinese fishing boat Min Lian Yu 60138, which damaged two fibers of the No. 2 cable on October 7, 2025, ended differently. The Lienchiang District Court found that the ship's navigation system marked the cable and that the captain "failed to pay due attention" while fishing. It convicted him of negligently damaging a submarine cable and sentenced him to three months, commutable to a fine. The captain confessed during the investigation and settled with Chunghwa Telecom, paying compensation.[^3] In January 2026 the captain was deported, and the Coast Guard Administration used the two cases to illustrate the judiciary's principle: "intent is treated as intent, accident as accident."[^17]

More cases stop at an earlier stage. Take the Cameroon-flagged cargo ship Shunxing 39, which dragged and broke the TPE international cable on January 3, 2025. Liang Wen-chieh (梁文傑), deputy minister of the Mainland Affairs Council, said at the time: "There are signs that it may well be this ship, but judging from its track, we still cannot confirm its real intent."[^18] For the 2023 Matsu double failure, the NCC, based on Chunghwa Telecom's data, made a preliminary assessment that No. 2 was suspected to have been damaged by a Chinese fishing boat and No. 3 by a Chinese cargo ship, and Chunghwa Telecom filed a report with the Coast Guard Administration.[^6][^19] No subsequent indictment or judgment could be found in public records. To determine whether external force was involved, the ministry looks at the shape of the break on the recovered cable, on-site imagery, and whether a ship's track overlaps the break point.[^20]

The attribution debate also spills into politics. After the Shunxing 39 incident, DPP legislator Chen Kuan-ting (陳冠廷) said it could be "a gray-zone coercion tactic by foreign forces," while KMT legislator Chen Yu-jen (陳玉珍) argued that no one should make wild accusations before the investigation concluded and that there was no need to create public panic.[^21] Beijing's Taiwan Affairs Office called cable damage a "common maritime accident," of which there are more than a hundred worldwide each year, and criticized the DPP for "groundless speculation."[^18] After the Hong Tai 58 verdict, China's public security authorities and the Taiwan Affairs Office claimed that two Taiwanese had been operating the ship for smuggling and offered a bounty; Taiwan's Coast Guard Administration replied that the captain and crew were all Chinese nationals and that the courts had issued a final guilty verdict.[^22] The Chinese side has presented no evidence for its claims in Taiwan's judicial proceedings, and the judgment does not discuss smuggling.

## After the Third Cable Came Online

On September 18, 2026, the Taiwan-Matsu No. 4 cable went into service. About 294 kilometers long, its route deliberately avoids fishing-rights areas and fishing grounds. It uses 24-fiber double-armored cable laid by plow burial to a target depth of 2.5 meters, and it is the first long-distance offshore communications project delivered on a turnkey basis by a domestic team, Dongfang Wind Energy (東方風能).[^23] Total construction cost was about NT$1.442 billion, of which the Ministry of Digital Affairs subsidized about NT$165 million.[^11] Taiwan and Matsu went from two cables to three, with capacity raised to about 1.9 Tbps.[^23]

The law filled in a piece too. In December 2025, the Legislative Yuan passed the "seven submarine cable laws" on third reading, allowing tools and vessels used to endanger cable equipment to be confiscated outright.[^24] In January 2026, an investigative report by Control Yuan members Yeh Yi-jin (葉宜津) and Lai Ting-ming (賴鼎銘) praised the amendments but warned that the current mechanism "leans toward after-the-fact handling once a cable is cut," and that the conditions for triggering alerts about high-threat vessels "before a cable is cut" have not been fully institutionalized. It also noted that flag-of-convenience ships and the "shadow fleet" switch off or spoof their automatic identification systems, making maritime surveillance harder.[^25] The National Security Bureau counts an average of seven to eight cable breaks around Taiwan per year over the past three years, from causes including fiber deterioration, sand dredging, trawling, and anchors.[^9] The ministry's own statistics since its founding likewise show an average of seven to eight faults per year, and the ministry says most come from human causes such as anchor snags or bottom trawling.[^11]

Three cables, two layers of backup, and a new set of laws make it less likely that the next cut will turn into 2023 again. The repair ship schedule still sits inside foreign maintenance zones. Less than three weeks after No. 4 went into service, on October 6, 2026, No. 2 failed again. Chunghwa Telecom's notice called it a fiber fault with customer service unaffected,[^14] while the ministry's fault table recorded it as a cable cut.[^26]

In the ministry's submarine cable fault status table, updated on December 24, there are still items awaiting repair between Taiwan and Matsu, and every row lists an estimated repair date. At the bottom of the table is one line in small print: "All estimated repair times above remain subject to the scheduling of cable repair ships and to sea conditions."[^26]

That LINE message that took fifteen minutes in 2023 would probably go through in a few seconds today. For the ship that reconnects the cable, Matsu still has to wait.

---

**Further Reading**:

- [Submarine Cables: Visible Above the Silicon Shield, Invisible Beneath Its Lifeline](/en/technology/submarine-cables-taiwan-lifeline) — the whole network connecting Taiwan to the world, seen through international cables, landing points, and geopolitics; this article is the service record of its outlying-island segment
- [Whole-of-Society Defense Resilience](/en/society/whole-of-society-defense-resilience) — cables and communications are the everyday face of the "information, communications, and financial networks" axis of whole-of-society defense resilience
- [Grid Resilience](/en/society/taiwan-grid-resilience) — another invisible lifeline: how backup and repair divide the work during a blackout
- [Lienchiang County](/en/geography/lienchiang-county) — the geography, settlements, and wartime history of Matsu's four townships and five main islands, and why this place feels a cable cut first
- [Taiwanese Companies: Chunghwa Telecom](/en/economy/taiwan-companies-chunghwa-telecom) — the company that owns every domestic submarine cable, and how it went from state-owned to privatized

## Image Credits

This article uses three Creative Commons-licensed images, all cached in `public/article-images/society/` to avoid hotlinking the source servers.

- [Dongyin harbor and village](https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg) — Photo: 大頭家族, 2017-07-21, CC BY-SA 2.0 (hero)
- [Administrative map of Lienchiang County](https://commons.wikimedia.org/wiki/File:Lienchiang_County_Map.svg) — Map: Momocalbee, 2019-12-22, CC BY-SA 4.0
- [Dongyin "Northernmost Frontier of the Nation" stele](https://commons.wikimedia.org/wiki/File:Northernmost_Frontier_20190425.jpg) — Photo: Viy4092, 2019-04-25, CC BY-SA 4.0

## References

[^1]: [A Taiwan Strait Crisis Beneath the Surface? Submarine Cables, a New Chapter in China's Gray-Zone Strategy (PTS P# News Lab, July 30, 2023)](https://news.pts.org.tw/projects/taiwan-submarine-cable/) — PTS digital feature documenting Matsu's roughly 50-day connectivity crisis after the Taiwan-Matsu No. 2 and No. 3 cables broke in February 2023, including Lii Wen's interview quote, residents gathering outside a Chunghwa Telecom service office for a signal, and the comparison of microwave capacity expanded from 2.2 to 3.8 Gbps against a normal peak of 8 Gbps.

[^2]: [Taiwan-Matsu No. 2 Cable Fully Down: Ministry of Digital Affairs Activates Microwave Backup and Speeds Up Repairs (Ministry of Digital Affairs, February 17, 2025)](https://moda.gov.tw/press/press-releases/15210) — Ministry press release stating that the No. 2 cable failed completely on February 16, 2025, after two earlier reported fiber breaks, and that 12.6 Gbps of microwave capacity (above the usual peak of 9.5 Gbps) was prioritized for government, banks, and hospitals so residents could still withdraw cash, pay by card, and make online transactions.

[^3]: [Fuchien Lienchiang District Court Criminal Judgment, 2025 Su No. 20 (December 4, 2025)](https://data.judicial.gov.tw/opendl/JDocFile/LCDM/114%2c%e8%a8%b4%2c20%2c20251204%2c1.pdf) — Full text of the Min Lian Yu 60138 judgment, finding that a trawl net snagged an anchor hook left by a seabed shipwreck and destroyed two fibers of the Taiwan-Matsu No. 2 cable, that the captain failed to pay due attention while fishing, and sentencing him to three months for negligently damaging a submarine cable, commutable to a fine; it records his confession during the investigation and the settlement.

[^4]: [Taiwan-Matsu Cable Cuts Initially Attributed to Deterioration; Ministry: Repairs Done by February at the Earliest (PTS News, January 22, 2025)](https://news.pts.org.tw/article/735009) — PTS report on the ministry's press conference, which attributed both Taiwan-Matsu cable failures preliminarily to natural deterioration and said microwave was providing full backup, with interviews of Matsu resident Chou Hsiao-ma and Beigan Township chief Wu Chin-ping describing peak-hour slowdowns and delays in the township office's document system.

[^5]: [Chunghwa Telecom: Taiwan-Matsu No. 2 Cable Repaired, Dual-Cable Communications Restored (CNA via Yahoo Finance, March 14, 2025)](https://tw.stock.yahoo.com/news/%E4%B8%AD%E8%8F%AF%E9%9B%BB-%E5%8F%B0%E9%A6%AC%E7%AC%AC2%E6%B5%B7%E7%BA%9C%E4%BF%AE%E5%BE%A9-%E6%81%A2%E5%BE%A9%E9%9B%99%E6%B5%B7%E7%BA%9C%E9%80%9A%E4%BF%A1-110514829.html) — CNA relaying a Chunghwa Telecom press release: partial fiber breaks on the No. 2 cable on September 22, 2024, and January 22, 2025, a total failure on February 16, and an international cable ship repairing No. 3 on March 2 and No. 2 on March 14, restoring dual-cable transmission.

[^6]: [Taiwan-Matsu Cables Cut; NCC: Both Initially Judged Damaged by Chinese Vessels (TechNews, February 17, 2023)](https://technews.tw/2023/02/17/the-submarine-cable-was-damaged-suspected-to-be-caused-by-chinese-ship/) — Report that the two Taiwan-Matsu cables broke on the evening of February 2 and at noon on February 8, 2023, severely affecting Matsu's communications, and that Chunghwa Telecom was told an international cable ship could arrive in Taiwan no earlier than April 20, with repairs billed by the day.

[^7]: [To Prevent a Repeat of Matsu's Outage, Chunghwa Telecom Uses Microwave as Backup for Cable Failures to Strengthen Communications Resilience (iThome, December 26, 2023)](https://www.ithome.com.tw/news/160550) — iThome report that Chunghwa Telecom built two new microwave stations after the 2023 double failure, raising Taiwan-to-Matsu microwave bandwidth to 10.6 Gbps when they came online in December 2023, with an explanation of pre-outage traffic peaks and how the backup ratio was calculated.

[^8]: [Taiwan-Penghu No. 4 and Penghu-Kinmen No. 4 Aim for Year-End Completion as Ministry Builds Land, Sea, and Air Backup (Economic Daily News, September 18, 2026)](https://money.udn.com/money/story/7307/9762604) — Economic Daily News summary of the ministry's three-path backup of cables, microwave, and satellites: three projects to speed up cable repairs with about NT$27.94 million in subsidies, a target of 64 to 86 days, an average domestic repair time of 108 days, and nine OneWeb terminals, one SES terminal, and Amazon Leo plans for Matsu.

[^9]: [Amid the Submarine Cable Crisis, the Challenges of Keeping Taiwan's "Digital Lifeline" Running (The Reporter, February 12, 2025)](https://www.twreporter.org/a/damaged-undersea-cables-raises-alarm-in-taiwan) — In-depth report from The Reporter, interviewing TWNIC's Kenny Huang, former deputy minister Herming Chiueh, Chunghwa Telecom, and prosecutor Hsu Shu-han, covering the repair zones and the six ships that can come to Taiwan, repair priority for domestic cables, repair costs, the difficulty of investigating Hong Tai 58, and National Security Bureau statistics on cable breaks.

[^10]: [Submarine Cables Face Increasing Threats Amid Geopolitical Tensions and Limited Repair Capacity (Recorded Future Insikt Group, July 2025)](https://www.recordedfuture.com/research/submarine-cables-face-increasing-threats) — English-language research report from a threat intelligence company assessing global cable damage and repair capacity, citing FCC data that satellites account for only 0.37% of U.S. international capacity and SubTel Forum statistics of a 40-day average repair time in 2023, and discussing repair risks in a Taiwan Strait scenario.

[^11]: [Taiwan-Matsu No. 4 Cable Completed, Backup Upgraded Again (Commercial Times, September 19, 2026)](https://www.ctee.com.tw/news/20260919700063-439901) — Commercial Times report on the No. 4 cable's inauguration ceremony, quoting Minister of Digital Affairs Lin Yi-jing on Matsu's two total cable failures in 2023 and 2025 and the absence of a blackout the second time, with a total construction cost of about NT$1.442 billion, a ministry subsidy of about NT$165 million, and at least two microwave links per township.

[^12]: [Taiwan-Matsu No. 2 Cable, Fully Down Since March, Restored by Chunghwa Telecom on the 25th; Dongyin Regains Cable Transmission (United Daily News / Economic Daily News, May 26, 2026)](https://udn.com/news/story/7238/9527075) — Report that the No. 2 cable failed completely on March 7, 2026, and was restored on May 25, returning cable transmission to Dongyin, with notes on simultaneous damage to the No. 3 cable and plans to repair another damaged section.

[^13]: [Dongyin Relies on Microwave Backup for More Than 20 Days; Taiwan-Matsu No. 2 Cable to Be Repaired by End of May at the Earliest (Liberty Times, May 22, 2026)](https://news.ltn.com.tw/news/life/breakingnews/5445567) — Liberty Times local report that Dongyin Township's internet and communications relied entirely on microwave for more than twenty days, that cable television could not return to normal until the cables were repaired, and that Dongyin Township Council speaker Chen Tzu-lin led council members to visit Chunghwa Telecom about progress.

[^14]: [Taiwan-Matsu No. 2 Cable (TDM2) Fault Notice (Chunghwa Telecom, October 6, 2026)](https://www.cht.com.tw/home/cht/messages/2026/msg-261006-025211) — Chunghwa Telecom official notice stating that the No. 2 cable had a fiber fault, that traffic was rerouted immediately, and that customer service was not affected. The June 5 notice on the No. 3 cable fault that year (https://www.cht.com.tw/home/cht/messages/2026/msg-260605-085608) uses the same wording.

[^15]: [Taiwan Tainan District Court Civil Judgment, 2025 Chung-Su No. 233 (March 24, 2026)](https://data.judicial.gov.tw/opendl/JDocFile/TNDV/114%2c%e9%87%8d%e8%a8%b4%2c233%2c20260324%2c1.pdf) — Full text of the civil judgment in Chunghwa Telecom's damages suit against the Hong Tai 58 captain, listing seven categories of repair cost including the cable repair ship, escort vessel, and shipping agency, plus the depreciation method for materials, awarding NT$18,222,398, and recording that the criminal appeal was rejected at the second instance and the time the break was reported.

[^16]: [Taiwan Tainan District Court Criminal Judgment, 2025 Su No. 235 (June 12, 2025)](https://data.judicial.gov.tw/opendl/JDocFile/TNDM/114%2c%e8%a8%b4%2c235%2c20250612%2c1.pdf) — Full text of the first-instance Hong Tai 58 judgment, finding that the captain anchored in a designated no-anchoring warning zone, let the ship drag its anchor, and damaged the Taiwan-Penghu No. 3 cable with indirect intent, sentencing him to three years under Article 72, Paragraph 1 of the Telecommunications Management Act, and recording the captain's defense in court.

[^17]: [Chinese Fishing Boat Damaged Taiwan-Matsu No. 2 Cable; Court Finds It "Not Intentional," Captain Deported (Nextapple News, January 9, 2026)](https://news.nextapple.com/local/20260109/34684A3CBB994492C868FBCBD5E46CD0) — Report that the Min Lian Yu 60138 captain was forcibly deported with Mainland Affairs Council approval, quoting the Coast Guard Administration's comparison of Hong Tai 58 and this case to explain the judiciary's evidence-based principle of "intent is treated as intent, accident as accident."

[^18]: [Taiwan Submarine Cable Damaged by Cargo Ship; Taiwan Affairs Office Calls It a "Common Maritime Accident" (PTS News, January 9, 2025)](https://news.pts.org.tw/article/732998) — PTS report on reactions after Shunxing 39 dragged and broke the TPE international cable, including the Taiwan Affairs Office statement calling it a "common maritime accident" and "groundless speculation," and Mainland Affairs Council deputy minister Liang Wen-chieh's remarks on the ship's track and intent.

[^19]: [Both Taiwan-Matsu Cables Down; NCC: Suspected to Be Caused by Chinese Vessels (PTS News, February 17, 2023)](https://news.pts.org.tw/article/623476) — PTS report that the NCC, based on Chunghwa Telecom's data, made a preliminary assessment that the No. 2 cable was suspected to have been damaged by a Chinese fishing boat and No. 3 by a Chinese cargo ship, with both break points on the side near Matsu; for the police report, see the TechNews report of the same day (note 6).

[^20]: [Filling the Legal Vacuum on Submarine Cables: Ministry of Digital Affairs Sets Damage Assessment Standards to Counter Gray-Zone Attacks (Liberty Times Finance, April 3, 2026)](https://ec.ltn.com.tw/article/breakingnews/5392164) — Liberty Times Finance interview with Niu Hsin-jen, director-general of the ministry's Department of Resilience, explaining how external damage is determined (the shape of the break after recovery, on-site imagery, and whether a ship's track overlaps the break point) and listing cases already referred for prosecution or sentenced.

[^21]: [Shunxing 39 Cuts Taiwan's Submarine Cable: Greens Worry About Chinese Gray-Zone Operations, Blues Urge Against Creating Public Panic (CM Media, January 6, 2025)](https://www.cmmedia.com.tw/home/articles/51701) — CM Media sets out the differing views of DPP legislator Chen Kuan-ting and KMT legislator Chen Yu-jen on the Shunxing 39 incident, one concerned about gray-zone coercion by foreign forces, the other urging against premature attribution before the investigation concluded.

[^22]: [Chinese Flag-of-Convenience Ship Hong Tai 58 Snapped Taiwan-Penghu Cable; Taiwan Affairs Office Counter-Accuses Two Taiwanese of Operating It for Smuggling (PTS News, December 24, 2025)](https://news.pts.org.tw/article/787318) — PTS report on claims by China's public security authorities and the Taiwan Affairs Office that two Taiwanese were behind the Hong Tai 58 incident as a smuggling operation, their bounty announcement, and the Coast Guard Administration's response that the captain and crew were all Chinese nationals and had been finally convicted.

[^23]: [Taiwan-Matsu No. 4 Cable Completed and in Service, Route Avoids Fishing Grounds to Reduce Damage Risk (PTS News, September 18, 2026)](https://news.pts.org.tw/article/827628) — PTS report that the No. 4 cable is about 294 kilometers long, avoids fishing-rights areas and fishing grounds, uses 24-fiber double-armored cable plow-buried to a target depth of 2.5 meters, was delivered turnkey by the domestic team Dongfang Wind Energy, and raises capacity between Taiwan and Matsu to about 1.9 Tbps.

[^24]: [Legislature Passes All "Seven Submarine Cable Laws" on Third Reading; Equipment Illegally Endangering Cables Can Be Confiscated Outright (Newtalk, December 16, 2025)](https://newtalk.tw/news/view/2025-12-16/1009964) — Newtalk report on the Legislative Yuan's third-reading passage of amendments to the Telecommunications Management Act, Meteorological Act, Commercial Port Act, and Ship Act, which together with the Electricity Act, Natural Gas Enterprise Act, and Tap Water Act passed the previous week make up the seven submarine cable laws, allowing tools and vessels that endanger cable equipment to be confiscated.

[^25]: [Control Yuan Members Praise Progress on Submarine Cable Legislation, Recommend Strengthening High-Threat Alerts Before Cables Are Cut (CNA via United Daily News, January 23, 2026)](https://udn.com/news/story/6656/9283970) — CNA report on the investigative report by Control Yuan members Yeh Yi-jin and Lai Ting-ming, which praises the seven cable laws while noting that the mechanism leans toward post-cut handling, that alerts about high-threat vessels before a cut have not been institutionalized, and that shadow-fleet ships switching off or spoofing AIS make surveillance difficult.

[^26]: [Submarine Cable Fault Status (Ministry of Digital Affairs, data as of December 24, 2026)](https://moda.gov.tw/major-policies/subseacable/fault/1749) — The ministry's public table of domestic and international cable faults, listing each fault's date of occurrence and estimated repair date, with a note below stating that estimated repair times remain subject to the scheduling of cable repair ships and to sea conditions.
