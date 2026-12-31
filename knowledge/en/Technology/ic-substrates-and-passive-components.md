---
title: 'Substrates and Passive Components: The Invisible Champions Behind the Chips'
description: 'While GPUs command the spotlight in the AI chip era, whether a chip can be mounted onto a system or receive stable power depends on two groups of unassuming components. Based on corporate headquarters locations, Taiwanese companies held the highest global market share for IC substrates in 2024, with Unimicron ranking first among individual companies. Substrates determine how computing power is implemented, while passive components ensure power remains controlled; both are invisible champions characterized by intense cyclicality—rarely noticed during normal times, but causing worldwide queues when shortages occur.'
date: 2026-12-18
category: 'Technology'
tags:
  [
    'IC Substrate',
    'ABF Substrate',
    'Passive Components',
    'Unimicron',
    'Yageo',
    'MLCC',
    'AI Supply Chain',
  ]
subcategory: '半導體與硬體'
author: '林思翰'
featured: false
lastVerified: 2026-12-28
lastHumanReview: false
readingTime: 14
curation: 'incubating'
image: '/article-images/taiwan-substrate-passive-components/mlcc-mounted-on-pcb.jpg'
imageCredit: 'Giovanna 27 / Wikimedia Commons'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Ceramic_capacitors_mounted_on_a_PCB.jpg'
translatedFrom: 'Technology/載板與被動元件晶片背後的隱形冠軍.md'
sourceCommitSha: '160fabca43'
sourceContentHash: 'sha256:a1c39e0e556f1367'
sourceBodyHash: 'sha256:6e0b218678e38174'
translatedAt: '2026-12-28T21:55:58.603268+00:00'
translatedBy: 'ollama:gemma4:26b'
---

> **30-Second Overview:** For an AI chip to enter a server, it must first be placed onto a substrate and then rely on thousands of passive components to stabilize voltage and signals. Taiwan stands at the forefront of both stages. According to statistics from the Taiwan Printed Circuit Association and ITRI, based on corporate headquarters locations, Taiwanese companies accounted for approximately 33.5% of the global IC substrate market in 2024, with Unimicron leading among individual companies at approximately 17.6%. [^1] In the passive component sector, a 2026 report from Commercial Times states that Yageo's tantalum capacitors and chip resistors rank first globally, while its multilayer ceramic capacitors (MLCC) rank third in the world. [^4] While these two businesses typically operate quietly, they become bottlenecks for the entire supply chain as soon as the economic cycle turns.

![Multilayer ceramic capacitors densely packed on a circuit board](/article-images/taiwan-substrate-passive-components/mlcc-mounted-on-pcb.jpg)
_Multilayer ceramic capacitors mounted on a circuit board. Photo by Giovanna 27, source Wikimedia Commons, licensed under CC BY 4.0._

## Two More Hurdles After the Chip is Made

When discussing Taiwan's semiconductor industry, people first think of TSMC's advanced processes. However, once a wafer is cut into chips, the story is actually only half finished. The contact points on a chip are measured in micrometers, whereas the circuitry on a motherboard is much coarser; an intermediate precision interface board is needed to fan out these dense contacts layer by layer—this is the IC substrate. The substrate is responsible for both distributing power and transmitting high-speed signals. If any single factor fails—be it warpage, line width, or interlayer alignment—the entire expensive AI chip will fail to function.

The second hurdle is even more inconspicuous. Resistors, capacitors, and inductors are collectively known as passive components. They do not perform computations or store data; they only do three small tasks: limiting current, storing and releasing electrical charges, and filtering noise. The price of a single unit is as low as a few cents. According to industry estimates, a smartphone uses approximately 1,000 multilayer ceramic capacitors (MLCCs), while an AI server equipped with eight GPUs uses about 15,000 to 25,000 units. [^7] While the chip determines the upper limit of computing power, the substrate determines whether that computing power can be implemented, and passive components determine whether the system can run stably. The relationship between these three is the key to understanding Taiwan's position in the supply chain.

The commonality between these two hurdles is that they are usually viewed as supporting actors, yet they immediately become protagonists during shortages. Chip manufacturers can use process scaling to make transistors denser, but they cannot skip packaging and power delivery. As package sizes increase, power consumption rises, and signal speeds accelerate, every advancement pushes more pressure onto substrates and passive components. The computing power race may appear to be a competition of chips on the surface, but in reality, it is also a competition of who can securely install those chips into server racks and ensure they do not suffer from power drops, misjudgments, or overheating under high loads.

## Taiwanese Companies in the Global IC Substrate Market

IC substrates are divided into two major families based on materials: BT and ABF. BT substrates are used for mobile phone chips and memory, characterized by small sizes and fewer layers. ABF substrates use _Ajinomoto Build-up Film_ (ABF), developed by Japan's Ajinomoto, as an insulating material; they feature finer circuitry and more layers, specifically designed for high-pin-count chips such as CPUs, GPUs, and AI accelerators. Based on the location of corporate headquarters, Taiwanese companies hold the highest share of the overall IC substrate market.

