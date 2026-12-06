---
title: "Generative AI and Taiwan's Information Warfare: Fakes are Getting Cheaper, but Identifying the Speaker is Getting Harder"
description: "In August 2023, a 58-second fake audio clip sounding like Ko Wen-je was sent to media inboxes; the Taiwan People's Party clarified immediately, and the Investigation Bureau used detection software to determine a very high probability of it being a deepfake. While voices and faces can be verified as real or fake, it is often impossible to trace whether the accounts in comment sections or the celebrity faces in advertisements are operated by real people, or who is behind them. Reports from the 2024 election show a massive amount of fake accounts and AI videos; Google recorded almost no interaction from real humans, and research views on long-term impacts remain divided."
date: 2026-12-02
category: 'Society'
tags:
  [
    'Cognitive Warfare',
    'Generative AI',
    'Deepfake',
    'Information Manipulation',
    'Fact-Checking',
    'Election',
    'Scam',
    'Taiwan Lab',
  ]
subcategory: '媒體與言論'
author: 'p3nchan'
featured: false
lastVerified: 2026-12-05
lastHumanReview: false
readingTime: 12
rationale:
  why_this_hook: '從 2023 年一段假音檔切入，因為它同時帶出兩件事：聲音的真假可以鑑識，說話的人是誰卻常常查不到。'
  whats_excluded: '不評論任何候選人或政黨，不寫 2026 年地方選舉的個案，不重述《認知作戰》已整理的國安局手法、AI 假醫師與其他國家的案例。'
  where_it_hedges: '歸因多來自公司報告、民間研究團隊與匿名安全人士，文中逐一標明歸因者與依據。GoLaxy 文件經媒體報導，公司否認。影響力的評估來自不同方法的研究，結論有出入。RFA 報導中的錄音偵測分數沒有得出一致的結論。'
  whos_pushing_back: '主張 AI 假訊息已經改變投票行為的讀者，以及認為低互動的量測低估長期效果的研究者，例如 Thomson Foundation 報告所說，長期會影響國族認同與兩岸討論。'
curation: 'incubating'
translatedFrom: 'Society/生成式AI與台灣的資訊戰.md'
sourceCommitSha: '8fe27751a9'
sourceContentHash: 'sha256:92b2dfedce03b040'
sourceBodyHash: 'sha256:d62ba0f80655fa91'
translatedAt: '2026-12-06T01:15:12.183677+00:00'
---

> **30-Second Overview:** In April 2024, Microsoft stated that Taiwan's January 2024 presidential election was the first time it had seen a nation-state actor attempt to influence a foreign election using AI content[^1]. While forensic procedures and fact-checking organizations in Taiwan can verify the authenticity of voices and faces, it is often difficult to determine if there is a real person behind an account in a comment section or a celebrity's face in an advertisement, and who exactly is operating them. During the 2024 election, there was a large volume of virtual streamers, fake accounts, and AI videos. Google recorded that these operations had almost no human interaction, and both the Australian think tank ASPI and the Taiwan FactCheck Center assessed that their impact was limited. Taiwan's response includes deepfake provisions during election periods, aggravated fraud penalties in the Criminal Code, and a reporting network managed by the Ministry of Digital Affairs.

In mid-August 2023, several media outlets received an email with the subject line "Ko P reveals inside story of Vice President Lai's visit to the US," which included a 58-second audio clip.[^2] The voice sounded very much like Ko Wen-je, then-chairman of the Taiwan People's Party, but the sentences were disorganized, incomplete, and lacked logic.

The Taiwan People's Party clarified the situation immediately. On August 25, the Investigation Bureau of the Ministry of Justice issued a public statement explaining that after forensic analysis using deepfake detection software, it was determined there was an extremely high possibility that the recording was a deepfake (a technology used to synthesize or replace someone's voice and face with AI; in Chinese, abbreviated as _shenwei_) and that an investigation was underway.[^2] The Taiwan FactCheck Center (TFC, an organization specializing in fact-checking information on public issues) called it the first instance of AI-generated fake audio appearing before an election in Taiwan.[^2] Ko Wen-je told the _Taipei Times_ that AI's ability to mimic human voices and appearances makes the situation worse.[^3]

TFC's observations in January 2024 explained why politicians' voices are easily exploited for fakes: "Because the voices of political figures are easy to obtain, it is extremely easy for rumor-mongers to use them for model training."[^4]

While the Investigation Bureau's forensic determination concluded the recording was highly likely a deepfake, their public statement stopped at the forensic results. Over the following three years, cases accumulated in Taiwan have shown that AI makes the production of fake videos and fake accounts cheaper and more voluminous. Several reports studied operations during the 2024 election, finding that these actions had very little human interaction. A harder question to answer is: who exactly is speaking? Whether there is a real person behind an account in a comment section or a celebrity's face in an advertisement is often difficult to determine from the content itself.

## Eight Days Before Voting, 94 Accounts Had Only Profile Pictures

On January 5, 2024, TFC recorded a wave of AI videos prior to the election in its "Rumor Trend" column: using anonymous whistleblowing methods, videos were posted on Facebook, YouTube, Douyin, and TikTok, then reposted by a large number of fake accounts. [^4] One video claimed that a certain politician had a mistress; TFC examined the 101 Facebook accounts spreading it, finding that for 98 of them, their first piece of public content appeared between September 16 and December 1, 2022, and 94 of those had no public content other than a profile picture. [^4] Based on this, TFC inferred that this batch of accounts had been established as early as late 2022. Another video, titled "Netizens of the Spring Breeze Files," was uploaded by eight YouTube channels on December 25, three of which were created on the very day they uploaded the content. [^4]

An account with no posts appears to be a stranger in the comments section. From the account itself, it is impossible to tell who is behind it. TFC's conclusion regarding this wave was: "Based on current monitoring, these fake videos have little influence." [^4]

## 《蔡英文秘史》 and Virtual Anchors Reading Fake Documents

