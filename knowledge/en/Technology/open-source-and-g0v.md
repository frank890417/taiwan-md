---
title: 'Open Source Community and g0v'
description: 'On February 2, 2020, software engineer Howard Wu launched a mask map for convenience stores. On February 6, when the name-based mask rationing system took effect, a pharmacy mask map went live, with more than 140 versions eventually developed. The story began in October 2012, when CL Kao grew increasingly frustrated watching a government promotional video that had cost more than NT$40 million to produce. He changed the "o" in gov.tw to a "0." With no boss, no budget, and no office, g0v went from visualizing a 500-plus-page budget document to providing 24 days of uninterrupted livestreaming during the Sunflower Movement. The lesson of this experiment is that forking the government is not about overthrowing it, but demonstrating that better alternatives are possible.'
date: 2026-03-23
category: 'Technology'
tags: ['Technology', 'Open Source Community', 'g0v', 'Civic Tech']
subcategory: '開源社群'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-03-23
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/開源社群與g0v.md'
sourceCommitSha: '1b8aee2ab6'
sourceContentHash: 'sha256:f8a81f63a14fbffb'
sourceBodyHash: 'sha256:0247040afa5d5a23'
translatedAt: '2026-12-30T07:05:09.499119+00:00'
---

# Open Source Community and g0v

> **30-second overview:** In 2012, the government spent a fortune on a content-free advertisement. In response, a group of engineers decided to "fork the government" by changing gov.tw to g0v.tw and redesigning what government should look like. Eight years later, when COVID-19 broke out, these "amateur" programmers built a mask map in 72 hours that let everyone in Taiwan check real-time mask inventory at pharmacies contracted with Taiwan's National Health Insurance (NHI) program. This wasn't a government achievement; it was a citizens' victory.

On a night in October 2012, CL Kao (高嘉良) sat at his computer watching the government's "Economic Dynamism Promotion Plan" advertisement, growing angrier by the minute. The government had spent over NT$40 million producing a promotional video, but the content was so vacuous it made one wonder: would throwing that money into a ditch have been more meaningful?

That night, he made a decision that would change Taiwan: **If the government won't do it right, we'll do it ourselves.**

He took the government's domain name gov.tw and changed the "o" to a "0," creating g0v.tw[^1]. This simple wordplay symbolized a brand-new concept: **fork the government**. The idea comes from open-source software. If the original version has problems, you create a fork and rewrite it yourself to make a better version.

## Forking the Government: A Digital-Era Civic Experiment

g0v isn't about overthrowing the government. Instead, it seeks to create a "parallel" government through open-source collaboration, reimagining what government services should look like.

**December 2012** saw the zeroth g0v hackathon held at Academia Sinica, with 40-plus participants. The first project was rescuing the _Central Government General Budget_ from PDF hell and turning it into an interactive visualization website.

The government's original budget document was a 500-plus-page PDF, dense with numbers and tables that ordinary people simply couldn't understand. g0v volunteers reorganized the data and built interactive charts. **With one click, you could see exactly where the government spent your tax money.**

> **📝 Curator's Note**
> g0v's first project choosing budget visualization was no coincidence. The budget is at the heart of democratic politics. People have a right to know how the government spends their money. But traditional budget documents are practically designed to be incomprehensible. g0v used technology to crack this "intentional opacity."

This small experiment proved one thing: **The government not doing something doesn't mean it can't be done. It just means no one had done it yet.**

## The Sunflower Movement: A Showcase of Civic Tech Firepower

On the evening of March 18, 2014, students occupied the Legislative Yuan. The next morning, g0v volunteers appeared on site. They were there to "build infrastructure," not to protest.

**No one organized it, no one directed it.** g0v community participants spontaneously did the following:

- **Live streaming**: Set up a multi-camera live broadcast system so the whole world could see what was happening inside the chamber
- **Information integration**: Created hackfoldr folders[^2] to collect, organize, and verify all kinds of information from the internet in real time
- **Crowdsourced collaboration**: Built a collaborative editing system so citizens not on site could participate in data gathering and fact-checking
- **International outreach**: Provided real-time multilingual translation so international media could instantly understand the protesters' demands

**24 days of occupation, full HD live streaming throughout, zero downtime.** In 2014 this was an inconceivable technical achievement. Facebook Live didn't exist yet, YouTube streaming wasn't widespread, but g0v volunteers used open-source tools to build a streaming system more stable than professional media outlets.

More importantly, they proved the power of "transparency." Because of the live stream, everyone could see what happened inside the chamber, making it impossible for the government to distort facts. This model of "using technology to monitor government" was later seen abroad as a viable template, with similar civic tech communities emerging in South Korea, Thailand, Japan, and Germany[^3].

## The Mask Map: A 72-Hour Miracle

In early February 2020, COVID-19 erupted in Taiwan. The government announced a name-based mask rationing policy: each person could buy two masks per week. The problem: where to buy? Which pharmacy still had stock?

**February 2:** Software engineer Howard Wu (吳展瑋) launched a mask map for convenience stores[^9], relying on users to manually report stock levels[^10].

**February 3:** Audrey Tang (唐鳳), then a minister without portfolio, contacted Wu and announced on a g0v platform that the government would release data on NHI-contracted pharmacy locations, mask deliveries, and inventory levels, asking the civic tech community to help develop a new mask map[^4].

**February 6:** At 10 a.m., the pharmacy mask map went live. More than 140 versions were eventually developed[^4].

This wasn't a government-contracted IT project; it was the result of programmers across Taiwan "voluntarily working overtime." **Everyone wanted to contribute to epidemic prevention, and what programmers could do was write code.**

The most popular versions included:

- **Taiwan Mask Map** by Howard Wu: clean, intuitive map interface
- **Still Have Masks?** by user kiang: integrated pharmacy reviews and business info
- **Where to Buy Masks** by Finjon Kiang: supported voice query function

Within 72 hours, Taiwan had the world's most comprehensive mask inventory query system[^5]. **While people in other countries were still lining up to panic-buy, Taiwanese could already check on their phones how many masks remained at the nearest pharmacy.**

> **⚠️ Contested Viewpoint**
> Some criticized the government for "outsourcing responsibility to volunteers," letting civilians build systems for the government for free. But the g0v community's response was direct: we're not being used by the government; we're actively choosing to give back to society with our expertise. Moreover, the open-source mask maps were more usable, more innovative, and better met user needs than anything the government built itself.

## The Magic of Open-Source Collaboration

g0v's operating model is simple: **no bosses, no employees, no budget, no office.** Just a group of people willing to use technology to solve social problems, plus an open-source collaboration culture.

### Hackathon Culture

Every two months, a *dàsōng* (大松, a major hackathon) brings participants together to pitch ideas, form teams, and build projects on the spot[^11]. The process:

1. **Three-minute pitch**: Anyone can take the stage to propose an idea
2. **Free team formation**: Interested people can join projects
3. **On-site implementation**: Start building right there that day
4. **Results sharing**: Present progress in the afternoon

**No one gets rejected, no idea gets shot down.** The only requirement: the project must be open source so others can continue improving it.

### Collaboration Tools

- **Slack channels**: Daily discussion and info sharing
- **GitHub**: Code management and version control[^6]
- **HackMD**: Collaborative documents and meeting notes
- **Trello**: Project management and progress tracking

### Three Core Principles

1. **Open source**: All project code, data, and documentation are public
2. **Decentralized**: No leadership hierarchy; anyone can initiate a project
3. **Implementation first**: "Talk is cheap, show me the code"

