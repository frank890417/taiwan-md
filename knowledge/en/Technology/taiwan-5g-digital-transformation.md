---
title: "Taiwan's 5G Network Construction and Digital Transformation: Laying the Signal First, Finding the Uses Later"
description: "On June 30, 2020, Tsai Ing-wen watched a robotic arm at Chunghwa Telecom's 5G launch ceremony. Operators paid NT$142.191 billion for spectrum, and with government subsidies for base stations, the radio population coverage reached 94.36% by the first quarter of 2022. Six years later, there are approximately 12.4 million 5G users, with NCC surveys showing that the primary reason for upgrading is contract renewal incentives. Factories and health centers are connecting to it one by one, but mobile phones won't truly utilize 5G independent of 4G until the end of 2026."
date: 2026-03-18
category: 'Technology'
tags:
  [
    '5G',
    'Digital Transformation',
    'Ministry of Digital Affairs',
    '5G Private Networks',
    'Telecommunications Industry',
    'mmWave',
  ]
subcategory: '數位與網路'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-25
lastHumanReview: false
researchReport: 'reports/research/2026-12/n-23.md'
image: '/article-images/technology/cht-5g-launch-briefing-2020.webp'
imageAlt: "At Chunghwa Telecom's 5G launch ceremony on June 30, 2020, Chen Ming-shih, General Manager of the Mobile Communications Division, is speaking, with President Tsai Ing-wen seen from behind in the foreground."
imageCredit: '總統府 / Wikimedia Commons'
imageLicense: 'CC BY 2.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:06.30%5F%E7%B8%BD%E7%B5%B1%E5%87%BA%E5%B8%AD%E3%80%8C%E4%B8%AD%E8%8F%AF%E9%9B%BB%E4%BF%A15G%E5%95%9F%E7%94%A8%E5%85%B8%E7%A6%AE%E3%80%8D%5F(50060648726).jpg'
difficulty: 'intermediate'
readingTime: 18
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/台灣5G網路建設與數位轉型.md'
sourceCommitSha: '2c1ee273ee'
sourceContentHash: 'sha256:fe528ba938eb4460'
sourceBodyHash: 'sha256:fd90d4f212f523bb'
translatedAt: '2026-12-25T09:42:32.498865+00:00'
---

> **30-Second Overview:** Taiwan's 5G rollout followed a pattern of paying first, building base stations second, and gradually finding use cases later. Telecom operators paid NT$142.191 billion for spectrum, while the government used special budgets to subsidize base stations; by the first quarter of 2022, population coverage had reached 94.36%. By the end of June 2026, there were approximately 12.4 million 5G users, while 4G users remained at about 15.98 million. The smart factories showcased on launch day eventually moved into semiconductor testing plants and aerospace factories in Kaohsiung, and 5G platforms have even enabled health centers to connect with remote ophthalmologists. To this day, the scale of these applications is still measured in "cases" and "visits."

On June 30, 2020, President Tsai Ing-wen attended Chunghwa Telecom's 5G activation ceremony and observed a robotic arm. A report by PTS stated that this was an integration of 5G mobile technology and mechanization, demonstrating a smart factory[^1].

In her speech, she expressed hope that Taiwan would compete on the international 5G stage and noted that the government would invest over NT$20 billion within four years[^2]. By that day, Chunghwa Telecom had already built 2,000 5G base stations, covering all 22 counties and cities in Taiwan[^3].

![At a demonstration booth, a staff member wearing a Chunghwa Telecom 5G uniform and a mask operates a smartphone connected to a game controller](/article-images/technology/cht-5g-launch-demo-booth-2020.webp)
_June 30, 2020, at a demonstration booth during the Chunghwa Telecom 5G activation ceremony, a staff member operates a smartphone connected to a game controller. Photo: [Presidential Office / Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:06.30%5F%E7%B8%BD%E7%B5%B1%E5%87%BA%E5%B8%AD%E3%80%8C%E4%B8%AD%E8%8F%AF%E9%9B%BB%E4%BF%A15G%E5%95%9F%E7%94%A8%E5%85%B8%E7%A6%AE%E3%80%8D%5F(50060077883).jpg>), CC BY 2.0_

Six years later, at the end of June 2026, Taiwan's 5G users reached approximately 12.4 million, while 4G users fell below 16 million for the first time. When the National Communications Commission (NCC) asked citizens why they switched to 5G, the most common reason was "discounts on contract renewals or new device purchases," accounting for as much as 70%. Among those staying on 4G, over 70% felt that existing services were sufficient[^4].

This article traces the journey from the initial payments to the full deployment of base stations, and explores how factories, health centers, snack shops, and disaster areas have each integrated these technologies.

## Reached Round 261, Total Price Stalls at NT$138.801 Billion

Taiwan's first wave of 5G spectrum auctions lasted 27 days and 261 rounds. The quantity-based bidding concluded in January 2020, with a total bid amount of NT$138.801 billion. At the time, _Chaoheng Net_ compared results across different countries, ranking this total as the third highest globally[^5].

The most sought-after band was 3.5GHz. During the bidding process, the _Commercial Times_ calculated two different methods of comparison: when normalizing for license duration and population size across countries, Taiwan's unit bid price already exceeded that of Italy. Without this conversion, Taiwan ranked third, behind Germany and Italy[^6].