Before the vote on January 13, 2024, a document titled 《蔡英文秘史》 (The Secret History of Tsai Ing-wen), attributed to a "Taiwanese author" named Lin Le-shu, circulated online. Taiwan Democracy Lab (Doublethink Lab, or DTL, a Taiwan-based non-profit research organization) pointed out that the author used a pseudonym and that the filenames of the illustrations within the document were in Simplified Chinese; by the time DTL wrote a report in June 2024, the document had been downloaded over 27,000 times. [^5] The _Taipei Times_ cited anonymous national security sources, stating this was a 300-page rumor document attacking then-President Tsai Ing-wen. [^6]

The same document was also turned into videos; DTL recorded that AI virtual anchors generated by the video editing software CapCut read various chapters of 《蔡英文秘史》 on YouTube and TikTok, with over 20 different versions. [^5] Google's Threat Analysis Group (TAG) observed an even larger scale. TAG refers to a network that coordinates content distribution as DRAGONBRIDGE, which belongs to the same lineage as what the Australian Strategic Policy Institute (ASPI) calls Spamouflage; ASPI describes Spamouflage as the CCP's largest network of disinformation social media accounts. [^7] A few days before the election, DRAGONBRIDGE used synthetic voices and virtual characters to post thousands of videos and comments on YouTube to promote this document, marking the largest generative AI operation TAG had observed at that time. [^8]

Regarding attribution (determining who launched an operation), different organizations provided different claims and evidence. Google based its findings on the DRAGONBRIDGE network it tracks. ASPI counted at least 490 videos mentioning the "Secret History" between January 4 and 10, and assessed that the operation might be related to Spamouflage. [^7] An anonymous national security source cited by the _Taipei Times_ stated that this wave of operations bore the characteristics of information operations from China's Ministry of State Security. [^6] Microsoft Threat Intelligence believes these types of operations originate from an actor it calls Storm-1376, which is Spamouflage. [^1] Microsoft also recorded that, at least since February 2023, Storm-1376 has used AI-generated television news anchors. On election day, a suspected AI-synthesized audio clip was leaked, in which Terry Gou—who had withdrawn from the race in November 2023—appeared to declare support for another candidate. Microsoft noted that he did not say this, and YouTube quickly removed the audio clip. [^1]

Another line of attack targeted then-Vice President Lai Ching-te. ASPI tracked forged paternity test reports, which were mentioned over 13,000 times on January 12 alone, the eve of the election. [^7] Research published by the Friedrich Naumann Foundation, written by Wang Hung-en (currently an Associate Professor at the University of Nevada, Las Vegas), noted another tactic: Lai Ching-te's original campaign video 《在路上》 (On the Road) had its lip movements and voice synthesized to create a version where he admitted to having an illegitimate child. Such videos also circulated on LINE and were reported by citizens to Cofacts, an open fact-checking platform established by the civic tech community. The same study noted that more than 20 new YouTube channels appeared before the election, using virtual anchors with AI voices to read articles from Chinese state media. [^9]

## State Media Rarely Involved; 70% of Accounts Created Only Two Months Ago

Six days after the vote, on January 19, 2024, DTL published a preliminary analysis. Regarding the two major issues—the "illegitimate child" rumor and 《秘史》 (Secret History)—DTL wrote that "the involvement of Chinese state media and Weibo _da V_ (verified accounts with large followings) was extremely low." Operations relied primarily on a massive number of fake accounts and generative AI, a method that increases the difficulty for researchers to track and attribute them. [^10]

```tw-stat
7,537 posts | On January 12 alone, posts related to "illegitimate child" on X | Posted by 1,638 accounts
73% | Proportion of these 1,638 accounts created in November 2023 | Approximately two months before the vote
94% | Proportion of these posts containing copy-pasted content | Based on post count
Source: Taiwan Democracy Lab (DTL) Preliminary Analysis 2024-01-19 [^10]
```

Comparing this election to the 2022 local elections, DTL pointed out that China relied mainly on large volumes of fake accounts and generative AI this time; involvement from state media was much lower, making it harder to distinguish between real and fake accounts. [^11] A full report released in June of the same year also noted that, compared to 2022, AI-generated and deepfake videos became widespread during this election period, including virtual anchors using AI-generated voiceovers to read scripts. [^5] In its conclusion, DTL predicted that future operations might include: "using generative AI to produce text, images, and video content with the same meaning but not identical wording, and randomly scheduling posting, commenting, or sharing times," making coordinated accounts even harder to identify. [^10]

> **📝 Curator's Note**
> The common perception is that the danger of AI disinformation lies in it being too realistic. In these analyses, what we see are many crude videos that few people actually watch. DTL's observation is that state media and Weibo _da V_ involvement was minimal, operations relied on massive numbers of accounts, and traces of foreign intervention have decreased. What has increased is the distance between the reader and the speaker: whether there is a real person behind a stranger's account in the comments section cannot be determined from the account itself.

## Cutting Out a Single "No"

In November 2023, a fake video cut out the word "no" (不) from a speech by then-Vice President Lai Ching-te, completely reversing the meaning of the sentence. A report by the Thomson Foundation (a UK-based media development organization), authored by Professor Hung Chen-ling of National Taiwan University's Graduate Institute of Journalism and others, documented this case and noted that the manipulated voice in the video may have originated from an AI voice model or other dubbing techniques. [^12] TFC refers to types of fabrication that do not require AI, such as editing and repurposing old footage, as "cheap fakes." In a research article published on the eve of the 2024 elections, TFC researchers determined that the most common form of audiovisual disinformation remains the cheap fake. [^13]

