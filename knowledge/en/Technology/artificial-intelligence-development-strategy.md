---
title: "Taiwan's AI Development and Future Strategy: Hardware Entry Ticket Secured, Where Is the Next Battle?"
description: "On October 8, 2024, the Nobel Prize in Physics was awarded to Hopfield and Hinton; the next day, the Chemistry Prize went to the three AlphaFold researchers. On May 29 of the same year, Jensen Huang ate oyster omelets with Morris Chang at Taipei's Ningxia Night Market. Taiwan manufactures 90% of the world's AI servers and 72% of advanced wafers, yet was absent from the solutions to the 42-year neural network and 50-year protein folding puzzles. From PTT founder Ethan Tu's Taiwan AI Labs to the National Science and Technology Council's bet on the traditional Chinese LLM model TAIDE, is it enough for this island to just be a foundry?"
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Artificial Intelligence',
    'AI',
    'Semiconductor',
    'Technology Policy',
    'Digital Transformation',
    'Nobel Prize',
    'AlphaFold',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md'
difficulty: 'advanced'
readingTime: 18
featured: true
lastVerified: 2026-05-19
lastHumanReview: true
image: '/article-images/technology/alphafold-cbln1-structure-2025.webp'
imageCredit: 'BQUB25-UPoch (own work, AlphaFold + PyMOL)'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png'
translatedFrom: 'Technology/台灣人工智慧發展與未來策略.md'
sourceCommitSha: 'ad004df091'
sourceContentHash: 'sha256:7fd5cd0f429011a8'
sourceBodyHash: 'sha256:281cd71fd1a0becd'
translatedAt: '2026-12-24T08:30:02.298633+00:00'
---

# Taiwan's AI Development and Future Strategy: Got the Hardware Entry Ticket, Where's the Next Battle?

> **30-second overview:** On October 8, 2024, the Nobel Prize in Physics was awarded to the physicist who wrote the Hopfield Network and the cognitive scientist who wrote backpropagation[^N1]. The next day, October 9, the Nobel Prize in Chemistry was awarded to three researchers who used AI to solve the 50-year protein folding problem[^N2]. On May 29 of the same year, NVIDIA CEO Jensen Huang appeared at Taipei's Ningxia Night Market eating oyster omelets with Morris Chang, C.C. Lin, and Rick Tsai. TSMC holds 72% of global wafer foundry market revenue; Foxconn, Quanta, and Wistron combined produce 90% of the world's AI servers. But in this scientific ceremony spanning two consecutive days that retroactively legitimized 42 years of neural network history, not a single name came from Taiwan. From the Taiwan AI Labs founded by PTT founder Ethan Tu, to the government-backed Traditional Chinese large language model TAIDE, a gamble from "manufacturing AI" to "becoming AI" is underway.

## 42 Years of Recognition: Two Consecutive Days of 2024 Nobel Prizes

On the morning of October 8, 2024, in Stockholm. The Royal Swedish Academy of Sciences announced that the year's Nobel Prize in Physics was awarded to two AI scientists: 91-year-old Princeton emeritus professor John J. Hopfield, and 76-year-old Geoffrey Hinton, who had just left Google five months prior. The prize money of 11 million Swedish kronor was split equally between the two[^N1].

The selection committee's stated reason was "for foundational discoveries and inventions that enable machine learning with artificial neural networks"[^N1]. This was the first time in Nobel Physics Prize history that the prize was directly awarded to the field of neural networks.

The next day, October 9, the Chemistry Prize. Three laureates: David Baker of the University of Washington, plus two from DeepMind, Demis Hassabis and John Jumper. Baker received half the prize money, while Hassabis and Jumper shared the other half[^N2]. The citation was split into two parts: the first for Baker's "computational protein design," the second for Hassabis and Jumper's "protein structure prediction."

Two days, two Nobels, both related to AI. This has no precedent in the history of the Nobel Prizes.

Compare the timelines: When Hopfield published the paper "Neural networks and physical systems with emergent collective computational abilities" in the Proceedings of the National Academy of Sciences (PNAS) in 1982, he had just moved from condensed matter physics into neuroscience[^N3]. From 1982 to 2024, a full 42 years. The 1986 paper by Hinton and Rumelhart that turned the backpropagation algorithm into a usable tool[^N4] also took 38 years from publication to prize. AlphaFold, from its debut at CASP13 in 2018 to the 2024 Nobel, took only 6 years.

Ultimately, what these two days of Nobels recognized was not ChatGPT, but those few papers from three or four decades ago that few could understand. The time lag between basic research and industrial application has always been this way.

![Official portrait of Geoffrey E. Hinton interviewed during Nobel Week in Stockholm on December 8, 2024, dark suit, white hair, calm expression facing the camera](/article-images/technology/hinton-nobel-2024.webp)
_Geoffrey Hinton, 2024 Nobel Physics Laureate, Stockholm Nobel Week. Photo: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>)._

## A Trillion-Dollar Dinner at Ningxia Night Market

On the evening of May 29, 2024, Taipei's Ningxia Night Market on the eve of Computex saw an unusual group of diners. NVIDIA CEO Jensen Huang, TSMC founder Morris Chang, Quanta Computer Chairman Barry Lam, and MediaTek CEO Rick Tsai crowded around a stall eating oyster omelets[^1]. Passersby recognized Huang, and he was instantly mobbed by fans and reporters in a scene resembling a celebrity chase.

The combined market capitalization of the companies at this dinner exceeded several trillion dollars. But the real story wasn't at the dinner table—it was in the supply chain behind it: the companies these individuals represent underpin the physical foundation of global AI computing. During that trip to Taiwan, Huang publicly stated: "Taiwan is one of the most important countries in the world."[^2] This wasn't mere courtesy. Without Taiwan, the hardware foundation of the AI revolution would not exist.