The second stage in February determined which specific frequency positions each company would receive, adding NT$4.11 billion to the total, bringing the combined two-stage total to NT$142.191 billion. Chunghwa Telecom spent NT$2.08 billion to secure a central position, while Taiwan Mobile and Taiwan Star placed zero-dollar bids during this stage[^7].

| Operator             | Total Bid Amount for Both Stages[^7] | Including 28GHz mmWave[^8] |
| -------------------- | ------------------------------------ | -------------------------- |
| Chunghwa Telecom     | NT$48.373 billion                    | NT$618 million, 600MHz     |
| Far EasTone          | NT$43.042 billion                    | NT$412 million, 400MHz     |
| Taiwan Mobile        | NT$30.656 billion                    | NT$206 million, 200MHz     |
| Taiwan Star          | NT$19.708 billion                    | Did not win bid            |
| Asia Pacific Telecom | NT$412 million                       | NT$412 million, 400MHz     |

> **📊 How to read this table**
> Asia Pacific Telecom's total is derived by subtracting the other four companies from the NT$142.191 billion total, which matches its 28GHz winning bid amount. The amount in the far-right column of this table is the smallest, but it will reappear later.

On the day the results were released, scholar Lin Tsung-nan stated that "the wool comes from the sheep," meaning spectrum costs would inevitably be passed on to consumers. He argued that high bid amounts should be treated as taxes collected in advance by the government, with those funds earmarked for telecommunications development. Far EasTone General Manager Jing Chi was even more direct: "5G tariffs will certainly be higher than 4G." Meanwhile, NCC Acting Chairman Chen Yao-shang guaranteed that the government has policy tools in place to ensure consumers can afford it[^9].

## Factories Want Their Own Spectrum, but Telecom Operators Say It Is Unfair

On the eve of the auction, the Executive Yuan finalized another matter: reserving 100MHz of spectrum between 4.8 and 4.9GHz for enterprise private networks. These so-called "private networks" allow factories or hospitals to set up their own 5G systems for use exclusively by their own machinery and personnel. TSMC, ASE, Formosa Plastics, CPC Corporation, Hon Hai, and Tri-Service General Hospital have all expressed interest[^10].

The reasons for the telecom operators' backlash are straightforward. Liu Li-chiu, Deputy Secretary-General of the Taiwan Telecommunications Industry Association, estimates that 80% of 5G business models come from the enterprise market. The industry worries that after losing significant capital in spectrum bidding, they will subsequently lose the enterprise market as well. Jing Qi stated that using dedicated frequencies for commercial purposes would impact fair competition. Taiwan Mobile General Manager Lin Chih-chen demanded that access be opened fairly to everyone. Among the five major telecom operators, Lu Fang-ming, Chairman of Asia Pacific Telecom, held a different view, suggesting that both sides could cooperate, provided that telecom companies are also allowed to apply simultaneously[^11].

Three and a half years passed between the policy being finalized and enterprises actually being able to submit applications. It was not until July 2022 that the NCC passed the draft of the Private Network Management Regulations, which planned for a 10-year license term; the draft required a 60-day public notice period before the business would be handed over to the Ministry of Digital Affairs[^12]. On June 5, 2023, enterprises could begin submitting applications. Applicants must not be businesses invested by mainland Chinese capital, and private networks may not connect to public telecommunications networks. Frequency usage fees are discounted by 60% for the first two years, 40% for the third year, and 20% for the fourth year[^13].

## Subsidies Aim to Compress Five-Year Projects into Two and a Half Years

Telecom operators originally planned to build over 16,000 base stations over five years to cover half the population. Within the Forward-looking Infrastructure Phase 5 Special Budget, the NCC included subsidies intended to compress the construction period to two and a half years, increasing the number of base stations to over 39,000 and raising the population coverage rate to 85%[^14].

Opposition parties did not accept this. Kuomintang (KMT) legislator Lai Shih-pao criticized it as giving taxpayers' money to large conglomerates. People Democratic Party (TPP) legislator Chang Chi-lu stated that money must be spent where it is most needed and that the government must explain its effectiveness and oversight mechanisms. During a vote on January 19, 2021, a proposal to delete the subsidies was rejected by a vote of 37 to 58[^15].

In March, the NCC established rules: approximately NT$15.5 billion in subsidies over two years, with 97% allocated to public infrastructure not limited to specific sites; the amount an operator receives annually cannot exceed half of that year's construction costs. The NCC also hopes that 40% of new equipment will utilize domestic brands. The figures reported by operators have jumped continuously: the original plans from the five companies totaled 16,700 base stations, which increased to 25,150 after winning the bids, and rose again to 56,500 after the subsidy mechanism was proposed[^16].

There is an even earlier boundary regarding equipment sources. Since the 4G era, the NCC has mandated that telecom operators cannot use equipment from Chinese capital. In July 2020, the U.S. Department of State updated its "Clean 5G" list of telecom operators, and all five Taiwanese companies were included[^17].

The actual number of stations built is reported annually as follows:

1. **August 2021**: 20,369 stations nationwide; 5G users accounted for approximately 12.3% of mobile broadband users[^18].
2. **First Quarter of 2022**: 29,087 stations, with a signal population coverage rate of 94.36%[^19].
3. **December 2022**: Over 35,000 stations. The NCC estimated at the time that the next step for operators would be the widespread installation of 5G micro base stations, roughly estimated to require at least 20,000 more[^20].
4. **End of 2023**: 38,278 stations, of which 13,200 received subsidies totaling NT$16.819 billion[^21].