After his inauguration in May 2024, another allegedly leaked audio recording circulated, in which Lai Ching-te was heard complaining about his predecessor, Tsai Ing-wen. The Asia Fact Check Lab (AFCL) of Radio Free Asia (RFA) used two detection tools to test four segments covering this recording. The AI detection company Hive determined that more than 90% of three of the segments were AI-generated. At the time, Hsu Chih-chung from the Department of Statistics at National Cheng Kung University had a system that measured a score of 0.674; RFA's report described this result as "a relatively low similarity to Lai's voice," while simultaneously stating in the same article that the system measures AI similarity. Hsu Chih-chung cautioned that poor audio quality in uploaded files could also lower the score. AFCL's fact-checking conclusion was that there was a lack of evidence. The Presidential Office's stance cited analysis from the National Security Bureau (NSB), stating that the recording was fake. [^14]

With editing, repurposing old footage, and AI synthesis circulating simultaneously, the first step in fact-checking is to distinguish which type the video before you belongs to.

## A 48-Second Video and a Leaked Internal Document

In June 2025, OpenAI, the developer of ChatGPT, released a threat report identifying an operation suspected to originate from China, codenamed Sneer Review. Accounts involved in the operation used ChatGPT to generate dozens of Chinese-language comments criticizing 《逆統戰》 (_Reversed Front_), a video game and tabletop game set in Taiwan that imagines resistance against the Chinese Communist Party. The report mentioned that one user claimed in their prompt to work for a propaganda department in China, which OpenAI could not independently verify. [^15] When blocking this operation, OpenAI assessed that it was still in its early stages and stated that all interaction numbers should therefore be viewed with caution. [^15]

On September 17, 2025, the YouTube channel "AI Destiny Community" (AI命運共同體) posted a 48-second AI video forging a conversation between President Lai Ching-te and Vice President Hsiao Bi-khim. In the video, an AI version of Lai Ching-te claimed that the United States is no longer able to restrain China and might trade Taiwan away one day. This channel was only established at the end of July and had already accumulated over 12,000 subscribers and more than 50 videos. [^16] Attribution from CNA came from unnamed national security and cybersecurity experts; the cybersecurity expert noted that the channel used Simplified Chinese, with wording, context, and narratives identical to Chinese state media. [^16] PTS News invited Luo Tien-yi, an adjunct associate professor at National Taiwan University of Science and Technology (Taiwan Tech), to evaluate the video. [^17]

```tw-quote
Whether it is the forgery of voices or the forgery of faces, the level of realism is quite high.
Luo Tien-yi | Adjunct Associate Professor at Taiwan Tech, PTS News 2025-09-20 discussing this video
```

While voices and faces can be made to look very similar, finding out who is behind the channel requires other clues. In 2025, _The New York Times_ reported on leaked internal documents from the Chinese AI company GoLaxy; GoLaxy denied the _New York Times_ report. [^18] DTL published an analysis in March 2026, noting that the database of Taiwan-related information listed in the documents covered over 6.2 million news and social media items, as well as approximately 5,000 targeted social media accounts. [^19] The plan in the documents was to use Taiwanese Mandarin, _Tâi-gí_ (Taiwanese), and English to generate at least 100 "digital humans" (the term used in the documents to refer to AI-generated virtual personas). The documents also admitted a weakness: the GoLaxy team knew that maintaining accounts was the bottleneck of their operation. [^19] One person in the Taiwan AI industry told Japan's _Yomiuri Shimbun_: "As generative AI technology advances, it is becoming almost impossible to distinguish the authenticity of social media virtual personas." [^18] For DTL's overall analysis of the GoLaxy documents, see [2026 Nine-in-One Elections](/en/politics/2026-local-elections-taiwan/).

A report released by the National Security Bureau in January 2026 mentioned that Chinese military-industrial enterprises, such as China North Industries Group, are developing AI models "attempting to simultaneously execute public opinion data collection, automated audio-visual generation, and precision targeting of audiences." [^20] For the five types of operational methods summarized in the same report, see [Cognitive Warfare](/en/society/cognitive-warfare-against-taiwan/). From January to September 2026, the National Security Bureau recorded over 2.5 million pieces of controversial information, compared to approximately 1.69 million during the same period in 2025—an increase of about 48%. Methods included content farms (websites that produce large volumes of homogeneous articles), AI-generated videos, fake accounts, and coordinated spamming (multiple accounts posting massive amounts of comments under a single post). [^21][^22]

```tw-timeline
2023-08 | First pre-election AI fake audio in Taiwan | TFC claims; Investigation Bureau determines high possibility of deepfake
2023-11 | Fake video with the word "no" cut out | Edited footage with altered audio, recorded in Thomson report
2024-01 | 《秘史》 and virtual anchors | Google recorded thousands of videos and comments; DTL recorded over 20 reading versions
2024-04 | Microsoft's "first time" | Microsoft sees state-level actors using AI content to attempt to influence foreign elections for the first time
2025-06 | OpenAI blocks Sneer Review | Accounts suspected of originating from China, criticizing Taiwanese video games and tabletop games
2025-09 | 48-second AI conversation video | Attributed by anonymous national security and cybersecurity experts; channel established in late July
2026-03 | GoLaxy document analysis | DTL reads of Taiwan database and virtual persona plans; company denies
Sources: TFC, Thomson Foundation, Google, DTL, Microsoft, OpenAI, CNA [^2][^12][^8][^19][^1][^15][^16]
```

## High Volume, Low Interaction

Google's Threat Analysis Group (TAG) wrote that this largest wave of DRAGONBRIDGE activity had a limited reach, with almost no engagement from real users. TAG also noted that among the more than 57,000 YouTube channels suspended in 2023, 80% had zero subscribers. [^8] ASPI assessed that these videos and posts likely have only a very small impact on the integrity of election results. [^7] The examples mentioned by Microsoft stem from China-linked operations covering multiple issues in the United States and other regions, not limited to Taiwan. Microsoft's conclusion is that there is currently almost no evidence showing these operations have successfully changed public opinion. [^1] These measurements target several waves of activity during the 2024 election and the examples cited by Microsoft; longer-term and broader impacts are outside the scope of these measurements.

