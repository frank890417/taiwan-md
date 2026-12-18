---
title: 'TAIDE: 7 Billion Parameters vs. 175 Billion, Why Taiwan Still Needs to Build Its Own Language Models'
description: "On June 14, 2023, the National Science and Technology Council (NSTC) showcased TAIDE, Taiwan's first Large Language Model for Traditional Chinese. Based on Meta's open-source models, it features only 7 billion parameters. In April 2024, the commercial version LX-7B and the licensed academic/research version LX-13B were released. Trained on legally licensed local text, it has evolved into tools for agricultural retrieval, Taiwanese language teaching, essay grading, and official document assistance, surpassing 180,000 downloads while facing the dual challenges of computing power and Traditional Chinese data scarcity. Starting in 2025, management will transition to the National Center for High-performance Computing (NCHC), shifting strategy from pursuing maximum scale toward building sovereign AI corpora and enabling on-device deployment."
date: 2026-12-12
category: 'Technology'
tags:
  [
    'TAIDE',
    'Large Language Model',
    'Traditional Chinese',
    'NSTC',
    'Sovereign AI',
    'Generative AI',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: '中級'
readingTime: 8
curation: 'incubating'
rationale:
  why_this_hook: '「70 億對 1750 億」是最具體的落差，也是全篇錨點「選擇」的起點。'
  whats_excluded: '不寫聯發科 Breeze、台智雲、Project TAME 等其他繁中模型。'
  where_it_hedges: '經費有 2 億多元與 2 至 3 億元兩種說法，文中用 2 億多元。新模型預計 2026 年底前公布，截稿時尚未見公開釋出紀錄。人工智慧基本法三讀日期多數來源為 2025 年 12 月 23 日，個別來源作 12 月 24 日，文中用 12 月 23 日。'
  whos_pushing_back: '受訪的資深 AI 專家認為 2、3 億元太少，30 億元還差不多。iThome 指出 TAIDE 至今尚未看到實際應用案例。'
translatedFrom: 'Technology/TAIDE.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:68ab6c709395c55e'
sourceBodyHash: 'sha256:04e1789e671b6987'
translatedAt: '2026-12-18T14:43:58.591573+00:00'
---

# TAIDE: 7 Billion Parameters vs. 175 Billion—Why Taiwan Must Build Its Own Language Models

> **30-Second Overview:** On June 14, 2023, the National Science and Technology Council (NSTC) unveiled TAIDE, Taiwan's first Traditional Chinese Large Language Model (LLM), featuring 7 billion parameters compared to ChatGPT's 175 billion. TAIDE is a bet on identity: it is trained on legally authorized Traditional Chinese data from Taiwan to write in the style preferred by Taiwanese people and to block inappropriate queries. Three years later, it has grown into applications for agricultural retrieval, _Tâi-gí_ (Taiwanese language) teaching, essay grading, and official document assistance, surpassing 180,000 downloads while hitting walls regarding computing power and data. TAIDE is a bet on whether Taiwanese people will have their own choices when asking AI questions in the future. [^1][^4]

## Demonstration at the Press Conference

On June 14, 2023, the NSTC held the "TAIDE Project Phase I Results Press Conference" to showcase the 7B model of TAIDE, a trustworthy AI dialogue engine. In the demonstration video played during the conference, the model translated the English phrase "Taiwan's own Jay Chou" into 「台灣歌手周杰倫」 (Taiwanese singer Jay Chou), and "K-Pop sensation BTS" into 「韓國男子音樂團體 BTS」 (Korean boy band BTS). It could also recommend five must-visit tourist attractions in Taiwan using a letter-writing format. [^1][^5]

"7B" means 7 billion parameters. At the time, ChatGPT used GPT-3.5 with 175 billion parameters; TAIDE was only one twenty-fifth of its size. Wu Cheng-chung, Chairman of the NSTC, stated at the press conference that TAIDE aims to use Taiwanese culture as its foundation, integrating local languages, values, and customs so the model understands and responds to the needs of local users. [^1][^5]

This 7B model was the first medium-sized model produced by TAIDE. Based on the open-source LLaMA prototype from Meta, it was further developed, trained, and fine-tuned by academic experts. The four tested areas were automatic summarization, text translation, letter writing, and article writing; notably, its processing capability for Traditional Chinese and its responses were more stable and accurate. [^1][^8]

## Why We Need Our Own Language Models

With the release of ChatGPT in late 2022, followed six months later by Baidu's announcement of the Chinese-language chatbot "Ernie Bot," the need for Taiwan to build its own Traditional Chinese LLM came to the forefront, given that Taiwan is one of the few regions primarily using Traditional Chinese. [^3]

The issue also involves perspective. The vast majority of Chinese in global AI training data is Simplified Chinese, with Traditional Chinese representing a very low proportion. Consequently, model responses often carry the linguistic habits and ideological assumptions of mainland China. Wan Yu-chun, General Manager of Ernst & Young Advisory, noted that one characteristic of AI chatbots is that "their nature of cultural aggression is very strong." [^3][^13]

In late January 2023, Li Yu-chieh, a professor in the Department of Applied Mathematics at Yang Ming Chiao Tung University, presented a research proposal for developing a Taiwanese LLM to NSTC Chairman Wu Cheng-chung. Wu subsequently allocated over NT$200 million from the inter-ministerial Science and Technology Development Fund to ensure that the TAIDE Traditional Chinese dialogue engine would be created by March 2024 and an AI evaluation center established. [^3]

Li Yu-chieh serves as the general convener of the TAIDE project, supported by a cross-departmental and cross-agency team. The project is guided by the NSTC and executed by the National Science and Technology Research Institute (NSTR). [^16] The NSTR's National Center for High-performance Computing is responsible for building the next generation of supercomputers and application service platforms; the Center for Science, Technology and Policy is responsible for collecting and processing training data; and the Ministry of Digital Affairs (MODA) is responsible for testing the environment architecture and model evaluation. According to _CommonWealth Magazine_, the project brings together at least 16 units, including NSTR, MODA, Academia Sinica, and various universities. [^1][^2][^3]

## A Chinese Lesson Completed in Four Months

Li Yu-chieh described TAIDE as "helping LLaMA take Chinese lessons" based on its original prototype. The "textbooks" used for these lessons consisted of 10,236 MB of data provided by 15 government agencies, with over 70% coming from the Central News Agency's (CNA) Chinese news database, which contains 4 million news items. Li noted that because CNA uses fewer sensationalist headlines, TAIDE's tone is like that of a professional and rigorous assistant. [^3][^8]

All teaching materials must be legally authorized. The NSTC emphasized that the text data used to train the model was obtained through legal authorization, which is the origin of the "trustworthy" aspect in the name TAIDE. The team also expanded the Traditional Chinese character set and vocabulary to make generated text more fluent, precise, and distinctly Taiwanese. [^1][^7]

However, the 7B model from June 2023 was not yet ready for industry use. Li admitted at the press conference that when there is too much text, the model struggles with summarization and translation; it would need a larger 13B model to be useful for industries. The next goal was to showcase a 13B model by the end of the year, along with the ability to block inappropriate responses, such as refusing to answer how to manufacture weapons or drugs. [^1][^8]

Li has also considered even more distant uses. He suggested that if a "scam encyclopedia" were used as a corpus, citizens who suspect they are being scammed could at least ask TAIDE for known cases, which would remind them that all investments carry risks. [^8]

## Putting the Model into the Hands of the Public

On April 15, 2024, the TAIDE team officially released the commercial version, the TAIDE LX-7B model, as open source; the academic version, TAIDE LX-13B, is available through application and the signing of a Memorandum of Understanding. Both models are based on Meta's Llama 2 and were developed through the collection and training of Traditional Chinese and local texts. [^2][^6]

The released models have enhanced five major functions: automatic summarization, letter writing, article writing, Chinese-to-English translation, and English-to-Chinese translation, and they have developed multi-turn dialogue capabilities. The NSTC reported to the Legislative Yuan that the performance of both models in these five tasks is comparable to ChatGPT 3.5. [^2][^6]

In less than half a month, LX-7B had already been downloaded over 6,000 times. When Meta released Llama 3 on April 19, the TAIDE team completed the Llama 3-TAIDE-LX-8B-Chat-Alpha1 model in just four days, releasing it publicly on April 29. In February 2025, the team released an 8B model based on Llama 3.1. [^2][^4]

On December 11, 2023, Digital Minister Audrey Tang revealed that she used a test version of TAIDE, running and fine-tuned on her personal computer, to reply to Chinese emails every day. From version 1 to version 11, usability had improved significantly. Tang also emphasized: "For every email I send, I verify every single word." [^9]

## Where the Models Are Heading

TAIDE was not originally designed to be an all-in-one chatbot. Li Yu-chieh explained that TAIDE can be understood as a preliminary model that speaks Traditional Chinese; after various organizations take it back, they can fine-tune it into tools specialized for specific fields. Any data generated during this process remains on their own hardware and is not sent back to large companies like OpenAI. [^3]

The "Shennong TAIDE" from National Chung Hsing University is one of the earliest examples. An agricultural knowledge retrieval system developed by Associate Professor Fan Yao-chung of the Department of Computer Science and Engineering switched its engine from ChatGPT to TAIDE in December 2023. Although introducing TAIDE requires several hours of training—unlike ChatGPT, which is ready immediately—the system's Chinese accuracy improved significantly. Fan calculated the costs: previously, every Q&A on Shennong GPT cost approximately NT$1 to NT$2 paid to OpenAI; after switching to TAIDE, the only cost is the electricity for two computers in the lab. [^3]

A team from National University of Tainan used TAIDE to create a _Tâi-gí_ dialogue robot to teach primary and secondary school students the language. In October 2024, National University of Tainan collaborated with Ubitus to launch "TaiYingHui," a bilingual learning robot that turns TAIDE into a tool for bilingual education and Taiwanese cultural preservation. Yang Ming Chiao Tung University has also trained _Tâi-gí_ and Hakka versions of the TAIDE model, adding a voice AI interface so computers possess listening, speaking, reading, and writing abilities in Mandarin, _Tâi-gí_, Hakka, and English. [^2][^12]

Professor Wu Chun-hsing's team at Kaohsiung University developed "Kuwa GenAI OS," an open-source generative AI application platform that comes with the TAIDE model pre-installed, allowing developers to flexibly combine it with peripheral functions; users can interact with the model through a simple web interface. Academia Sinica uses TAIDE to respond to common administrative questions, while private companies use it for intelligent customer service. [^2][^7]

TAIDE also has a place in education. The "Write AI" project, led by Professor Tsai Tsung-han of National Central University, is based on the NSTC's TAIDE project; it collects thousands of standard grading materials from the CEEC (College Entrance Examination Center) and expands them to a training scale of hundreds of thousands to create an AI model specifically for Taiwanese education. Essay grading time has been reduced from 7 minutes to 15 seconds, allowing teachers to return their time to individualized instruction. [^10]

In December 2023, the Taiwan AI Test Center under the Ministry of Digital Affairs was officially established, and TAIDE was the first large language model to undergo inspection. [^3]

## The Two Walls: Computing Power and Data

The first wall for TAIDE is computing power. In the early stages of development, the "Taiwan Su No. 2" supercomputer was used; later, the team purchased nine DGX H100 hosts, providing 72 GPUs and 4.8 PF of computing power dedicated to TAIDE model development. Starting in 2025, the National Center for High-performance Computing will take over the TAIDE project for four years, with a first-year budget of NT$140 million. However, as the nine H100 hosts transition from dedicated computing to larger shared computing resources, the TAIDE project will have to share power with other scientific research projects, meaning available resources might be less than before. [^4]

The second wall is data. Obtaining authorization for Traditional Chinese data is difficult, making it hard to collect large amounts of data for training; thus, TAIDE has not yet released a version with a larger parameter scale. Wu Yi-cheng, Associate Dean of the College of Informatics at Yang Ming Chiao Tung University, admitted that Taiwan's development in the AI field lacks almost everything, from hardware and experience to funding. [^3][^4]

Strategies have shifted accordingly. TAIDE moved from being an early leader in localized Traditional Chinese models to reducing its update frequency in 2025, choosing instead to release new models based on open-source versions with significant characteristics while training them with diverse value data to emphasize features that align with local Taiwanese values. Domestic teams like MediaTek and Taiwan AI Cloud have already released Traditional Chinese models, and the ability of international open-source models to handle Traditional Chinese data is constantly improving; TAIDE no longer pursues being "faster," but rather being "different." [^4]

> **📝 Curator's Note:** Do not judge TAIDE by comparing parameter counts. The gap between 7B and 175 billion is a budget gap, not a capability gap. A senior AI expert stated bluntly that if done with national strength, an investment of NT$200 or NT$300 million would be too little; NT$3 billion would be more appropriate. From the beginning, TAIDE's goal has been to be the model that understands Taiwan best, not the largest: small models, specific tasks, and data that does not leave the country—these three points combined constitute its design.

## The Next Stop for Sovereign AI

TAIDE's next steps extend beyond the model itself. The Ministry of Digital Affairs is building a Taiwan Sovereign AI training corpus, providing high-quality, Traditional Chinese, and Taiwan-perspective data for domestic model development, with the hope that it will be adopted by international open-source models. MODA is also drafting the "Data Innovation and Utilization Promotion Act" to encourage the public sector to open data for AI research. [^4]

Regulations are moving from drafts to laws. The draft "Artificial Intelligence Basic Act" prepared by the NSTC reveals seven basic principles: sustainable development, human autonomy, privacy protection, cybersecurity and safety, transparency and explainability, fairness and non-discrimination, and accountability. On December 23, 2025, the Legislative Yuan passed the Artificial Intelligence Basic Act on its third reading; it was promulgated and took effect on January 14, 2026, consisting of 20 articles with the NSTC as the central competent authority. [^4][^15]

On October 27, 2026, NSTC Chairman Wu Cheng-wen stated in the Legislative Yuan that TAIDE has made further progress, including new versions for both language and behavior models, which are expected to be announced by the end of the year and opened for private use. Simultaneously, MODA is rapidly constructing an autonomous sovereign AI corpus centered on Traditional Chinese and its own culture. [^14]

A July 2026 report from _Nikkei Asia_ noted that Taiwan is accelerating the development of its own generative AI models with the goal of preserving local languages and culture and reducing reliance on foreign AI systems. The report pointed out that TAIDE uses local Taiwanese data combined with foundation models like Google's open-source Gemma. Huang Han-hsuan, an Associate Research Fellow at Academia Sinica's Institute of Information Science, called TAIDE a digital "fortress" that can protect Taiwan's linguistic, historical, and social autonomy. He stated that failing to develop local AI capabilities is equivalent to handing over the society's "brain" to outsiders. [^13]

In May 2025, TAIDE models were listed on the Qualcomm AI Hub. Professor Tsai Tsung-han's team from National Central University optimized Llama3-TAIDE-LX-8B and deployed it to the Snapdragon X Elite and Snapdragon 8 Elite platforms; tests showed a first-token response time of 0.21 to 6.77 seconds, with an output of 10 tokens per second. TAIDE has moved from a government project into on-device applications, beginning its second path. [^11]

> **✦** "We may not be able to compete with the massive engines immediately, but by having our own dialogue engine, at least people have a choice." — Li Yu-chieh, General Convener of the TAIDE Project [^3]

From its 7B model in June 2023 to today, TAIDE's parameters have not caught up to ChatGPT, and its applications are not yet ubiquitous. However, it has left behind three things: an open-source Traditional Chinese foundation model, a batch of trained Taiwanese AI talent, and a verifiable proposition. Wu Yi-cheng said that after completing this cycle, the more important meaning for Taiwan is that the environment for cultivating AI has been elevated. TAIDE was never betting on parameters, but on choice—whether Taiwanese people will have an option to ask AI questions answered with Taiwanese language, Taiwanese data, and Taiwanese values in the future. [^3][^4]

## Further Reading

- [Taiwan's AI Development and Future Strategy: The Hardware Ticket is Secured, Where is the Next Battle?](/en/technology/artificial-intelligence-development-strategy) — TAIDE's position within Taiwan's overall AI strategy.
- [Taiwan AI Labs](/en/technology/taiwan-ai-labs) — A non-profit AI research institution founded by Tu Yi-chin, representing another route for private Traditional Chinese model development.
- [Semiconductor Industry](/en/technology/taiwan-semiconductor-industry) — The computing and chip foundation behind TAIDE.
- [Generative AI and Taiwan's Information Warfare](/en/society/generative-ai-and-taiwan-information-warfare) — Another dimension of generative AI in Taiwan's information environment.
- [TAIDE Official Website](https://taide.tw/) — Model downloads and project history.

## References

[^1]: [NSTC: TAIDE Dialogue Engine Preliminary Results Released, Industry, Government, and Academia Gather to Witness](https://www.nstc.gov.tw/folksonomy/detail/f094b57a-204e-4114-99d3-a9412ae42d7a?l=ch) — June 14, 2023, Phase I results press conference; 7B model, four capabilities, and inter-ministerial division of labor.

[^2]: [NSTC: TAIDE Achieves Success in One Year, Public-Private Cooperation Drives LLM with Taiwanese Characteristics](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — May 3, 2024, results presentation; LX-7B and LX-13B, 6,000 downloads, Llama 3 release in four days, and diverse applications.

[^3]: [_CommonWealth Magazine_: "Preventing Chinese AI Cultural Aggression"—What can Taiwan's first Traditional Chinese LLM, TAIDE, do?](https://www.cw.com.tw/article/5129076) — Cultural aggression, NT$200 million budget, 4 million CNA corpus items, Shennong TAIDE, and expert evaluations.

[^4]: [iThome: From Sovereign Models to Expanding Public Computing Power and Traditional Chinese Corpora—The Next Step in Taiwan's Sovereign AI Strategy](https://www.ithome.com.tw/news/168121) — NT$200 million funding, nine H100 hosts, 180,000 downloads, strategic shift, and sovereign corpora.

[^5]: [TechNews: Taiwan-style AI Dialogue Engine to Release Large Model by Year-End, Laying Foundation for Commercial Development](https://technews.tw/2023/06/15/taide/) — Press conference translation demonstration, NT$200–300 million budget, and 175B vs. 7B parameter comparison.

[^6]: [Legislative Yuan Education and Culture Committee: Current Status and Future Directions of Artificial Intelligence (AI) Promotion](https://ppg.ly.gov.tw/ppg/SittingAttachment/download/2024053057/63610342094002090002.pdf) — NSTC report to the Legislative Yuan on TAIDE progress; five tasks comparable to ChatGPT 3.5, academic version licensing for 13B, and future specialized version planning.

[^7]: [iThome: NSTC has released the Traditional Chinese language model TAIDE-LX-7B!](https://www.ithome.com.tw/news/162312) — April 15, 2024, LX-7B release; legally authorized text, Kuwa platform, and various application cases.

[^8]: [Radio Taiwan International: Preliminary Results of Taiwan's Trustworthy AI Dialogue Engine—Can Translate, Write Letters, and Summarize Automatically](https://www.rti.org.tw/news?uid=3&pid=59096) — Li Yu-chieh's "Chinese lessons," 7B not yet ready for industry use, and the scam encyclopedia concept.

[^9]: [CNA: Audrey Tang: AI engine TAIDE test version 11 shows high usability in email writing](https://www.cna.com.tw/news/aipl/202312110153.aspx) — December 11, 2023; Audrey Tang using the TAIDE test version to write emails, from version 1 to 11.

[^10]: [_CommonWealth Magazine (Future City)_: From TAIDE to Write AI: Essay grading reduced from 7 minutes to 15 seconds, freeing teachers for individualized instruction](https://futurecity.cw.com.tw/article/3860) — Tsai Tsung-han on EDU TAIDE and Write AI; CEEC data and the model team.

[^11]: [Qualcomm: TAIDE models added to Qualcomm AI Hub](https://www.qualcomm.com/developer/blog/2025/05/taide-model-on-qualcomm-ai-hub) — TAIDE listed on Qualcomm AI Hub, optimization by National Central University team, and Snapdragon platform test results.

[^12]: [Ubitus: Ubitus and Tainan University Launch TAIDE TaiYingHui Virtual Robot](https://ubitus.ai/taide/) — October 2024 launch of the bilingual learning robot TaiYingHui.

[^13]: [Taiwan News: Taiwan develops AI model to protect language and culture](https://www.taiwannews.com.tw/news/6402476) — _Nikkei Asia_ report on TAIDE as a digital fortress; Huang Han-hsuan on society's "brain" and Gemma foundation models.

[^14]: [CNA: NSTC: TAIDE has further developed, new models to be announced by year-end](https://www.cna.com.tw/news/aipl/202610270268.aspx) — October 27, 2026; Wu Cheng-wen announces upcoming language and behavior models for private use.

[^15]: [AI Policy Tracker: Taiwan's AI Basic Act is promulgated and takes effect](https://aipolicytracker.org/changes/2026-01-14-taiwan-ai-basic-act-promulgated) — Artificial Intelligence Basic Act passed third reading on December 23, 2025, and implemented on January 14, 2026; NSTC as the central authority.

[^16]: [TAIDE Official Website](https://taide.stpi.niar.org.tw/) — Guided by NSTC, executed by NSTR; project launched April 27, 2023.