Born in Taipei in 1963, Huang spent his childhood in Tainan before immigrating to the United States at age nine[^3]. NVIDIA, which he co-founded in 1993, is now synonymous with AI chips. Every advanced GPU designed by NVIDIA—from the A100 and H100 that trained ChatGPT to the latest Blackwell series—is manufactured by TSMC[^4].

Four months later, the two Nobel Prize announcements in Stockholm contained not a single name connected to this dinner. This gap is no coincidence; it is a structural fact.

## Hardware: One Island Props Up the Entire AI Revolution

Taiwan's position in the AI hardware supply chain is such that calling it "critical" is an understatement.

In chip manufacturing, TSMC captured 72% of global foundry revenue share in 2025[^5]. In the most advanced nodes of 7 nm and below, TSMC's market share exceeds 90%. NVIDIA holds roughly 86% of the AI GPU market, and virtually all of those GPUs are fabricated by TSMC[^6]. The vast majority of the world's compute for training and running AI models is born in Taiwan's cleanrooms.

Once chips are made, they must be assembled into servers before entering data centers. This link is likewise dominated by Taiwan. The three major ODMs — Foxconn, Quanta, and Wistron — together produce about 90% of the world's AI servers[^7]. In 2025, each of the three companies saw annual revenue surpass NT$1 trillion (approx. US$32 billion), with AI server revenue overtaking consumer electronics for the first time in the second quarter[^8].

AI chip performance depends not only on process scaling but also on packaging technology. TSMC's CoWoS (Chip on Wafer on Substrate) advanced packaging is key to NVIDIA's high-end GPUs hitting their performance targets. In 2026, NVIDIA alone is projected to demand 595,000 CoWoS wafers, accounting for 60% of global demand[^9].

Foxconn is further collaborating with NVIDIA and the Taiwan government to build a 100-megawatt (MW)-class AI factory supercomputer in Kaohsiung, adopting the latest NVIDIA Blackwell architecture[^10]. Taiwan is upgrading from "the place that manufactures AI chips" to "the place that runs AI."

![TSMC Hsinchu Science Park Fab 5 exterior, 2010s scene, the physical site of semiconductor wafer foundry manufacturing](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_TSMC Hsinchu Fab 5, the physical site of AI chip foundry. Photo: Wikimedia Commons via [TSMC Fab 5 file](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg)._

The question is: hardware got the ticket in; where will the next battle be fought?

> 📝 **Curator's Note**
>
> The common refrain is "Taiwan's sacred mountain protecting the nation props up the AI revolution." This narrative is convenient, but it gets the causality half backwards. It was the AI revolution's need for GPUs that picked TSMC, not TSMC growing out of the AI revolution. The real tension lies in: when GPUs become a commodity, where will the next stage of value migrate? The two 2024 Nobels point to the model itself — the 12 pages Hopfield wrote; the night in 2012 when Hinton and his student Krizhevsky let AlexNet pull ImageNet image recognition error rate from 26.2% down to 15.3%[^N5]; and the afternoon Hassabis's team let AlphaFold achieve a median GDT of 92.4 at CASP14.

## Hopfield 1982: A Physicist's Memory Model

In 1982, John Hopfield, a condensed-matter physicist at Princeton, wrote a paper just 12 pages long with a lengthy title: "Neural networks and physical systems with emergent collective computational abilities," published in the _Proceedings of the National Academy of Sciences_[^N3].

What he did, in essence, was translate "memory" into the language of physics.

Physics has a concept called spin glass: a collection of magnetic atoms, each with its own spin direction, interacting with one another, such that the system spontaneously finds a lowest-energy state. Hopfield ported this concept onto neurons: imagine neurons as spins, connection strengths as interactions, and the whole network spontaneously converges to a stable state at some "energy minimum"[^N3]. Each energy minimum corresponds to a stored memory.

The elegance of this model lies in making memory something describable in physical terms. Given an incomplete cue, the network finds the nearest energy minimum on its own, completing the entire memory. This is the mathematical ancestor of what generative AI does today.

In 1982, Taiwan's electronics industry was just getting started; TSMC had not yet been founded. Morris Chang would not establish the company that would become, 42 years later, the "sacred mountain protecting the nation" until 1987. By 2026, Hopfield's paper had accumulated over 27,000 citations on Google Scholar[^N6].

Even more interesting is something Hopfield said later. He spent a career doing condensed-matter physics at Princeton; when he crossed into neuroscience, his peers at the time regarded it as dilettantism. Not until the 2024 Nobel announcement — he was 91 — did the Royal Swedish Academy of Sciences ask for his reaction in a phone interview, and he said he was uneasy about "the fact that nobody understands or controls the direction of AI"[^N7].

The person who wrote the mathematical foundation of modern AI, on the day he received the medal, reminded everyone to be careful.

![John J. Hopfield interviewed during Nobel Week in Stockholm, 8 December 2024, dark suit, white hair, composed expression](/article-images/technology/hopfield-nobel-2024.webp)
_John J. Hopfield, 2024 Nobel Prize in Physics laureate, Nobel Week in Stockholm. Photo: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg).\_

---

## Hinton: That 1986 Paper, and the 2023 Warning After Leaving Google

Geoffrey Hinton, born in 1947 in Wimbledon, London, is another person whom history only acknowledged 38 years late[^N8].

