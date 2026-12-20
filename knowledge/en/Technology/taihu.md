---
title: "Tai-Gu: Finding Historical Materials First, Then Answering Taiwan's Humanities Questions"
description: 'On December 9, 2026, a cross-university team from National Taiwan University unveiled the Tai-Gu system. Led by Su-Ling Yeh and bringing together researchers from NTU, Central University, and National Taiwan Normal University, the project was developed over approximately three years. It connects sixteen licensed humanities databases to use Retrieval-Augmented Generation (RAG) to first locate original documents, then organize them into answers complete with sources and sentence-by-sentence verification, ensuring every answer traces back to historical records. The team also plans to collaborate with the National Taiwan Museum of History to integrate knowledge generation technology into the National Digital Memory Bank, with plans to hand over operations to the NTU Centennial Hall in 2028.'
date: 2026-12-10
category: 'Technology'
tags:
  [
    'Artificial Intelligence',
    'Digital Humanities',
    'Historical Research',
    'Retrieval-Augmented Generation',
    'Taiwan Humanities',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-10
lastHumanReview: false
readingTime: 6
curation: 'incubating'
curationReason: 'unverified'
rationale:
  why_this_hook: '從「先找史料，再回答」切入，因為臺鵠的差異在可追溯的檢索流程，而不只是使用了生成式 AI。'
  whats_excluded: '不把臺鵠寫成台灣史百科全書，也不把它與通用聊天機器人做性能排名；前者超出單篇篇幅，後者缺乏同條件評測資料。'
  where_it_hedges: '涉及未來功能、資料庫擴充與 2028 年營運時使用「規劃」「預計」；涉及回答正確性時區分來源標示、查核功能與人文判讀。'
  whos_pushing_back: '研究者可能質疑對話介面會掩蓋史料脈絡，AI 使用者可能把引用誤認成正確保證。文章以原始資料回看、逐句查核、授權邊界與語意歧義回應這兩種疑慮。'
translatedFrom: 'Technology/TAIHU.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:75c84e95bb4ba2b1'
sourceBodyHash: 'sha256:080d3b2b10ae6772'
translatedAt: '2026-12-18T14:38:38.225432+00:00'
---

> **30-Second Overview:** TAIHU is a Taiwan humanities knowledge discovery system developed by a cross-university team from National Taiwan University (NTU). It connects historical records scattered across various archival institutions to a conversational interface, allowing users to ask questions in natural language and receiving answers organized via Retrieval-Augmented Generation (RAG) technology. Every paragraph of the response is labeled with its source, enabling users to verify whether specific sentences are supported by documentation. [^1] [^2]

## One Question, Sixteen Databases to Explore

On December 9, 2026, National Taiwan University released the TAIHU system. The project is led by Yeh Su-ling (葉素玲), a professor in the Department of Psychology and Dean of the College of Science at NTU, bringing together researchers in humanities, artificial intelligence, and psychology from NTU, National Central University (NCU), and National Taipei University of Education (NTUE). [^8] [^10]

The English name for "臺鵠" is TAIwan HUmanities Conversational AI Knowledge Discovery System. The Chinese name borrows the character _hu_ (鵠) from _honghu_ (鴻鵠, meaning a great swan or a person of high ambition), corresponding to the team's reference to the idiom "How could a swallow or a sparrow know the ambitions of a great swan?" (燕雀安知鴻鵠之志). It also clearly describes the system's mission: starting from everyday questions to pursue the distant reaches of Taiwan's humanities knowledge. [^1] [^4]

While general search engines lead users to pages of results, TAIHU aims to solve a different difficulty: Taiwan's historical data is scattered across various institutions, each with different formats, retrieval interfaces, and barriers to entry. Users can ask about place names, figures, or events within a single conversational interface and then return to the original data to view the context. [^1] [^5]

> 📝 **Curator's Note:** The most interesting aspect of TAIHU is how it pulls AI—which usually aims to "answer like a human"—back toward the humanities research habit of asking "where is the evidence?"

Currently released collaborative data includes the _Taiwan Provincial Assembly Gazette_, _Ming-Qing Taiwan Administrative Archives_, _Hanwen Taiwan Daily News_ (漢文臺灣日日新報), _Zeelandia Diaries_, the _National Cultural Memory Bank_, and the _Place Name Information Service Network_. Official dataset pages also list materials such as Taiwan local gazetteers, Datong-Xindian archives, the _Encyclopedia of Taiwan Governor-General's Office Archives_, rubbings of ancient Taiwanese steles, and the _Dictionary of Taiwan Folklore and Cultural Relics_. [^6]

According to reporting by the _Taipei Times_, the team stated that the system integrates 16 licensed databases, some of which are not easily found through general web searches. The data spans the Dutch colonial period, the Zheng period, the Qing dynasty period, the Japanese colonial period, and post-war society. [^4]

## "Retrieve First, Answer Second" is its Core

TAIHU employs Retrieval-Augmented Generation (RAG). After a user submits a question, the system first finds relevant text from designated humanities data, then passes these retrieval results to a language model to organize into an answer. This sequence differs from models that rely solely on internal memory to generate answers. [^1] [^2]

Answers are labeled with sources next to each paragraph. Users can preview original data, view full texts, or request the system to perform further verification. The verification function marks whether content is supported by documentation sentence-by-sentence and expands the corresponding sources and reasoning processes. [^1]

Users can specify which dataset they wish to query; if none is specified, the system automatically selects relevant sources from 17 datasets. While media reports mention 16 licensed databases, the system's introduction page mentions 17—the two numbers stem from different pages. Official descriptions note that the system can also incorporate web searches, but the scope is limited to filtered academic, government, news, and Taiwan history websites. [^1]

Once an answer is completed, TAIHU can organize the content into a mind map to help users visualize relationships between people, events, and locations. The system also suggests follow-up questions, turning a single query into an entry point for the next research question. [^1] [^2]

Users must still return to the historical records for reading. TAIHU shortens the time spent on the first round of data searching, allowing users to form a thematic outline before returning to original documents for close reading. Publications from the National Science and Technology Council (NSTC) also position TAIHU as an auxiliary tool for the early stages of research: researchers can grasp the context first, then return to individual databases for detailed reading. [^2]

## Three Years of Development: Turning Professional Retrieval into Everyday Inquiry

_United Daily News_ reported that TAIHU underwent approximately three years of development. The team moved from organizing humanities databases and designing retrieval to connecting language models and conducting user experience research, gradually transforming the data-seeking processes familiar to researchers into a conversational interface usable by the general public. [^10]

The questions demonstrated at the launch event were very practical: "Where did my hometown's name come from?" or "When did Taiwanese people first start celebrating Christmas?" Such questions do not require users to know database names beforehand or guess file classifications. The system understands the question first, then searches for relevant historical records within the licensed data. [^10]

This transformation changes the entry point without changing the status of the historical records. _Central News Agency_ reported that TAIHU uses retrieved original data as the basis for its answers and employs sentence-by-sentence source labeling and verification mechanisms, allowing users to distinguish between "the system's synthesized explanation" and "what the literature actually says." [^8]

Both _Radio Taiwan International_ (RTI) and _United Daily News_ described the system as "askable and searchable": the first half lowers the retrieval threshold, while the second half preserves the traceability required for humanities research. [^10] [^11]

## Why Build an AI for Taiwan Humanities?

In an interview with Radio Taiwan International, Yeh Su-ling pointed out that general AI often provides generic answers, but understanding Taiwan's history and culture requires local context. She believes that language does not just transmit information; it carries deep cultural values. [^11]

This judgment also explains why TAIHU does not treat "more data" as its sole goal. Historical records vary in era, regime, language, and purpose of compilation. The same place name might have different spellings across different periods, and the same term might change its referent based on textual context. Putting these materials into a single search box still requires humanities researchers and AI engineers to work together to handle ambiguities. [^2] [^11]

Both _Central News Agency_ and _Liberty Times_ describe TAIHU as an R&D outcome of an NSTC project. The cross-university collaboration involves NTU, NCU, and NTUE, with members spanning psychology, electrical engineering and informatics, humanities, history, and digital humanities. [^8] [^9]

The datasets officially listed by TAIHU link to institutions such as the National Taiwan Museum, the National Archives of Taiwan, the NTU Digital Humanities Research Center, the Tainan City Cultural Heritage Administration, the Department of Land Administration under the Ministry of the Interior, and the NTU Library. These institutions hold different types of archives, periodicals, place names, or cultural memories; only then can the system handle cross-collection questions within a single conversation. [^6]

## The Value of Humanities Data Begins After Citation

TAIHU won the Future Technology Award at the 2025 Taiwan Innovation Technology Expo and was publicly demonstrated for the first time in October of that year. NSTC publications noted that the selection criteria looked not only at technological innovation but also at the application potential and cultural impact of the results. [^2] [^3]

The demonstration questions at the expo were also part of everyday cultural use. Users could ask about the origins of place names or life during the Japanese colonial period, search for historical settings for novels, or find materials with Taiwanese imagery for songs. If answers are accompanied by original texts, creators can check the material context when seeking inspiration. [^2]

Educational settings rely on this same sequence. Teachers can have students use TAIHU to look up changes in place names before returning to original data to read full documents. Students simultaneously practice asking questions, reading historical records, and judging whether a piece of generated content is supported by evidence. [^2]

> 📝 **The Real Threshold:** AI organizes historical records into easy-to-access sentences, but it cannot complete the interpretation of those records for the user. Citation allows answers to be questioned; it cannot omit the act of questioning itself.

## It Reduces Hallucination Risks, But Does Not Eliminate Research Responsibility

TAIHU's verification mechanism is a direct response to the problem of generative AI hallucinations. The team explained in NSTC publications that the system labels literature sources and necessary excerpts, and compares answers, standard answers, and relevant documents against evaluation benchmarks to check if citations are appropriate. [^2]

This design makes errors easier to detect, but "having a citation" does not automatically mean "the explanation is correct." The same word might point to different things in different eras, and the usage in historical texts may differ from today. Therefore, the team needs to continuously handle semantic judgment, lexical ambiguity, and historical linguistic variation. [^2]

A demonstration reported by _PTS News_ was "How did Taiwan's night markets form?" After the system generates an answer, the user can trigger "Verify Source" to see if the found literature is sufficient to support the answer. This process separates "finding material" from "judging whether the material supports a claim" into two steps. [^13]

In an interview with _Future City_ regarding Professor Tsai Tsung-han (蔡宗翰) of NCU's Department of Computer Science, TAIHU was discussed in the context of a "local Benchmark." He noted that Ming-Qing archives, the _Taiwan Provincial Assembly Gazette_, and the _Zeelandia Diaries_ can be used to test whether a model finds correct evidence, rather than just seeing if the answer is fluent. This is another angle through which the team turned humanities knowledge evaluation into a system function. [^12]

TAIHU is currently not training a new Large Language Model (LLM) from scratch. Official FAQs explain that the system primarily uses RAG, prompt engineering, data retrieval, and system design to strengthen the application of existing models in the field of Taiwan humanities. [^7]

NSTC publications further explain that collaborative data is incorporated after obtaining licenses; the usage is primarily for querying and content citation, not for retraining models. This arrangement handles two issues separately: how the model generates sentences, and whether archival data can be used legally and traceably. [^2]

Cross-linguistic capability is another problem not yet simply solved. The _Taipei Times_ reported that querying Chinese historical records with English questions, as well as translating answers into English, may involve challenges regarding the accuracy of terminology and historical context. This is another area where humanities data cannot rely solely on language translation. [^4]

Currently, TAIHU is also extending its use cases to mobile phones and public cultural services. _Central News Agency_, _Liberty Times_, and _RTI_ have all reported that in addition to the web version, the system provides a TAIHU LINE Assistant to allow users to query local history and culture. NTU also plans to collaborate with the National Taiwan Museum to integrate knowledge generation technology into the National Cultural Memory Bank website. [^8] [^9] [^11]

The team told the _Taipei Times_ that the system may add Taiwanese (Tâi-gí) voice output in the future, while multilingual capabilities will be considered based on demand. Cross-linguistic querying and translation still require handling historical terminology and cultural context. [^4]

NTU currently plans for the NTU Centennial Memorial Hall to take over operations during the university's centennial in 2028. The team also stated they will continue to expand the database and collaborate with more cultural institutions. This timeline pushes TAIHU from a one-off research demonstration toward a system requiring long-term maintenance of data licensing, retrieval quality, and public service. [^8] [^10]

The significance of TAIHU thus lies in a very concrete change: Taiwan's historical records can be asked about first, and then seen. The conversational interface brings more people closer to the archives, while paragraph-by-paragraph citation pushes readers back to the literature itself. The destination of an answer remains that piece of historical record.

## How One Question Becomes a Traceable Answer

The TAIHU workflow can be broken down into several continuous actions. A user first poses a question in everyday language; the system determines the time, person, place name, or event involved, and then finds relevant text from the available datasets. The language model does not receive a blank question, but rather literature fragments organized through retrieval. [^1] [^2]

Next, the model organizes these fragments into an easier-to-read answer. Source labels next to the answer let users know where each paragraph comes from. If a question involves multiple times or locations, the mind map can organize the relationships within the answer, but it remains a reading tool and cannot replace the context of the original data. [^1]

Finally, there is verification. Users can request the system to review the answer sentence-by-sentence to see if a specific claim can be found supported in the retrieved literature. This step is crucial because "retrieving a relevant piece of text" and "this text being sufficient to support a complete claim" are not the same thing. _PTS News_ also listed TAIHU's source verification function as a key feature. [^2] [^13]

This process gives users three places to stop and check: whether the question was clear, whether the materials found by the system are truly relevant, and whether the generated answer exceeds what the materials can support. For researchers, this is more useful than simply receiving a fluently written summary. For general readers, it provides a method for gradually learning how to read historical records. [^1] [^2]

## Sixteen Databases Representing Sixteen Contexts of Material

"Sixteen databases" does not mean sixteen web articles with identical content. The materials listed on the official dataset page include periodicals, gazettes, administrative archives, local gazetteers, stone rubbings, place name data, and folklore/cultural relic dictionaries. The formation time, compilation purpose, writing habits, and subjects of description vary across different datasets. [^6]

For example, administrative archives leave behind documents from the governance process; periodicals reflect the public narrative of a specific era; and local historical materials may preserve community memories and local names. When a user asks about a place name, the answer might simultaneously encounter official names, local nicknames, and variant characters from different eras. These differences cannot be solved simply by merging text; one must consider the era and source of the data. [^2] [^6]

The NSTC explained that TAIHU's collaborative data is incorporated after obtaining licenses. The system's task is to allow users to query and cite data, not to unconditionally move all archival content into a model. This arrangement also preserves the responsibility of archival institutions regarding how data is used. [^2]

Dataset selection is therefore part of the user experience. Users can specify a dataset to keep questions within the scope of a particular set of historical records, or they can let the system automatically select sources. When an answer involves multiple datasets, readers should pay special attention to the time and identity of different materials and not treat all texts as a single speaker. [^1] [^6]

## The Habit of Returning from Answers to Historical Records

TAIHU is suitable for several types of work in the early stages of research. The first is building thematic maps. When users are unfamiliar with a certain place name, person, or event, they can start with broader questions, use follow-up queries to organize keywords, and then return to the database to consult full texts. [^1] [^2]

The second is cross-era comparison. _United Daily News_ reported that researchers can use the system for cross-era literature comparison. This type of work requires first confirming the meaning of a term across different periods and then comparing whether descriptions have changed. Generative answers can help organize these differences, but they cannot directly decide for the reader what those differences represent. [^10]

The third is bringing humanities data into teaching and creation. Teachers can have students start with a local question, require them to pose a second question, and finally verify the answer against original literature. Creators can use TAIHU to find settings, place names, or era-specific materials, then check if the cited text truly fits their work's needs. The NSTC lists education and creation as application scenarios for TAIHU. [^2]

These uses share one principle: treat the answer as an index first, not as a final conclusion. The value of an index lies in leading readers to the material; the responsibility for the conclusion remains with the reader's interpretation of that material. This is why TAIHU places citations alongside its answers. [^1] [^2]

## A Local Benchmark Measures Evidence, Not Eloquence

In an interview with _Future City_ regarding Professor Tsai Tsung-han of NCU's Department of Computer Science, TAIHU was discussed in the context of a "local Benchmark." He noted that Ming-Qing archives, the _Taiwan Provincial Assembly Gazette_, and the _Zeelandia Diaries_ can be used to test whether a model finds correct evidence, rather than just seeing if the answer is fluent. [^12]

This direction addresses parts often overlooked in general language model evaluations. A model might be familiar with common Taiwanese place names but unable to handle variant characters in ancient texts; it might know the approximate era of an event but mix up institutions from different periods. Humanities knowledge evaluation requires placing questions, standard answers, and relevant literature together to see whether errors occur during retrieval, understanding, or generation. [^2] [^12]

_PTS News_ mentioned that Fu Li-cheng (傅立成) explained the system decomposes sources after generation to confirm whether the found literature is sufficient to support the result. This second layer of checking ensures evaluation looks beyond just "right or wrong" answers, allowing for follow-up questions on which material was cited and whether the citation truly corresponds to the claim. [^13]

For TAIHU, a Benchmark is not an external ranking table. It simultaneously influences how data is organized, how questions are designed, and how answers are verified. When questions come from Taiwan's historical records, evaluation forces the team to face practical issues like local names, historical languages, and cross-era contexts. [^2] [^12]

## The Context Carried by Language Cannot Be Replaced by Translation Alone

TAIHU processes multilingual and multi-era humanities materials. Historical records may use Classical Chinese, Japanese, or administrative terminology from different periods, while users may ask questions in modern Chinese or English. The system must first determine the meaning of words within the material before handling cross-linguistic retrieval and answering. This is different from word-for-word translation of a modern sentence into another language. [^4]

In a _PTS News_ report, Yeh Su-ling stated that language does not just transmit information; it also carries values and culture. This can be applied to TAIHU's actual work: different spellings of the same place name might hint at changes in administrative systems or social usage; translating a term might strip away its historical position in the original text. [^13]

The _Taipei Times_ reported that the team considers querying Chinese historical records with English questions and translating answers into English as ongoing challenges. The team has also discussed the possibility of customized voice output and Taiwanese (Tâi-gí) voice output. For these functions to be implemented, they must maintain a correspondence between original words, translated terms, and their sources, in addition to having voice models. [^4]

Therefore, TAIHU's multilingual direction is not just about adding interface languages. It is also about allowing users to see which language's materials were used for an answer and giving users the opportunity to return to the original text. For historical research, the original text is not a decoration for the answer, but a part of the interpretation. [^1] [^4]

## How General Readers Can Use TAIHU

Users can start with specific questions that are not too broad. For example, ask for the name of a place during a certain period, then follow up on which documents it appears in, and finally request verification of relevant sentences. This is easier than asking the system to summarize hundreds of years of history at once, as it makes the source and scope of the answer clearer. [^1] [^13]

After reading an answer, check three things: First, is the cited data from the same period as the question? Second, is the source original literature, organized data, or supplementary web searches provided by the system? Third, does the conclusion in the answer go a step further than the cited text? These three checks help readers distinguish between data, organization, and inference. [^1] [^2]

If an answer contains unfamiliar eras, people, or place names, turn them into the next question and check the original source. Mind maps and assistant suggestions are suitable for finding a new direction, while paragraph-by-paragraph citation is suitable for confirming whether the current paragraph holds up. The two serve different purposes. [^1]

The LINE Assistant lowers the barrier to entry. _PTS News_ noted that in addition to the web version, TAIHU provides a LINE Assistant so users can ask about local history and culture on their phones. This brings the system closer to everyday inquiry but also makes source labeling and verification more important, as mobile screens make it easier for people to only read summaries. [^13]

## From Research Project to Public Service: A Journey of Maintenance

For TAIHU to provide long-term service, the team needs to continuously handle data licensing, data updates, retrieval quality, and model versions. Adding a new database is not just about increasing the number of files; it also requires confirming formats, indexes, era markings, and citation positions. If the content of the data is revised, the presentation of existing answer citations must also be re-checked. [^2] [^6]

NTU plans to collaborate with the National Taiwan Museum to integrate knowledge generation technology into the National Cultural Memory Bank. The direction reported by _Central News Agency_ is to make existing open cultural materials easier to query and understand. To maintain credibility, this work must continue to link every piece of generated content back to its source material and clearly distinguish between original archives and system-organized data. [^8] [^10]

The team plans for the NTU Centennial Memorial Hall to take over operations in 2028. Whether the system can continue to operate then depends on whether data collaborations continue, whether verification mechanisms are maintained, and whether general users can understand the sources. This work is not as visible as a model demonstration, but it determines whether TAIHU can transform from a research outcome into a stable public entry point. [^8] [^11]

From this perspective, TAIHU's long-term challenge is not whether it can answer more questions, but whether every answer can preserve the path back to the historical records. Data will increase, models will update, and interfaces will change. If the sources remain visible, readers will still have the chance to check how the system arrived at that answer. [^1] [^2]

## Further Reading

- [Taiwan's AI Development and Future Strategies](/en/technology/artificial-intelligence-development-strategy) — Understand the direction of Taiwan's AI development through national policy and industrial structure.

- [National Cultural Memory Bank](/en/technology/national-cultural-memory-bank) — One of TAIHU's collaborative datasets and an important entry point for Taiwan's digital archives.

- [Generative AI and Taiwan's Information Warfare](/en/society/generative-ai-and-taiwan-information-warfare) — Further discussion on the information credibility and social risks of generative AI.

- [Official TAIHU System](https://taihu.ntu.edu.tw/) — Enter TAIHU to view system introductions and collaborative datasets.

## References

[^1]: [TAIHU Official: System Introduction](https://taihu.ntu.edu.tw/intro/oursystem) — Explains TAIHU's naming, conversational interface, database selection, source citation, fact-checking, mind maps, and follow-up question functions.

[^2]: [National Science and Technology Council: Asking for the "Taiwan Flavor": TAIHU System Wins 2025 Future Technology Award](https://www.nstc.gov.tw/nstc/attachments/b2419473-3cae-480d-afc6-2ae47d0f0912) — Introduces project origins, collaborative historical materials, RAG technology, evaluation methods, user research, and applications in education and creation.

[^3]: [National Taipei University of Education Institute of Taiwan History: TAIHU wins Future Technology Award at the 2025 Taiwan Innovation Technology Expo](https://www.taih.ntnu.edu.tw/index.php/2025/10/22/post-10-28-02/) — An award announcement from a research collaborator, recording the full project name, collaborating universities, and public schedule.

[^4]: [Taipei Times: NTU launches Taiwan-focused AI platform](https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208) — English media reporting on the launch, collaborative databases, sentence-by-sentence citation, cross-linguistic challenges, and future plans.

[^5]: [TAIHU Official: Getting to Know TAIHU](https://taihu.ntu.edu.tw/intro/) — Explains how Taiwan's humanities data is scattered across different units and the project goal of integrating primary data through a conversational system.

[^6]: [TAIHU Official: Collaborative Datasets](https://taihu.ntu.edu.tw/intro/data) — Lists collaborative datasets, archival institutions, data sources, and licensing information.

[^7]: [TAIHU Official: FAQ](https://taihu.ntu.edu.tw/intro/faqs) — Explains the difference between TAIHU and TAIDE, executing units, RAG mechanism, and the current design of not training foundational LLMs independently.

[^8]: [Central News Agency: NTU releases "TAIHU" system, making historical documents come alive with generative AI](https://www.cna.com.tw/news/ahel/202612090121.aspx) — Reports on the December 2026 launch event, project leader, RAG, source verification, LINE Assistant, National Cultural Memory Bank collaboration, and 2028 operational plans.

[^9]: [Liberty Times: NTU releases "TAIHU" system, making historical documents come alive with generative AI](https://news.ltn.com.tw/news/life/breakingnews/5667611) — Repost of Central News Agency report, cross-recording TAIHU's project origins, cross-university team, collaborative historical materials, Benchmark, and public usage methods.

[^10]: [United Daily News: Explore Taiwan's history just by chatting; NTU cross-university team develops "TAIHU" system](https://udn.com/news/story/6928/9929462) — Reports on three years of development, 16 licensed databases, educational and research applications, cross-era literature comparison, and National Cultural Memory Bank collaboration plans.

[^11]: [Radio Taiwan International: NTU cross-university team develops "TAIHU" system for more professional searching of Taiwan historical documents](https://www.rti.org.tw/news?uid=3&pid=1056449) — Interviews the project leader and co-leaders, supplementing local context, data collaboration, RAG, source verification, and the LINE Assistant.

[^12]: [Future City @天下: From users to rule-makers, Taiwan needs its own AI ruler](https://futurecity.cw.com.tw/article/3913) — Interview with Professor Tsai Tsung-han of NCU's Department of Computer Science, explaining the view of TAIHU establishing a local Benchmark using Taiwan humanities historical materials.

[^13]: [PTS News: NTU builds "TAIHU" knowledge discovery system to understand Taiwan humanities through everyday questions](https://news.pts.org.tw/article/839265) — Reports on 16 licensed primary databases, night market question examples, RAG, source labeling, source verification, mind maps, and the LINE Assistant.
