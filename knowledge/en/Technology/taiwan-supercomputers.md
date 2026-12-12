---
title: "Taiwan's Supercomputers: Capable of Building the World's Fastest Chips, Yet Almost Lacked Its Own Computing Power"
description: 'In May 2018, Taiwania 1 was launched in a 35-square-meter server room with 1.33 PFLOPS, entering the global top 100. Seven months later, Taiwania 2 hit 9 PFLOPS, reaching 20th place. Seven years later, the Nano 4 from Jincuang 26 reached 81.5 PFLOPS, finally giving Taiwan the computing power to train large models—but electricity, talent, and application are the next hurdles.'
date: 2026-12-11
category: 'Technology'
tags:
  [
    'Taiwan Supercomputers',
    'Taiwania',
    'NCHC',
    'TOP500',
    'Artificial Intelligence',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-11
lastHumanReview: false
difficulty: 'intermediate'
readingTime: 10
curation: 'incubating'
translatedFrom: 'Technology/超級電腦.md'
sourceCommitSha: '0a19bca323'
sourceContentHash: 'sha256:445b1ff61706494e'
sourceBodyHash: 'sha256:41958164070dc6fd'
translatedAt: '2026-12-12T05:01:03+08:00'
---

# Taiwan's Supercomputers: Capable of Building the World's Fastest Chips, Yet Almost Lacked Its Own Computing Power

> **30-Second Overview:** Taiwan builds AI chips for the entire world; TSMC's advanced processes and the AI servers from Foxconn and Quanta support most of the global AI hardware. However, before 2018, Taiwan's only national-level supercomputer was the 177 TFLOPS Forerunner, leaving research projects queuing for machine time and forcing resolutions to be minimized. Seven years later, Jincuang 26's Nano 4 has surged to 29th place on the TOP500 list with 81.5 PFLOPS, finally providing Taiwan with the computing power necessary to train large-scale models.

![Taiwania 3 Supercomputer](/article-images/technology/taiwania-3-supercomputer.webp)

_Caption: Taiwania 3 supercomputer. Photo: Academia Sinica, released via Focus Taiwan (CNA), Wikimedia Commons, Government Open Data License Version 1 (OGDL-Taiwan-1.0)._

In November 2018, when the global TOP500 supercomputer list was announced, a machine named Taiwania 2 ranked 20th, and its energy efficiency on the Green500 ranked 10th. This was the best performance for a Taiwanese supercomputer since it first entered the rankings, trailing only the US, China, Switzerland, Japan, Germany, South Korea, Italy, and France. [^1]

This ranking must be viewed alongside another reality: while TSMC's wafers, Quanta's servers, and Foxconn's assembly lines support the hardware of the global AI revolution, earlier that same year, Taiwanese researchers wanting to perform climate modeling, drug screening, or AI training had to queue up just to use a single machine. The ability to manufacture chips does not necessarily equate to having computing power; this is where the story of Taiwan's supercomputers begins.

## A 35-Square-Meter Room Housing 1.33 Petaflops

Taiwania 1 was launched in May 2018, named after the _Taiwania edulis_ (Taiwan cypress), a tree species endemic to Taiwan; its English name is Taiwania. During the launch, Hsieh Hsi-kuei (謝錫堃), Director of the National Center for High-performance Computing (NCHC), stated that this machine should be like the Taiwan cypress—a steady foundation for Taiwan's scientific research. [^2]

Its computing power was 1.33 PFLOPS, meaning it could perform 1.33 quadrillion floating-point operations per second. It ranked 95th on the TOP500 and was Taiwan's first public high-performance computing host to reach the petaflop level. [^2] The machine consisted of 630 pure CPU computing nodes and 64 CPU-plus-GPU computing nodes, featuring 25,200 Intel CPU cores, 256 NVIDIA P100 GPUs, and 3.4 PB of storage space. The entire system occupied only a 35-square-meter (approx. 10 ping) server room, providing roughly seven times the computing power of its predecessor, Forerunner.

Forerunner, which went online in 2011, had a computing power of only 177 TFLOPS and was long overcapacity by 2018. Research projects formed long queues, waiting times for computation increased, and resolutions could only be reduced to the absolute minimum. [^2] After Taiwania 1 took over, it was opened to academia and industry at a cost of only one-tenth of its actual operating expenses. NCHC estimated that 70% of its capacity would be utilized within two years, reaching full capacity by the third year.

The figure "35 square meters" speaks volumes about the situation at the time. Taiwania 1 was not a building or an entire campus; it was a machine the size of a single room, crammed with the scientific computing needs of an entire island. The room was small, but the ambition was vast.

## Seven Months: 9 PFLOPS to Reach 20th in the World

While Taiwania 1 was designed for general scientific computing, Taiwania 2 was targeted at AI from the start. In 2018, NCHC formed a "national team" by combining resources from Quanta, ASUS, and Taiwan Mobile. Within seven months, they built Taiwania 2, which achieved 9 PFLOPS, ranking 20th on the TOP500 and 10th on the Green500. [^1]

Its architecture was straightforward: 252 nodes, each equipped with two Intel Xeon Gold CPUs and eight NVIDIA V100 GPUs, achieving an energy efficiency of 11.285 GF/W with a power consumption of 798 kW. [^1] Although the initial performance estimate was only 7 PFLOPS, the team optimized and tuned it to reach 9 PFLOPS.

Resource allocation was also clearly defined: half of the computing resources were provided to government-led advanced research projects and academia—including intelligent robotics, autonomous vehicle testbeds, and AI innovation research centers; the other half was provided to innovative industries for use in fintech, smart manufacturing, smart healthcare, and smart cities. [^1] This machine later became one of the critical sources of computing power for Taiwan's projects involving training Large Language Models (LLMs) in Traditional Chinese.

The seven-month timeframe is also worth noting. From design, supervision, and assembly to performance testing, the national team produced a world-class 20th-ranked machine in just seven months, catching up with the twice-yearly TOP500 ranking challenges. Speed itself was the first story of this machine.

| Host               | Launch Date | Computing Power | Architecture               |
| :----------------- | :---------- | :-------------- | :------------------------- |
| Taiwania 1         | May 2018    | 1.33 PFLOPS     | CPU-based, with added GPUs |
| Taiwania 2         | Nov 2018    | 9 PFLOPS        | GPU-based, AI computing    |
| Taiwania 3         | Nov 2020    | 2.7 PFLOPS      | CPU general-purpose        |
| Taiwania 4         | 2024        | 3.53 PFLOPS     | CPU, Intel Xeon            |
| Jincuang 26 Nano 4 | 2025        | 81.5 PFLOPS     | GPU, H200                  |

## CPUs for Climate, GPUs for Models

Taiwania 3 was released in November 2020, featuring 900 computing nodes and a total of 50,400 cores using Intel Xeon Platinum 8280 CPUs, with an overall computing power of 2.7 PFLOPS. [^6] Unlike the GPU-centric approach of Taiwania 2, Taiwania 3's strengths lay in fields requiring heavy scientific computation, such as physics, chemistry, atmospheric science, and fluid mechanics. It ran on CentOS, used Slurm for job scheduling, and connected nodes via InfiniBand high-speed networks.

After Taiwania 3, the Taiwania series began to diverge: one path continued with CPU hosts to serve basic sciences, while the other moved toward GPU hosts to serve AI. This divergence is most evident in Taiwania 4.

Taiwania 4 was built by ASUS. [^6] When NVIDIA announced two Taiwanese supercomputers in May 2023, it introduced that this system would utilize Grace CPU Superchips. [^3] In NCHC presentations, it is referred to as Forerunner; the version that appeared on the TOP500 list was Forerunner 1, which used Intel Xeon processors with a total of 62,496 cores. [^6][^10] Its computing power is 3.53 PFLOPS, ranking 222nd on the TOP500 in November 2023 and 92nd on the Green500, with a Power Usage Effectiveness (PUE) of 1.275. [^5]

In April 2023, media reports linked it to TAIDE, Taiwan's conversational engine. NCHC issued a clarification stating that Taiwania 4 is a CPU-architecture host designed to succeed the retiring Taiwania 1 and provide high-performance computing resources primarily for climate prediction, astrophysics simulation, molecular modeling, and engineering design simulation—it was not built specifically to construct a conversational engine. [^4] If one were to use a CPU host for AI training, the performance would be far inferior to that of a GPU host.

> 📝 **Curator's Note**
>
> The common saying is "computing power is national power," implying that ranking positions are a measure of national strength. While this makes for easy storytelling, it reverses half of the causality. Taiwania 4 ranked 222nd, while Nano 4 ranked 29th; neither machine is a "loser"—they simply calculate different things. CPU hosts calculate climate and molecules; GPU hosts train models and run AI. They are being measured by different standards, and their tasks have never been on the same track.

Taiwania 1 was subsequently decommissioned and replaced by Taiwania 4. [^4] At the same time, the mainstay of Taiwan's AI computing power had already shifted to the next generation of GPU hosts.

## After 81.5 PFLOPS: Where Does Computing Power Go?

Starting in 2024, NCHC has been building a new generation of supercomputers year by year under the Jincuang (晶創) project. [^6] The most notable is the Nano 4 system from Jincuang 26, which utilizes NVIDIA H200 GPUs to achieve 81.5 PFLOPS, ranking 29th globally on the TOP500 in November 2025 and 73rd on the Green500. [^6]

The Nano 5 system within the same series has a computing power of 13 PFLOPS using H100 and H200 GPUs, ranking 118th on the TOP500 in June 2025. [^6] The purpose of these two machines is clear: generative AI, semiconductor R&D, and large-scale scientific computing.

Government planning does not stop here. According to the Executive Yuan's AI infrastructure development plan, Taiwan's supercomputing capacity is expected to reach 480 PFLOPS by 2029, with new supercomputers and data centers to be established in locations such as Tainan's Sandul (沙崙) and the Hsinchu Science Park. [^7]

There is also a private sector route. NVIDIA and Foxconn announced they would build Taiwan's largest AI supercomputer in Kaohsiung, utilizing the Blackwell-architecture GB200 NVL72 platform. This will include 64 racks and 4,608 Tensor Core GPUs, with an AI performance exceeding 90 exaflops, expected to be fully deployed by 2026. [^8] In 2025, Foxconn and NVIDIA also announced the joint construction of an "AI Factory" supercomputer equipped with 10,000 Blackwell GPUs. [^9]

One must be careful of a numerical trap here: 90 exaflops refers to AI performance, not the traditional FP64 double-precision floating-point performance used in TOP500 rankings; the two cannot be compared directly. [^8] Even accounting for this difference, it remains the fastest AI supercomputer planned in Taiwan at that time. [^8]

From Forerunner's 0.177 PFLOPS to Nano 4's 81.5 PFLOPS, Taiwan's national-level computing power has grown more than 460 times in fifteen years. The numbers are impressive, but the true bottlenecks are not the machines themselves, but what lies behind them. First is electricity: supercomputers are energy monsters. While Nano 4's PUE of approximately 1.18 is quite efficient, AI-factory-grade data centers still require stable power and cooling. Second is talent: people who can write high-performance computing programs, tune models, and manage clusters are harder to find than the machines themselves. Third is application: if computing power is only used to climb rankings, it remains just a number; it only truly fulfills its purpose when it becomes a daily tool for climate prediction, drug screening, and semiconductor R&D.

Taiwan's advantage lies in the fact that it possesses not just supercomputers, but the entire industrial chain required to manufacture them: TSMC makes the chips, Quanta and ASUS make the servers, and Foxconn handles system integration. This advantage allows Taiwan to stand at both the manufacturing and usage ends of the AI era.

The 35-square-meter server room from 2018 has since been decommissioned. Replacing it are larger machines and even larger data centers. As the rooms grow larger, so do the questions: after eight years, Taiwan finally has its own computing power; now, the question is what kind of Taiwan will be calculated with this power.

## Further Reading

- [TAIDE](/technology/TAIDE) — The Ministry of Science and Technology's Traditional Chinese language model, which initially utilized the computing power of Taiwania 2 during its early development.
- [NVIDIA in Taiwan](/en/technology/nvidia-in-taiwan) — The partners and industrial chain behind the Kaohsiung AI supercomputer.
- [Semiconductor Industry](/en/technology/taiwan-semiconductor-industry) — The other half of the story: how Taiwan builds chips for the world.
- [Taiwan's AI Development and Future Strategy](/en/technology/artificial-intelligence-development-strategy) — Beyond computing power, the overall chessboard of Taiwan's AI strategy.

## References

[^1]: [MOST: Taiwania 2, a domestically developed AI supercomputer, sets new records](https://www.nstc.gov.tw/nstc/attachments/9e8aaf91-8fcc-437f-9fad-8f380b15d212) — Ministry of Science and Technology press release, announcing Taiwania 2's 9 PFLOPS, 20th place on TOP500, 10th on Green500, and its 252-node architecture and resource allocation.

[^2]: [MOST: All for AI! Taiwan's first Peta-scale supercomputer, Taiwania, is born](https://digi.nstc.gov.tw/Page/1538F8CF7474AB4E/95d73a16-98eb-46ea-bf70-dbb49e04d41b) — Ministry of Science and Technology news, recording the launch of Taiwania 1 on May 9, 2018, its 1.33 PFLOPS capacity, 95th place on TOP500, 25,200 CPU cores, and 3.4 PB storage.

[^3]: [HPCwire: Nvidia Announces Four Supercomputers, With Two in Taiwan](https://www.hpcwire.com/2023/05/29/nvidia-announces-four-supercomputers-with-two-in-taiwan/) — HPCwire English report, explaining that Taiwania 4 was built by ASUS using Grace CPU Superchips with 44 nodes to serve needs like climate simulation.

[^4]: [NCHC: Taiwania 4 supercomputer not upgraded/built for the purpose of constructing Taiwan's conversational engine](https://www.nchc.org.tw/Message/MessageView/3832?mid=46&page=1) — NCHC clarification, explaining that Taiwania 4 is a CPU-based host succeeding Taiwania 1, used for climate, astrophysics, and engineering simulations.

[^5]: [Legislative Yuan: Republic of China Fiscal Year 112 Final Accounts](https://ppg.ly.gov.tw/ppg/download/agenda1/02/agendaAnnex/11/01/16/110116371.pdf) — Legislative Yuan final accounts document, recording Taiwania 4's 3.53 PFLOPS, 222nd on TOP500, 92nd on Green500, and a PUE of 1.275.

[^6]: [NCHC: NCHC Research Services Presentation](https://indico4.twgrid.org/event/64/contributions/2929/attachments/1101/1517/20260318_ISGC_NCHC_final.pdf) — NCHC presentation listing Nano 4 at 81.5 PFLOPS (29th on TOP500), Nano 5 at 13 PFLOPS, and the evolution of the Taiwania series' computing power.

[^7]: [Taipei Times: Cabinet to announce major AI scheme](https://www.taipeitimes.com/News/front/archives/2025/06/08/2003838233) — Taipei Times English report, explaining the government's ten major AI infrastructure projects and the expectation that supercomputing capacity will reach 480 PFLOPS by 2029.

[^8]: [Data Center Dynamics: Nvidia and Foxconn to build Taiwan's fastest AI supercomputer](https://www.datacenterdynamics.com/en/news/nvidia-and-foxconn-to-build-taiwans-fastest-ai-supercomputer/) — Data Center Dynamics English report, recording the plan for Foxconn and NVIDIA to build a Blackwell supercomputer in Kaohsiung with an AI performance exceeding 90 exaflops.

[^9]: [NVIDIA: Foxconn Builds AI Factory in Partnership With Taiwan and NVIDIA](https://nvidianews.nvidia.com/news/foxconn-ai-factory-tsmc-taiwan-nvidia) — NVIDIA May 2025 press release, regarding Foxconn and NVIDIA jointly building an AI factory supercomputer equipped with 10,000 Blackwell GPUs.

[^10]: [TOP500: November 2023 Rankings 201–300](https://www.top500.org/lists/top500/list/2023/11/?page=3) — Forerunner 1 is an NCHC system built by ASUS, using Intel Xeon Platinum 8480+, with 62,496 cores and Rmax of 3.53 PFLOPS.

## Image Sources

- **Taiwania 3 Supercomputer**: [Taiwania 3 Supercomputer](https://commons.wikimedia.org/wiki/File:Taiwania_3_Supercomputer.jpg) — Photo by Academia Sinica, released via Focus Taiwan (CNA), Wikimedia Commons, Government Open Data License Version 1 (OGDL-Taiwan-1.0). This article uses the version cached at `public/article-images/technology/taiwania-3-supercomputer.webp`.
