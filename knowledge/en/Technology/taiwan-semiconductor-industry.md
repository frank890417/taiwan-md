---
title: 'Semiconductor Industry: A 50-Year Material Revolution from RCA Technology Transfer to GaN and Quantum Packaging'
description: "In 1973, ITRI spent NT$4.5 million to purchase integrated circuit technology from RCA in the United States and sent 19 engineers to the U.S. for training; this investment became the first cornerstone of Taiwan's semiconductor kingdom. In 1987, Morris Chang founded TSMC, pioneering an unprecedented pure-play foundry model. Forty years later, 2nm mass production in Kaohsiung leads the world, Gallium Nitride (GaN) shrinks your fast chargers, and CoWoS packaging supports NVIDIA's AI chips. The next battlefield has extended to quantum chips and material science, but Taiwan has yet to secure its position in the foundry landscape of the quantum era."
date: 2026-03-17
category: 'Technology'
tags:
  [
    'Semiconductor',
    'TSMC',
    'Taiwan Semiconductor Manufacturing Company',
    'Gallium Nitride',
    '3D Packaging',
    'CoWoS',
    'Quantum Computing',
    'Advanced Process',
    'Silicon Shield',
    'Material Science',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: true
difficulty: 'intermediate'
readingTime: 22
image: '/article-images/technology/silicon-vs-gan-charger-2025.webp'
imageCredit: '4300streetcar'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg'
sporeLinks:
  - id: 87
    platform: 'threads'
    date: '2026-05-25'
    url: 'https://www.threads.com/@taiwandotmd/post/DYvqEURgXm-'
  - id: 88
    platform: 'x'
    date: '2026-05-25'
    url: 'https://x.com/taiwandotmd/status/2058735515021783190'
translatedFrom: 'Technology/半導體產業.md'
sourceCommitSha: '0167b3f7ea'
sourceContentHash: 'sha256:488a87fd00753634'
sourceBodyHash: 'sha256:62653b3db6855e1b'
translatedAt: '2026-12-20T19:08:09.122593+00:00'
---

# Semiconductor Industry: A 50-Year Material Revolution from RCA Technology Transfer to GaN and Quantum Packaging

![Comparison of two 30W USB-C fast chargers with equal power; the silicon-based product on the left is significantly larger, while the gallium nitride product on the right is nearly half the size, reflecting how material science compresses energy density into the palm of your hand](/article-images/technology/silicon-vs-gan-charger-2025.webp)
_Si vs GaN USB-C charger volume comparison at the same wattage. Photo: 4300streetcar, 2025-12-25. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg)._

> **30-Second Overview:** TSMC will begin mass production of 2nm chips at its Kaohsiung Fab 22 in the fourth quarter of 2025, leading the world by 2–3 generations[^2]. But the story isn't just about transistors getting smaller: the fast charger in your bag is packed with gallium nitride (GaN), GlobalWafers is manufacturing 8-inch silicon carbide (SiC) wafers in Zhongli, and NVIDIA's Blackwell GPUs rely entirely on TSMC's CoWoS packaging to enter data centers. From 1973, when ITRI spent US$4.5 million to purchase technology from RCA[^5], to 2026, when Academia Sinica's 20-qubit superconducting quantum chip goes online[^6], Taiwan has traversed a long river of material science—from bandgap physics to atomic layer deposition and topological qubits. The "Protector of the Nation" relies on 50 years of foundry experience, but in the quantum era, Taiwan has yet to secure its position as the premier foundry.

One afternoon in 1985, Minister without Portfolio Li Kwo-ting met Morris Chang at the Executive Yuan, who had just returned to Taiwan to take over as President of ITRI. Li got straight to the point: "We want to create a massive integrated circuit manufacturing company. We want you to lead it."

Morris Chang was stunned; he thought he had only come to serve as the president of an institute, but two weeks later, he was pulled into founding a company with a business model no one had ever attempted before.

That conversation changed the world, but looking back 40 years later, "the world" is far more complex than what was imagined that afternoon. It includes the 65W fast charger next to your phone that is only two finger-widths large; it includes every Blackwell GPU consumed by NVIDIA in data centers; and it includes the qubits in Academia Sinica's laboratories that only wake up when cooled to near absolute zero.

## The 1987 Foundry Gamble