The coverage rate is calculated based on the "population reachable by signal," which can be easily misunderstood. In 2022, the telecom statistics blogger Xiao Fengzi reminded readers that if only the most densely populated 30% of land in each township is upgraded to 5G, a 94.36% coverage rate can be achieved, even though most mobile phones are used indoors[^19].

![Low-angle shot of a large mobile phone base station tower](/article-images/technology/beitun-cell-tower-2026.webp)
_A large mobile phone base station near a campsite in the southeast of Beitun, Taichung, photographed in March 2026. Photo: [Jidanni / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Massive%5Fcell%5Ftower%5Fin%5FSoutheastern%5FBeitun.jpg), CC0_

An audit by the National Audit Office regarding the implementation in 2023 also pointed out issues with signal quality. In December of that year, an inspection sampled 102 subsidized base stations, and 9 failed to meet downlink speed standards. At that time, the 5G population coverage in 11 remote areas was still below 50%[^21]. One year later, the Ministry of Digital Affairs stated that 5G signal coverage in remote areas had reached 95%[^22].

In statistics from May 2026, there were 65,880 5G base station licenses and 59,686 4G licenses[^23]. In terms of license numbers, 5G has taken the lead. In the Opensignal report for the first half of that year, the 5G availability of the three major telecom operators was between 74% and 78%; this metric measures the proportion of time users can connect in their most frequented locations. As for 5G download speeds, Chunghwa Telecom was the fastest, averaging 268.1 Mbps[^24].

## mmWave is in 27 stores, waiting for a compatible smartphone

The 28GHz band in the far-right column of the table is commonly known as mmWave. It offers high speeds, but signals are easily interfered with, and deployment costs are high[^25].

Asia Pacific Telecom (AP Telecom) tried to bring it to the general public. When launching services in October 2020, AP Telecom shared NT$9.473 billion in spectrum costs with Far EasTone, as well as two-ninths of the deployment costs, in exchange for an equal proportion of network capacity. The 28GHz mmWave spectrum they won through their own bidding was handled differently. Since the vast majority of 5G devices in Taiwan do not yet support mmWave, AP Telecom announced that it would first convert the signal into Wi-Fi hotspots, placing them in 27 of its own stores and one Hi-Life convenience store, allowing those without 5G phones to connect[^26].

The industrial sector is also testing it. On December 16, 2020, ASE, Chunghwa Telecom, and Qualcomm showcased an mmWave smart factory at the K23 R&D building in the Kaohsiung plant. In a space approximately 50 by 60 meters, 10 to 12 small base stations were installed. ASE CEO Wu Tien-yu said, "I do not rule out introducing 5G to all 18 of our smart factories in the future!"[^27]

Factories want to switch networks because past Automated Guided Vehicles (AGVs) mostly relied on Wi-Fi connections, which are prone to interference; when switching base stations, they must reconnect, which can cause vehicles to stall mid-route. As described by _Mirror Media_, within the ASE plant area, AGVs carry cargo while performing inspections; if they detect a machine abnormality, they notify the control room. Maintenance personnel then use Augmented Reality (AR) glasses to locate the machine requiring repair, with experts providing remote assistance for the fix. However, Delta Electronics Senior Vice President Cheng An also stated in the same report that if the goal is merely data collection, current Wi-Fi is sufficient[^28].

As of August 2023, general consumers still could not apply for mmWave internet access; Chunghwa Telecom's stance was that they had to wait for terminal products to become more mature[^25]. In December of the same year, Taiwan Star merged into Taiwan Mobile, and AP Telecom merged into Far EasTone, reducing the five major operators to three[^29].

In November 2026, 28GHz became news again, but with satellites as the main protagonists. Chunghwa Telecom Chairman Chien Chih-cheng stated that none of the three operators had met their mmWave deployment targets, and he advocated for gradually shifting 5G mmWave to the 26GHz band[^8]. The reason lies in the sky: the 27.5 to 30GHz range is commonly used by Low Earth Orbit (LEO) satellite ground stations, which clashes with Taiwan's 5G mmWave[^30].

Far EasTone opposed this, stating that the current mechanism already allows for coexistence and that rezoning spectrum before licenses expire "would violate the principle of protection of legitimate expectations" [^31]. The Ministry of Digital Affairs responded that Taiwan's management approach is consistent with international standards and that adjustments will be made dynamically based on technological and industrial needs[^32]. As of early December, the Ministry of Digital Affairs had not yet proposed further plans[^33].

## Maolin Health Center's Video Camera Connects with a Distant Ophthalmologist

The north and south ends of Taitung are 173 kilometers apart, and residents of Green Island and Lanyu must take a boat or a plane to reach a hospital. In a 2021 presentation at the COMPUTEX Taipei, Jing-chi mentioned another statistic: the average life expectancy in mountainous indigenous townships is 10 years lower than the national average. "This is a reality, but it is also a heartbreaking one," Jing-chi said. [^34]

Far EasTone's 5G telemedicine pilot program selected the Catholic Mercy Hospital in Hukou, Hsinchu, as well as two health centers in Taitung—Haiduan and Dawu—covering dermatology, otorhinolaryngology (ENT), and ophthalmology. In the case of Taitung, it was estimated at the time that each trip could save 4 hours of travel time [^35].

In May 2025, Minister of Digital Affairs Huang Yen-nan visited the Maolin District Health Center in Kaohsiung to personally try the service. Accompanied by health center physician Mao Kuan-chiao, an ophthalmologist appeared on the other side of the screen; via the network, they could interpret whether a patient's fundus had lesions and prescribe medication. Reports noted that for residents in mountainous areas like Maolin, traveling to the city for even a minor wound can be a long and exhausting journey [^36].