Other studies have observed more than this. Research by Wang Hung-en pointed out that while AI disinformation has no obvious impact on Taiwan's overall public opinion, supporters of Lai Ching-te's opponents developed more negative views of him after large quantities of manipulated campaign videos were circulated. [^9] DTL's full report compared polls with operations and found that the target audiences identified by Chinese operations tended to agree with the narratives and conspiracy theories amplified by those operations, while noting: "causality remains to be clarified by further research." [^5] A report by Hung Chen-ling et al. took a longer view: in the short term, disinformation does not affect public discussion and political decisions, but in the long term, it will affect discussions on national identity, cross-strait relations, and geopolitics. [^12] The post-election report from [Taiwan AI Labs](/en/technology/taiwan-ai-labs/) focused on text: text-based disinformation, leveraging the capabilities of generative algorithms, played a central role in this election. [^23]

[Shen Po-yang](/en/people/puma-shen/), who was then at National Taipei University and serving as the Chairman of DTL, warned during testimony to the U.S.-China Economic and Security Review Commission (USCC) in 2026 that a large volume of disinformation online does not necessarily mean the public is being influenced. [^24] A Reuters analysis from April 2026 (compiled by CNA) pointed out that it is currently unclear whether China's intensified information warfare is bringing about an impact, and public opinion regarding unification and independence has not shown significant changes since 2024. [^25]