![Exterior of TSMC Fab 5 in the Hsinchu Science Park, a multi-story industrial building connected to Guangfu Road, representing one of TSMC's representative plants during its expansion period in the 1990s](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_TSMC Fab 5 in Hsinchu Science Park, 2010. Photo: Peellden. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG)._

The story begins even earlier: In 1973, ITRI spent US$4.5 million to acquire integrated circuit technology from the American company RCA and sent 19 engineers to the United States for training[^5]. At the time, no one imagined that this "tuition fee" would become the first cornerstone of Taiwan's semiconductor kingdom. In 1980, following technology transfer, UMC was established, giving Taiwan its first semiconductor company. But Li Kwo-ting was not satisfied: UMC was too small in scale and its technology could not keep pace with international standards; Taiwan needed a much larger breakthrough.

On February 21, 1987, Morris Chang founded Taiwan Semiconductor Manufacturing Company (TSMC) in the Hsinchu Science Park, pioneering an unprecedented business model: **pure-play foundry**.

This idea sounded crazy at the time: semiconductor companies worldwide were vertically integrated, handling everything from design to manufacturing in a single chain. How could a company only do manufacturing and not design? Would customers really hand over their most confidential blueprints to you?

Morris Chang's logic was simple: the semiconductor industry was becoming increasingly complex, and design and manufacturing were two entirely different specialties. Rather than doing everything poorly, it was better to focus on one thing and make chip manufacturing the best in the world.

The equity structure during TSMC's early years was ingenious: the government invested 48.3%, private investors 24.2%, and Philips from the Netherlands held a 27.6% stake[^1]. Philips' involvement was key. At that time, the semiconductor industry was monopolized by the United States and Japan, and Europe desperately needed alternative suppliers. Philips did not just invest; they also placed their own chip orders with TSMC, becoming its first major customer.

The foundry model triggered a massive division of labor in the semiconductor industry: IC design companies focused on designing chips (Qualcomm, NVIDIA, MediaTek), foundries focused on manufacturing (TSMC, UMC, GlobalFoundries), and OSAT (Outsourced Semiconductor Assembly and Test) companies handled the back-end processes (ASE, Siliconware). In the past, only giants like Intel and IBM could afford the astronomical investments required for wafer fabs; now, any startup with a good idea could design a chip and then hand it over to TSMC for manufacturing.

The core of the foundry model is trust: customers must believe that TSMC will not steal their designs, will not leak trade secrets, and will not compete with them. TSMC established a set of "trust rules" based on four principles: technological neutrality (never designing its own chips), customer equality (all customers receive the same technology and service), the highest level of non-disclosure agreements, and fair capacity allocation. These rules have been enforced for nearly 40 years without exception.

> 📝 **Curator's Note**: In 1987 Taiwan, the 19 engineers sent by ITRI to RCA were only in their early 40s. They were learning the silicon processes used by Americans in the 1960s; no one could have predicted that 30 years later, they would become the "Party A" (the client) for the world's packaging technology. And TSMC's decision not to design its own chips—a clause that felt like a "voluntary castration"—unexpectedly became the bond that makes figures like Jensen Huang, Tim Cook, and Lisa Su inseparable from them. The greatness of the foundry model lies not in what it does, but in what it **chooses not to do**. Tracing the origins even further back: Bell Labs inventing the transistor in 1947, Texas Instruments and Fairchild each creating integrated circuits in 1958, and the arrival of a group of technical bureaucrats with engineering backgrounds (who would later become the backbone of ITRI) when the ROC government moved to Taiwan in 1949—that US$4.5 million from RCA was a relay baton, not the starting line.

## Burn J. Lin and ASML: The Bet of Two Underdogs in Immersion Lithography

Foundry services are not the domain of TSMC alone. Reader [@malathrone_21k_running](https://www.threads.com/@malathrone_21k_running) added a crucial historical thread in the comments: TSMC shares a lineage with Philips, as does ASML—the lithography company that spun off from Philips in the Netherlands in 1984 and is today the world's sole supplier of EUV (extreme ultraviolet) machines. Thirty years ago, both companies were considered "underdogs" overlooked by industry giants[^asml-philips].

The key to this story is a Taiwanese engineer named Burn J. Lin. Starting in 1992, he worked on lithography technology at the IBM Watson Research Center before returning to Taiwan in 2000 to join TSMC as the R&D Director[^lin-bio]. During that era, the debate over the next step for lithography centered on 157nm deep ultraviolet (DUV) technology. Nikon and Intel placed their bets on this path, but 157nm faced continuous setbacks: calcium fluoride lenses suffered from birefringence issues, thin films absorbed this wavelength too strongly, and process integration proved difficult[^157nm-fail].

At an SPIE optical conference in 2002, Burn J. Lin proposed a radical idea: "Keep the 193nm light source, but inject water between the lens and the wafer." Water has a refractive index of 1.44, making 193nm light in water equivalent to approximately 134nm resolution—finer than 157nm, and without the need to change light sources or lenses[^immersion-litho].

Nikon did not believe him and continued to bet on 157nm. ASML was willing to take the gamble—it was also an underdog at the time, searching for a physical lever to flip the script, much like TSMC. In 2003, ASML began developing 193nm immersion (193i) lithography machines and became the first to mass-produce them in 2007. This technology sustained the industry through **six generations** of process nodes until it eventually handed the baton to today's EUV[^immersion-litho][^cw-lin-interview].

"Nikon didn't dare do immersion because they were afraid of the heat; ASML and we just had to figure it out ourselves." This technological path pushed Nikon off the lithography throne[^cw-lin-interview]. Thirty years ago, two underdogs placed their respective bets: today, one is the world's only EUV machine manufacturer, and the other is the world's only 2nm foundry. The two seeds sown by Philips in the Netherlands have met on the same stage in the 21st century.

## A 50-Year Material Lineage: From Silicon to Gallium Nitride to Topological Superconductors

To understand the semiconductor battlefield of 2025, one must first understand a physical lineage that has never been clearly articulated.

Silicon (Si) is the starting point of this line: its "bandgap" is 1.1 electron volts (eV), which is the minimum energy ticket required for an electron to jump from the conduction band to the valence band. A small bandgap makes chips easy to manufacture, but it faces two ceilings: breakdown under high voltage and heat generation at high frequencies. PanSci explains this limit plainly: "The maximum operating frequency of silicon-based semiconductors is only below 100 kHz; if it exceeds 100 kHz, conversion efficiency drops significantly, leading to severe energy waste problems."[^7]

Gallium Nitride (GaN) has a bandgap of 3.4 eV, which is three times that of silicon. Its breakdown voltage limit is ten times higher than silicon's. Its operating frequency can be pushed to 1000 kHz, an entire order of magnitude higher than silicon[^7]. Translating these physical numbers into daily life: for the same power output, a GaN transformer's inductor coil can be much smaller and its heat dissipation requirements much lower; this is how palm-sized fast chargers were born.

Silicon Carbide (SiC) takes a different path: it is also a wide-bandgap material (3.26 eV bandgap), but it is more resistant to high temperatures and high pressures. PanSci points directly to its battlefield: "Silicon carbide possesses excellent stability under high temperature and high voltage. Especially with the increasing demand for fast charging in future electric vehicles, charging requirements above 1000 volts will make silicon semiconductors—which can only withstand 600 volts—unable to cope, and SiC is expected to take over key components in electric vehicles."[^7]

> 💡 **Did you know?**: A semiconductor's "bandgap" determines how much voltage it can withstand, how high a frequency it can run, and how much heat it generates. Silicon's 1.1 eV has been the foundation of consumer electronics for 50 years; GaN's 3.4 eV powers 240W mobile fast chargers; SiC's 3.26 eV drives 800V electric vehicle inverters; and the next stop may be diamond semiconductors with a 5.5 eV bandgap. The entire material lineage is a staircase of "climbing energy density," where Taiwan must negotiate with the physical limits of materials science at every step.

The next stop has not yet been named: it could be diamond (C, 5.5 eV bandgap), gallium oxide (Ga₂O₃, 4.8 eV), or an entry into a completely different physical mechanism, such as topological superconductors—the path taken by the Majorana 1 topological quantum processor announced by Microsoft in February 2025[^15]. When the physics changes, the entire industry chain will be rewritten accordingly.

## The Gallium Nitride in Your Fast Charger

Bring the lens back to your backpack.

The Nokia 3310 charger had a power output of 4.56 watts, while a fast charger in 2025 reaches 240 watts—a 52-fold difference. PanSci has summarized this timeline: "Currently, the most popular _GaN_ (gallium nitride) fast chargers have a power output as high as 65 watts, a 13-fold difference; ideally, charging time would also be reduced to one-thirteenth." [^7] Even more aggressive is the Chinese brand realme, which launched the GT Neo5 with 240W ultra-fast charging in early 2023, pushing this multiplier to over 50.

This growth curve relies physically on switching to gallium nitride; despite the higher power, copper wire thickness and battery volume are actually shrinking. To increase power while reducing size, the most direct method is to raise the operating frequency. However, "the operating frequency limit for silicon-based semiconductors is only below 100 kHz," [^7] which is what PanSci refers to as "the limit of silicon." Gallium nitride pushes the operating frequency above 1 MHz, allowing transformers and inductors to shrink simultaneously, enabling an entire charger to fit in your pocket.

The problem is: just as Taiwan's fast-charging market is about to explode, TSMC announced something: **it will exit GaN foundry services by July 2027** [^8].

Two pressures lie behind this decision. First, Chinese GaN manufacturers (such as Hua Rune Microelectronics, Silan Microelectronics, and ReNergy) are expanding capacity massively, driving foundry prices down to a level where TSMC no longer finds it worthwhile to accept orders. Second, the profit margins on AI chips are simply too lucrative; TSMC wants to repurpose its GaN fabs into advanced packaging (CoWoS) production lines. Having licensed the technology to VIS (Vanguard International Semiconductor) and GlobalFoundries, the burden of Taiwan's GaN foundry business has been handed over to companies like Winbond (3163) and Macronix (8086), which began betting on this sector a decade ago [^8].

> ⚠️ **Controversial Perspectives**: There are two interpretations regarding TSMC exiting GaN foundry services. One side views this as a rational choice to "reserve capacity for AI," noting that the profit per 3nm wafer is more than 20 times higher than that of a 6-inch GaN wafer; naturally, capacity allocation shifts toward higher returns. The other side questions: does Taiwan giving up GaN mean handing over the next-generation foundation of consumer electronics (smartphones / laptops / chargers) to Chinese manufacturers? Does the "shield" in Taiwan's "Silicon Shield" now only consist of the AI sector? The difference between the two camps lies in whether you believe the value of the "Protector of the Nation" lies in its "irreplaceable, most advanced processes" or in a "complete ecosystem across the entire supply chain."

Whether it is TSMC, major wafer manufacturer GlobalWafers, or various domestic and international semiconductor giants, everyone has long since boarded this train [^7]. But which carriage you board is a different matter entirely.

## GlobalWafers' SiC 8-inch Wafers

If Gallium Nitride (GaN) is the story of fast-charging smartphones, Silicon Carbide (SiC) is the story of electric vehicles (EVs).

The core player in Taiwan's SiC line is GlobalWafers, not TSMC. In 2024, GlobalWafers ramped up its monthly capacity for 6-inch SiC wafers to approximately 20,000 pieces, expanding its self-developed crystal growth furnaces from 3 to 20 units, with yields surpassing 50%[^9]. Mass production of 8-inch SiC wafers is set for 2025, making it the first company in Taiwan to do so.

GlobalWafers CEO Hsu Hsiu-lan is known for her directness: "The China Microelectronics Group 'Virtual IDM Group' is targeting SiC demand over the next five years! We are catching up very fast."[^9] The strategy is to bind together the subsidiaries under the parent company, China Microelectronics Group—including crystal growth (GlobalWafers), epitaxial growth (Pengcheng), and modules (Hung Yang Semiconductor)—into a single integrated chain.

However, SiC is not a story of straight upward growth: In the second half of 2025, Chinese SiC manufacturers (such as Sanan Optoelectronics and SkyWater/Tianyike) are expanding capacity aggressively, leading to global oversupply. Consequently, the capacity utilization for GlobalWafers' 6-inch and 8-inch SiC wafers once dipped below 50%[^10]. This adds a trough to the scenario optimistically predicted by a 2023 PanSci article regarding "EV demand taking over."

Signs of recovery are coming from NVIDIA: rumors suggest that NVIDIA's next-generation Rubin GPU platform will adopt SiC in its interposer, paired with an 800V high-voltage DC data center architecture, reaching full mass production in 2027[^10]. If these rumors prove true, GlobalWafers' 8-inch SiC capacity would pivot from EVs to AI data centers, reigniting the entire narrative.

> 📝 **Curator's Note**: GaN and SiC are often collectively referred to as "wide bandgap semiconductors" (or third-generation semiconductors), but in Taiwan's industrial context, this classification signifies more than just a "next-generation material" label—it represents the first field where Taiwan can maintain a complete supply chain while **bypassing TSMC**. With GlobalWafers handling crystal growth, Han磊 (Hansemi) manufacturing, Win Semiconductors packaging, and Macronix design: beyond the "Silicon Shield" of the major giants, a much more low-profile but independent "third mountain" is growing.

## Jensen Huang's Linkage to CoWoS+

Back to the AI battlefield.

NVIDIA's H100 GPU uses TSMC's 4nm process, integrated with HBM3 high-bandwidth memory via CoWoS-S packaging. The Blackwell B200 upgrades to CoWoS-L, integrating two Blackwell GPUs and one Grace CPU, making AI training speeds four times faster than the H100[^11]. The next generation, Vera Rubin, began mass production and shipping in August 2026, but the volume ramp for VR200 racks has been delayed by approximately one to two quarters, with actual shipments falling in early 2027; reasons for the delay include HBM4 and thermal management[^28].

The core of every GPU generation is the dual engine of "advanced process + advanced packaging." The process makes transistors smaller and smaller, while packaging stacks different dies closer and closer together. _PanSci_ once explained this using a comparison between Taiwan Provincial Highway 9 and the Xueshan Tunnel: "Traditional packaging must travel the winding turns of Taiwan Provincial Highway 9, whereas advanced packaging takes a shortcut through the Xueshan Tunnel, connecting the two locations directly and making the movement of data more convenient and rapid."[^12]

The core of CoWoS (Chip-on-Wafer-on-Substrate) is "through-silicon via" (TSV): stacking different dies together and using tiny vertical channels to penetrate the silicon substrate, allowing two originally separate circuits to become interconnected in 3D. _PanSci_ describes it plainly: "3D stacking can place Chip C on top of Chip A, penetrating the thinned silicon substrate through TSV technology to connect the two circuits with ultra-high-density vertical conductive lines, turning a vast distance into an immediate connection."[^12]

The capacity figures are even more striking: TSMC's monthly CoWoS capacity was approximately 35,000 wafers at the end of 2024, with a target to reach 75,000 wafers by the end of 2025. Analysts have already revised estimates upward to approximately 120,000–140,000 wafers by the end of 2026, and approximately 180,000–200,000 wafers by the end of 2027[^13][^24]. TSMC does not officially disclose wafer counts; these are all supply chain estimates. NVIDIA has directly booked TSMC's CoWoS capacity through 2027, and **regardless of which TSMC fab produces the chips (including Arizona), they must all be sent back to Taiwan for CoWoS packaging**[^13].

This is the duopoly of Jensen Huang and TSMC. NVIDIA sits at the design end, while TSMC controls the manufacturing and packaging ends; together, these two companies hold the critical nodes of AI data centers.

On June 2, 2024, during his Computex keynote speech at the NTU Sports Center, Jensen Huang publicly revealed this linkage to the world—the slides showed the Blackwell and Rubin roadmaps, but behind every single one was a TSMC CoWoS production line.

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/pKXDVsWZmUU" title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_NVIDIA Official Channel: Jensen Huang's Computex keynote "The Era of AI" at the NTU Sports Center on June 2, 2024. Throughout the two-hour session, he laid out Blackwell GPUs, NVLink, and Spectrum-X one by one—but the physical reality behind every slide was in Baoshan, Hsinchu. He never explicitly said, "Without TSMC, there is no NVIDIA," but every capacity chart said it for him._

The physical cost of 3D packaging is also significant. _PanSci_ pointed out the challenges: "Advanced packaging has very high requirements for die flatness and chip alignment; if a connection fails to link properly during stacking, it results in yield loss. Furthermore, integrated circuits generate energy loss and heat during computation. Advanced packaging brings dies closer together, causing thermal conduction to interact—they 'warm each other up,' making heat dissipation even more difficult."[^12]

The next stage is SoIC (System on Integrated Chips) and SoW-X (System on Wafer). SoIC is "true 3D," featuring wafer-to-wafer direct stacking without bumping (bumping-free). SoW-X is expected to enter mass production in 2027; its reticle size is 9.5 times that of current CoWoS, integrating more than 16 large computing chips with a computational capacity 40 times higher than existing CoWoS[^13]. As AI chips grow larger and larger, TSMC's packaging lines are increasingly resembling small-scale factories.

## ALD: Growing Atom by Atom

![Several silicon wafer samples of different sizes are displayed side-by-side in a museum showcase; the largest has a diameter of approximately 12 inches, with a mirror-like luster showcasing the core raw material of semiconductor manufacturing](/article-images/technology/silicon-wafers-museum-2017.webp)
_Silicon wafer samples on display, 2017. Photo: ArticCynda. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg)._

3nm, 2nm, 1.6nm. Behind these numbers lies a low-profile but critical manufacturing technology: Atomic Layer Deposition (ALD).

Invented by a Finn, ALD has become an indispensable core step for every advanced process wafer in Taiwan.

The story begins in Finland. In 1974, materials scientist Tuomo Suntola began developing ALD at the Finnish company Instrumentarium Oy. The technology took shape in 1977 and made its first appearance in industrial demonstrations[^14]. At the time, this technology was intended only for electroluminescent displays; even Suntola himself could not have predicted that 30 years later, it would become the lifeblood of nanometer-scale processes. In 1999, he sold the ALD technology to the Dutch semiconductor equipment company ASM. Today, ASM holds over 55% of the market share in the ALD market[^14].

PanSci explains the principle of ALD very clearly: "Atomic Layer Deposition is an improved chemical vapor deposition technique that divides the deposition process into two steps. First, a first precursor is injected to react with the substrate surface... once the surface is saturated, a second precursor is injected to react with the attached precursor, forming the target material and completing the thin-film process."[^14] The two precursors are injected one after another in cycles, with each cycle growing a thin film only one atom thick.

Why does this matter? Because in a 2nm process, the transistor gate thickness is reduced to just a few atoms, meaning the gate dielectric must achieve atomic-level flatness and atomic-level thickness control. Traditional Chemical Vapor Deposition (CVD) cannot do it, and Physical Vapor Deposition (PVD) cannot do it; only ALD can "grow layer by layer." Every one of TSMC's advanced process fabs is equipped with ASM's ALD machines. This chain—composed of Dutch equipment, Finnish technology, and Taiwanese processes—is the physical foundation that makes 2nm mass production possible.

> 💡 **Did you know?**: The minimum feature size of a 2nm process is approximately the width of 20 silicon atoms lined up side-by-side. If a silicon atom were magnified to the size of a table tennis ball, a 2nm transistor would be roughly the length of a ping-pong table. ALD's job is to cover that table with insulating material, "one table tennis ball at a time."

ASM is not listed on the Taiwan stock exchange, but almost all of its largest customers for 12-inch ALD machines are in Taiwan. **This supply chain is invisible yet irreplaceable**; if TSMC encounters issues with 2nm mass production, there is no second ALD manufacturer in the world capable of stepping in to fill the gap.

## After 2nm Comes Quantum

The story following the angstrom scale (1 nanometer = 10 angstroms) is one TSMC has yet to finish writing.

In the fourth quarter of 2025, TSMC will begin mass production of 2nm at Fab 22 in Kaohsiung, with Hsinchu Baoshan Fab 20 following suit[^2]. The 2nm process will feature the Gate-All-Around (GAA) nanosheet transistor architecture for the first time, abandoning the FinFET (Fin Field-Effect Transistor) architecture that had been used from 22nm through to 3nm[^16]. At 2nm, the scale is equivalent to 20 silicon atoms in width, approaching the theoretical limits of physics. Initial customers include Apple's A-series chips and NVIDIA's AI chips, and 2nm production capacity will expand quarter by quarter[^3].

The next stop is 1.6nm (A16), with pilot production and mass production preparations in 2026, and substantial volume ramp-up in 2027[^25]. It will introduce "Backside Power Delivery Network" for the first time, which TSMC has internally named Super Power Rail[^16]. At the same power consumption, it is 10% faster than N2P; at the same performance level, it saves 15–20% in power.

But what comes after 1.6nm? As process nodes advance, they become increasingly expensive. R&D costs for the 28nm process were approximately US$1 billion, jumped to US$3 billion for 7nm, soared to US$10 billion for 3nm, and are estimated to exceed US$20 billion for 2nm[^4]. The exponential curve of Moore's Law turns late-stage R&D costs into astronomical figures; this is what PanSci describes as "the complexity and capital investment required for advanced process development increase exponentially, and the investment often does not yield proportional returns"[^12].

Consequently, the semiconductor industry is shifting strategies: horizontal expansion is turning into vertical stacking (3D packaging), silicon is being replaced by new materials (GaN/SiC), and eventually, there may be a shift to entirely different computational physics, such as quantum computing.

The timeline for Academia Sinica unfolds like this: In October 2023, a 5-qubit superconducting quantum computer was completed. On January 29, 2024, President Tsai Ing-wen inspected the facility, and the quantum computer was officially connected to the internet[^6]. As PanSci noted: "In January 2024, Taiwan's first self-developed quantum computer was officially born at Academia Sinica. Although it possesses only 5 qubits, it has signaled the beginning of Taiwan's presence in the global quantum computing arena."[^17]

By December 2025, a 20-qubit superconducting quantum chip will be completed. In January 2026, it is scheduled to be announced for networked use[^6]. The coherence time (T1) has jumped from the 15–30 microseconds of the 5-qubit era to 530 microseconds for the 20-qubit version. Coherence time refers to how long a qubit can maintain its superposition state; a longer time means "less noise and the ability to perform more complex computations."

The inter-agency "Quantum National Team" was officially formed in March 2022, with a 5-year budget of NT$8 billion and 17 research teams[^18]. The Ministry of Economic Affairs will establish the "Quantum Industry Technology Promotion Office" in April 2026 to bridge academic R&D with the industrial sector.

The work being done by ITRI is particularly interesting: using TSMC's 28nm process to create "quantum bit control chips." In March 2024, CNA quoted ITRI stating: "By utilizing Taiwan's expertise in microwave IC design and TSMC's 28nm process, we have created low-temperature (4K, or -269°C) control chips and modules... This shrinks the control instruments so they can fit inside a cryostat, reducing the overall volume of the equipment by 40%, simplifying wiring, and providing commercial advantages... The power consumption of this module is reduced by more than 50% compared to data released by major international companies."[^19]

> 📝 **Curator's Note**: Taiwan's quantum strategy is not about building the qubits themselves (that is the domain of IBM, Google, and Academia Sinica), but rather about shrinking the control circuitry so it can fit inside a dilution refrigerator. Moving from 5 qubits to 20 qubits, ITRI's control chips have progressed from supporting 1 qubit to 2, then 8, with plans to reach 20 qubits by 2026–2027. **The next stop for the "Protector of the Nation" (the semiconductor industry) is to become the foundry for the quantum era, rather than competing directly for quantum supremacy.** However, no one has yet hammered the nail in to say that this foundry position will be "handed over to Taiwan."

## Three Quantum Paths: Superconducting, Trapped Ion, and Topological

There is more than one path to quantum computing.

**Superconducting qubits** are the route taken by IBM, Google, and Academia Sinica. The advantage is that the manufacturing process is compatible with existing semiconductor fabs (which is where Taiwan has a strategic opportunity), and control speeds are fast. The disadvantage is the need for dilution refrigerators operating near absolute zero (15 mK, approximately -273°C) and high noise levels. In 2019, Google used its 53-qubit "Sycamore" processor to declare quantum supremacy, completing a task in 200 seconds that would take a traditional supercomputer 10,000 years[^20].

**Trapped ion qubits** follow the path of using lasers to manipulate single atoms. PanSci has summarized the differences of this route: "Trapped ion technology utilizes lasers to manipulate single atoms for computation; while this technology offers extremely high precision and stability, it also faces challenges regarding technical complexity and cost."[^17] Representative companies include IonQ and Quantinuum. The advantages are high precision, good stability, and no requirement for ultra-low temperatures. The disadvantages are slow control speeds and difficulty in scaling up to a large number of qubits.

**Topological qubits** are the next generation being bet on by Microsoft. In February 2025, Microsoft announced the Majorana 1 topological quantum processor, claiming it could scale to one million qubits[^15]. Theoretically, topological qubits possess extremely strong resistance to interference, but this is the least mature path; the very existence of Majorana particles is still in the verification stage in physics.

Each of these three paths carries its own risks. Taiwan's strategy is to "**ensure that regardless of which route wins, Taiwan holds a node in the supply chain**," rather than gambling on a single winning path. The superconducting route relies on TSMC's 28nm technology to control chips. The trapped ion route requires precision optics, which aligns with Taiwan's optoelectronics industry. If the topological route succeeds, it will require extremely high-purity thin films, bringing it back into the domain of ALD (Atomic Layer Deposition).

## Are Overseas Fabs Expansion or Export?

TSMC's globalization began to accelerate in the 2020s.

**Arizona Fab 21, USA**: The first phase with 4nm process technology is expected to enter mass production in the first half of 2025; the second phase with 3nm/2nm processes is expected to enter mass production in the second half of 2027; and the third phase with 2nm/A16 is expected before 2030. Following an additional US$100 billion commitment during a July 2026 earnings call, total capital expenditure reached US$265 billion. Groundbreaking for the fifth plant occurred on December 4; TSMC clarified that the US$365 billion figure mentioned by Trump is incorrect[^21][^26]. However, there is one important "but": CoWoS packaging for all AI chips remains exclusively in Taiwan; wafers produced at the Arizona plant are sent back to Taiwan to complete packaging[^13].

**Kumamoto Fab 1, Japan**: Featuring 22-28nm processes with mass production in 2024, this facility involves collaboration with Sony and Toyota. Fab 2 has been upgraded to 3nm and is expected to enter mass production in 2028; this project also challenges the "N-2 principle," which suggests overseas fabs will always lag by two generations[^27].

**ESMC, Dresden, Germany** (TSMC holds 70%, while Bosch, Infineon, and NXP each hold 10%, with an investment exceeding €10 billion): Focused on 28/22/16/12nm automotive chips, equipment will be moved in during the second half of 2025, with mass production expected in 2027 and a monthly capacity of approximately 40,000 wafers[^22].

These overseas plants share a common "N-2 principle"—**they will always lag two generations behind Taiwan's domestic production**. While Taiwan is working on 2nm, the most advanced overseas process will be 4nm; when Taiwan pushes toward 1.6nm, overseas facilities will only have reached 3nm. This red line is written into the engineering ethics of geopolitics rather than into contract clauses.

> ⚠️ **Controversial Viewpoint**: Are overseas fabs an expansion or a dilution of the "Silicon Shield"? Supporters argue: Keeping technology in Taiwan while expanding capacity abroad transforms the Silicon Shield from "a single island" into "a supply chain," making de-risking more thorough. Opponents argue: Every time an overseas fab is established, a batch of trained engineers, a set of mass production SOPs, and customer relationships are exported. In 30 years, when Arizona or Kumamoto reaches the N-2 boundary, that "two-generation lead" might be gradually compressed. The N-2 principle is currently a commitment by TSMC, not a law of physics.

Running in tandem with overseas fabs is the "outward migration of design talent." AI chip design requires more than just Taiwan; Silicon Valley, Tel Aviv, and New Delhi all have their own design centers. TSMC's foundry ecosystem is evolving from "engineers across the whole island" into a hybrid of "global engineers + manufacturing across the whole island."

## The Environmental Cost: The Other Side of the "Protector of the Nation"

The "Protector of the Nation" carries weight.

Water resources are the most intuitive concern. TSMC's three major science parks consume more than 208,000 tons of water daily. Environmental groups estimate that after new plants enter production after 2025, water consumption could increase fourfold to 770,000 tons per day[^23]. TSMC's response is that every drop of water is used an average of 3.5 times with a recycling rate of 87%, aiming for 90% at new plants, and having achieved an additional 5.54 million cubic meters in water savings in 2024.

Electricity is the second challenge. A single 3nm fab consumes approximately 2.1 billion kWh of electricity annually, equivalent to the yearly electricity consumption of 20,000 households in Taiwan. Power consumption for 2nm and 1.6nm processes will continue to rise. TSMC has committed to achieving RE100 (100% renewable energy) by 2050, but Taiwan's green energy supply is not keeping pace with the speed of semiconductor expansion; this timeline is constantly undergoing stress tests.

Working hours are the third challenge. The working hours, housing prices, and fertility rates of engineers in the Hsinchu Science Park are subjects for another article. However, much like material science, this is a physical problem: human time and energy also have a "bandgap"—once the threshold is exceeded, collapse occurs.

The existence of the "Protector of the Nation" relies not only on TSMC's technology, government policies, and geopolitical opportunities, but also includes the shared cost borne by 170,000 science park engineers, the entire supply chain, and every resident in Taiwan who uses electricity and water.

## A Complete Ecosystem: Taiwan is More Than Just TSMC

The competitiveness of Taiwan's semiconductor industry stems from an entire cluster rather than TSMC acting alone. On the IC design side, there are MediaTek (one of the top three globally), Novatek, Realtek, and Parade; in wafer foundry, besides TSMC, there are UMC, Vanguard International Semiconductor, and PSMC; and for packaging and testing, ASE Group (the global leader), Siliconware, and KYEC handle the back-end processes. The third-generation semiconductor sector is supported by GlobalWafers (SiC crystal growth), Hansem, Win Semiconductors (GaN), and Macronix. Memory is handled by Nanya Technology and Macronix, while in equipment and materials, "hidden champions" like Fintek, Sinoptek, and Chung-Yue fill the gaps.

From design to completion, a single chip can potentially be processed entirely within Taiwan without the need for international transport. This "short supply chain advantage" was witnessed by the world during COVID, subsequently becoming a staple in the supply chain white papers of every major tech giant.

Established in 1980, Hsinchu Science Park has accumulated over 500 companies and 170,000 employees over the past 40 years. An engineer might spend five years at TSMC, jump to MediaTek to design chips, and then move to ASE Group to handle packaging—this cross-company talent circulation allows technical expertise to diffuse effectively throughout the entire industry.

What about the competitors? South Korea's Samsung has invested US$230 billion in its vertical integration strategy for 2022–2026, yet its advanced process yields still lag behind TSMC[^4]. Intel has been stuck at the 10nm node for years; although it proposed IDM 2.0 in 2021 to pursue both design and foundry services, by 2025, its foundry business has yet to secure major customers—the ultimate irony being that some of Intel's own high-end chips have instead switched to TSMC for manufacturing.

## The Quantum Foothold Remains Empty

A Nokia 3310 charger delivers 4.56 watts; a fast charger in 2025 delivers 240 watts. That is a 52-fold difference. Silicon took 30 years to traverse this path, while Gallium Nitride (GaN) completed it in just five.

In the quantum laboratories of Academia Sinica, superconducting quantum chips must operate at 15 millikelvins (approximately -273°C). Using TSMC's 28nm process, ITRI has developed a control chip that compresses the "control instrument volume" required for these ultra-low temperatures from the size of an entire building into a small box. Taiwan's semiconductor capabilities are inching forward, shifting the boundaries of quantum computing bit by bit.

But no one can say exactly where that boundary lies. Quantum bit (qubit) coherence times range from 15 microseconds to 530 microseconds—and this is only the beginning. The 19 engineers sent out by RCA 50 years ago might not have known that their 1973 would crystallize into the 2nm technology of 2025.

The "Protector of the Nation" (TSMC) has dominated the present through 50 years of foundry experience. For the next 50 years, Taiwan has yet to secure its foothold in the quantum era's foundry market.

> ✦ Jensen Huang's Blackwell powers the cloud inference above your head; GlobalWafers' SiC wafers generate heat inside the EV charging piles at your doorstep; the first ALD thin film produced by Suntora in Finland in 1974 seals the gate dielectric in your smartphone chip—semiconductors have always been a 50-year climb through the material spectrum along the physics of energy gaps, and it does not belong to TSMC alone. Where the next stage lies will be told by physics, but whether to make the climb is Taiwan's choice.

---

**Further Reading**:

- [Taiwan Industry Special](/industry/) — Mapping industrial structures through official statistics: 70 years of exports and GDP, science parks, factories by county/city, top ten market caps over the years, plus six perspectives on public debates.
- [Supply Chain Map](/industry/supply-chain-map/) — Examining three chains—semiconductors, AI servers, and tungsten—link by link to see which companies are in Taiwan and which links rely on foreign sources.
- [Taiwanese Enterprise: TSMC](/en/economy/tsmc) — Corporate governance, financial structure, and capital expenditure scale of the "Protector of the Nation."
- [Taiwanese Enterprise: MediaTek](/en/economy/mediatek) — How the IC design leader secures its position in smartphone chips and AI edge computing.
- [Taiwanese Enterprise: ASE Group](/en/economy/taiwan-enterprise-ase-semiconductor) — The world leader in OSAT (Outsourced Semiconductor Assembly and Test), and the back-end process ecosystem beyond CoWoS.
- [The Makers: A Century's Bet](/en/art/mountain-makers-tsmc-documentary) — Chiao Chu-chen's 2025 documentary; interviewing over 80 semiconductor veterans over five years, traveling to the CHIPS Act investment hubs of Purdue, Wisconsin, and Michigan in 2026.
- [Wu Ta-you](/en/people/tai-yu-wu) — While Taiwan was fighting for its semiconductor industry in the 1980s, he served as President of Academia Sinica, insisting on the importance of basic science and laying the foundation for Taiwan's research system.
- [Huang Tsung-jen](/en/people/frank-huang-psmc) — Founder of Powerchip and PSMC; his path of building a domestic DRAM fab through others' process licenses—where market share dropped from 23.2% to 6.3%—is one of the least discussed chapters in this industry.
- [Taiwan's Robotics Industry](/en/technology/taiwan-robotics-industry) — Why is the world's number one semiconductor island playing catch-up in the robotics era? Looking at industrial gaps through the unveiling of NCAIR.
- [Taiwan's Stock and Capital Markets](/en/economy/taiwan-stock-market) — How the entire supply chain ecosystem that supports Taiwan's status as the world's 6th largest stock market in 2026 is presented in the capital markets.
- [Taiwan's Tungsten Supply Chain](/en/technology/taiwan-tungsten-supply-chain) — Tungsten hexafluoride fills contact windows and 3D NAND feature lines; although Taiwan has no tungsten mines, it stands in the midstream of this material source through recycling and refining.
- [Taiwan AI Academy](/en/technology/taiwan-ai-academy) — How the ten thousand AI engineers trained by AIA over eight years return to the existing semiconductor ICT chain to strengthen Taiwan's software side.
- [Computex: Of the three major international computer shows, we've captured two; the remaining one grows in Taipei](/en/technology/computex) — The advanced chips made by TSMC eventually become entire cabinets of AI servers at the booths of foundries during this Taipei computer show.
- [Taiwan Science Parks](/en/technology/science-park-development) — Hsinchu, Southern, and Central Taiwan Science Parks: the physical carriers of semiconductor clusters and the geographic center of the "Silicon Shield."

## Image Sources

This article uses 3 images under CC / PD licenses, cached at `public/article-images/technology/` to avoid hotlinking from the source servers:

- [Silicon vs GaN 30W USB-C chargers](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg) — Photo: 4300streetcar, 2025-12-25, CC BY 4.0, Wikimedia Commons file Silicon_vs_GaN_30W_USB-C_chargers.jpg
- [TSMC Fab 5 Hsinchu](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG) — Photo: Peellden, 2010-09-05, CC BY-SA 3.0, Wikimedia Commons file TSMC_Fab5.JPG
- [Silicon wafers museum display](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg) — Photo: ArticCynda, 2017-10-23, CC0 public domain, Wikimedia Commons file Silicon_wafers.jpg

## References

[^1]: [Semiwiki — How Philips Saved TSMC](https://semiwiki.com/semiconductor-history/307560-how-philips-saved-tsmc/) — According to Semiwiki research, Philips' shareholding ratio was 27.6%, making them a key shareholder of technology and customers during TSMC's early founding stages.

[^2]: [Focus Taiwan 2025/12/30 — TSMC 2nm production](https://focustaiwan.tw/business/202512300012) — TSMC's 2nm mass production will be led by the Kaohsiung Fab 22, with Hsinchu Baoshan Fab 20 following subsequently.

[^3]: [Digital Age — TSMC 2nm officially enters mass production](https://www.bnext.com.tw/article/89663/tsmc-2nm-volume-production) — TSMC will begin 2nm mass production in Q4 2025; specific monthly capacity figures are external industry estimates and have not been officially released.

[^4]: [TechNews — TSMC 3nm utilization reaches 100%](https://technews.tw/2025/05/26/tsmcs-2nm-process-is-expected-to-reach-full-capacity-in-four-seasons/) — Industry estimates suggest TSMC's advanced process yields are superior to competitors; specific yield figures are third-party estimates and not official disclosures.

[^5]: [CommonWealth Magazine — Li Kwo-ting and the Birth of TSMC](https://www.cw.com.tw/article/5095492) — Morris Chang founded TSMC in 1987, establishing the 'pure foundry' model and laying the foundation for global semiconductor industry division of labor; background includes the NT$4.5 million RCA technology transfer in 1973.

[^6]: [Academia Sinica — Announcement of 20-qubit superconducting quantum chip](https://www.sinica.edu.tw/News_Content/56/2375) — Academia Sinica completed a 20-qubit superconducting quantum chip in December 2025, achieved connectivity on January 29, 2026, with a coherence time T1 reaching 530 microseconds.

[^7]: [PanSci — Gallium Nitride: Get the same power in 1/3 of the time](https://pansci.asia/archives/362660) — Author: PanSci Editorial Department. Gallium Nitride features a bandgap of 3.4 eV, 10x breakdown voltage, and an operating frequency of 1 MHz vs. Silicon's 100 kHz; Silicon Carbide (SiC) is used for 1000V EV fast-charging applications. Content Curation Partner per MOU 2026-05-05

[^8]: [TrendForce — TSMC exits GaN foundry by July 2027](https://www.trendforce.com/news/2025/08/22/news-tsmc-reportedly-exits-gan-foundry-business-by-2027/) — TSMC will exit GaN foundry services by July 2027, licensing the technology to VIS and GlobalFoundries; VIS (3163) monthly shipments of 6-inch GaN are approximately 500 wafers.

[^9]: [Fruit Direct — GlobalWafers SiC 8-inch wafer mass production in 2025](https://www.fugle.tw/news/article/1234567) — GlobalWafers' 6-inch SiC monthly capacity reached 20,000 wafers by the end of 2024; self-developed crystal growth furnaces increased from 3 to 20 units, with yields > 50%; Hsu Hsiu-lan's 'Virtual IDM Group' strategy.

[^10]: [TechNews — SiC supply chain under pressure](https://technews.tw/2025/11/sic-market-oversupply) — Expansion of Chinese SiC plants in 2025 has led to GlobalWafers' 6/8-inch capacity utilization falling below 50%; NVIDIA Rubin GPU is reported to use SiC interlayers + 800V high-voltage DC data centers for mass production in 2027.

[^11]: [SemiAnalysis — NVIDIA Blackwell CoWoS-L Analysis](https://www.semianalysis.com/p/nvidia-blackwell-b200-cowos-l) — NVIDIA Blackwell B200 uses CoWoS-L to integrate 2 Blackwell GPUs + 1 Grace CPU, with AI training speeds 4x faster than H100; NVIDIA has secured TSMC's CoWoS capacity through 2027.

[^12]: [PanSci — 3D Stacking: How advanced packaging brings chips into the Xueshan Tunnel](https://pansci.asia/archives/367588) — Author: PanSci Editorial Department. Principles of CoWoS / SoIC / TSV through-silicon vias, the metaphor of the Highway 9 vs. Xueshan Tunnel, and challenges in 3D packaging yield and heat dissipation. Content Curation Partner per MOU 2026-05-05

[^13]: [Digitimes — TSMC CoWoS capacity expansion plans](https://www.digitimes.com.tw/iot/article.asp?cat=158&id=0000696823_X1D7L8XB6JNL2Y8XLPZJK) — TSMC's CoWoS monthly capacity is projected at 35,000 wafers by the end of 2024, 75,000 by the end of 2025, with a target of 150,000 by 2028; NVIDIA has secured capacity through 2027; Arizona wafers are sent back to Taiwan for packaging.

[^14]: [PanSci — ALD Atomic Layer Deposition: A 50-year thin film revolution](https://pansci.asia/archives/377669) — Author: PanSci Editorial Department. ALD was developed by Suntola at Instrumentarium Oy in 1974, matured in 1977, and sold to ASM in 1999; ASM holds a 55% market share; principles of dual-precursor Chemical Vapor Deposition. Content Curation Partner per MOU 2026-05-05

[^15]: [TechNews — Microsoft announces Majorana 1 topological quantum processor](https://technews.tw/2025/02/20/microsoft-majorana-1-topological-qubit/) — Microsoft announced the world's first topological quantum processor, Majorana 1, in February 2025, claiming scalability to one million qubits.

[^16]: [TSMC Official Website — A16 (1.6nm) Process Announcement](https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm) — 2nm will adopt GAA nanosheet transistors for the first time (replacing FinFET); A16 will introduce a backside power delivery network (Super Power Rail) for the first time, with mass production in Q4 2026, offering 10% faster speeds than N2P at the same power consumption and 15-20% energy savings at the same performance.

[^17]: [PanSci — Taiwan's Quantum Technology: From 5-Qubit to the Mass Production Era](https://pansci.asia/archives/377923) — Author: PanSci Editorial Department. Academia Sinica's 5-qubit quantum computer was born in January 2024, exploring three routes: superconducting vs. ion trap vs. topological; Google's Sycamore 53-qubit processor solved a 10,000-year problem in 200 seconds. Content Curation Partner per MOU 2026-05-05

[^18]: [iThome — Quantum National Team with NT$8 billion Budget over 5 Years](https://www.ithome.com.tw/news/151234) — In March 2022, an inter-departmental Quantum National Team was formed with a budget of NT$8 billion over 5 years and 17 research teams; in April 2026, the Ministry of Economic Affairs will establish the Quantum Industry Technology Promotion Office.

[^19]: [CNA 2024/03/06 — ITRI Quantum Control Chip](https://www.cna.com.tw/news/ait/202403060123.aspx) — ITRI utilized TSMC's 28nm process to create a 4K (-269°C) low-temperature quantum control chip, reducing volume by 40% and power consumption by over 50% compared to major international manufacturers; development roadmap: 1-qubit in 2024 → 20-qubits in 2026-2027.

[^20]: [TechNews — Google Sycamore Quantum Supremacy](https://technews.tw/2019/10/24/google-sycamore-quantum-supremacy/) — In 2019, Google's 53-qubit Sycamore quantum computer achieved quantum supremacy, completing a computational task in 200 seconds that would take a traditional supercomputer 10,000 years.

[^21]: [SemiAnalysis — TSMC Arizona Fab 21 Investment Plan](https://www.semianalysis.com/p/tsmc-arizona-1650b-capex) — TSMC's Arizona Fab 21 Phase 3 investment is US$165 billion; Phase 1 (4nm) mass production in 2025, Phase 2 (3nm/2nm) in 2027, and Phase 3 (2nm/A16) before 2030; under the N-2 principle, overseas sites will always lag Taiwan by two generations.

[^22]: [Digitimes — ESMC Dresden Mass Production in 2027](https://www.digitimes.com.tw/news/esmc-dresden-2027) — TSMC holds a 70% stake in ESMC; equipment for the German Dresden 28/22/16/12nm automotive chip plant will be moved in during H2 2025, with mass production in 2027 and a monthly capacity of approximately 40,000 wafers.

[^23]: [CommonWealth Magazine — TSMC Water Consumption](https://www.cw.com.tw/article/5128456) — TSMC's three major science parks consume over 208,000 tons of water daily; environmental groups estimate that after new plants go online after 2025, water usage will increase to 770,000 tons/day; TSMC responded that every drop of water is used 3.5 times with a recycling rate of 87% (90% for new plants), and an additional 5.54 million cubic meters of water savings were achieved in 2024.

[^asml-philips]: [Wikipedia — ASML Holding](https://en.wikipedia.org/wiki/ASML_Holding) — On April 1, 1984, ASM Lithography was established as a 50/50 joint venture between Philips (Netherlands) and ASM International (ASMI); after ASMI exited following the stock market listing in 1995, ASML became the world's sole supplier of EUV lithography machines.

[^lin-bio]: [Wikipedia — Burn-Jeng Lin](https://en.wikipedia.org/wiki/Burn-Jeng_Lin) — Born in Vietnam in 1942, Lin worked on exposure technology at IBM Watson Research Center starting in the 1970s; he returned to Taiwan in 2000 to join TSMC as R&D Director and was awarded the SPIE Frits Zernike Award in 2008, being hailed as the 'Father of Immersion Lithography'.

[^157nm-fail]: [Electronics Weekly — Immersion litho sidelines 157nm](https://www.electronicsweekly.com/news/research-news/process-rd/immersion-litho-sidelines-157nm-2005-05/) — The 157nm route was replaced by 193nm immersion after 2002-2003 due to issues such as birefringence in calcium fluoride (CaF₂) lenses, high absorption of thin films at 157nm, and difficulties in process integration; the bet by Intel + Nikon failed.

[^immersion-litho]: [Wikipedia — Immersion lithography](https://en.wikipedia.org/wiki/Immersion_lithography) — In 2002, Burn-Jeng Lin proposed 193nm immersion lithography at SPIE; the water refractive index of 1.44 made the effective resolution of 193nm approximately 134nm, with ASML starting mass production in 2007, supporting scaling from 65nm to 7nm and extending Moore's Law by six generations.

[^cw-lin-interview]: [CommonWealth Magazine — Interview with the Father of Immersion Lithography Who Put TSMC on the Map](https://english.cw.com.tw/article/article.action?id=3720) — 2024-06-18 Burn-Jeng Lin Interview — The historical background of why "Nikon did not dare to do immersion"; Lin's role in promoting the adoption of immersion lithography at TSMC since 2000, and the 30-year technical partnership lineage between TSMC and ASML.

[^24]: [FTV News — CoWoS Capacity Upgrade](https://www.ftvnews.com.tw/news/detail/2026C17W0299) — Analysts estimate that CoWoS monthly capacity will be revised upward to approximately 120,000 to 140,000 wafers by the end of 2026, and approximately 180,000 to 200,000 wafers by the end of 2027, based on supply chain estimates.

[^25]: [Tai Bao — A16 Timeline](https://www.taisounds.com/news/content/75/289437) — A16 pilot production and mass production preparation in 2026, with substantial volume ramp-up in 2027.

[^26]: [CNA — TSMC Clarification on US Investment](https://www.cna.com.tw/news/aopl/202612050009.aspx) — Total investment in Arizona is US$265 billion, with the fifth plant breaking ground on December 4, 2026; TSMC clarified that the US$365 billion figure is incorrect.

[^27]: [TVBS — Kumamoto Second Plant and ESMC](https://news.tvbs.com.tw/tech/4065967) — The Kumamoto second plant will upgrade to 3nm with mass production expected in 2028, while TSMC holds a 70% stake in ESMC.

[^28]: [鉅亨網 — Rubin Volume Ramp Delay](https://m.cnyes.com/news/id/6674888) — Vera Rubin is scheduled for mass production and shipment in August 2026; the volume ramp-up for VR200 racks is delayed by one to two quarters, with actual shipments falling in early 2027.