Statistics from the Taiwan Printed Circuit Association (TPCA) and the ITRI Industrial Technology Research Institute show that the global substrate market value in 2024 is approximately US$12.45 billion. Calculating by corporate headquarters location, Taiwan's market share is about 33.5%, South Korea's is about 28.4%, and Japan's is about 27.3%, with these three regions accounting for nearly 90% combined. While China is the world's largest supplier of printed circuit boards (PCBs), its substrate market share is only about 5.7%, demonstrating that the technical threshold for substrates is far higher than that of general PCBs. Looking at individual companies, Unimicron ranks first globally with approximately 17.6%, followed by South Korea's Samsung Electro-Mechanics at about 12.0%, Japan's Ibiden at about 10.5%, and Taiwan's Nan Ya PCB (Nan Ya) at about 6.9%, tied with Japan's Shinko in the top tier. [^1]

Unimicron, Nan Ya, and Kinsus are collectively known as the "Three Giants" of Taiwanese substrates. Among them, Unimicron is the largest, serving customers ranging from GPUs and server CPUs to custom ASICs developed by cloud service providers. Nan Ya, part of the Formosa Plastics Group, maintains a strong presence in both ABF and BT substrates, with a deep foothold in high-speed switch chip substrates. Kinsus is smaller in scale and has shifted its focus toward high-end ABF in recent years. A common characteristic of these three companies is that their production capacity is highly concentrated in Taiwan; engineers, OSAT (Outsourced Semiconductor Assembly and Test) plants, and wafer fabs collaborate on the same island, creating a speed of new product verification that foreign competitors find difficult to replicate.

Market share figures fluctuate depending on the statistical methodology used; looking at ABF as a single category versus the entire substrate market involves different denominators, leading to different conclusions. When citing market share, it is fundamental to understand what the denominator represents. Unimicron's former chairman, Tseng Tzu-chang, stated after the 2024 shareholders' meeting that if one looks only at high-end substrates, Japan's Ibiden, Shinko, and Taiwan's Unimicron together account for over 80% of the global market share, making it very difficult for new entrants to break into the leading group. [^11] The overall substrate market is about scale, while the high-end substrate market is about qualification; these two metrics describe two different things.

### How ABF Substrates are Made

ABF stands for _Ajinomoto Build-up Film_, which refers to the insulating thin films layered within a substrate. The process generally involves repeatedly applying ABF film to both sides of a core layer, using lasers to drill microvias, and then using a semi-additive process (SAP) to plate fine copper lines onto the film. This is done layer by layer until the circuit density is sufficient to accommodate the dense connection points of a chip. [^3] Every layer must be perfectly aligned, flat, and bubble-free; as the number of layers increases, a defect in any single layer can cause the entire substrate to be scrapped. Yield rates are a product of cumulative success across all layers, which is precisely why high-layer-count substrates command such steep prices.

Material supply is similarly highly concentrated. Ajinomoto controls over 95% of the global ABF film market. Although the film thickness is only about 20 to 30 micrometers, it must achieve extremely high levels of flatness and uniformity; the amount of ABF film consumed by AI server chips is more than ten times that used for personal computer chips. [^12] In other words, no matter how strong the manufacturing capabilities of Taiwanese substrate makers are, the most critical layer of film remains in the hands of a single Japanese food company. This is a crucial lesson in understanding this supply chain: there is always a champion above the champions.

Another key material is T-glass (low thermal expansion coefficient glass fiber cloth), which prevents the substrate from warping under high temperatures. Industry reports indicate that the T-glass market is dominated by Japan's Nitto Boseki, with a market share of about 90%. Taiwan Glass holds about 40% of the overall high-end electronic-grade glass fiber cloth market, ranking second globally; however, these are different statistical scopes and should not be conflated. [^13] When both ABF film and T-glass are in short supply, substrate manufacturers cannot ship products even if they have production lines and orders; the bottleneck shifts from the factory to the material warehouse.

### The Positions of the Three Giants

Unimicron is the largest and most diversified among the three giants, producing high-density interconnect (HDI) boards and multilayer boards in addition to IC substrates. Analysis of Unimicron's investor relations presentations indicates that in 2024, IC substrates accounted for approximately 61% of its revenue, and by the second quarter of 2026, ABF substrates alone are expected to account for about 52% of revenue, with the proportion of AI data center applications rising significantly within a single year. [^32] This structure allows Unimicron to benefit most deeply when AI demand is strong, though it also makes its revenue more susceptible to the product cycles of a few major customers.

Nan Ya's strength lies in high-speed switch chip substrates. In addition to computing chips, AI data centers require large numbers of high-speed network switches to connect servers; analysts estimate that Nan Ya holds over 70% market share in 800G and 1.6T switch chip substrates. [^31] For the first three quarters of 2026, network communication products accounted for approximately 50% of Nan Ya's revenue, with ABF and BT substrates together contributing over 90% of that revenue, while capacity at its mainland China plants is nearing full utilization. [^16] As switch substrate areas expand with each new generation, Nan Ya's growth momentum comes from both GPUs and the upgrading of data center networks.

Kinsus has shown the most significant transformation among the three giants. By the end of 2025, it will add approximately NT$3.255 billion in capital expenditure to expand ABF capacity at its sixth plant in Yangmei, Taoyuan, planning to increase capacity from approximately 40 million units to approximately 50 million units, with the new production lines expected to come online in 2027. [^17] Kinsus also mentioned that tight supplies of low-thermal expansion glass fiber cloth have caused delays in shipping some high-end products, illustrating that the pace of capacity expansion is governed by both equipment and material supplies. [^17]