By September 2026, this platform had recorded over 84,000 cumulative uses across 15 counties and cities and 64 townships; even the health centers in Matsu's Dongyin, Beigan, Xiju, and Dongju were connected [^37]. These figures were released by Far EasTone itself.

> **📝 Curator's Note**
> Telemedicine has expanded from Taitung to remote areas across Taiwan, following initiatives by the Ministry of Health and Welfare and the easing of regulations [^34]. Building base stations on mountains is only one step; there must also be doctors on the other end ready to conduct consultations.

## Private Networks Open for One Year, 74 Cases in Operation

The report card has arrived one year after the opening of enterprise private networks. As of June 2024, there were 74 cases in operation, of which 59 held licenses, while the remaining 15 fell under categories exempt from licensing, such as short-term installations. In the breakdown of types listed in the same report, smart factories accounted for the largest share at 31.32%, followed by smart performances at 23.23%, though it was not specified which total number of cases was used to calculate these percentages[^38].

Aerospace Industrial Development Corporation (AIDC), located at its aerospace plant in Gangshan, Kaohsiung, has implemented a 5G private network to use automated guided vehicles (AGVs) for transporting tools. Previously, vehicles would pause or experience delays when crossing different network segments; switching to a 5G private network was intended to solve this issue. AIDC plans to use the Gangshan plant as a starting point to expand 5G applications across its entire facility[^39].

The day after applications opened, _Commercial Times_ published projections of over 50 applications that year and more than 100 within two years[^40]. By November 2025, the cumulative number of approved cases reached 136, with smart manufacturing still being the most common[^41].

Regarding the barriers faced by enterprises, an analysis by the Institute for Information Industry (III) Market Intelligence Center (MIC) in July 2025 mentioned that they surveyed 30 Taiwanese companies that had already built private networks; the biggest hurdle was high overall costs. The initial investment for a complete solution is estimated to be over NT$10 million[^42]. In another survey conducted in the second half of the same year, 56% of enterprises were still unfamiliar with 5G private networks and felt they had "a need but no urgency" for applications such as data-driven decision-making[^43].

Tseng Wen-fang, Director of the Resource Management Department at the Ministry of Digital Affairs, made a clear distinction between two things during an interview in May 2026. The 5G experienced by general consumers mostly involves watching videos or live streams with less buffering. The Director believes the true breakthroughs lie in low latency and massive connectivity, citing an example of a mine in Hualien where operators use 5G to remotely control unmanned vehicles to transport ore[^44].

In 2019, telecom operators were concerned that enterprise clients would be taken away by dedicated spectrum. By 2025, MIC observed that many manufacturing enterprises in Taiwan were still evaluating or observing the smart and digital transformation of their plants[^43].

## The Oyster Vermicelli Boss Who Takes an Order in Ten Seconds

The term "digital transformation" is often mentioned alongside 5G. Since 2017, the "Digital Nation, Innovative Economy Development Program" (DIGI+) has included broadband infrastructure, the digital economy, and digital government within a single framework[^45]. On August 27, 2022, the Ministry of Digital Affairs was inaugurated, with [Audrey Tang](/en/people/audrey-tang) serving as its first minister[^46]. Its responsibilities are derived from the NCC, the Ministry of Economic Affairs, the Ministry of Transportation and Communications, the National Development Council, and the Cybersecurity Center of the Executive Yuan[^47].

In December of that same year, Audrey Tang visited Youkukou Oyster Vermicelli, a shop in Banqiao that has been open for 36 years. Through the government's "Taiwan Cloud Marketplace," the long-standing establishment purchased an online ordering system. Previously, taking an order over the phone took 3 to 5 minutes; now, online orders take only 10 seconds. The owner stated that the system also brought in customers from office group buys, leading them to decide to renew their subscription[^48].

The Marketplace operates on a cost-sharing model where the government pays half and the business pays the other half, with a maximum subsidy of NT$30,000 per business. By the end of August 2022, more than 32,000 small and medium-sized enterprises had participated; nearly 86% were businesses with fewer than nine employees, and wholesale, retail, accommodation, and food services combined accounted for 70%[^49].

Looking at oyster vermicelli alongside Aerospace Taiwan (AIDC), Taiwan's digital transformation comes in two scales. One scale involves a government subsidy of up to NT$30,000, allowing a business to start by purchasing a software subscription. The other requires rebuilding infrastructure and purchasing base stations and core networks, which MIC estimates will require an initial investment of tens of millions of New Taiwan dollars or more[^42].

## Tianxiang loses signal; satellite equipment transported into mountains by helicopter

At 7:58 AM on April 3, 2024, a magnitude 7.2 earthquake struck. The three major telecommunications companies reported that 172 base stations were affected, concentrated in the Yilan and Hualien areas, primarily due to power transmission interruptions[^50].

Due to communication outages, the Tianxiang area became a "communication island." Three days later, the Ministry of Digital Affairs coordinated with the military and the Aerospace Service Corps to use helicopters in a relay to transport three sets of Low Earth Orbit (LEO) satellite equipment into the mountains. Technical personnel set up the equipment and converted the satellite signals into WiFi, allowing disaster relief workers to transmit on-site images back to the emergency response center[^51]. [Chunghwa Telecom](/en/economy/taiwan-companies-chunghwa-telecom) stated that this was the first time in Taiwan that LEO satellite communications were used to support disaster relief[^52].