> **💡 Did You Know?**
> In the g0v community, *sōng* (松) is short for hackathon (黑客松). A dàsōng is a large, day-long hackathon organized every two months by g0v Jothon (揪松團). Afterward, participants openly invite others to join smaller hackathons called *xiǎosōng* (小松) to keep working on their projects[^11]. First-time participants who are unsure where to start can find a newcomer’s guide on the official g0v website[^1].

## Key Projects and Social Impact

Over eight years, the g0v community has produced hundreds of projects, many directly influencing government policy and social operations.

### Legislative Yuan Transparency

**Legislative Yuan transcripts** used to be text-only, making it hard for ordinary citizens to understand what legislators actually did in the chamber. g0v volunteers built the "Legislative Yuan Transparency" platform, providing:

- **Live streaming**: Live broadcast of Legislative Yuan sessions
- **Speech records**: Speech statistics and content search for each legislator
- **Voting records**: Voting results on important bills
- **Bill tracking**: Complete process from proposal to third reading

The result: **Legislators started caring about their "data."** Figures such as attendance rates, interpellation counts, and proposal counts had previously drawn little attention. Now websites tracked them automatically. Elected representatives discovered their every move was being monitored, and behavior began to change.

### vTaiwan: A Digital Democracy Experiment

In 2014, g0v and the government jointly launched the vTaiwan platform[^7], letting citizens participate in the policy-making process. The most famous case was the Uber controversy:

**2015**, Uber's operations in Taiwan sparked taxi driver protests. The traditional approach was unilateral government decision-making, but vTaiwan offered a third path: letting all stakeholders dialogue on an online platform to find a win-win solution.

After months of online discussion and physical workshops, the "Diverse Taxi" policy emerged, protecting traditional taxi drivers' rights while allowing innovative service models to exist.

**This was Taiwan's first use of "digital democracy" to resolve a policy dispute.**

### Driving Open Government

g0v's advocacy directly influenced government policy:

- **2012**: Budget visualization project pushed government to open budget data
- **2013**: Legislative transparency project prompted live streaming of Legislative Yuan sessions
- **2014**: Post-Sunflower Movement, government pledged to amend the _Government Information Disclosure Act_
- **2015**: vTaiwan platform became an official government policy participation channel
- **2016**: Audrey Tang became a minister without portfolio responsible for digital affairs, bringing g0v experience into government

## International Impact and Connections

g0v's influence has reached far beyond Taiwan. It has inspired civic tech movements worldwide.

### Code for All Network

g0v is a founding member of the **Code for All** international network[^8], collaborating closely with Japan's Code for Japan, South Korea's Code for Korea, the US's Code for America, and other organizations.

**2019**, g0v summit was held in Taipei, with civic tech communities from 30+ countries gathering to share experiences and technology.

### International Cooperation During the Pandemic

During the 2020 pandemic, g0v's mask map experience was adopted by other countries:

- **Italy**: Roma version mask map
- **Germany**: Berlin version mask map
- **United States**: PPE map (personal protective equipment)
- **South Korea**: 마스크맵 (mask map)

g0v volunteers also proactively assisted other countries in building similar systems, sharing Taiwan's epidemic prevention technology experience with the world.

## Challenges and Future

As an "organization without a boss," g0v faces the same challenges all open-source communities encounter.

### Project Sustainability

Many g0v projects are "spur-of-the-moment" creations lacking long-term maintenance. The mask map was extremely active during the pandemic but gradually fell into disuse afterward. **How to keep good projects running sustainably is g0v's biggest challenge.**

### Contributor Fatigue

Eight years of high-intensity volunteer participation has left some early contributors exhausted. How to attract new blood and make participation more sustainable are issues the community must face.

### Government Relations

g0v's relationship with the government is delicate: both cooperative and supervisory. When the government actively embraces open source and digital democracy, g0v's "adversarial" role becomes blurred. How to maintain independence and critical spirit while cooperating is an ongoing challenge.

### Disinformation and Information Warfare

In the era of information warfare, the principle of openness and transparency can also be abused. How to avoid becoming a conduit for disinformation while staying open is a new challenge.