> **📍 Further Reading**: To see AI incidents in other countries, see [AI Safety Incident Chronology: Major Events Since 2023 at a Glance (2026 Update)](https://penchan.co/ai/ai-safety-timeline/), with events arranged by date and each accompanied by a source, including a fake image of an explosion at the Pentagon that briefly impacted US stock markets.

## From Election Announcement to the Day Before Voting: Requesting Forensics, Platforms Must Process Within Two Days

In 2023, the Legislative Yuan added specific provisions to the _Election and Recall Act_ to handle deepfakes. [^2]

Article 104 of the _Public Officials Election and Recall Act_ penalizes election defamation involving the dissemination of false information with the intent to influence an election. Paragraph 2 stipulates that anyone who disseminates, broadcasts, or otherwise makes available for viewing deepfake audio or video of a candidate, a person subject to recall, or the lead proposer of a recall petition, shall be punished with imprisonment for up to seven years. [^26] Article 90, Paragraph 2 of the _Presidential and Vice Presidential Election and Recall Act_ contains an identical provision. [^27] The definition of deepfake is written in Article 51-3: "a technical form of expression that uses computer synthesis or other technological methods to create false words or actions of a person, such that others are misled into believing them to be true." According to the application procedures under this article, from the election announcement until the day before voting, candidates—as well as prospective candidates—may apply to police authorities for forensic identification. Once forensics have confirmed the deepfake, internet platforms must restrict browsing, remove, or take down the audio or video within two days of receiving the request, and retain the data for six months. [^26] For the 2026 nine-in-one elections, the application period ends on November 27, with voting taking place on November 28. [^28]

```tw-versus
Election Defamation: Deepfake provisions in the Election and Recall Act | Fraud: Criminal Code Article 339-4
The subjects of forgery are candidates, persons subject to recall, or the lead proposer of a recall petition | The subjects of forgery can be anyone's image or voice
Intent to influence an election by disseminating false information via deepfakes; punishable by up to 7 years imprisonment | Committing fraud using computer-synthesized images or voices of others; constitutes aggravated fraud, punishable by 1 to 7 years imprisonment
Source: National Law Database: Public Officials Election and Recall Act, Criminal Code [^26][^29]
```

In August 2026, CNA reported that these provisions do not cover other politicians and officials. In the same report, TFC suggested looking to Italy's experience, where political parties swear self-regulation to not create or disseminate political deepfakes. [^30] On October 29, TFC, along with fact-checking platforms MyGoPen and Cofacts, launched the "Reject AI Deepfake Forgery" Self-Regulation Covenant, calling on political parties, candidates, and campaign teams to sign a pledge. Signing is voluntary; the covenant is not a law with punitive measures. [^31] The Central Election Commission (CEC) established a special task force for deepfake audio and video prevention, while the Ministry of Digital Affairs, which oversees digital policy, set up the "Election AI Deepfake Message Reporting Network" to handle requests regarding deepfake messages during election periods; the 2026 elections have already concluded. [^32] Prior to the nine-in-one voting, the National Police Agency of the Ministry of the Interior announced on November 11: "Once confirmed as a deepfake, a request for processing can be submitted through the Ministry of Digital Affairs' 'Election AI Deepfake Message Reporting Network'." [^33] For information on the deepfake special task force established by the High Prosecutors Office and the Taipei District Prosecutors Office in 2026, see [2026 nine-in-one elections](/en/politics/2026-local-elections-taiwan/); for the division of labor between the CEC and other agencies, see [CEC system](/en/politics/central-election-commission/).

If deepfakes are used for fraud, Article 339-4, Paragraph 1, Item 4 of the _Criminal Code_ stipulates that anyone who commits the crime of fraud under Article 339 by using computer synthesis or other technological methods to create false images, voices, or electromagnetic records of another person shall be guilty of aggravated fraud, punishable by imprisonment for one to seven years. [^29]

## Celebrity Faces, Unknown Speakers

On July 8, 2024, the TFC fact-checked a video that used footage from the 2023 National Day speech to forge former President Tsai Ing-wen's voice and dialogue, using a lip-sync model to create a video of her sharing investment tips. [^34] In 2024, the Criminal Investigation Bureau (CIB) of the National Police Agency, Ministry of the Interior, categorized deepfake celebrity investment scams into three types: fake celebrity videos, fake celebrity calls, and fake celebrity advertisements. [^35] Victims see a familiar face, but there is no way to tell who is behind the advertisement.

```tw-stat
17,461 cases | Fake celebrity scam advertisements reported for removal by the CIB from January to September 2025 | CNA, 2025-11-10
7.8 million | Meta stated it removed scam advertisements targeting Taiwan from March 2024 to December 2025 | Meta statement, Economic Daily 2025-12-23
Sources: CNA, Economic Daily[^36][^37]
```

The first figure refers to fake celebrity advertisements reported for removal by the CIB, while the second is the number of scam advertisements removed by Meta's own statistics; the subjects being counted are different. Scam syndicates have taken footage of Hu Han-yen (Chairman of Qide Machinery), known as the "Crane King," during disaster relief efforts in Hualien and used AI to alter it into content promoting products. Hu Han-yen has urged the public to pay more attention to anti-fraud propaganda. [^36] Article 31 of the _Prevention of Harm from Fraudulent Crimes Act_ is already in effect, requiring online advertisements to disclose if they "use deepfake technology or AI-generated personal images"; see [I am OO person](/en/society/i-am-from/) for details. [^38] For cases regarding the AI fake doctor "Chen Chih-ming" and voice-cloning scams, see [Cognitive Warfare](/en/society/cognitive-warfare-against-taiwan/).

## Watch the Mouth Before You Forward

In January 2023, TFC compiled four checks that can be performed with the naked eye to spot flaws in videos: whether the background area is blurry, whether the face flickers or the contours look unnatural, whether the pupils are irregular, and whether the mouth shape and expressions match the audio. [^39] When Hsu Chih-chung was interviewed by TFC in February 2025, he added a method for watching the mouth: "But the closure of the lips when a real person speaks is distinct." He also explained the limitations of this method: "However, if the entire image is generated, it becomes much harder to judge." [^40]

```tw-quote
But the hardest part is when people don't recognize the individual; that should be the limit of the machine.
Hsu Chih-chung | Associate Professor, College of Smart Science and Green Energy, National Yang Ming Chiao Tung University, TFC 2025-02
```

Machines have their limits, so tools and humans must work in relay. Hsu Chih-chung's team placed 5th in the Robust Deepfake Detection Challenge at CVPR (Conference on Computer Vision and Pattern Recognition) in 2026, and in collaboration with TFC, developed a free platform called Co-Insight AI Eye, which is open to the public, journalists, and fact-checkers. [^41]

The 58-second audio clip from 2023 had already been forensically examined by the Investigation Bureau at the time. By 2026, the forensic process had expanded with Article 51-3, which handles deepfakes for the persons listed in the law during the period from the election announcement to the day before voting; there were also more fact-checking reports publicly released by TFC: On October 29, 2026, Radio Taiwan International reported that from 2023 to the third quarter of 2026, TFC had published 53 AI deepfake fact-checking reports related to politics and elections. [^42] Even harder to investigate are the people behind the accounts. According to a CNA report on December 2, 2026, during a post-election symposium at the Hoover Institution in the United States, Chang He-chun, an Assistant Professor of Quantitative Social Science at Dartmouth College, stated that "compared to U.S. midterm elections, Taiwan's nine-in-one elections saw more AI-generated content," and tracing the source is another matter entirely. [^43]

```tw-quote
But there is still difficulty in tracing whether a video truly originates from China.
Chang He-chun | Assistant Professor of Quantitative Social Science, Dartmouth College, CNA 2026-12-02
```

When encountering information with uncertain sources or questionable authenticity, TFC's advice is to "be sure to hold back and do not forward it to friends and family," but instead send the information to TFC's LINE bot so the fact-checking center can help verify it. [^2] If you see advertisements impersonating celebrities, you can report them for removal via the Ministry of Digital Affairs' other platform for handling scam ads, the "Internet Scam Query and Reporting Website." The Criminal Investigation Bureau's reminder is the "four nos": "Do not click, do not fill in information, do not remit money, and do not forward." [^36]

## Further Reading

- [Cognitive Warfare](/en/society/cognitive-warfare-against-taiwan): The overall context of China's cognitive warfare against Taiwan, including cases of AI fake doctors and voice-cloning scams.
- [Taiwan AI Labs](/en/technology/taiwan-ai-labs): A research institution that uses AI to track coordinated accounts; they published a post-election report on the 2024 elections.
- [Shen Po-yang](/en/people/puma-shen): A cognitive warfare researcher, current legislator, and founder of Taiwan Democracy Lab.
- [2026 Nine-in-One Elections](/en/politics/2026-local-elections-taiwan): Deepfake special projects by the Supreme Prosecutors Office and the Taipei District Prosecutors Office, as well as institutional testing during the election process.
- [CEC Systems](/en/politics/central-election-commission): The division of labor between the Central Election Commission (CEC) and other agencies in handling deepfake information.
- [I am an OO person](/en/society/i-am-from): Regulations regarding online advertising and AI fake accounts, including Article 31 of the _Prevention of Harm from Fraudulent Crimes Act_.

## References

[^1]: [Microsoft On the Issues: Same targets, new playbooks (2024-04-04)](https://blogs.microsoft.com/on-the-issues/2024/04/04/china-ai-influence-elections-mtac-cybersecurity/) — An East Asia threat report from Microsoft's threat intelligence team documenting Storm-1376's use of AI avatars, AI audio, and memes during the Taiwan election, noting it as the first time a nation-state actor was seen attempting to influence foreign elections with AI content. It mentions that there is almost no evidence of successfully changing public opinion, covering multiple examples in the US and other regions.

[^2]: [Taiwan FactCheck Center: Fact-checking pre-election AI fake audio (2023-10-17)](https://tfc-taiwan.org.tw/migration_article_105929_9781/) — A fact-check report by TFC documenting a 58-second audio file, the immediate clarification from the Taiwan People Party, the Investigation Bureau's August 25 explanation using deepfake detection software forensics, the amendment and passage of deepfake clauses in the Election and Recall Act in 2023, and advice to avoid spreading unverified information and instead use LINE bots for verification. The Investigation Bureau's public statement was limited to forensic results.

[^3]: [Taipei Times: Ko Wen-je audio file reported (2023-08-18)](https://www.taipeitimes.com/News/taiwan/archives/2023/08/18/2003804924) — A Taipei Times report covering the audio file and relaying Ko Wen-je's response to AI voice and appearance imitation. The report recorded the audio length as 36 seconds, whereas TFC and Thomson Foundation reports recorded it as 58 seconds.

[^4]: [Taiwan FactCheck Center Rumor Trend: AI-generated political exposé videos (2024-01-05)](https://tfc-taiwan.org.tw/?p=105111) — TFC's monitoring record eight days before voting, examining 101 Facebook accounts and 8 YouTube channels spreading the videos, noting that these fake videos had little influence.

[^5]: [Taiwan Democracy Lab 'Artificial Multiverse': 2024 Taiwan Election Foreign Information Operations and Influence Observation Report (2024-06-05)](https://medium.com/doublethinklab-tw/%E4%BA%BA%E9%80%A0%E5%A4%9A%E9%87%8D%E5%AE%87%E5%AE%99-2024-%E5%8F%B0%E7%81%A3%E5%A4%A7%E9%81%B8%E5%A2%83%E5%A4%96%E8%B3%87%E8%A8%8A%E6%93%8D%E4%BD%9C%E8%88%87%E5%BD%B1%E9%9F%BF%E8%A7%80%E5%AF%9F%E5%A0%B1%E5%91%8A-493423f9bba8) — A long-form post-election report by DTL documenting the authorship, Simplified Chinese filenames, download counts, and CapCut virtual avatar videos related to 'The Secret History of Tsai Ing-wen,' using polls to correlate audiences with amplified narratives while noting that causality remains to be clarified.

[^6]: [Taipei Times: Disinformation campaign targets Tsai (2024-01-11)](https://www.taipeitimes.com/News/front/archives/2024/01/11/2003811930) — A Taipei Times report citing anonymous national security officials, describing how a 300-page rumor document was turned into videos with AI voiceovers and virtual hosts, claiming it bore characteristics of information operations by China's Ministry of State Security. The attribution comes from anonymous officials rather than independent verification.

[^7]: [ASPI The Strategist: As Taiwan voted, Beijing spammed AI avatars, faked paternity tests and leaked fake documents (2024-01-18)](https://www.aspistrategist.org.au/as-taiwan-voted-beijing-spammed-ai-avatars-faked-paternity-tests-and-leaked-fake-documents/) — Observations by ASPI analyst Albert Zhang during the election period, counting at least 490 videos mentioning 'The Secret History,' noting that forged paternity test reports were mentioned over 13,000 times in a single day, and assessing that the overall impact on the integrity of the election results may have been very small.

[^8]: [Google Threat Analysis Group: Google disrupted DRAGONBRIDGE activity (2024-06-26)](https://blog.google/threat-analysis-group/google-disrupted-dragonbridge-activity-q1-2024/) — A quarterly disruption report from Google TAG, documenting DRAGONBRIDGE posting thousands of videos on YouTube using synthetic voices and virtual characters days before the election, noting the operation had limited reach and that 80% of channels disabled in 2023 had zero subscribers.

[^9]: [Friedrich Naumann Foundation Global Innovation Hub: AI-generated disinformation in the 2024 Taiwan presidential election (2025-07-08)](https://www.freiheit.org/taiwan/fnf-global-innovation-hub-released-ai-generated-disinformation-2024-taiwan-presidential) — A research summary by Wang Hung-en published by the foundation, documenting campaign videos modified with synthetic lip-syncing and voices, copies on LINE, and over 20 AI virtual avatar channels, pointing out that overall public opinion did not change significantly.

[^10]: [Taiwan Democracy Lab: Preliminary Analysis of the 2024 Taiwan Election Foreign Information Influence Observation Report (2024-01-19)](https://medium.com/doublethinklab-tw/2024-%E5%8F%B0%E7%81%A3%E9%81%B8%E8%88%89-%E5%A2%83%E5%A4%96%E8%B3%87%E8%A8%8A%E5%BD%B1%E9%9F%BF%E8%A7%80%E6%B8%AC%E5%A0%B1%E5%91%8A%E5%88%9D%E6%AD%A5%E5%88%86%E6%9E%90-fe7f819aeabd) — A preliminary post-election analysis by DTL, listing statistics for 7,537 posts and 1,638 accounts on the X platform as of January 12, explaining that participation from state media was extremely low, and describing potential next steps for operators using generative AI.

[^11]: [Taipei Times: Doublethink Lab report on election disinformation (2024-01-20)](https://www.taipeitimes.com/News/front/archives/2024/01/20/2003812353) — A Taipei Times summary of the DTL report: compared to the 2022 local elections, China used a large number of fake accounts and generative AI this time instead of state media, making it harder to distinguish between real and fake accounts.

[^12]: [Thomson Foundation: AI disinformation attacks on Taiwan (2024)](https://www.thomsonfoundation.org/media/268943/ai_disinformation_attacks_taiwan.pdf) — A report authored by Hung Chen-ling and others from National Taiwan University's Department of Journalism, documenting fake videos where the word 'not' was edited out, noting that altered voices may come from AI voice models or other dubbing techniques, and assessing that while there is no short-term impact on public discussion and political decisions, there is a long-term impact on national identity and cross-strait discussions.

[^13]: [TFC English: Research Article (2023-12-25, updated 2025-01-21)](https://en.tfc-taiwan.org.tw/en_tfc_286/) — An English research article by TFC researcher Wei-Ping Li, concluding from the Investigation Bureau's findings that the Ko Wen-je audio file was highly likely a deepfake, and noting that the most common type of audiovisual fake news remains cheap fabrication.

[^14]: [Radio Free Asia Asia Fact Check Lab: Lai audio check (2024-06-11)](https://www.rfa.org/english/news/afcl/afcl-lai-audio-06112024233916.html) — A fact-check by RFA's Fact Check Lab regarding leaked audio of Lai Ching-te, recording the results from Hive and Xu Zhizhong systems, audio quality caveats, and the Presidential Office's citation of National Security Bureau analysis. The report also notes that Xu Zhizhong's system measures AI similarity and describes 0.674 as a relatively low similarity to Lai's voice, though the original terminology was not entirely consistent.

[^15]: [OpenAI: Disrupting malicious uses of AI, Sneer Review (2025-06)](https://openai.com/index/disrupting-malicious-uses-of-ai-sneer-review/) — A threat report from OpenAI recording accounts suspected to originate from China using ChatGPT to generate dozens of Chinese comments criticizing "Reverse Unification," assessing that the operation is still in its early stages and interaction numbers should be viewed with caution.

[^16]: [CNA: AI-generated fake video of conversation between Lai Ching-te and Hsiao Bi-khim (2025-09-20)](https://www.cna.com.tw/news/aipl/202509200145.aspx) — CNA reports on a 48-second deepfake video posted by the "AI Destiny Community" channel, which was established in late July and has over 12,000 subscribers. The attribution comes from anonymous national security and cybersecurity sources and has not been independently verified.

[^17]: [PTS News: AI-generated fake conversation between Lai Ching-te and Hsiao Bi-khim (2025-09-20)](https://news.pts.org.tw/article/771474) — PTS News reports on the deepfake video and includes evaluations from Luo Tian-yi, an adjunct associate professor at NTUST, regarding the realism of the voice and facial forgery.

[^18]: [CNA: Compilation of Yomiuri Shimbun report on GoLaxy documents (2025-12-27)](https://www.cna.com.tw/news/aipl/202512270061.aspx) — A CNA compilation of a Yomiuri Shimbun report regarding leaked documents from China Science & Technology Tianji, stating that Tianji denies the New York Times report and quoting views from Taiwan's AI industry professionals on distinguishing virtual personas.

[^19]: [Doublethink Lab: The Rise of AI in PRC Influence Operations (2026-03-04)](https://medium.com/doublethinklab/the-rise-of-ai-in-prc-influence-operations-nine-takeaways-from-the-golaxy-documents-2d6617a753e5) — A nine-point analysis by DTL regarding the leaked GoLaxy documents, listing the scale of Taiwan databases, virtual persona projects, weekly Taiwan online public opinion reports, and the document's own admission that account cultivation is an operational bottleneck.

[^20]: [NOWnews: National Security Bureau report names Chinese enterprises developing AI models (2026-02-22)](https://www.nownews.com/news/6786985) — In February 2026, NOWnews paraphrased a National Security Bureau report (the report itself is from January 2026) pointing out that enterprises such as China North Industries Group are actively developing AI models, listing functions for collection, generation, and deployment. The original NSB report ([PDF](https://www.nsb.gov.tw/zh/assets/documents/%E6%96%B0%E8%81%9E%E7%A8%BF/023b202c-8bc9-4b19-a8eb-c0d0b5809f99.pdf)) on page 4 uses the phrasing "attempting to simultaneously execute public opinion data collection, automated audio-visual generation, and precision targeting of audiences."

[^21]: [Investing.com reposting Reuters: Taiwan security agency flags rise in Chinese disinformation (2026-10-21)](https://www.investing.com/news/world-news/taiwan-security-agency-flags-rise-in-chinese-disinformation-ahead-of-local-elections-4961506) — Reuters cites the National Security Bureau stating that relevant information increased by approximately 48% in the first nine months of 2026, totaling over 2.5 million instances, with methods including content farms, AI-generated videos, fake accounts, and coordinated comment spamming.

[^22]: [CNA: National Security Bureau statistics on controversial information from January to September 2026 (2026-10-20)](https://www.cna.com.tw/news/aipl/202610200201.aspx) — CNA reports on NSB statistics, providing a comparison of the number of controversial messages from January to September 2026 against the same period last year (approximately 1.69 million), noting this is a comparison over an identical duration rather than a continuation of full-year 2025 figures.

[^23]: [Taiwan AI Labs: 2024 Taiwan Presidential Election Information Manipulation AI Observation Report (2024-01-31)](https://ailabs.tw/uncategorized/2024-taiwan-presidential-election-information-manipulation-ai-observation-report/) — A summary of a post-election report by Taiwan AI Labs, noting that text misinformation driven by generative algorithms played a core role in this election.

[^24]: [US-China Economic and Security Review Commission: Written testimony of Puma Shen (2023-03-23)](https://www.uscc.gov/sites/default/files/2023-03/Puma_Shen_Testimony.pdf) — Written testimony by Puma Shen at a USCC congressional hearing, warning that large volumes of online misinformation do not necessarily equate to public influence, and proposing the 3I framework and the division of labor among Taiwan's civil organizations.

[^25]: [CNA: Reuters analysis on CCP using local Taiwanese voices to launch information warfare (2026-04-17)](https://www.cna.com.tw/news/aipl/202604170313.aspx) — A CNA compilation of a Reuters report, detailing IORG and Reuters' analysis of Douyin accounts, noting it is currently unclear whether China's intensified information warfare has brought significant impact, as public opinion regarding unification/independence has not shown obvious changes since 2024.

[^26]: [National Law Database: Public Officials Election and Recall Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020010) — Article 104, Paragraph 2 provides aggravated penalties for deepfake election defamation; Article 51-3 defines deepfakes and stipulates police forensics, platform removal within 2 days, and data retention for 6 months (amendment date 2026-07-01).

[^27]: [National Law Database: President and Vice President Election and Recall Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020053) — Article 90, Paragraph 2 provides aggravated penalties for deepfake election defamation; Article 47-3 separately outlines forensic application and processing procedures (amendment date 2026-08-19).

[^28]: [Central Election Commission: Announcement of Voting Day for Local Public Officials Election](https://web.cec.gov.tw/central/article/61722) — The CEC announcement states that the 2026 local public officials election "is scheduled to be held on November 28, 2026 (Saturday)." Combined with the application deadline of the day before voting under Article 51-3 of the Election and Recall Act, the application deadline would be November 27.

[^29]: [National Law Database: Criminal Code of the Republic of China](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=C0000001) — Article 339-4, Paragraph 1, Item 4: Committing fraud by using computer synthesis or other technological methods to create false images, sounds, or electromagnetic records of others constitutes aggravated fraud, punishable by imprisonment for 1 to 7 years.

[^30]: [CNA: TFC Suggests Political Parties Swear Not to Create Political Deepfakes (2026-08-06)](https://www.cna.com.tw/news/aipl/202608060210.aspx) — CNA reports that the current scope of deepfake provisions does not include other political figures and officials; TFC suggests following Italy's example, where political parties swear self-regulation not to create or distribute political deepfakes.

[^31]: [Taiwan FactCheck Center: 'Reject AI Deepfake Forgery' Self-Regulation Covenant (2026-10-29)](https://tfc-taiwan.org.tw/election2026/reports/tfc-mygopen-cofacts-ai-deepfake-pledge) — The self-regulation covenant page initiated by TFC, MyGoPen, and Cofacts calls on political parties, candidates, and campaign teams to commit to the 'Two Nos and Two Yeses' principles, stating that the covenant is not a law with punitive measures.

[^32]: [Central Election Commission: 2026 Election Zone PDF](https://info.cec.gov.tw/vote2026/static/file/f5c96ab66227471eaafd91c895cdb944.pdf) — CEC election zone document; page 12 explains the handling process for deepfake information, and pages 13 to 14 state that the CEC has established a Deepfake Audio-Visual Prevention Task Force, while the Ministry of Digital Affairs has built the 'Election AI Deepfake Information Reporting Network.' The document does not indicate a date.

[^33]: [National Police Agency, Ministry of the Interior: Announcement on Handling Deepfake Information During Election Periods (2026-11-11)](https://www.npa.gov.tw/ch/app/news/view?id=2139&module=news&serno=fb675956-bf2e-424a-8955-af9657c1b0b0) — The National Police Agency announcement states that once confirmed as deepfakes, handling requests can be submitted through the Ministry of Digital Affairs' 'Election AI Deepfake Information Reporting Network'.

[^34]: [Taiwan FactCheck Center: Fact-Checking Fake Tsai Ing-wen Investment Sharing Video (2024-07-08)](https://tfc-taiwan.org.tw/fact-check-reports/migration-10776/) — TFC Fact-Check Report No. 3105 points out that the video used footage from the 2023 National Day speech to forge Tsai Ing-wen's voice and dialogue, using a lip-sync model.

[^35]: [CNA: Criminal Investigation Bureau Summarizes Three Methods of Celebrity Deepfake Investment Scams (2024-07-13)](https://www.cna.com.tw/news/asoc/202407130157.aspx) — CNA reports the Criminal Investigation Bureau's explanation that celebrity deepfake investment scams include three types: fake celebrity videos, fake celebrity calls, and fake celebrity advertisements.

[^36]: [CNA: Criminal Investigation Bureau Reports Takedown of Fake Celebrity Scam Advertisements (2025-11-10)](https://www.cna.com.tw/news/asoc/202511100080.aspx) — CNA reports that the Criminal Investigation Bureau statistics show 17,461 fake celebrity scam advertisements were reported for takedown from January to September 2025; Hu Han-yen's disaster relief video was misappropriated by AI, and the bureau reiterated the 'Four Nos' principles and reporting channels.

[^37]: [Economic Daily: Meta Claims to Have Removed 7.8 Million Scam Ads Targeting Taiwan (2025-12-23)](https://udn.com/news/story/7240/9221970) — Economic Daily reports Meta's claim: between March 2024 and December 2025, 7.8 million scam advertisements were removed in Taiwan using celebrity facial recognition technology, according to Meta's own statement.

[^38]: [National Law Database: Prevention of Harm from Fraudulent Crimes Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0080226) — Article 31, Paragraph 1, Item 4 lists the use of deepfake technology or AI-generated personal images in advertisements as a required disclosure item. Article 58 stipulates that except for a few articles such as 19, 20, 22, and 24 which have implementation dates set by the Executive Yuan, the act takes effect on the date of promulgation; Article 31 is not among the exceptions (Amendment Date: 2026-01-21).

[^39]: [Taiwan FactCheck Center Media Literacy Project: Catching Video Flaws with the Naked Eye (2023-01-13)](https://education.tfc-taiwan.org.tw/node/8681) — TFC summarizes four expert eye-check points: background blurring, facial flickering and outlines, pupils, and whether mouth shapes/expressions match the sound.

[^40]: [Taiwan FactCheck Center: Deepfake Technology Runs Faster Than Detection (2025-02-19)](https://tfc-taiwan.org.tw/deepfake-tech-outpaces-detection/) — A summary of a TFC podcast interview where Hsu Chih-chung discusses key points for checking mouth closure and the limits of machine detection; the page notes he is an Associate Professor at the College of Smart Science and Green Energy, National Yang Ming Chiao Tung University.

[^41]: [CNA Postwrite: NYCU Team Wins 5th Place in CVPR 2026 Deepfake Detection Challenge (2026-06-02)](https://www.cna.com.tw/postwrite/eng/435195) — The press release states that Hsu Chih-chung's team ranked 5th in the Robust Deepfake Detection Challenge and provides a free platform, Co-Insight AI Eye, for public, journalist, and fact-checker use, in collaboration with TFC.

[^42]: [Radio Taiwan International: 2026 Election Zone Report (2026-10-29)](https://election2026.rti.org.tw/news/240628.html) — Radio Taiwan International reports that from 2023 to the third quarter of 2026, TFC has published 53 AI deepfake fact-check reports related to politics and elections.

[^43]: [CNA: US Scholar Discusses AI-Generated Content in Taiwan's Local Elections (2026-12-02)](https://www.cna.com.tw/news/aipl/202612020036.aspx) — CNA reports on a post-election symposium at the Hoover Institution in the US, where Chang He-chun noted that more AI-generated content appeared in Taiwan's local elections, and tracing whether videos originate from China remains difficult.