In 1986, Hinton, together with David Rumelhart and Ronald Williams, published a paper on backpropagation in _Nature_[^N4]. The algorithm's meaning: when a neural network makes an error, the error signal can be propagated backward through each layer, adjusting connection weights layer by layer. This is how all deep learning models train themselves today.

This algorithm was written in 1986, but had to wait for three things to be ready before it would explode: sufficiently cheap compute, sufficiently large amounts of data, and people willing to believe in this path. The first two were ready by the early 2010s; the representative figure for the third was Hinton and his two students Alex Krizhevsky and Ilya Sutskever. In 2012, they used GPUs to train the convolutional neural network AlexNet, achieving a top-5 error rate of 15.3% in the ImageNet image recognition competition, leaving the second place's 26.2% far behind[^N5]. That moment, the entire industry finally believed backpropagation could really work.

In March 2013, Google acquired Hinton's small company DNNresearch for US$44 million, bringing the 65-year-old into its fold[^N8]. For the next decade, he was the most prestigious AI scholar in Silicon Valley.

Then on May 1, 2023, _The New York Times_ published an interview: Hinton had left Google.

His reason for leaving was not retirement. In the interview, he said he wanted to "be able to talk freely about AI risks without having to consider how it affects Google"[^N9]. His warnings included: AI systems might soon become smarter than humans, might be used by bad actors to do bad things, and "it's hard to see how you can prevent this"[^N9]. He even said he "regrets part of his life's work"[^N9].

When the 2024 Nobel Prize in Physics was awarded to him, he repeated the warning in a phone interview: be careful of the possibility of AI going out of control[^N10].

The person who wrote the deep learning training algorithm, and the person who wrote the memory model, stood together on the Royal Swedish Academy of Sciences' podium on that day in October 2024, simultaneously reminding everyone that this thing might be more dangerous than imagined. This scene has a kind of counterpoint to Oppenheimer's expression watching the mushroom cloud rise in the New Mexico desert in 1945.

Two months later, on December 8, 2024, Hinton delivered his Nobel lecture at Stockholm University's Aula Magna. The title was "Boltzmann Machines" — his and Hopfield's lineage of early work writing thermodynamic probability distributions into neural networks. Only after listening did one realize: that 1986 backpropagation paper was not an isolated insight, but a whole line of thinking that emerged from the intersection of physics and cognitive science in the 1980s:

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/iCS1ds0UDP8" title="Boltzmann Machines — Nobel Prize lecture by Geoffrey Hinton, Nobel Prize in Physics 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Royal Swedish Academy of Sciences official channel: Geoffrey Hinton's December 8, 2024 Nobel Prize in Physics lecture "Boltzmann Machines". From the 1980s when he and Sejnowski wrote the Boltzmann machine, to backpropagation, to today's LLMs — a full forty years. In the last 5 minutes he reiterated his concerns about AI risks, this time standing on the Nobel podium._

## From PTT to AI Lab: Ethan Tu's Two Ventures

Back to this island called Taiwan. Around the same time Hopfield published his memory model, Taiwan was just starting to get computer science departments.

In 1995, Ethan Tu, a sophomore in the Department of Computer Science and Information Engineering at National Taiwan University (NTU), used a 486 computer and open-source software to set up [PTT](/en/technology/ptt-bulletin-board-system/) in his dorm room — what would become Taiwan's largest bulletin board system. Three decades later, PTT still sees hundreds of thousands of daily users, a living fossil of Taiwan's internet culture.

Tu later joined Microsoft, where he worked on the Cortana voice assistant. In April 2017, he gave up a high-paying Silicon Valley job and returned to Taiwan to found the **Taiwan AI Labs**, Asia's first non-profit, open AI research institution[^11].

His motivation was straightforward: Taiwan has world-class software talent, but that talent was all leaving for Silicon Valley. He wanted to build a platform where people who wanted to return or stay had a place to do AI research.

Taiwan AI Labs' best-known product is **Yating Transcript**, a speech recognition system optimized for Traditional Chinese and Taiwan accents. During the COVID-19 pandemic, the lab also developed disinformation detection tools and federated-learning medical AI[^12]. These projects share a common thread: they solve local Taiwanese problems using local Taiwanese data, rather than simply translating and adapting American models.

Tu's story — from PTT to AI Labs — is in many ways a microcosm of Taiwan's software development: no shortage of technical capability, but a shortage of an ecosystem that keeps talent here.

> 💡 **Did you know**
>
> In 1986, the year Hinton published backpropagation, Taiwan's GDP was about US$77.9 billion, per-capita GDP about US$4,007, and the Hsinchu Science Park had been operating for just six years[^N11]. Three events unfolding on the same planet at the same time — yet it would take 26 years, on the ImageNet dataset, for those historical threads to intersect. The timescale of basic research is always longer than industry narratives feel.

## AlphaFold: The Other Half of the Nobel for the 50-Year Protein Folding Problem

The story of the 2024 Nobel Prize in Chemistry begins with a question from 1972.

That year, American biochemist Christian Anfinsen, in his Nobel acceptance speech, proposed a hypothesis: a protein's three-dimensional folded structure is entirely determined by its amino acid sequence[^N12]. If this hypothesis held, then in theory, seeing an amino acid sequence alone should allow us to compute its corresponding 3D structure. But that "should" persisted for half a century without being realized. Protein folding was called a grand challenge. The academic community held the CASP competition every two years, comparing everyone's predictions against experimental structures; from its inception in 1994 through 13 editions, no one managed to break through[^N13].