## How AI is Pushing Substrates Toward Larger Areas and More Layers

ABF substrates have always been a cyclical industry. During the pandemic, demand for laptops and servers surged, leading to a shortage of substrates and prompting manufacturers to expand capacity aggressively. According to statistics from ITRI, the global substrate market value decreased by 26.7% year-on-year in 2023, with BT and ABF substrate values decreasing by 27.1% and 26.3%, respectively. [^2] This historical period illustrates that the fate of substrate manufacturers is primarily determined by the ebb and flow of end-market demand.

AI has changed the shape of substrate demand. The side length of a substrate for a standard laptop or personal computer is approximately 35 mm, with about 8 to 12 layers. AI servers package GPUs together with High Bandwidth Memory (HBM), pushing the side length of the supporting substrate toward 100 mm or more, and increasing the layer count to over 16 or 20 layers. Larger areas and more layers mean that a single chip consumes multiple times the substrate capacity, making yield control even more difficult. Consequently, the unit for calculating capacity has changed: in the past, it was counted by the number of units; now, it must be calculated as area multiplied by the number of layers. Even if the shipment volume of AI chips grows moderately, substrate demand will be driven upward by these specification upgrades. [^3]

Substrate shortages tend to arrive suddenly because capacity expansion requires building factories, purchasing equipment, and passing customer verification processes that can last several quarters; thus, capacity comes online on a yearly basis. In contrast, demand can jump within a single quarter if a cloud service provider redesigns its chips. When supply is slow and demand is fast, the resulting gap manifests as violent fluctuations in price and lead times. Taiwanese manufacturers like Unimicron are deploying capacity across Taiwan, China, and Southeast Asia—partly to diversify geopolitical risks and partly to stay close to their customer base in OSAT (Outsourced Semiconductor Assembly and Test) and system assembly.

Upstream materials are also a bottleneck. ABF film is highly dominated by Ajinomoto, and the supply of high-end glass fiber cloth is concentrated in the hands of a few Japanese companies. No matter how strong Taiwan's substrate manufacturers are, the raw materials remain controlled by Japanese suppliers. This is one of the few links in this chain where Taiwan does not hold an advantage, serving as a reminder that above the "hidden champions" lie even more hidden material suppliers.

Lead time figures quantify this supply-demand tension. Data compiled by TrendForce on lead times for key AI infrastructure components shows that ABF substrate lead times once stretched to 48 to 56 weeks—more than four times the 12-week baseline seen during periods of supply-demand equilibrium—while MLCC lead times were approximately 30 weeks. [^14] Another industry report estimates that the ABF supply gap will expand from approximately 8% at the beginning of 2026 to about 34%. Furthermore, the lead time for equipment such as high-end laminators has extended from the previous 5 to 6 months to 12 to 18 months. [^15] While these gaps and lead times are estimates that fluctuate depending on the organization and timing, the direction is consistent: capacity expansion cannot keep pace with the speed of specification upgrades.

### Relationship with TSMC's Advanced Packaging

Substrates and TSMC's advanced packaging are inextricably linked. The full name of CoWoS is Chip on Wafer on Substrate; it first places computing chips and High Bandwidth Memory onto an interposer, then connects the entire assembly to the package substrate below, which finally connects to the motherboard. [^18] The interposer facilitates high-speed communication between chips, while the substrate handles the power and signals between the package and the outside world; both are indispensable. The larger the packaging area and the more integrated memory there is, the larger and more layered the underlying substrate becomes.

Newer generations of packaging, such as CoWoS-L, increase the number of integrable HBM chips from 8 to as many as 12, continuing to expand the package size. [^18] For substrate manufacturers, this means that their customers' product roadmaps directly dictate their own capacity specifications; they must invest in equipment and verification one or two years before mass production of the chips begins. When advanced packaging capacity is tight, the world first notices TSMC's capacity, but in reality, substrates, OSAT, and materials must all be in place simultaneously. If any single link falls behind, the entire chip cannot be shipped.

## Glass Substrates: The Candidate for Next-Generation Carriers

As organic substrates reach larger sizes, controlling warpage and signal loss becomes increasingly difficult; consequently, the industry is turning its attention to glass. A glass core substrate replaces the central core layer of a carrier with glass while still laminating additional layers on the outside. By leveraging the flatness of glass and thermal expansion characteristics similar to silicon, these substrates can support larger packaging and denser circuitry. According to industry statements compiled by _Business Weekly_, glass substrates will be in the customer certification and small-scale pilot production stage in 2026, begin volume ramp-up between 2027 and 2028, and may not reach large-scale commercialization until 2029 or 2030. [^19]

In 2023, Intel stated that glass substrates could reduce pattern deformation by approximately 50% and that interconnect density could potentially reach ten times that of organic substrates, with plans to launch a complete solution in the latter half of the 2020s. [^20] These are claims regarding technical potential made by manufacturers and do not equate to mass-production yields meeting required standards. Glass is both hard and brittle; drilling countless microvias into it and then filling them with copper—the glass via process—presents significant yield challenges in both the drilling and filling stages. [^19]