In July 2025, Typhoon Danas heavily impacted Yunlin, Chiayi, and Tainan, leaving over 1,000 base stations unable to provide normal service. This time, Chunghwa Telecom deployed more than 16 satellite mobile vehicles every day[^53]. Starting August 7, the NCC also activated a "disaster roaming" pilot mechanism in Qigu, Tainan; Budai, Chiayi; and surrounding areas[^54], allowing Far EasTone and Taiwan Mobile users to temporarily borrow Chunghwa Telecom's network[^55]. The NCC explained that through the support of temporary and mobile base stations, signal levels had already approached pre-disaster standards, but pilot implementation remained necessary; the mechanism is expected to conclude by October 31 at the latest[^54].

![A row of communication support vehicles on display at the Chenggongling Parade Ground, with explanatory signs standing beside them](/article-images/technology/emergency-communication-vehicles-chengkungling-2013.webp)
_Communication support vehicles for government agencies and private telecommunications operators displayed at Chenggongling, Taichung, in October 2013. Photo: [Xuan Sheng / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Emergency%5FCommunication%5FService%5FVehicles%5Fand%5FRadio%5FSystems%5FDisplay%5Fat%5FChengkungling%5FGround%5F20131012a.jpg), CC BY-SA 3.0_

## Six Years Later, the 5G Icon in the Top Right of Phones Finally Breaks Free from 4G

Since the launch of 5G in Taiwan, the primary deployment method has been Non-Standalone (NSA) architecture, where data travels through 5G base stations but connection management still relies on the 4G core network[^56]. According to statistics from Ericsson, out of 390 telecom operators providing commercial 5G services globally, fewer than one hundred have launched Standalone (SA) networks. _Network Information Magazine_ described the situation for users in Taiwan as follows: "Although the 5G symbol has long appeared on mobile phone screens, the core network responsible for managing connections may still be 4G."[^57]

On December 1, 2026, telecom operators in Taiwan successively launched Standalone networks, which the industry refers to as "True 5G" [^56]. Chunghwa Telecom first deployed coverage across eight major metropolitan areas and high-traffic locations, initially offering free SIM card upgrades to customers with monthly plans of NT$1,399 or higher[^58]. Far EasTone's first wave focused on the Taipei Dome, Taipei Arena, and the Kaohsiung World Games Stadium[^56], demonstrating a dedicated priority connection channel for VIPs within these venues[^59]. Ting-chi compared this experience to an airline's business class[^60]. Taiwan Mobile also launched its "5G+ Mobile Data Service" on December 1, which similarly utilizes Standalone architecture[^60].

An analysis by MoneyDJ listed three unresolved limitations: support and verification for mobile phones and SIM cards, high network construction costs, and how to facilitate coexistence between millimeter wave (mmWave) and Low Earth Orbit (LEO) satellites[^59].

Spectrum planning for 6G has also begun. The usage rights for the 700, 900, and 1800 MHz bands expire on December 31, 2030[^44]. The Ministry of Digital Affairs intends to re-auction these in two stages, along with the 2100 and 2600 MHz bands that expire in 2033. The auction timing has not yet been finalized; it will depend on industry consensus and a final decision by the Executive Yuan[^61].

In a 2025 survey by the Taiwan Network Information Center, 46.36% of the public used 4G for internet access, while 40.76% used 5G—compared to 38.06% the previous year—indicating that the growth rate has slowed down. The report noted that for 5G to move forward, it must wait for killer applications and the actual implementation of AI and the Internet of Things (IoT)[^62].

**Further Reading**:

- [Taiwanese Enterprises: Chunghwa Telecom](/en/economy/taiwan-companies-chunghwa-telecom) — The first operator to launch, tracing its history from a state-owned telecommunications bureau to today's company.
- [Submarine Cables](/en/technology/submarine-cables-taiwan-lifeline) — The other leg of the connection from base stations outward; the physical lines for Taiwan's international communications.
- [Development of Taiwan's Space Industry](/en/technology/taiwan-space-industry-development) — The other half of the complement between LEO satellites and terrestrial networks.
- [Development of Taiwan's Cybersecurity Industry](/en/technology/taiwan-cybersecurity-industry-development) — Defensive work required as network coverage expands.
- [Digital ID and Digital Government](/en/technology/digital-id-and-digital-government) — Progress and controversies regarding digital transformation on the government service side.

## References

[^1]: [PTS News (2020-06-30): Chunghwa Telecom 5G Launches Today](https://news.pts.org.tw/article/485029) — On-site report of the launch ceremony, documenting the President's visit to the smart factory demonstration combining 5G with robotic arms.

[^2]: [Presidential Office News (2020-06-30): Taiwan Officially Enters the 5G Era](https://www.president.gov.tw/NEWS/25387) — Official record of the President's speech, including the investment of over NT$20 billion over four years and expectations for competing in international tournaments.

[^3]: [Chunghwa Telecom Press Release (2020-06-30): Chunghwa Telecom Leads 5G Activation](https://www.cht.com.tw/zh-tw/home/cht/messages/2020/msg-200630-130000) — Industry self-report regarding the number of base stations and covered counties/cities on the day of launch.

[^4]: [Liberty Times 3C Tech (2026): Taiwan's 5G Reaches 6 Years, 4G Users Drop Below 16 Million for the First Time](https://3c.ltn.com.tw/news/67053) — Cites NCC user statistics as of June 30, 2026, and an investigation into the reasons for upgrades over three consecutive years.

[^5]: [鉅亨網 (2020-01-16): 5G Spectrum Auction Concludes After 261 Rounds](https://news.cnyes.com/news/id/4434758) — Summary of the day the quantity auction ended, including duration, number of rounds, total bid amounts, and comparisons with other countries' total bids.

[^6]: [Commercial Times (2020-01-03): Taiwan's 5G Unit Bid Price is the Most Expensive Globally](https://www.ctee.com.tw/news/20200103700662-439901) — Comparison of unit bid prices during the auction, ranking them using two different conversion methods.

[^7]: [Commercial Times (2020-02-22): Total Bid Amounts for Each Company Following 5G Auction Conclusion](https://www.ctee.com.tw/news/20200222700075-430502) — Total bid amounts across two stages for Chunghwa Telecom, Far EasTone, Taiwan Mobile, and Taiwan Star.

[^8]: [Minbao (2026): Telecom Giants Clash—Will 5G Spectrum Make Way for Satellites?](https://www.peoplenews.tw/articles/economic-news/69530) — Lists the 28GHz winning bid amounts and bandwidths for each company in 2020, and records Chien Chih-cheng's comments on millimeter-wave construction volume.

[^9]: [CNA (2020-02-21): 5G Auction Results Released](https://www.cna.com.tw/news/afe/202002210410.aspx) — Statements from scholars, industry players, and the NCC regarding service fees and the use of bid funds on the day of the final decision.

[^10]: [Digital Age (2019-12): What are 5G Enterprise Private Networks and Dedicated Spectrum?](https://www.bnext.com.tw/article/55838/5g-local-network) — Explanation provided when the dedicated spectrum policy was finalized, listing interested enterprises and hospitals.

[^11]: [CNA (2019-12-08): Enterprise Dedicated Spectrum Opens; Telecom Industry Fears Market Loss](https://www.cna.com.tw/news/afe/201912080033.aspx) — Pros and cons regarding enterprise dedicated spectrum expressed by telecom operators and industry associations.

[^12]: [CNA (2022-07-13): NCC Passes 5G Enterprise Private Network Management Regulations](https://www.cna.com.tw/news/ahel/202207130237.aspx) — Report on the day the draft management regulations were passed, explaining the review process, license duration, and business handover.

[^13]: [Digital Age (2023-06-05): 5G Dedicated Spectrum and Private Networks Arrive; 60% Discount for First 2 Years](https://www.bnext.com.tw/article/75519/moda-5g-private-network) — Summary of eligibility restrictions and frequency usage fee discounts compiled on the day applications opened.

[^14]: [TechNews (2021-01-19): Subsidizing 5G Construction, NCC Says It Will Help Coverage Reach 85%](https://technews.tw/2021/01/19/ncc-subsidy-industry-5g-construction/) — NCC's explanation during the Legislative Yuan vote regarding construction periods, number of base stations, and coverage targets before and after subsidies.

[^15]: [China Times News (2021-01-19): NCC Allocates NT$15.5 Billion to Subsidize Telecom Operators; Vote Passed](https://chinatimes.com/realtimenews/20210119002658-260407?chdtv=) — Records the reasons for opposition from legislators of various parties and the vote count.

[^16]: [CNA (2021-03-03): NCC Subsidizes 5G Network Construction](https://www.cna.com.tw/news/afe/202103030263.aspx) — Report on the day the subsidy key points were passed, including amounts, allocation ratios, caps, and domestic equipment targets

[^17]: [Liberty Times 3C Tech (2020-07-29): Taiwan's Top Five Telecoms Included in 'Clean 5G' List](https://3c.ltn.com.tw/news/41175) — Report on the U.S. State Department updating the list, explaining the ban on Chinese-funded equipment since the 4G era

[^18]: [CNA (2021-10-14): Statistics of 5G Base Stations Across Taiwan](https://www.cna.com.tw/news/afe/202110140046.aspx) — Statistics from August 2021 cited by the NCC Chairperson during a report to the Legislative Yuan

[^19]: [Computer King Ada (2022-05-14): NCC Announces 5G Population Coverage Reaches 94.36%](https://www.kocpc.com.tw/archives/440835) — Xiao Fengzi cites NCC statistics and explains the calculation methods and limitations of population coverage

[^20]: [CNA (2022-12-13): NCC Discusses 5G Micro Base Stations](https://www.cna.com.tw/news/afe/202212130237.aspx) — NCC Commissioner Wang Cheng-chia discusses the total number of base stations and records the NCC's estimates for the quantity of micro base stations

[^21]: [Legislative Yuan Budget Center: Digital Development Ministry Officials (Forward-looking Infrastructure Phase 5 Special Budget Evaluation)](https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=55659&pid=243524) — Summarizes the number of base stations and subsidy amounts at the end of 2023, citing audit opinions from the National Audit Office

[^22]: [Ministry of Digital Affairs: FY113 Administrative Performance Report](https://www-api.moda.gov.tw/File/Get/moda/zh-tw/RYwyIhfvcUxk6v2) — Self-assessment report by the ministry, listing the 2024 5G signal coverage for remote areas

[^23]: [Computer King Ada (2026): Latest Number of 4G and 5G Base Station Licenses in Taiwan as of May 2026](https://www.kocpc.com.tw/archives/645356) — Number of licenses organized based on NCC published data; note that the number of licenses differs from the actual number of physical sites

[^24]: [Xiao Fengzi 3C Club (2026): Analysis of OpenSignal H1 2026 Mobile Experience Network Quality Report](https://tel3c.tw/blog/post/51045) — Organizes comparisons by an international speed test company regarding 5G availability and download speeds for the three major telecom operators

[^25]: [Liberty Times 3C Tech (2023-08-31): When Can People in Taiwan Apply for 5G mmWave?](https://3c.ltn.com.tw/news/54848) — Explains the characteristics of mmWave and Chunghwa Telecom's response regarding the opening timeline

[^26]: [Digital Age (2020-10): Three Key Points of Asia Pacific Telecom's 5G Launch](https://www.bnext.com.tw/article/59746/5g-aptg-fetnet-mmwave) — Conditions for spectrum and network sharing between Asia Pacific Telecom and Far EasTone, and store arrangements for mmWave hotspots

[^27]: [Digital Age (2020-12-16): ASE, Chunghwa Telecom, and Qualcomm Build First 5G mmWave Smart Factory](https://www.bnext.com.tw/article/60574/5g-private-network-ase-cht-qualcomm) — On-site press conference report, including the number of base stations and statements from ASE CEO Wu Tien-yu

[^28]: [Mirror Media (2020-12-22): Chunghwa Telecom Aggressively Targets 5G Smart Factories](https://www.mirrormedia.mg/story/20201222fin006) — Explains the limitations of using Wi-Fi for unmanned vehicles in factories and includes differing views from Delta Electronics

[^29]: [Liberty Finance (2023): Taiwan Mobile and Taiwan Star Merger Base Date is December 1st](https://ec.ltn.com.tw/article/breakingnews/4483635) — The base date for two telecom merger cases

[^30]: [CNA (2026-11-17): 28GHz Becomes Golden Satellite Frequency, Chunghwa Telecom Suggests Frequency Shift](https://www.cna.com.tw/news/afe/202611170194.aspx) — Chien Chih-cheng explains the issue of overlap between the 28GHz band and Low Earth Orbit (LEO) satellite frequency bands

[^31]: [The Reporter (2026-11): Chunghwa Telecom calls for frequency relocation, Far EasTone claims no necessity](https://www.storm.mg/article/11184407) — Compares the positions of Chunghwa Telecom and Far EasTone regarding 28GHz.

[^32]: [Tai Bao (2026-11-24): Chunghwa Telecom abandons 28GHz frequency relocation, Ministry of Digital Affairs responds](https://www.taisounds.com/news/content/76/311610) — Full text of the Ministry of Digital Affairs' response to the spectrum management model.

[^33]: [Mirror Media (2026-12-07): Chunghwa Telecom and Far EasTone exchange blows over lack of consensus on 28GHz](https://www.mirrormedia.mg/story/20261207-177fin-145944) — A summary of the controversy entering December, noting that the Ministry of Digital Affairs has not yet proposed further plans.

[^34]: [Digital Age (2021-06-03): Far EasTone showcases 5G telemedicine achievements](https://www.bnext.com.tw/article/63199/computex-2021-5g-fetnet) — Sharing by Jing Qi at Computex Taipei, explaining the reduction in medical distance for remote areas and the platform's expansion process.

[^35]: [SIFT: 5G telemedicine officially launched, implemented first in remote areas of Taitung and Hsinchu](https://www.seinsights.asia/article/3289/3270/6689) — Locations, medical departments, and estimated time savings of the pilot program.

[^36]: [Liberty Times Business (2025-05-06): 5G telemedicine platform reaches deep into remote areas](https://ec.ltn.com.tw/article/breakingnews/5034454) — Report on the Minister of Digital Affairs inspecting the Maolin Health Center and conducting an actual consultation.

[^37]: [Commercial Times (2026-09-20): Far EasTone's 5G telemedicine reaches cumulative 84,000 visits](https://www.ctee.com.tw/news/20260920700310-430201) — Cumulative number of visits, number of counties/cities/townships, and locations in Lienchiang County announced by Far EasTone.

[^38]: [CNA (2024-06-26): One year since the opening of 5G private network applications, cumulative 74 cases](https://www.cna.com.tw/news/afe/202406260320.aspx) — Number of cases, licenses issued, and proportion of application types announced by the Digital Ministry of Industry.

[^39]: [CNA (2024-06-25): AIDC Gangshan plant upgrades to 5G private network](https://www.cna.com.tw/news/afe/202406250302.aspx) — Report on the Ministry of Digital Affairs' visit to AIDC, explaining problems encountered by transport vehicles when moving cutting tools.

[^40]: [Commercial Times (2023-06-06): 5G private network applications open, ITRI and others prepare submissions](https://www.ctee.com.tw/news/20230606700603-430104) — Report from the day after applications opened, recording estimates of application numbers at that time.

[^41]: [Digital Ministry of Industry (2025-11-10): One-stop 5G private network solutions assist industrial transformation](https://moda.gov.tw/ADI/news/latest-news/17842) — Event press release, citing MIC to explain the cumulative number of cases that have passed review.

[^42]: [Economic Daily News (2025-07-31): In the era of AI-driven 5G private networks, are Taiwanese enterprises ready?](https://money.udn.com/money/story/11162/8909153) — An article by an MIC analyst summarizing the barriers and initial investment scales encountered by established enterprises.

[^43]: [ITRI MIC: Analyzing the benefits brought to manufacturing by 5G x AI](https://mic.iii.org.tw/industry.aspx?id=521) — 2025 second-half enterprise private network awareness survey and interviews with adopters.

[^44]: [Liberty Times Business (2026-05-13): Taiwan's 6G race starts early](https://ec.ltn.com.tw/article/breakingnews/5436107) — Tseng Wen-fang, Director of the Resource Management Department of the Ministry of Digital Affairs, discusses 5G uses and expiring spectrum.

[^45]: [Executive Yuan: Digital Nation · Innovative Economy Development Plan (DIGI+)](https://www.ey.gov.tw/Goals/5EF730EBAFCFFDF2) — Official page of the plan, listing the timeline and various key action plans.

[^46]: [Digital Age (2022-08-29): Unveiling of the Ministry of Digital Affairs](https://www.bnext.com.tw/article/71445/audrey-tang-ministry-of-digital-affairs) — Report on the unveiling ceremony and the Minister's inaugural speech.

[^47]: [CNA (2022-08-05): Formation and Official Branding of the Ministry of Digital Affairs](https://www.cna.com.tw/news/afe/202208050229.aspx) — Explains which departmental functions compose the Ministry of Digital Affairs.

[^48]: [CNA (2022-12-11): Ministry of Digital Affairs Promotes Cloud Market to Assist Old Shops in Digital Transformation](https://www.cna.com.tw/news/afe/202212110124.aspx) — Audrey Tang visits Youkoushou Oyster Vermicelli; the shop owner explains the difference before and after online ordering.

[^49]: [CNA (2022-09-29): 32,000 Enterprises Respond to Taiwan Cloud Market](https://www.cna.com.tw/news/afe/202209290278.aspx) — Details on subsidy methods, number of participants, enterprise scale, and industry distribution.

[^50]: [CNA (2024-04-03): Strong Earthquake Affects 172 Base Stations of Three Major Telecom Operators](https://www.cna.com.tw/news/ahel/202404030090.aspx) — The number of damaged base stations and the reasons reported by the NCC on the day of the earthquake.

[^51]: [CNA (2024-04-06): OneWeb Low Earth Orbit Satellites Used for Disaster Relief for the First Time](https://www.cna.com.tw/news/afe/202404060165.aspx) — Records the process of airlifting three sets of low Earth orbit satellite equipment to Tianxiang.

[^52]: [Chunghwa Telecom Press Release (2024-04-07): Establishing a Low Earth Orbit Satellite Disaster Relief Communication Network in Hualien](https://www.cht.com.tw/zh-tw/home/cht/messages/2024/0407-1000) — The operator explains the equipment provided for this support and the significance of this first case.

[^53]: [Liberty Times Finance (2025-07): Typhoon Danas, Low Earth Orbit Satellites Deployed in Disaster Areas for Communication for the First Time](https://ec.ltn.com.tw/article/breakingnews/5109162) — The scale of base station interruptions caused by the typhoon and the dispatch of satellite mobile vehicles.

[^54]: [CNA (2025-08-05): Disaster Roaming Pilot Mechanism to Launch on the 7th](https://www.cna.com.tw/news/afe/202508050317.aspx) — The launch date and applicable regions announced by the NCC.

[^55]: [TVBS News (2025-08): NCC Launches Disaster Roaming](https://news.tvbs.com.tw/life/2954127) — Explains which users can borrow network access from which provider.

[^56]: [Mr. Crazy (2026-12): What is 5G SA? Application Methods for the Three Major Telecom Operators](https://mrmad.com.tw/taiwan-5g-sa-guide) — Explains the difference between Non-Standalone and Standalone networking, and summarizes the opening dates and venues for the three companies.

[^57]: [Internet Information Magazine (2026-12-21): After Years of 5G Commercialization, Taiwan Finally Moves Toward Standalone Networking](https://netmag.tw/2026/12/21/ericsson-taiwan-5g-sa-to-6g) — Cites the Ericsson Mobile Trends Report and explanations from Zhou Daqi, General Manager of Ericsson Taiwan.

[^58]: [Commercial Times (2026-11-30): Chunghwa Telecom to Soon Open 5G SA Network Services](https://www.ctee.com.tw/news/20261130701919-430502) — The deployment scope and initial SIM card replacement conditions announced by Chunghwa Telecom.

[^59]: [MoneyDJ (2026-11-30): Far EasTone Launches First 5G SA Commercial Application](https://www.moneydj.com/kmdj/news/newsviewer.aspx?a=47ba6426-7bcd-44fc-bd9b-b8b04e09ad6d) — Report on Far EasTone's launch of network slicing and priority connectivity services.

[^60]: [onegeek1979 (2026-12): Divergent Strategies for 5G SA Among Chunghwa Telecom, Far EasTone, and Taiwan Mobile in Taiwan](https://onegeek1979.com/news/100767) — Compares the standalone networking strategies of the three operators and includes Jing-qi's discussion on network slicing.

[^61]: [Commercial Times (2026-09-28): 6G Spectrum to be Released via Two-Stage Auction](https://www.ctee.com.tw/news/20260928700118-439901) — The re-release sequence and decision-making procedures planned by the Ministry of Digital Affairs

[^62]: [Taiwan Network Information Center: Summary of 2025 Taiwan Internet Report](https://report.twnic.tw/2025/assets/download/TWNIC_TaiwanInternetReport_2025_CH_summary.pdf) — A nationwide internet usage survey, including interpretations of 4G and 5G usage rates and annual changes