Until CASP13 in 2018, when DeepMind entered the first-generation AlphaFold and won, though accuracy still fell short of practical utility. The true turning point came on November 30, 2020, at CASP14: AlphaFold 2 delivered a median GDT of 92.4[^N13]. A GDT of 92.4 meant that over half of the predictions had atomic position deviations from experimental values of less than one angstrom, reaching experimental resolution grade. CASP organizer John Moult declared that day: "In a very real sense, this problem has been solved"[^N13].

A problem unsolved for 50 years was cracked in six years by a London research team.

Things accelerated from there. In July 2021, AlphaFold 2's source code was open-sourced; that same year DeepMind partnered with the European Molecular Biology Laboratory (EMBL-EBI) to build a public database of AlphaFold-predicted protein structures. By July 2022, this database covered 1 million species and approximately 200 million protein structures — effectively releasing free 3D models of nearly every known protein on Earth[^N14].

On May 8, 2024, DeepMind published AlphaFold 3 in _Nature_, extending predictive capability from single proteins to interactions among proteins, DNA, RNA, ligands, and ions[^N15]. From novel drug development and vaccine design to enzyme engineering, every field that needs to know how molecules lock together has had its foundations rewritten by this tool.

Demis Hassabis, the creator of AlphaFold, is no traditional biochemist. He started playing chess at age four, earned the master title at 13; at 17 he co-developed the simulation game _Theme Park_ with Peter Molyneux, selling millions of copies[^N16]. In 2010 he co-founded DeepMind in London with Shane Legg and Mustafa Suleyman; in 2014 Google acquired it for £400 million[^N16]. In 2016 DeepMind's AlphaGo defeated Lee Sedol, 2020 brought AlphaFold 2, 2024 the Nobel — three milestones spaced less than a decade apart.

The through-line is a single wager: use neural networks to solve problems human brains couldn't crack. Go has closed rules; protein folding has open rules but strong physical constraints. Hassabis picked the right battlefields for both.

In Taiwan, the glycobiology and protein research established during Academia Sinica President Wong Chi-huey's tenure (2006–2016) represents Taiwan's closest academic investment to this frontier[^N17]. Teams at Academia Sinica's Institute of Biomedical Sciences and Institute of Biochemistry are also using AlphaFold's open-source weights for downstream research. But Taiwan currently has no corresponding institutional capacity for core model development at the AlphaFold level.

> ⚠️ **Controversial Viewpoint**
>
> AlphaFold's Nobel in Chemistry sparked debate in academia: some structural biologists argued the prize should have gone to the X-ray crystallography or NMR scientists who produced the earliest key experiments, rather than elevating a computational tool to the chemistry pantheon[^N18]. Others countered that the debate itself is outdated — when an algorithm can help humanity complete 3D structures for nearly every protein on Earth within five years, that _is_ chemistry. The two camps' dispute gradually shifted toward the latter view after October 2024, but the tension it represents hasn't disappeared: as AI's capabilities expand, must traditional disciplinary boundaries be redrawn?

## TAIDE: Why Taiwan Needs Its Own Language Model

In April 2023, half a year after ChatGPT swept the globe, Taiwan's National Science and Technology Council (NSTC) launched the "TAIDE" project, whose full name is Trustworthy AI Dialogue Engine[^13].

Why would an island nation of 23 million people build its own large language model?

The reason is not merely technological autonomy. Traditional Chinese accounts for an extremely low share of global AI training data; most Chinese-language data comes from Simplified Chinese websites. When people in Taiwan use ChatGPT or other models, the answers often carry the PRC's vocabulary habits and default perspectives — _shipin_ (视频) instead of _yingshi_ (影片), _zhiliang_ (质量) instead of _pinzhi_ (品質). These seemingly minor differences reflect the issue of cultural subjectivity. CommonWealth Magazine ran a headline directly stating "Preventing Chinese AI Cultural Aggression" in its coverage of TAIDE[^14].

In April 2024, the TAIDE team released the commercial TAIDE-LX-7B and academic TAIDE-LX-13B models, which performed well on tasks such as writing, translation, and summarization[^15]. On the 19th of that month, Meta publicly released Llama 3, and the TAIDE team produced Llama 3-TAIDE-LX-8B-Chat-Alpha1 in just four days, releasing it publicly on April 29[^16].

Even more interesting is the blossoming of applications. National Chung Hsing University used TAIDE to build an agricultural knowledge retrieval system called "Shennong TAIDE"; National University of Tainan developed a Taiwanese-English dialogue chatbot for Taiwanese language teaching; and National Yang Ming Chiao Tung University trained Taiwanese and Hakka versions of the TAIDE model[^17]. These applications demonstrate one thing: language models are both technical products and cultural vessels. An AI that does not understand _tianchuanri_ (Sky Mending Festival) and _Mazu raojing_ (Mazu pilgrimage) cannot truly serve the people of Taiwan.

However, TAIDE remains small in scale: the commercial 8B and academic 13B parameter counts differ by more than two orders of magnitude from OpenAI's GPT-4 class (estimated at over 1 trillion parameters). The gap behind this difference is a GPU budget issue, not a capability issue. Training a frontier-grade LLM requires compute power costing hundreds of millions of US dollars, on par with the annual budget of a national-level research institution.

## AI Security Forged by Hacking

Taiwan is one of the countries most frequently targeted by cyberattacks in the world. This unfortunate reality has unexpectedly given rise to a formidable AI cybersecurity industry.

CyCraft, founded in late 2017, is Taiwan's first cybersecurity company to combine AI with endpoint monitoring. Its technology has been featured in reports by global research firm Gartner seven times, and it is the only vendor in Taiwan to have passed the authoritative MITRE ATT&CK evaluation three times[^18]. In February 2026, CyCraft listed on the Taiwan Stock Exchange's Innovation Board, becoming the first AI cybersecurity software original vendor with international-grade independent R&D capabilities in Taiwan's capital market[^19].