For Taiwan's three major substrate giants, glass substrates present both threats and opportunities. The threat lies in the reshuffling of materials and processes, as both panel manufacturers and material suppliers seek to enter the market. The opportunity lies in the ability to leverage existing customer relationships and packaging experience; Unimicron is regarded by the industry as one of Intel's R&D partners. [^19] Until mass-production timelines are finalized, a more pragmatic view is that organic ABF substrates will remain the mainstay, while glass will first test the waters in the largest-sized and highest-end packaging; the two will coexist for some time.

## Passive Components: A Few Cents Each, Tens of Thousands per Machine

The story of Taiwan's passive components features Yageo as the protagonist, with a product range covering chip resistors, tantalum capacitors, multilayer ceramic capacitors (MLCC), and magnetic components. According to a 2026 report by _Commercial Times_, Yageo ranks first globally in tantalum capacitors and chip resistors, and third globally in MLCCs with a market share of approximately 13%, trailing Samsung Electro-Mechanics at about 19% and Murata at approximately 31% to 40%.[^4] Market share estimates vary depending on the institution and methodology; when citing such figures, the year and source should be included. Taiwan's second tier includes manufacturers such as Walsin Microelectronics and Wistron (specifically its component divisions), which hold positions in MLCCs and niche specifications, respectively. Sinopower is a rare Taiwanese firm moving upstream by mastering the self-production of dielectric ceramic powders.

Yageo reached its current position through over twenty years of continuous acquisitions. In 2000, it acquired Philips' passive components business, gaining scale in MLCCs and chip resistors. In 2018, it acquired US-based Pulse Electronics to fill gaps in magnetic components and antennas. In 2020, it acquired KEMET, securing a global leadership position in tantalum capacitors. In 2021, it merged with the Taiwanese inductor manufacturer Chilisin. Over more than two decades, Yageo has transformed from a chip resistor manufacturer into a one-stop platform for resistors, capacitors, inductors, and sensors.[^6] Yageo announced its full-year 2024 consolidated revenue was NT$121.667 billion, an increase of 13.1% over the previous year.[^10] The advantage of this platform strategy is most evident during shortages; customers often lack several types of components simultaneously, and suppliers who can provide them all at once hold significant bargaining power.

The scale of the KEMET acquisition is worth noting separately. Yageo acquired KEMET for approximately US$1.64 billion, or about NT$49.1 billion. The Investment Commission of the Ministry of Economic Affairs approved the deal in June 2020, noting that after the merger, Yageo would become the world's third-largest passive component manufacturer, ranking first in market share for chip resistors and tantalum capacitors, and third for MLCCs.[^25] This transaction simultaneously acquired production capacity and KEMET's qualifications to serve high-reliability markets such as automotive, industrial, aerospace, and medical sectors—qualifications that would take many years to obtain independently.

AI drives demand for passive components by orders of magnitude. Industry estimates suggest a smartphone uses approximately 1,000 to 1,200 MLCCs, a standard server uses about 2,500, an AI server with eight GPUs uses about 15,000 to 25,000, and an entire rack can require hundreds of thousands. The reason lies in power: the instantaneous power consumption of AI chips is extremely high, and even slight voltage fluctuations can cause errors. This necessitates a large number of capacitors placed next to the chip to provide real-time voltage stabilization. The more powerful the chip, the more passive components are required to serve it; this is the most counterintuitive correlation in the era of computing power.[^7]

Estimates for usage vary greatly between different institutions; when reading them, one must distinguish whether the figure refers to a single board, a single machine, or an entire rack. Citing TrendForce research, _Business Weekly_ notes that an NVIDIA GB200 single board is equipped with approximately 6,500 MLCCs, while the usage for the next-generation Rubin platform single boards could rise to about 12,000.[^21] _Business Weekly_ estimates that the MLCC usage for an entire GB200 or GB300 rack exceeds 400,000 units.[^26] There is a two-order-of-magnitude difference between a single board and an entire rack; both numbers can be correct simultaneously, but mixing them up will lead to entirely wrong conclusions.

![Cross-section structure of a multilayer ceramic capacitor](/article-images/taiwan-substrate-passive-components/mlcc-cross-section.jpg)
_Cross-section of a multilayer ceramic capacitor, showing the alternating layers of ceramic and internal electrodes. Author: TubeTimeUS, Source: Wikimedia Commons, License: CC BY-SA 4.0._

### Principles of MLCCs and Chip Resistors

The structure of an MLCC involves stacking ceramic dielectric layers and metal internal electrodes layer by layer, which are then sintered at high temperatures into a solid capacitor. The more layers stacked and the thinner the dielectric layer, the greater the capacitance provided for the same volume; high-capacitance products can be stacked up to hundreds of layers.[^21] Murata stated that some MLCCs have over 1,000 layers, and the smallest product developed as of September 2024 measures 0.16 × 0.08 mm.[^22] Miniaturization and high capacitance are two opposing forces; being able to achieve both is the core expertise of major Japanese manufacturers.

