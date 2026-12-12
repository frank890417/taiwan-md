---
title: 'AI Privacy and Personal Data: Where Power Goes After Data Leaves Its Owner'
description: "From the 2005 Constitutional Court ruling that blocked mandatory fingerprinting for national ID cards, to the 2018 case in which the Facebook data of 87 million people was used to infer personality profiles, to AI agents that now hold email and payment permissions and act on people's behalf, the history of personal data is a curve of control steadily moving outward. The state, platforms, models, and agents take turns taking over. Taiwan sits between the EU's rights-based model, the US market model, and China's state-governance model. The problem remains the same: once data leaves its owner, who can still say no on that person's behalf?"
date: 2026-12-12
category: 'Technology'
tags:
  [
    'AI privacy',
    'personal data',
    'AI agents',
    'Personal Data Protection Act',
    'Artificial Intelligence Basic Act',
    'data governance',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: 'intermediate'
readingTime: 11
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/AI隱私與個資.md'
sourceCommitSha: 'b976322a23'
sourceContentHash: 'sha256:958855c23981637a'
sourceBodyHash: 'sha256:f258299135c7883b'
translatedAt: '2026-12-13T05:30:26+08:00'
---

> **30-second overview:** The debate over AI privacy looks like a problem of new products, but at its core it is an old problem amplified. In the twentieth century, the state wrote people into files and databases. In the twenty-first, platforms turned daily life into computable raw material. Generative AI ingested that raw material into models, and AI agents now hold permissions and act on people's behalf. With each step forward, data moves further from its owner, inference grows stronger, and opting out becomes harder. Taiwan has an information self-determination right established by a constitutional ruling, and a supervisory authority that is still unfinished. It stands at the intersection of three global governance orders.

On September 28, 2005, in Interpretation No. 603, the Judicial Yuan's Grand Justices blocked a practice: citizens applying for a national ID card could not be required to first submit fingerprints. The reason was not that fingerprints are useless. It was that the state could not explain clearly why it needed to collect them, and had not shown that the means were not excessive.[^1]

That year, smartphones had not yet become widespread, Facebook was barely a year old, and no one was talking about AI agents. But the principle the Justices set out became the starting point for every later data dispute in Taiwan: people have the right to decide whether to disclose their personal data, to what extent, when, by what means, and to whom.

Twenty years later, the question is no longer whether the state should have your fingerprints. It is that your emails, location, face, voice, health records, and social relationships now exist simultaneously across more than a dozen systems, and each of them says it is there to serve you.

## The State in the Filing Cabinet

The earliest large-scale collector of personal data was the state. Household registration, taxation, military service, and national health insurance: each of these systems required people first to be turned into identifiable records, so the state could issue documents, collect taxes, distribute benefits, and conscript soldiers. The premise of modern governance is that people are first written into files.

Taiwan's record density is especially high. National Health Insurance covers nearly the entire population and has accumulated more than two decades of medical records, while the household registration system links birth, migration, marriage, and death into a single thread. These databases make Taiwan's public services efficient, and they also make Taiwan one of the few places in the world that can use a single database to study the health of its entire population.

The cost was laid bare in 2022 by the Constitutional Court. Judgment 111-Hsien-Pan-Tzu No. 13 found that providing National Health Insurance data to third parties for secondary use lacked clear statutory grounds, that it also lacked a provision allowing data subjects to request that use be halted, and that Taiwan further lacked an independent supervisory mechanism for personal data protection.[^2]

The key point of the ruling was not a ban on research. It drew a line that runs through all later disputes: data being lawfully collected does not mean the data subject has permanently lost control. Consent is not a one-time transfer, and the right to withdraw is part of informational privacy.

Taiwan's Personal Data Protection Act evolved from the 1995 Computer-Processed Personal Data Protection Act. It was renamed and its scope expanded in 2010. Its basic architecture is purpose limitation: collection must serve a specific purpose, use may not exceed that purpose, and data subjects may inquire, correct, request cessation of use, and request deletion.

This framework was designed for an era when data still lived in filing cabinets and on servers. It assumed that one could say clearly who the collector was, what the purpose was, and where the data was kept. Later technologies dismantled these three assumptions one by one.

## Platforms Turn Life into Raw Material

The second to take over was the platforms. Search, social media, e-commerce, and video services offered their features for free, in exchange for behavioral records: what you clicked, how long you lingered, whom you interacted with, what you scrolled through when you woke in the middle of the night. These fragments of life, which no one had previously recorded, were preserved in full by systems and turned into raw material for predicting the future.

The 2018 Cambridge Analytica scandal was the first time this model was exposed to the world. A personality quiz app paid to recruit roughly 270,000 people to take it. Because of Facebook's permission design at the time, it also obtained the data of their friends, a total of as many as 87 million people, which was later used to build personality profiles and for targeted political advertising.[^3]

What is most worth remembering about the case is not the number but the structure. Most of the people affected never consented. They were simply friends of someone who did. Personal data was never purely individual. It is a web of relationships: when one person clicks "allow," the entire web gets dragged in.

Taiwan's platform landscape has its own shape. LINE carries work groups, family groups, merchant customer service, and government notifications. Convenience stores and electronic payments record daily consumption. The National Health Insurance app holds health records. Many AI features do not appear as standalone products but hide behind this infrastructure, which people already trust.

According to a 2025 survey by the Market Intelligence & Consulting Institute (MIC) at the Institute for Information Industry, reported by _Business Next_, 46% of Taiwanese internet users have used generative AI tools, 93% are concerned about its development, and privacy and security ranks as the third-largest worry at 47%. This pattern of using something while fearing it is not a contradiction. It is an instinct formed after long periods of data collection by platforms.[^4]

> 📝 **Curator's note:** When people discuss privacy, they often think of consent as an individual choice, as if whoever clicks "allow" must bear the consequences. But the Cambridge Analytica case demonstrates that the unit of data is the relationship, not the individual. Your friends', family's, and colleagues' choices determine where your data ends up. Placing all responsibility on individual vigilance is the most successful design feature of this system.

## After the Model Has Swallowed the World

The third to take over was the model. Generative AI requires enormous amounts of text, images, and audio for training, and public posts, photos, forum comments, and books on the internet became a reservoir of raw material. Whether public means it can be used for training is a question without global consensus to this day, yet it has already determined the data fate of countless people.

In 2023, Italy became the first Western European country to restrict ChatGPT. Its data protection authority held that mass collection and storage of personal data to train models lacked a legal basis. Service was restored after OpenAI added a privacy policy, a training opt-out form, and age verification. The right to opt out moved for the first time from the statute book into the product interface, although what it allows you to withdraw is future training, not the past that has already been absorbed into the model.[^5]

The same year, employees in Samsung's semiconductor division pasted source code and transcripts of meeting content into ChatGPT.[^6] The company subsequently banned the use of generative AI on company devices.[^18] The data was not stolen. It was handed over by hand. In the model era, the most common route for personal data leakage is not hackers but the users themselves.

China's models follow another path. In 2021, the Personal Information Protection Law and the Data Security Law took effect in succession. The former regulates how enterprises handle personal information. The latter classifies data by its importance to national security, subjects core data to the highest level of control, and prohibits data stored domestically from being provided to foreign judicial authorities without approval.[^7]

The 2023 Interim Measures for the Administration of Generative Artificial Intelligence Services went a step further. Providers may not unlawfully retain inputs and usage records that can identify users. When they discover users engaged in illegal activity, they must preserve records and report to the competent authorities. Services with public-opinion attributes or social mobilization capacity must also undergo security assessments and file their algorithms.[^8] Here, privacy is simultaneously an individual right and a matter of state sovereignty. Enterprises may not misuse data, yet the competent authorities may require preservation and reporting.

After DeepSeek became a sensation in 2025, Taiwan's Executive Yuan announced that public agencies would in principle be fully barred from using it, on the grounds that the risks of uploading data to China had not been clarified. Italy restricted its handling of local users' data, and South Korea briefly suspended downloads. Countries differ in how far they restrict it, but they all ask the same question: in which country does your conversation ultimately reside, and whose law applies to it?[^9]

Models also bring a new kind of data: inference. Health conditions, political leanings, financial stress, and emotional states, things you never said aloud, can be calculated from searches, purchases, and conversations. Inference does not come from any single authorization. It comes from a puzzle assembled out of many authorizations. Each piece looks reasonable on its own, but put together they form a complete portrait of a person.

## Agents Hold the Keys

The fourth to take over was the agent. A chatbot reads the text you paste into it. An AI agent reads the rooms you authorize it to enter: email, calendar, social media accounts, shopping sites, phone notifications. Each service connected adds another door. More importantly, it does not merely read. It can act: send emails, publish posts, make reservations, pay, and delete.

In September 2026, Meta launched Muse, a personal AI agent, and controversies followed soon after. Reuters, together with Signal and the AI Now Institute, reproduced findings showing that through Android notification permissions, Mac accessibility features, and screenshot tools, it could read Signal messages the user did not expect it to read. Encryption was not broken. What was bypassed was the permission boundary at the endpoint.[^10]

Internal employees also reported receiving parenting requests that no one had made, orders no one had placed, and strangers' bank balances inserted into conversations about fishing weather and tides. Meta said many of these were model hallucinations. Reuters said it could not confirm whether the balances were a real leak or fabricated. When even the platform cannot tell leakage, misrouting, and fabrication apart, that is the most intractable accountability problem of the agent era.[^10]

Microsoft's Recall demonstrated the same logic on the desktop. The feature, announced in 2024, periodically captured screenshots to build a searchable personal history. Researchers found that, while signed in, the snapshots were stored in an unencrypted database that malware could potentially read in bulk. Microsoft subsequently changed the feature to be off by default, switched on only by the user's active choice, and gated by Windows Hello biometric verification. Changing the default from on to off may look like a small matter, but it is in fact a reversal in who holds power.[^11]

China's Doubao phone assistant ran into a different wall. It launched in December 2025 and marketed system-level permissions: it could open apps, send messages, and shop on its own. Within days, WeChat and Alipay's risk-control systems blocked it, and the team took down its ability to operate WeChat.[^12] Muse hit a similar wall in the United States, where Amazon barred it from shopping on its site on users' behalf,[^19] and some banks and retailers have also begun blocking AI agents.[^10] In every country, the platforms ask the same question: is the person in front of the screen the actual person, or the person's stand-in?

Taiwan's Digital Affairs Agency previewed plans to publish AI Agent security guidelines between late 2026 and early 2027. Its director said bluntly that the open-source agent OpenClaw grants excessive authorization and should be avoided where possible. The agency's cyberdefense recommendations for enterprises also include authorization minimization and personal-data minimization. From national archives to agent permissions, Taiwan's warning language has changed with the times, but the problem has not.[^13]

> 📝 **Curator's note:** Every generation of technology claims to be merely a tool. Files were tools, platforms were tools, models are tools, and agents are tools too. But a tool's power lies not in what it can do but in what it is by default permitted to touch. Training that is enabled by default, permissions that are lax by default, and deletion options buried deep in menus are all design choices. To judge how a product treats privacy, do not read its manifesto; look at its defaults.

## Three Orders in the Same Phone

Zooming out to the global scale, data governance roughly falls into three orders. The European Union centers on rights. The GDPR gives data subjects the rights to access, erase, and object, and the AI Act, passed in 2024, regulates AI on a risk-tiered basis, in principle prohibiting law enforcement from using real-time facial recognition in public spaces. The rules are written in advance, and penalties follow.[^14]

The United States centers on the market. At the federal level there is no unified privacy law and no dedicated AI statute. Regulation is scattered across state laws and various competent authorities. Companies innovate first, and litigation and corrections come after harm occurs. Most of the world's largest platforms and model companies were born here, and the cost is that the rules always lag a product cycle behind.[^14]

China centers on the state. The Personal Information Protection Law, the Data Security Law, algorithm filing, and the Generative AI Management Measures interlock in layers. Enterprises are tightly regulated, while the state simultaneously retains the power to access and review. In 2026, the _New York Times_ revealed that the Public Security Bureau of Zhangjiakou in Hebei Province had operated an "overseas personnel dynamic control platform" that used facial recognition to track more than 700 local foreign nationals. The system held over 12,000 records, including those of people from Hong Kong and Taiwan and more than 300 foreign journalists, offering one concrete shape of this order.[^15]

None of the three orders can fully answer the questions AI raises. The EU's rights framework cannot reach data that models have already absorbed. The US market approach cannot repair harms discovered only after the fact. China's state-led protection shields people from corporate abuse, but it does not shield people from being watched by the state.

Taiwanese people's phones contain all three orders at once. They use American platforms and models, read the terms of Chinese apps, and the government draws on EU legislation for reference. Choosing which AI product to use appears on the surface to be a comparison of features, but in practice it is a choice of which order will hold your data.

## Where Taiwan Stands

Taiwan's institutions are catching up. The Artificial Intelligence Basic Act, which took effect in January 2026, lists privacy protection and data governance among its seven core principles. It requires data minimization and directs competent authorities to prevent unnecessary personal-data collection in AI research and application, and to promote the incorporation of personal data protection into default and design settings.[^16]

But a basic act is a statement of principles and does not impose penalties directly. The Personal Data Protection Act, which actually governs data, has long lacked a functioning supervisory authority. The Constitutional Court in 2022 required an independent supervisory mechanism, and the Executive Yuan set up a preparatory office. A 2023 amendment to the Personal Data Protection Act designated the Personal Data Protection Commission as the competent authority, and a further amendment in 2025 left the effective dates of the relevant provisions to be set separately by the Executive Yuan.[^20] As of mid-November 2026, the organic statute for the Commission had still not been passed, and personal data issues remained scattered across the competent authorities of each sector.[^17]

This is the most peculiar time lag in Taiwan's data governance. Products iterate in months; supervisory bodies prepare in years. The right to informational self-determination established by the Justices in 2005 still, twenty years later, awaits an institution capable of exercising it in daily life.

Viewed from a broader perspective, AI privacy is not a battle that can be won once and for all, but a boundary that must be continually redrawn. The state needs data governance, platforms need data operations, models need data for training, and agents need permissions to act. Each need has legitimate grounds, and each legitimate ground has at some point crossed a line.

For redrawing that boundary, history has already supplied a checklist. Purposes must be stated clearly. Collection must be minimized. Authorization must be broken into fine-grained pieces. Actions must be confirmed. Records must be auditable. Withdrawal must genuinely work. Supervisors must exist independently. These principles run from the fingerprint case all the way to the AI Basic Act. They have never become obsolete; they have simply never been fully enforced.

Once data leaves its owner, where does power go? The answer will determine the next twenty years, and whether Taiwanese people are the masters of their data or its raw material.

## Further Reading

- [Generative AI and Taiwan's Information Warfare](/en/society/generative-ai-and-taiwan-information-warfare) — The same AI tools being used for what purposes, and deepfakes and disinformation during election periods
- [Taiwan's Everyday AI](/en/technology/taiwan-ai-in-daily-life) — Which services Taiwanese people use every day already hide AI
- [Taiwan's AI Development and Future Strategy](/en/technology/artificial-intelligence-development-strategy) — Beyond the entry ticket of hardware, Taiwan's next steps in AI strategy

## References

[^1]: [Judicial Interpretation No. 603](https://legal.judicial.gov.tw/FINT/data.aspx?ty=CD&q=53f93baa3057821107c750323892fa92&sort=DS&ro=210) — Judicial Yuan Interpretation No. 603, establishing the right to informational privacy and self-controlled disclosure

[^2]: [111 Hsien-Pan-Tzu No. 13](https://cons.judicial.gov.tw/docdata.aspx?fid=97&id=309956) — Constitutional Court judgment in the National Health Insurance database case, concerning independent supervision and the right to withdraw

[^3]: [The Power of "Likes" Intelligence You Didn't Know About: How Cambridge Analytica Used Facebook Information to Gain Intelligence on American Voters](https://www.ithome.com.tw:443/news/124110) — iThome's overview of the permission structure through which Cambridge Analytica obtained data on 87 million people

[^4]: [17% of Taiwanese Users Pay for AI Out of Pocket; Main Users Concentrated Among Young People and Professionals, 9% Use It Daily](https://fc.bnext.com.tw/articles/view/3926) — Business Next's summary of the MIC survey on generative AI use and privacy concerns

[^5]: [OpenAI Addresses Privacy Concerns; Italy Allows ChatGPT to Resume Operations](https://news.cts.com.tw/cna/general/202304/202304292171990.html) — Central News Agency report on Italy's restriction of ChatGPT and the conditions for its restoration

[^6]: [Employees Leak Internal Secrets! After Samsung Opened ChatGPT, It Urgently Restricted Use](https://www.ithome.com.tw/news/156291) — iThome, April 2023 report on Samsung semiconductor employees pasting source code and meeting records into ChatGPT

[^7]: [China's New Data Security and Personal Information Protection Laws](https://www.skadden.com/insights/publications/2021/11/chinas-new-data-security-and-personal-information-protection-laws) — Skadden's analysis of the architecture of China's Data Security Law and Personal Information Protection Law

[^8]: [Interim Measures for the Administration of Generative Artificial Intelligence Services (full text of the announcement by the Cyberspace Administration of China)](https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm) — Full text of the measures issued in 2023 by seven agencies including the Cyberspace Administration of China; Articles 11, 14, and 17 govern record retention, reporting, and security assessment

[^9]: [Cho Jung-tai: Public Agencies Fully Ban DeepSeek AI Services](https://www.cna.com.tw/news/afe/202502030237.aspx?ref=theinitium.com) — Central News Agency report on the Executive Yuan's grounds for the ban and its recommendation to disconnect academic research

[^10]: [As Meta bets big on Muse AI agent, early safety mishaps surface](https://www.reuters.com/legal/litigation/meta-bets-big-muse-ai-agent-early-safety-mishaps-surface-2026-11-18/) — Reuters review of Meta internal posts and reproduction of access to Signal messages

[^11]: [Microsoft Will Turn Off Recall by Default on Copilot+ PCs to Allay Privacy Concerns](https://www.ithome.com.tw/news/163381) — iThome, June 2024 report on concerns about Recall's unencrypted database and the change to off by default with Windows Hello verification

[^12]: [Doubao Phone Hits Obstacles in Early Launch; AI Cannot Break Through the Internet Ecosystem Barrier](https://www.36kr.com/p/3580978646121604) — 36Kr report on the Doubao phone assistant being intercepted by WeChat and Alipay's risk controls

[^13]: [AI Agents Should Not Become Enterprise Security Breaches! Cyber Security Agency to Release Security Guidelines by Year-End, Reveals Four Measures Against Hacking](https://udn.com/news/story/7240/9888953) — United Daily News report on the Digital Affairs Agency's AI Agent guidelines and warnings about permissions

[^14]: [The EU AI Act and the New Landscape of Global AI Governance](https://newweb.teema.org.tw/information/52960) — Institute for Information Industry FIND column (reprinted on the website of the Electrical and Electronic Industries Association), comparing the EU, US, and Chinese models of AI regulation

[^15]: [NYT: China Sets Up Platform to Monitor Foreigners; Facial Recognition System Tracks Their Movements](https://www.cna.com.tw/news/aopl/202608030013.aspx) — Central News Agency citing the New York Times on a platform for controlling the movements of foreign personnel

[^16]: [Artificial Intelligence Basic Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0160093) — Laws and Regulations Database of the Republic of China, text of the articles; Article 4 on privacy principles and Article 14 on privacy-by-design for personal data protection

[^17]: [Personal Data Leaks Keep Happening; Commission Budgets NT$170 Million for Preparation Next Year, Chang Tun-han Urges Legislature to Quickly Review Organic Statute](https://udn.com/news/story/6656/9881373) — United Daily News report on the Commission's organic statute not yet passed and the Executive Yuan's position

[^18]: [Engineers Leak Secrets Using ChatGPT; Samsung Issues Ban! Restricts Employees' Use of Generative AI, Fires Those Caught](https://www.bnext.com.tw/article/75096/samsung-ban-ai-gpt-may-23) — Business Next, May 2023 report on Samsung banning generative AI on company devices

[^19]: [Amazon bars Meta's Muse AI from shopping on its site](https://www.engadget.com/2263659/amazon-bars-metas-muse-ai-from-shopping-on-its-site/) — Engadget, September 2026 report on Amazon blocking Muse from shopping on users' behalf

[^20]: [Personal Data Protection Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021) — Laws and Regulations Database text and history; Article 1-1 designates the Personal Data Protection Commission as the competent authority