CyCraft's clients include Taiwan government agencies, national defense units, banks, and semiconductor companies — precisely the targets most frequently locked in by state-sponsored hackers. The company has subsidiaries in Japan and Singapore, and is exporting its "battle-tested experience forged by hacking" to the entire Asia-Pacific region.

This case illustrates one thing: Taiwan's AI advantage comes not only from semiconductors, but also from the practical combat capabilities honed by its unique geopolitical situation.

---

## Policy: From "AI Year One" to the Ministry of Digital Affairs

Taiwan's AI policy development can be understood through three nodes (year-by-year plans, budgets, and five major areas are compiled in ["The Rise of the AI Island Nation: Taiwan's Artificial Intelligence Policy Framework"](/en/technology/ai-development-in-taiwan)).

2017 to 2018 was the initial phase. Then-Minister of Science and Technology Chen Liang-ge declared 2017 the "AI Year One" and proposed the "AI Small Country, Grand Strategy" [^21], acknowledging Taiwan's small market but emphasizing its three trump cards: semiconductor manufacturing, the ICT supply chain, and STEM talent. In 2018, the first phase of the "Taiwan AI Action Plan" was launched, investing over NT$40 billion over four years, with a focus on building the AI computing infrastructure "Taiwan AI Cloud" (TWCC) [^20].

2022 marked a move toward institutionalization. The Ministry of Digital Affairs (moda) was established, integrating digital affairs previously scattered across the Ministry of Science and Technology, the Ministry of Economic Affairs, and the Ministry of Transportation and Communications. The significance of this step lies in: AI policy was elevated from "a Ministry of Science and Technology project" to "a cross-ministerial national strategy." That same year, the government issued the "AI Research and Development Guidelines," emphasizing principles such as human-centricity, transparency and explainability, and fairness and non-discrimination.

2023 to the present marks a pivot toward generative AI. The shock of ChatGPT forced a sharp policy turn. The TAIDE project was launched, public-sector AI adoption accelerated, and the Artificial Intelligence Basic Act passed its third reading on December 23, 2025, with the NSTC serving as the competent authority [^22]. Taiwan's strategy is pragmatic: instead of competing with the U.S. and China on the volume of basic research papers, it grafts AI onto existing manufacturing strengths. Smart manufacturing, medical imaging, and semiconductor yield prediction—these are all areas where Taiwan has data, use cases, and competitiveness.

The problem is, the Nobel laureates announced over those two days in October 2024—none came from the "smart manufacturing" path.

## Anxiety: The Software Gap in a Hardware Empire

Behind the glittering numbers, Taiwan's AI development has a structural problem: a severe imbalance between hardware and software.

Taiwan produces 90% of the world's AI servers and most AI chips, but in the "soft" links of AI model development, data ecosystems, and platform software, its presence is minimal.

None of the world's top 20 AI models — including GPT, Claude, Gemini, and LLaMA — come from Taiwan.

Comparing against the 2024 dual Nobel Prize-winning work — from Hopfield networks and backpropagation to AlphaFold — all three lines are far removed from Taiwan's industry.

The cause is a new version of an old problem. When TSMC engineers can earn annual salaries exceeding NT$2 million, software startups struggle to compete for top talent.

Google, Microsoft, and NVIDIA have established R&D centers in Taiwan, whose salaries and benefits create a powerful suction effect.

A National Taiwan University Computer Science graduate's first choice is often a foreign firm or TSMC IT, not joining a local AI startup.

A more fundamental challenge is data. The value of AI models comes from training data, and the volume of high-quality Traditional Chinese data is minuscule compared to English or Simplified Chinese.

The text volume produced by Taiwan's 23 million people naturally cannot match the English-speaking world or mainland China.

The TAIDE project attempts to solve this problem, but the data scale disadvantage is structural.

Taiwan's real AI bet lies in vertical applications rather than foundation models: instead of going head-to-head with OpenAI or Google on general-purpose models, Taiwan chooses to find an irreplaceable position in semiconductor process AI, medical imaging AI, cybersecurity AI, and Traditional Chinese NLP.

In these domains, Taiwan has unique data and scenario advantages that others will find hard to replicate.

## An Island's AI Choice

In 2026, Taiwan stands in a unique position: it has never been more indispensable to the AI hardware supply chain, yet it remains on the periphery of the AI software ecosystem.

This is not entirely a bad thing. Historically, Taiwan's success model has always been "not being the brand, but being the brand behind the brand." The pure foundry model adopted by Morris Chang when he founded TSMC in 1987 allowed TSMC to become one of the top ten companies globally by market capitalization. Today, the same logic is playing out in the AI server industry: Foxconn does not build AI models, but the world's AI models run on servers assembled by Foxconn.

However, the rules of the game in the AI era may be different. As the center of value shifts from hardware toward software and data, the profit margins for pure manufacturing will be compressed. The two Nobel Prizes awarded in 2024 were both given to people working at the software layer. Hopfield wrote mathematical models, Hinton wrote training algorithms, and Hassabis wrote biological solution methods. All of this work runs on hardware manufactured in Taiwan, but the prizes are not awarded to the hardware.

Taiwan needs to grow its software and data capabilities upon its foundation of hardware hegemony: hardware remains the chassis, with new layers of value stacked on top of it. TAIDE is an attempt, CyCraft is an attempt, and Taiwan AI Labs is an attempt. Their commonality is this: they do not pursue being "the world's largest AI," but rather "the AI that understands Taiwan best."