The principle of a chip resistor is much simpler: a layer of resistive material is formed on the surface of a ceramic substrate, with the resistance determined by the material composition and pattern size. Thick-film resistors are printed with paste and then sintered; they have low costs and are suitable for mass production, with tolerances around 5%. Thin-film resistors use vacuum sputtering to form a uniform thin layer, which is then trimmed via etching; their tolerance can be as low as 0.01%, making them suitable for precision measurement and automotive electronics.[^24] Although both are called chip resistors, standard products and precision products represent two different markets, and Taiwanese manufacturers have layouts in both.

Inductors are often overlooked, but their role in AI servers is rising significantly. TrendForce's 2023 analysis pointed out that a standard server uses about 20 to 30 molded power inductors. Since AI server power consumption generally exceeds 1,000W, approximately 10 additional inductor-based voltage regulator inductors are used per machine to improve transient response, and their unit prices are also significantly higher.[^23] Capacitors stabilize voltage, inductors stabilize current flow, and resistors limit current; the three work together along the power path. If any one is missing, the power supply quality will suffer.

### Differences Between Yageo and Walsin Microelectronics

Yageo and Walsin Microelectronics are often mentioned together, but their strategies differ. Yageo relies on acquisitions to fill out its product lines, with high-barrier applications accounting for a large portion of its revenue. Walsin is more focused on MLCCs and chip resistors; 2025 reports show that MLCCs account for approximately 43.5% of revenue, chip resistors about 21.5%, and high-frequency/RF components about 17%.[^28] This concentration brings flexibility: profits react quickly when the economy rises and more directly when it turns.

Walsin's capacity layout is clearly divided: its Luzhu plant in Kaohsiung has introduced advanced MLCC and Low Temperature Co-fired Ceramic (LTCC) capacity, while chip resistor expansion is primarily centered in its mainland China and Malaysia plants.[^27] This arrangement serves partly to be close to customers and partly to meet customer demands for non-China production capacity. Because passive components have low unit prices and high transportation costs relative to their value, the distribution of production sites is itself a competitive advantage and a buffer when geopolitical risks arise.

According to data from Murata as of late March 2025, the company's global market share for MLCCs is approximately 40%.[^22] The strength of Taiwan's passive component industry lies in manufacturing scale and product breadth, while its weakness is in upstream materials. _Business Weekly_ noted that more than 70% of the key materials required for Taiwan's passive components are still controlled by Japanese manufacturers, with dielectric ceramic powders, silver paste, and electrode materials being prime examples.[^26] Sinopower manufactures its own dielectric ceramic powder, making it one of the few Taiwanese companies moving upstream.

## Business Cycles: A Shared Fate for Two Industries

Substrates and passive components may seem unrelated, but their fates are strikingly similar. Both operate in oligopolistic markets where the world's top few players hold over half the market share; they both face slow capacity expansion and long verification cycles; and in both industries, prices skyrocket during shortages and plummet toward cost levels during periods of surplus. In 2018, rising demand from mobile phones and automotive sectors, combined with product mix adjustments by some suppliers, led to shortages and price hikes for multilayer ceramic capacitors (MLCCs). [^8] In May of that same year, Yageo reported a monthly profit of NT$3.5 billion, setting a new monthly record for the company at the time. [^9]

The turning point in 2018 emerged as early as March that year, when Murata announced it would reduce production capacity for older product lines to 50% of 2017 levels and implemented its first price adjustments for certain MLCCs. Industry insiders estimated at the time that the average days of safety stock for Taiwanese MLCC manufacturers had fallen below 30 days, and equipment lead times had extended to 8 to 12 months. [^30] With supply actively contracting, demand continuing to grow, and equipment unable to keep pace, these three conditions converged, turning a shortage from a single-specification issue into a problem where no specifications could be purchased.

What distinguishes this current wave of AI demand from 2018 is the increasing proportion of high-end products. Passive components used in AI servers and automotive electronics have strict specifications, require long verification periods, and command high unit prices. As manufacturers shift capacity toward high-end products, the supply of standard products actually becomes tighter. In recent years, Yageo has categorized its revenue by application market; high-barrier applications such as AI, automotive, industrial, medical, and aerospace account for approximately 75% of its revenue, making its profit structure more stable than in the past when it relied solely on price hikes for standard products. [^5] The same applies to the substrate side: the proportion of ABF used in AI applications is rising, while the impact of consumer market fluctuations on BT substrates has relatively diminished. Both businesses are shifting from pure business cycles toward growth driven by specification upgrades, but the cycle will not disappear; it will merely return in a different form.

The automotive market is another source of structural demand. TrendForce estimates that non-autonomous internal combustion vehicles use approximately 3,000 MLCCs, hybrid vehicles with Level 2 driver assistance use over 6,000, and Level 3 electric vehicles use over 10,000. Automotive certification requires at least one to two years, but once passed, it can secure long-term supply relationships of at least five years. [^23] Slow certification combined with long-term relationships is the biggest difference between automotive passive components and consumer standard products, and it is why Taiwanese manufacturers are willing to invest heavily over many years.