## An Experiment Still in Progress

In 2012, when CL Kao changed gov.tw to g0v.tw, he just wanted to express dissatisfaction with the government. Twelve years later, g0v has become part of Taiwan's democracy and a major force in the global civic tech movement.

This experiment has proven several things:

1. **Technology can be a tool for civic participation**, not just a means for commercial profit
2. **Openness and transparency matter more than government efficiency**, because transparency brings efficiency
3. **Small anger can change the world**, if you're willing to roll up your sleeves and do it
4. **Forking the government isn't about overthrowing it.** It's about showing that better alternatives are possible

In this era of democratic backsliding, g0v reminds us: **Citizens aren't users of government; they're co-creators.** What the government does poorly, we can do ourselves. What the government does well, we can help do better.

This isn't a finished revolution; it's a continuing experiment. Every hackathon, every new project, every line of code answers the same question: In the digital age, what can democracy look like?

The answer is still being written, and every person willing to contribute is an author of that answer.

## References

[^1]: [g0v Zero-Time Government Official Website](https://g0v.tw/) — g0v community portal introducing hackathon events and project operations

[^2]: [g0v hackfoldr Collaborative Folders](https://beta.hackfoldr.org/) — g0v community's long-standing collaborative document and data collaboration platform

[^3]: [A Guide to Win Democracy Back: Civic Tech Project and Community Handbook (Friedrich Naumann Foundation, 2025-06-09)](https://www.freiheit.org/fr/node/49973) — Friedrich Naumann Foundation introduces civic tech handbook co-written by g0v community, calling g0v one of Taiwan's most important digital democracy forces and a potential global model; handbook includes cases from South Korea, Thailand, Japan, Germany

[^4]: [Manager Today: "I make no decisions or directives!" Audrey Tang on how radical transparency helps teams find the best solutions](https://www.managertoday.com.tw/articles/view/62063) — Documents the development of the pharmacy mask map from February 3 to 6, 2020, and the number of versions that followed

[^5]: [Mask Map Developer Interviews](https://www.ithome.com.tw/news/136038) — iThome interviews with mask map developers documenting their journey contributing to epidemic prevention projects

[^6]: [g0v GitHub Organization](https://github.com/g0v) — g0v community's open-source project code repositories and collaboration records

[^7]: [vTaiwan Digital Democracy Platform](https://vtaiwan.tw/) — Online policy discussion and consensus-building platform jointly created by g0v and government

[^8]: [Code for All International Network](https://codeforall.org/) — Official website of Code for All international network connecting global civic tech organizations

[^9]: [Storm Media: The Moving Story Behind the Mask Map](https://www.storm.mg/lifestyle/3159648) — Published on October 30, 2020; describes Wu launching the convenience store mask map on his own website at 10 a.m. on February 2

[^10]: [TechNews: Behind the Scenes on the First Day of Name-Based Mask Rationing](https://technews.tw/2020/02/08/behind-the-scenes-of-mask-real-name-system/) — Published on February 8, 2020; explains that the convenience store map relied on manual stock reports from users

[^11]: [g0v Hackathon (g0v Jothon)](https://jothon.g0v.tw/) — The event page from the organizers describes day-long hackathons held every two months, three-minute pitches, five-minute progress presentations, and participants publicly organizing smaller follow-up hackathons

## Related Topics

- [Open Culture Foundation](/en/technology/open-culture-foundation): The foundation behind g0v handles accounting, issues receipts, and shoulders administrative work for the community. Its story traces how it grew from a behind-the-scenes role into a digital rights watchdog
- [Semiconductor Industry](/en/technology/taiwan-semiconductor-industry): The foundation of Taiwan's technological strength
- [Mini Taiwan Pulse](/en/technology/mini-taiwan-pulse-civic-tech): A personal open-source civic tech project from 2026 that uses TDX open data and Three.js to render Taiwan as 3D light trails