Forty-two years ago, when Hopfield wrote those 12 pages at Princeton, no one knew it would become the mathematical foundation for human memory models today. Fifty years ago, when Anfinsen proposed the protein folding hypothesis in his Nobel lecture, no one predicted it would take until that afternoon in 2020 to be solved by a group of people in London. The timescale of fundamental research is longer than any single Computex.

That meal at Ningxia Night Market represents the position Taiwan has accumulated over these 42 years. Where the next battle lies—it is not in front of an _o-a-chien_ (oyster omelet) stall, but whether Taiwan has the courage to allow a student currently writing code in a NTU dormitory to win a Nobel Prize belonging to this island twenty or thirty years from now.

---

**Further Reading**:

- [The Rise of an AI Island Nation: The Policy Framework of Taiwan's Artificial Intelligence](/en/technology/ai-development-in-taiwan) — An overview of the policy framework: the two stages of the AI Action Plan, five strategic areas, and the Artificial Intelligence Basic Act which passed its third reading at the end of 2025.
- [The AI Industry](/en/technology/artificial-intelligence-industry) — From the corporate side: how industries such as healthcare, manufacturing, and finance implement AI on the ground.
- [Taiwan AI Labs](/en/technology/taiwan-ai-labs) — Ethan Tu's complete journey from PTT to AI Labs, and the enterprise-grade Traditional Chinese model, FedGPT.
- [TAIDE: 7 Billion Parameters vs. 175 Billion, Why Taiwan Still Needs to Build Its Own Language Model](/en/technology/taide) — The full version of the TAIDE section in this article: how the project was launched, the evolution of model versions, and the two walls of computing power and data.
- [Taiwan AI School](/en/technology/taiwan-ai-academy) — That unfinished phone call, and the AI military academy established through NT$180 million in private fundraising by Chen Sheng-wei: a history of talent cultivation with over 10,000 alumni in eight years.
- [Daily Life with AI in Taiwan](/en/technology/taiwan-ai-in-daily-life) — A documentary look at generative AI entering daily life in Taiwan, from ordering food at convenience stores to batch reviews by the National Health Insurance Administration.
- [Taiwanese Companies: TSMC](/en/economy/tsmc) — The global leader in wafer foundry and the core of AI chip manufacturing; the story from Morris Chang's pure foundry model to advanced packaging.
- [Semiconductor Industry](/en/technology/taiwan-semiconductor-industry) — A complete view of Taiwan's semiconductor ecosystem, from IC design to OSAT (Outsourced Semiconductor Assembly and Test).
- [Development of Taiwan's Cybersecurity Industry](/en/technology/taiwan-cybersecurity-industry-development) — How geopolitical pressure has fostered an Asia-Pacific level AI cybersecurity industry.

---

## Image Sources

This article uses 4 public domain / CC-licensed images, all cached in `public/article-images/technology/` to avoid hotlinking source servers:

- [Estructura tridimensional de la proteïna CBLN1 per AlphaFold amb codificació rainbow](https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png) — hero, CBLN1 protein AlphaFold predicted structure, rainbow color encoding N→C termini. Photo: BQUB25-UPoch (own work, AlphaFold + PyMOL), 2025-11-15, CC BY 4.0.
- [Geoffrey E. Hinton, 2024 Nobel Prize Laureate in Physics (3x4 cropped)](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>) — inline, 2024 Nobel Week Hinton official portrait. Photo: Arthur Petron, 2024-12-08, CC BY-SA 4.0.
- [John J. Hopfield, 2024 Nobel Prize Laureate in Physics 1 (cropped)](<https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg>) — inline, 2024 Nobel Week Hopfield official portrait. Photo: Arthur Petron, 2024-12-08, CC BY-SA 4.0.
- [TSMC Fab 5](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg) — inline, TSMC Hsinchu Fab 5 facility, AI chip foundry physical site. Photo: Wikimedia Commons (existing cache).

---

## References

[^1]: [Tom's Hardware: Semiconductor legends take a stroll in a Taiwanese night market](https://www.tomshardware.com/tech-industry/semiconductor-legends-take-a-stroll-in-a-taiwanese-night-market-nvidia-tsmc-mediatek-and-quanta-heads-seen-eating-dinner) — May 29, 2024 Ningxia Night Market scene report, recording Jensen Huang, Morris Chang, Rick Tsai, and C.C. Leung dining together.

[^2]: [Taiwan News: Nvidia CEO calls Taiwan 'one of the most important countries in the world'](https://www.taiwannews.com.tw/news/5880054) — Jensen Huang's public remarks during his Taiwan visit on May 30, 2024.

[^3]: [Wikipedia: Jensen Huang](https://en.wikipedia.org/wiki/Jensen_Huang) — Biographical information on Jensen Huang, born in Taipei in 1963, childhood in Tainan, immigrated to the US at age nine.

[^4]: [Klover.ai: TSMC AI Fabricating Dominance](https://www.klover.ai/tsmc-ai-fabricating-dominance-chip-manufacturing-leadership-ai-era/) — All of NVIDIA's advanced GPUs (A100, H100, Blackwell series) are manufactured by TSMC. See

[^5]: [SQ Magazine: AI Chip Statistics 2025](https://sqmagazine.co.uk/ai-chip-statistics/) — Source for TSMC's 72% wafer foundry revenue market share in 2025; also see contemporaneous Motley Fool reporting.

[^6]: [PatentPC: The AI Chip Market Explosion](https://patentpc.com/blog/the-ai-chip-market-explosion-key-stats-on-nvidia-amd-and-intels-ai-dominance) — Source for NVIDIA's 86% AI GPU market share.

[^7]: [Tech-Now: Taiwan Leads Global AI Server Shift, Surpassing iPhones in 2025](https://tech-now.io/en/blogs/taiwans-ai-server-revolution-how-foxconn-and-odms-redefined-global-tech-leadership-in-2025) — Data on Foxconn, Quanta, and Wistron accounting for 90% of global AI server shipments.

[^8]: [DigiTimes: Foxconn, Wistron, Quanta to sustain trillion-dollar revenue on AI server in 2026](https://www.digitimes.com/news/a20260109PD249/revenue-ai-server-foxconn-wistron-quanta.html) — Report on the three ODMs achieving trillion-dollar annual revenue, with AI servers surpassing consumer electronics.

[^9]: [36Kr: Who Will Divide Up the CoWoS Production Capacity in 2026?](https://eu.36kr.com/en/p/3580962946874242) — Data on NVIDIA's CoWoS wafer demand of 595,000 wafers, accounting for 60% of global capacity.

[^10]: [NVIDIA Newsroom: Foxconn Builds AI Factory in Partnership With Taiwan and NVIDIA](https://nvidianews.nvidia.com/news/foxconn-builds-ai-factory-in-partnership-with-taiwan-and-nvidia) — Kaohsiung 100MW AI factory collaboration; also see CNBC report on 100MW power capacity.

[^11]: [Taiwan AI Labs Official Website - About Us](https://ailabs.tw/zh/關於我們/) — Official profile of Ethan Tu, who founded PTT at National Taiwan University in 1995 and returned to Taiwan in April 2017 to establish Taiwan AI Labs.

[^12]: [TechNews: AI Talent in Taiwan, Stay or Go? Exclusive Interview with Taiwan AI Labs Founder Ethan Tu](https://finance.technews.tw/2025/08/18/taiwan-ai-labs-ethan/) — Introduction to core projects such as Yating verbatim transcripts and federated learning medical AI.

[^13]: [Executive Yuan: Perfecting Taiwan's AI Infrastructure — Building a Trustworthy AI Dialogue Engine TAIDE](https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/582206fe-26fc-4184-b911-aa6e4569ff3e) — Official explanation of the TAIDE project launch in April 2023.

[^14]: [CommonWealth Magazine: 'Preventing Chinese AI Cultural Aggression' — What Can Taiwan's First Traditional Chinese LLM TAIDE Do?](https://www.cw.com.tw/article/5129076) — TAIDE feature report, source for discourse on cultural subjectivity of Traditional Chinese LLMs.

[^15]: [National Science and Technology Council Press Release: TAIDE Achieves Results in One Year, Public-Private Collaboration Advances Taiwan-Specific Large Language Model](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Release of TAIDE-LX-7B commercial version and 13B academic research version in April 2024.

[^16]: [National Science and Technology Council: TAIDE Achieves Results in One Year, Public-Private Collaboration Jointly Advances Large Language Model with Taiwan Characteristics](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Results announced on May 3, 2024; Llama 3-TAIDE-LX-8B-Chat-Alpha1 completed four days after Llama 3's release and made public on April 29.

[^17]: [National Science and Technology Council: TAIDE Achieves Results in One Year, Public-Private Collaboration Jointly Advances Large Language Model with Taiwan Characteristics](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Application cases listed at the May 3, 2024 results presentation: National Chung Hsing University's agricultural knowledge retrieval system 'Shennong TAIDE', National University of Tainan's 'Taiwanese-English' dialogue robot introduced into elementary and middle school Taiwanese language teaching, National Yang Ming Chiao Tung University's Taiwanese-Hakka TAIDE large language model plus speech AI interface.

[^18]: [CIO Taiwan: Survey of Taiwan Cybersecurity Vendors — AOE Intelligence Technology](https://www.cio.com.tw/taiwanese-ahn-an-smart-technology/) — Detailed account of AOE Intelligence Technology's seven-time inclusion in Gartner and three-time passing of MITRE ATT&CK evaluations.

[^19]: [AOE Intelligence Official Website: Innovation Board Debut of AI Security Champion! AOE Cyber Listed Today](https://www.cycraft.com/news/taiwans-first-ai-cybersecurity-stock-20260205) — Press release for Innovation Board listing on February 5, 2026.

[^20]: [National Science and Technology Council: AI Research Strategy](https://www.nstc.gov.tw/folksonomy/detail/dbf8da09-22be-4ef1-8294-8832fc6e8a26?l=ch) — First-phase Taiwan AI Action Plan NT$40 billion budget, TWCC construction, and other policy frameworks.

[^21]: [Semiconductor Moonshot, Tech Grand Competition: Chen Liang-ge: NT$16 Billion to Boost Taiwan AI — Global Views Magazine, 2017](https://www.gvm.com.tw/article/39819) — Minister of Science and Technology Chen Liang-ge declared 2017 as the first year of AI, unveiled AI 'small country, big strategy' in mid-August.

[^22]: [Legislature Passes Artificial Intelligence Basic Act on Third Reading, NSTC as Competent Authority — TechNews, 2025-12-23](https://technews.tw/2025/12/23/artificial-intelligence-basic-law/) — The 'Artificial Intelligence Basic Act' passed third reading in the Legislative Yuan on December 23, 2025, with the National Science and Technology Council as the central competent authority.

[^N1]: [The Nobel Prize in Physics 2024 press release](https://www.nobelprize.org/prizes/physics/2024/press-release/) — Official announcement by the Royal Swedish Academy of Sciences on October 8, 2024. Original text: "The Royal Swedish Academy of Sciences has decided to award the Nobel Prize in Physics 2024 to John J. Hopfield and Geoffrey Hinton 'for foundational discoveries and inventions that enable machine learning with artificial neural networks.'" Prize money 11 million Swedish kronor, shared equally between the two.

[^N2]: [The Nobel Prize in Chemistry 2024 press release](https://www.nobelprize.org/prizes/chemistry/2024/press-release/) — Announced on October 9, 2024. Prize money 11 million Swedish kronor, David Baker receives half 'for computational protein design', Demis Hassabis and John Jumper share the other half 'for protein structure prediction'.

[^N3]: [PNAS, 79(8), 2554-2558](https://www.pnas.org/doi/10.1073/pnas.79.8.2554) — Hopfield, J. J. (1982). "Neural networks and physical systems with emergent collective computational abilities."

[^N4]: [Nature, 323, 533-536](https://www.nature.com/articles/323533a0) — Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). "Learning representations by back-propagating errors."

[^N5]: [NeurIPS 2012 / NIPS Proceedings](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) — Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). "ImageNet Classification with Deep Convolutional Neural Networks."

[^N6]: [PanSci: 2024 Nobel Prize in Physics — Hopfield and Hinton Usher in the Era of Artificial Neural Network Machine Learning](https://pansci.asia/archives/378242) — Content Curation Partner per MOU 2026-05-05. Covers the background of the Hopfield Network proposal, spin glass analogy, cumulative citation counts of the paper, and mathematical connections with contemporary deep learning.

[^N7]: [The Guardian: Nobel physics prize 2024 winner John Hopfield warns of AI dangers](https://www.theguardian.com/science/2024/oct/08/nobel-prize-physics-2024-john-hopfield-geoffrey-hinton-ai-machine-learning) — October 8, 2024 Nobel Physics Prize telephone interview report; Hopfield and Hinton warned of AI risks the same day.

[^N8]: [Wikipedia: Geoffrey Hinton](https://en.wikipedia.org/wiki/Geoffrey_Hinton) — Hinton born December 6, 1947 in Wimbledon, London; joined Google after Google acquired DNNresearch for $44 million in March 2013.

[^N9]: [BBC News: AI 'godfather' Geoffrey Hinton warns of dangers as he quits Google](https://www.bbc.com/news/world-us-canada-65452940) — May 1, 2023: After leaving Google, Hinton expressed AI risk concerns to BBC. Original quotes: 'I left so that I could talk about the dangers of AI without considering how this impacts Google,' 'a part of me now regrets my life's work.' Contemporaneous NYT interview details also cited in this report.

[^N10]: [Nature: AI scientist Geoffrey Hinton wins Nobel prize for physics](https://www.nature.com/articles/d41586-024-03213-8) — Nature's detailed account of the 2024 Nobel Physics award ceremony and Hinton's telephone interview.

[^N11]: [Wikipedia: Economic history of Taiwan](https://en.wikipedia.org/wiki/Economic_history_of_Taiwan) — 1986 Taiwan GDP data; Hsinchu Science Park established in December 1980.

[^N12]: [Science, 181(4096), 223-230](https://www.science.org/doi/10.1126/science.181.4096.223) — Anfinsen, C. B. (1973). "Principles that govern the folding of protein chains."

[^N13]: [Nature: 'It will change everything': DeepMind's AI makes gigantic leap in solving protein structures](https://www.nature.com/articles/d41586-020-03348-4) — November 30, 2020 report on CASP14 results announcement: AlphaFold 2 median GDT 92.4; CASP organizer John Moult commented 'in some sense the problem is solved'.

[^N14]: [DeepMind: AlphaFold reveals the structure of the protein universe](https://www.deepmind.com/blog/alphafold-reveals-the-structure-of-the-protein-universe) — July 28, 2022 announcement of AlphaFold Protein Structure Database covering 1 million species and approximately 200 million protein structures.

[^N15]: [Abramson, J., Adler, J., Dunger, J. et al. (2024). Accurate structure prediction of biomolecular interactions with AlphaFold 3. Nature 630, 493-500](https://www.nature.com/articles/s41586-024-07487-w) — May 8, 2024 AlphaFold 3 published, extending to prediction of protein complexes with DNA/RNA/ligands/ions.

[^N16]: [Wikipedia: Demis Hassabis](https://en.wikipedia.org/wiki/Demis_Hassabis) — Hassabis started playing chess at age 4; at 17 (1994) co-developed 'Theme Park' with Peter Molyneux; founded DeepMind in London in 2010; Google acquired it for about £400 million in 2014.

[^N17]: [Academia Sinica Institute of Genomics](https://www.genomics.sinica.edu.tw/) — Glycoprotein Structure Research Center established during President Wong Chi-huey's tenure (2006-2016).

[^N18]: [PanSci: 2024 Nobel Prize in Chemistry — David Baker, Demis Hassabis, John Jumper Solve Protein Folding Problem](https://pansci.asia/archives/378388) — Content Curation Partner per MOU 2026-05-05. Covers AlphaFold Nobel Chemistry controversy, discussion of disciplinary boundaries between structural biology and computational chemistry.

[^N19]: [PanSci: AlphaFold 3 Predicts Protein Interactions with Other Molecules, Drug Development Upgraded](https://pansci.asia/archives/377917) — Content Curation Partner per MOU 2026-05-05. Analysis of AlphaFold 3's downstream impact on drug development and enzyme engineering.

[^N20]: [PanSci: "Artificial Brain" OI Challenges AI — Can Brain Tissue in a Petri Dish Replace Silicon Chips?](https://pansci.asia/archives/366027) — Content Curation Partner per MOU 2026-05-05. Thomas Hartung team's Johns Hopkins artificial brain research, as an alternative computing direction beyond the AI path.