The wave of price hikes in 2026 has demonstrated the other side of the business cycle to the market. Citing supply chain sources, EBC (Eastern Business Channel) reported that some quotes for the 0603-sized MLCCs commonly used in laptops and networking rose by nearly 50% to over 70% in a single quarter, with one model surging as much as 93%. The order-to-shipment ratios for Yageo and Walsin Microelectronics approached 2 and 1.8, respectively. [^28] An order-to-shipment ratio greater than 1 means orders exceed shipments; the closer the number is to 2, the fuller the capacity. In November 2026, Yageo's revenue reached NT$18.031 billion, a year-on-year increase of 47%, and the company planned to expand MLCC and tantalum capacitor capacity by 10% to 15% the following year. [^29] The script of shortages, price hikes, and capacity expansion follows the same rhythm as 2018; it is just that this time, the buyers have changed to AI data centers.

![Close-up of surface-mount components on a circuit board](/article-images/taiwan-substrate-passive-components/smd-components-on-circuit-board.jpg)
_Surface-mount components on a circuit board, where resistors, capacitors, and chips work together in a tiny space. Photo by Thomas Bresson, source Wikimedia Commons, licensed under CC BY 3.0._

## Capacity Expansion and Overseas Manufacturing

A common characteristic of this round of expansion is that customers have begun to pay for capacity. In the past, substrate manufacturers bore the risks of expansion themselves; when the economic cycle reversed, they were stuck with depreciation costs. Now, AI chip customers are willing to pay deposits, sign long-term contracts, or even fund equipment purchases in exchange for guaranteed capacity. This shift in transaction methods demonstrates that scarcity has spread from the chips themselves to packaging and substrates—sectors previously viewed merely as supporting components.

Overseas manufacturing represents another strategic track alongside capacity expansion. Unimicron's Thailand plant is planned to produce modules, gaming consoles, and automotive products; the group previously projected that the Thailand plant's output would account for approximately 10% of the group's total within three to five years, with Taiwan and mainland China accounting for about 60% and 30%, respectively. The possibility of establishing a substrate factory in Thailand is not ruled out for the future.[^11] Beyond its facilities in Shulin and Jinxing in Taiwan and Kunshan in China, Nan Ya PCB plans to invest over 70% of its 2027 capital expenditure into the expansion of its Chiayi plant, with new ABF production lines expected to go online in 2028.[^16] The purpose of diversifying production sites is to provide customers with a second source of supply when geopolitical risks rise.

The overseas layout for passive components began earlier and is more widely distributed. Walsin Microelectronics has capacity in Kaohsiung, Dongguan, and Malaysia; it plans to increase total capacity by 10% by the end of 2026 and by another 10% the following year, raising capital expenditure to nearly NT$4 billion.[^28] Through Jenn Yang, Yageo has manufacturing bases in the Americas, Europe, and Asia; through mergers and acquisitions, it has simultaneously purchased geographic diversification. For components where unit prices are calculated in cents, the impact of tariffs and freight costs is far greater than that on chips—the place of origin is an integral part of the pricing.

## Position on the Supply Chain Map

Spreading out the supply chain map, Taiwan's strength lies in its "one-stop" ecosystem that transforms chips into complete systems. Wafer fabrication and advanced packaging sit at the upstream; substrate manufacturing is closely linked to packaging; and printed circuit boards (PCBs), thermal management, power supplies, chassis, and final assembly are located downstream. Meanwhile, passive components are scattered across every single PCB—they are omnipresent. When foreign customers visit Taiwan, a single trip allows them to negotiate chips, substrates, boards, and entire systems; this density is Taiwan's most irreplaceable asset.

This positioning also brings a delicate balance in bargaining power. The customers for substrates and passive components are the world's largest chipmakers and system integrators, characterized by massive orders, strict specifications, and strong negotiating leverage. The leverage for Taiwanese manufacturers lies in yield rates, lead times, and the speed of collaborative development. As specifications undergo revisions every year, suppliers capable of keeping pace with these changes naturally remain on the list; this is the most fundamental, yet hardest to replicate, moat in manufacturing.

The weaknesses are equally clear. ABF films and high-end glass fiber cloth are sourced from Japan, while the high-end market for multilayer ceramic capacitors (MLCCs) is still dominated by Japanese companies like Murata, with ceramic powders and electrode materials mostly coming from Japan and South Korea. Most of Taiwan's "hidden champions" occupy positions in manufacturing and integration; the high ground of materials and equipment remains in others' hands. Understanding this boundary is essential to avoid misinterpreting a top market share as full-chain autonomy.

Geopolitical risks, therefore, are a double-edged sword. Concentrating production capacity in Taiwan makes the speed of collaborative development and verification an advantage, but it also amplifies the risk associated with a single location. While having materials concentrated in Japan ensures stable supply relationships, it leaves Taiwanese manufacturers with little room to negotiate when material prices rise or quotas are imposed. The response from Taiwanese companies is a dual-track strategy: expanding high-end capacity in Taiwan while establishing secondary production sites in Southeast Asia and other regions, all while investing in materials and new processes to try and push that boundary further upstream.

## Conclusion

The story of substrates and passive components is a microcosm of Taiwan's industry. Taiwanese companies do not build the most dazzling brands, nor do they control the most upstream materials; instead, they occupy two indispensable positions between chips and systems, and between power and signals. Unimicron's substrates support global AI chips, while Yageo's resistors and capacitors are embedded in circuit boards worldwide. They are invisible during normal times, but when shortages occur, the whole world recognizes them. When the next economic cycle turns, the market will remember once again: standing behind computing power is a group of champions making tiny components.

## Further Reading

- AI Hardware Supply Chain: How Taiwan Turns the Cloud into Machines
- SEMICON Taiwan: The Annual Gathering of the Semiconductor Supply Chain
- Taiwan's AI PC Supply Chain: How Five Roles Divide the Labor
- NVIDIA in Taiwan
- Taiwan's Top 50 Companies

## Image Sources

- Cover and body images, multilayer ceramic capacitors densely packed on a circuit board, author Giovanna 27, licensed under CC BY 4.0, [file page](https://commons.wikimedia.org/wiki/File:Ceramic_capacitors_mounted_on_a_PCB.jpg), site path `/article-images/taiwan-substrate-passive-components/mlcc-mounted-on-pcb.jpg`.
- Body image, cross-section of a multilayer ceramic capacitor, author TubeTimeUS, licensed under CC BY-SA 4.0, [file page](https://commons.wikimedia.org/wiki/File:MLCC_cross_section.jpg), site path `/article-images/taiwan-substrate-passive-components/mlcc-cross-section.jpg`.
- Body image, close-up of surface-mount devices on a circuit board, author Thomas Bresson, licensed under CC BY 3.0, [file page](https://commons.wikimedia.org/wiki/File:2013-01-09_14-51-59-elec-31f.jpg), site path `/article-images/taiwan-substrate-passive-components/smd-components-on-circuit-board.jpg`.

## References

[^1]: [Strong Demand for IC Substrates: The Trend Toward High-Value Transformation in the PCB Industry](https://startup.sme.gov.tw/home/modules/news/detial.php?sId=2100) — 2024 global substrate output value, Taiwan's market share, and Unimicron's ranking

[^2]: [Strong AI Demand; TPCA: Driving the Recovery of High-End Substrates](https://www.cna.com.tw/news/afe/202407110304.aspx) — Decline in substrate output value in 2023

[^3]: [What is an ABF Substrate? A Vital Link in the Advanced Packaging Supply Chain](https://viewmaker.com.tw/dictionary/resources/ajinomoto-build-up-film-substrate) — Definition of ABF, buildup processes, and specification comparison

[^4]: [Murata Announces MLCC Discontinuation! Yageo Declares Intent to Seize Replacement Opportunities; MLCC Price Hikes and Tantalum Capacitor Expansion Fully Sold Out](https://www.ctee.com.tw/news/20261005700172-439901) — Commercial Times: As of October 2026, Yageo ranks first globally in tantalum capacitors and chip resistors, and third globally in multilayer ceramic capacitors (MLCC) with approximately 13% market share

[^5]: [The Path to Revaluation of Passive Components in Taiwan Stocks: M&A × High-End Transformation × MLCC Capacity Spillover](https://money.udn.com/money/story/12040/9515395) — Yageo's ranking and revenue proportion from high-barrier applications

[^6]: [Yageo Case Study: Integration Effects and Management Risks of Acquiring Engine-Type Electronic Companies](https://tarrragon.github.io/blog/business/financial-analysis/case-studies/yageo-acquisition-engine/) — Timeline of Yageo's acquisitions

[^7]: [What Are MLCCs? Multilayer Ceramic Capacitors & the AI Buildout](https://www.defianceetfs.com/what-are-capacitors-mlccs-explained/) — MLCC usage comparison

[^8]: [Passive Component Industry Structure: Oligopoly, Business Cycles, and Certification Barriers](https://tarrragon.github.io/blog/business/financial-analysis/passive-component-industry-structure/) — Analysis of the 2018 shortage wave

[^9]: [MLCC Price Hikes Provide Support; Three Passive Component Giants Hit Stock Price Highs](https://www.cna.com.tw/news/afe/201807030035.aspx) — 2018 shortage market conditions and Yageo's monthly profit

[^10]: [Yageo 2024 Fourth Quarter and Full Year Financial Report Press Release](https://yageogroup.com/content/Resource%20Library/Financial/YAGEO%204Q24%20Earnings%20Press%20Release_20240227%20c.pdf#page=1) — Full-year consolidated revenue and year-on-year growth rate

[^11]: [Unimicron's H2 Improves Quarter by Quarter, Aiming to Beat Japanese Manufacturers Next Year](https://www.ctee.com.tw/news/20240601700145-430502) — Three high-end substrate manufacturers hold over 80% market share, and Unimicron's Thailand plant planning

[^12]: [How Ajinomoto's MSG Byproduct Became Essential to AI Chips](https://economictimes.indiatimes.com/world/business/what-does-ajinomoto-an-msg-maker-have-to-do-with-ai-chips-how-this-japanese-food-giant-became-critical-to-ai-supply-chain/articleshow/136725560.cms) — Ajinomoto's ABF film holds over 95% market share and its film thickness

[^13]: [Who is the Leader in Taiwan's Glass Fiber Cloth? Unveiling the Key Material Hegemon Behind the AI Server Supply Chain](https://uptogo.com.tw/%e7%a7%91%e6%8a%80/%e4%ba%ba%e5%b7%a5%e6%99%ba%e6%85%a7/%e5%8f%b0%e7%81%a3%e7%8e%bb%e7%ba%96%e5%b8%83%e9%be%8d%e9%a0%ad%e6%98%af%e8%aa%b0%ef%bc%9f/) — T-glass and high-end glass fiber cloth market share data

[^14]: [ABF is Being Frenetically Grabbed!](https://hao.cnyes.com/post/274046) — TrendForce key component lead times: ABF substrates at 48 to 56 weeks

[^15]: [The Gap for ABF and BT Substrates Continues to Widen; Upstream Materials and Equipment Become the Most Critical Bottlenecks](https://www.ttv.com.tw/finance/view/092026230841B6EEF4B7C3274D729A9590D0436183D2AAC7/587) — ABF supply gap and estimated equipment lead times

[^16]: [Nan Ya PCB's November Revenue Up Nearly 90% YoY; High-End Substrates in Short Supply Accelerate Expansion](https://www.ftvnews.com.tw/news/detail/2026C04W0470) — Nan Ya PCB product structure and the expansion of the Chiayi plant

[^17]: [Kingboard Adds NT$3.2 Billion to Expand ABF Capacity](https://www.ctee.com.tw/news/20251227700142-439901) — Commercial Times: Kingboard increases capital expenditure by NT$3.255 billion, expanding ABF capacity from 40 million to 50 million units; predicts tight supply of CoWoS and glass fiber cloth in 2027

[^18]: [Unimicron, ASE... The Tech Storm of 'Turning Circles into Squares'! New Advanced Packaging Battlegrounds: Who Will Win Between CoWoS, CoPoS, and CoWoP?](https://wealth.businessweekly.com.tw/m/GArticle.aspx?id=ARTL003018892) — CoWoS structure and CoWoS-L memory integration

[^19]: [What are Glass Substrates? Which Concept Stocks Are Involved? A Complete Look at Taiwan's Supply Chain and Mass Production Timelines](https://www.businessweekly.com.tw/business/blog/3021521?shem=rimspwouoe) — Glass substrate mass production timelines and the challenges of glass through-holes

[^20]: [Intel Unveils Industry-Leading Glass Substrates to Meet Demand for More Powerful Compute](https://www.intc.com/news-events/press-releases/detail/1647/intel-unveils-industry-leading-glass-substrates-to-meet) — Intel's glass substrate interconnect density and claims regarding deformation

[^21]: [What is MLCC? A Complete Guide to AI Server Demand and Concept Stocks](https://www.bnext.com.tw/article/91334/what-is-mlcc) — MLCC structure, stacking layers, and usage per board

[^22]: [Its size: smaller than 1/10,000 of a grain of rice](https://corporate.murata.com/company/brand/media/commercial/2025-capacitors) — Murata's MLCC market share is approximately 40% and its smallest dimensions

[^23]: [Passive Component Industry Nearing Bottom, Embracing AI and Automotive](https://www.trendforce.com/news/2023/09/21/passive-component-industry-nearing-bottom-embracing-ai-and-automotive/) — Automotive MLCC usage, certification cycles, and AI server inductors

[^24]: [Thin Film Chip Resistors vs. Thick Film Chip Resistors: Differences in Accuracy and Power](https://forum.digikey.com/t/topic/27845/1) — Thick film and thin film resistor manufacturing processes and tolerances

[^25]: [Yageo Invests NT$49.1 Billion to Acquire US-based Kyocera; Investment Commission Approval Granted](https://www.cna.com.tw/news/afe/202006090199.aspx) — Kyocera acquisition amount and post-merger ranking

[^26]: [What are Passive Components? A Complete Guide to 2026 Price Hike Concept Stocks, MLCC, and the Industry Chain](https://www.businessweekly.com.tw/business/blog/3021397) — Usage per complete unit, upstream material control, and automotive usage

[^27]: [Walsin Microelectronics Locks in Large-Scale Expansion for 5G](https://www.ctee.com.tw/news/20200915700952-439901) — Walsin Microelectronics' Luzhu plant in Kaohsiung and Malaysia layout

[^28]: [Is Another Wave of Passive Component Price Hikes Coming? 'This Product' Surged 93% in a Single Quarter](https://fnc.ebc.net.tw/fncnews/business/224918) — 0603 price increase, order-to-shipment ratio, and Walsin Microelectronics product weight

[^29]: [Yageo's November Revenue Up 2.5% Month-on-Month, Setting a New Monthly Record](https://money.udn.com/money/story/5612/9928312) — Yageo's monthly revenue and expansion plans

[^30]: [Murata MLCC Prices Adjusted for the First Time; Price Hikes Expected to Resume This Year](https://www.cna.com.tw/news/afe/201803040057.aspx) — 2018 Murata old product group production cuts and inventory days

[^31]: [What does Nan Ya PCB (8046) do? Understand one of the three PCB giants at once](https://www.pocket.tw/school/articles/5703/) — Institutional investors' estimated market share for Nan Ya PCB in the substrate market

[^32]: [What does Unimicron (3037) do? A major manufacturer of AI chip substrates](https://7evenguy.com/what-is-3037-doing/) — Summary of Unimicron's revenue breakdown by product category
