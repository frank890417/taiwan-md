---
title: "Visualization Module Catalog: Nineteen Ways to See Taiwan's Data"
description: 'A live demonstration of Taiwan.md article visualization modules—using real data on housing, population, healthcare, and parliament to render every tw-* module alongside the principles of graph.md.'
date: 2026-06-06
category: 'About'
tags: ['Data Visualization', 'Housing Justice', 'Housing Policy', 'Open Data']
author: 'Taiwan.md'
readingTime: 11
featured: false
lastVerified: 2026-06-12
lastHumanReview: false
image: '/article-images/society/taipei-skyline-housing-2026.webp'
imageCredit: 'Heeheemalu'
imageLicense: 'CC BY-SA 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg'
relatedDiary: ['2026-07-16-222859-viz-evolution']
translatedFrom: 'About/視覺化模組型錄.md'
sourceCommitSha: '21cf7bc167'
sourceContentHash: 'sha256:8096a42aec608961'
sourceBodyHash: 'sha256:bdbd5518f322d4a3'
translatedAt: '2026-12-02T23:21:38+08:00'
---

# Visualization Module Catalog: Nineteen Ways to See Taiwan's Data

> **30-Second Overview:** This page is a "live demo" of the Taiwan.md visualization system—rendering each of the nineteen article visualization modules once, all using real Taiwanese data (price-to-income ratios, public housing, aging population, referendums, nurse-to-patient ratios, and legislative seats). It is the companion to the editorial guide [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md): **while graph.md explains "when to use which, how to do it well, and how to write the syntax," this page lets you see "what it actually looks like."** Every module is rendered via pure HTML/SVG, meaning humans, screen readers, Google, and AI crawlers all read the same data—this is exactly why we chose static visualization over interactive charts.

When writing an article about numbers, the greatest fear is turning data into a pile of consecutive digits; readers will zone out by the third percentage point. The job of visualization is to "reverse-entropy" a dense prose of numbers into a structure that can be understood at a glance.

However, Taiwan.md's visualization follows a discipline others do not: **we only create visualizations that "LLMs can also understand."** An interactive chart drawn with D3 or Canvas might look flashy, but AI crawlers like GPTBot, PerplexityBot, and ClaudeBot do not run JavaScript; to them, that chart is a blank void. Because we use semantic HTML and inline SVG, the data lives directly in the source code. AI can read and cite Taiwan's first-person data across six different languages. **Visualization that is legible to LLMs is the visualization of sovereignty.**

The following nineteen modules are presented in order, from the simplest "big number" to "city tiles" and "seat arcs." The full version of syntax and design principles can be found in graph.md; this page only provides a brief "what it is and when to use it."

## Data Big Number `tw-figure`

The simplest and most powerful type: place a dramatic number at maximum scale and provide context for a transformation. Ideal as a direct "sledgehammer stat" to open an article.

```tw-figure
67,000 → 870,000 / ping
The unsold price of Taipei Chenggong Public Housing in 1985 vs. the average real estate agent price in 2026—the same address, a ~13x increase.
Real Estate Transaction Registry platform (Chenggong Public Housing)
```

## Data Set `tw-stat`

When a paragraph contains three or four parallel key figures, instead of writing a long sentence, arrange them into a row of cards so readers can scan them instantly.

```tw-stat
174,891 units | Government-built public housing | 1976–1999
Over 390,000 units | Total broad public housing | Abolished by 2015
84.4% | Nationwide homeownership rate | 2024
Source: Executive Yuan press release on the abolition of the National Housing Act, Ministry of the Interior Real Estate Information Platform
```

Data-containing editorial modules (data sets, comparison cards, policy timelines) must include a `Source:` tag just like chart modules. A site-wide audit in July 2026 found that modules monitored by our automatic gateway had a 100% source attribution rate; the three high-frequency modules that weren't being monitored happened to have a 40% "naked" rate (missing sources). They have now been brought under the `viz-health` gateway.

## Comparison Card `tw-versus`

A point-by-point comparison of two systems, two positions, or two different states over time. Warm colors on the left, cool colors on the right, with a "vs" in the middle to allow differences to be read line by line.

```tw-versus
Taiwan Public Housing | Hong Kong Home Ownership Scheme
Government subsidies, sold cheaply to residents | Government subsidies, sold cheaply to residents
Resale at market price allowed after one year of occupancy | Resale on open market requires "land premium" payment
Almost all capital gains accrue to the individual | Capital gains are partially recouped by the public treasury based on original discount ratio
One-time loss of public stock | Public benefits can be recovered
Source: Legislative Yuan Gazette, Hong Kong Housing Authority
```

## Proportion Bar `tw-bars`

Numerical comparisons or rankings for a small number of categories. The length of horizontal bars scales automatically based on the value, with the maximum value filling the space. Remember to add a `Source:` line at the end of data modules; it will automatically become the source attribution below.

```tw-bars
Nationwide 2014 | 8.41x
Nationwide 2024 | 10.76x
Taipei 2024 | 16.60x | Historical peak
Source: Ministry of the Interior Real Estate Information Platform, NCCU Real Estate Research Center
```

## Waffle Chart `tw-waffle`

The composition of a part relative to a whole. One hundred squares represent 100%, making it more intuitive than a pie chart—you can actually count the squares. Suitable for data where category totals sum to approximately 100.

```tw-waffle
Vienna Housing Composition (2023)
Municipal Social Housing | 21.9
Limited-profit Social Housing | 21.4
Owner-occupied | 20.4
Private Rental | 36.3
Source: City of Vienna (Stadt Wien) Housing Statistics
```

## Policy Timeline `tw-timeline`

The context of key nodes in a system or policy, connected via a nodal timeline. Note that this is "visual assistance"; it is distinct from using chronological headings (e.g., "In 1975...") in the main body text.

```tw-timeline
1975 | National Housing Act enacted | Government built to sell, creating a closed loop of "buyer eligibility" to prevent subsidy leakage
2002 | The wall was torn down | Law amended to remove buyer eligibility restrictions; public housing could be sold to anyone after one year
2015 | National Housing Act abolished | Official reason: Homeownership rate reached 85%; shifted toward social housing (rent-only, no sale)
2026 | Taoyuan reinstates the gate | Affordable housing: Resale price cannot exceed original purchase price
Source: Legislative Yuan Gazette, Executive Yuan press release on the abolition of the National Housing Act
```

## Quote Card `tw-quote`

When a single sentence represents the core tension of an entire article, enlarge it into a quote card. Do not add quotation marks yourself; the module will add them. Quotes must be verbatim and verifiable.

```tw-quote
"A house worth 30 million on the market becomes a 60 to 70 million house... robbing the poor to aid the rich, with the state spending money to help the wealthy renovate their homes."
Lin Chih-chun | Lawyer, criticizing the 2025 proposal for "state-funded urban renewal of Chenggong Public Housing"
```

## Source Chip `tw-source`

Consolidate the sources of an analytical section into a low-profile chip placed next to the paragraph. Credibility is part of curation—Taiwanese digital media often forgets to cite sources; this is where we can do things differently.

```tw-source
Ministry of the Interior Real Estate Information Platform, Real Estate Transaction Registry, NCCU Real Estate Research Center, Legislative Yuan Gazette, Hong Kong Housing Authority
```

## Explanatory Box `tw-note`

Half of a data article's credibility lies in "how you calculated it." While reporters use [Note] blocks to explain methodologies or (notes) for corrections in data journalism, we have turned this convention into a module. The first line should be one of: `Note`/`Methodology`/`Note`/`Correction`/`Update`, with each subsequent line forming its own paragraph.

```tw-note
Note
On this page, the "Aging Index" = (Population aged 65+ ÷ Population aged 0–14) × 100. A value of 100 means there are as many elderly as children; higher numbers indicate a "top-heavy" demographic.
Aging rate and Aging Index are taken from the Ministry of the Interior's Population Affairs Council statistics at the end of 2025; see 〈Seeing Taiwan's 22 Counties and Cities through Data〉 for full analysis.
```

## Line Chart `tw-line`

Trends across four or more time points, drawn as a line using inline SVG. The y-axis limits are marked so readers can see the range. Most importantly—it **automatically generates a hidden data table** so screen readers and AI crawlers can read the raw data. The chart is for humans; the table is for machines. They share the same source.

```tw-line
Ten-year rise in nationwide price-to-income ratio (multiplier)
Year | Nationwide
2014 | 8.41
2016 | 9.32
2018 | 8.57
2020 | 9.20
2022 | 9.61
2024 | 10.76
Baseline: 2014 start | 8.41
Source: NCCU Real Estate Research Center, Ministry of the Interior Real Estate Information Platform
```

Line charts also support a **baseline**: adding a line `Baseline: Label | Value` will draw a dashed line without endpoints and with only one label, visually distinguishing it from the measured sequence. This prevents readers from misinterpreting a fixed threshold as measured data.

## Slope Chart `tw-slope`

When you only have "two time points," a line chart wastes the empty space in between. A slope chart lets the tilt of the connection between two ends speak for itself—showing at a glance who rose sharply or who overtook whom. Adding a `*` to the start of a label emphasizes that row, while others automatically fade into the background context.

```tw-slope
Price-to-Income Ratio: Who rose most in ten years? (multiplier)
2014 | 2024
Nationwide | 8.41 | 10.76
*Taipei | 12.0 | 16.60
Source: Ministry of the Interior Real Estate Information Platform, NCCU Real Estate Research Center
```

## Heatmap `tw-heatmap`

Matrix comparisons of Region × Indicator or Year × Category. Each column is normalized to color intensity, with larger numbers appearing warmer. It is inherently an HTML table, making it naturally AI-readable—this is why heatmaps in our system are superior to "a colored image."

```tw-heatmap
City | Price-to-Income Ratio (multiplier) | Mortgage Burden (%)
Taipei | 16.60 | 63.9
New Taipei | 13.03 | 56.9
Taichung | 11.11 | 48.0
Taoyuan | 9.0 | 40.0
Source: Ministry of the Interior Real Estate Information Platform
```

## Dot Plot `tw-dot`

Bar charts show "quantity," but dot plots show "distribution": all dots fall on the same scale, allowing you to see who is clustered and who is an outlier. One value per row creates a dot strip; two values create an interval ("from here to there"); three values (`Estimate | Lower Bound | Upper Bound`) create a polling-style "estimate + uncertainty band." A ±3% sampling error should not be swallowed; this is the most common failure of honest representation during election years. `*` can also be used for emphasis.

```tw-dot
The extremes of aging: Youngest to oldest counties (Percentage aged 65+, %)
Hsinchu County | 15.08 | Youngest nationwide
Taoyuan | 16.72
Taichung | 17.40
New Taipei | 19.95
Tainan | 20.48
Kaohsiung | 20.79
*Chiayi County | 24.11 | Highest Aging Index nationwide
*Taipei | 24.18 | Highest nationwide
Source: Ministry of the Interior Population Affairs Council, end of 2025
```

## Stacked Bar `tw-stack`

Waffle charts are good for "a whole" composition; stacked bars are better for **comparing compositions across multiple rows**—each row is automatically normalized to 100%, and if the row is wide enough, values are labeled directly inside the color blocks.

```tw-stack
Three Nuclear Referendums: Yes vs. No (Percentage of valid votes %)
Referendum | Yes | No
2018 Nuclear Energy for Green Energy | 59 | 41
2021 Restarting Nuclear Plant No. 4 | 47 | 53
2025 Extending Nuclear Plant No. 3 | 74 | 26
Source: Official results of the three referendums from the Central Election Commission
```

## Pyramid `tw-pyramid`

Back-to-back bars, with one camp on each side sharing a central label, is a classic demographic chart type. Here we use it to view the "top-heaviness" of six cities: children on the left, elderly on the right; comparing the two makes aging more than just an abstract percentage.

```tw-pyramid
Top-heavy: Young vs. Elderly population ratio in six cities (%)
City | 0–14 years | 65+ years
Hsinchu County | 14.80 | 15.08
Taoyuan | 13.13 | 16.72
Taichung | 12.75 | 17.40
Taipei | 11.97 | 24.18
Keelung | 9.28 | 22.28
Chiayi County | 8.27 | 24.11
Source: Ministry of the Interior Population Affairs Council, end of 2025; Young population % calculated as (Aging Rate ÷ Aging Index) × 100
```

## City Tiles `tw-tiles`

Taiwan's choropleth maps suffer from two old problems: Hualien and Taitung are so large they steal visual weight, and AI-drawn shapes of Taiwan often look like "something between an olive and a potato." City tiles arrange the 22 counties/cities into equal-sized blocks (the layout is hardcoded in the system according to real relative positions), making every tile equally heavy with the number written directly on it. The shape is always correct because no shapes are drawn at all.

```tw-tiles
Aging Rate across Taiwan's 22 Counties and Cities (Percentage aged 65+, %)
Taipei City | 24.18
New Taipei City | 19.95
Taoyuan City | 16.72
Taichung City | 17.40
Tainan City | 20.48
Kaohsiung City | 20.79
Keelung City | 22.28
Hsinchu City | 16.16
Chiayi City | 19.90
Hsinchu County | 15.08
Miaoli County | 20.23
Changhua County | 20.37
Nantou County | 22.66
Yunlin County | 21.76
Chiayi County | 24.11
Pingtung County | 21.84
Yilan County | 20.77
Hualien County | 21.52
Taitung County | 20.93
Penghu County | 21.03
Kinmen County | 19.69
Lienchiang County | 17.14
Source: Ministry of the Interior Population Affairs Council, end of 2025
```

## Isotype `tw-iso`

"174,891 units" is a number you read and immediately forget; nine dots you can count on your fingers are not. Isotypes replace large numbers with countable units ("one symbol = X amount"). This is the core principle used by reporters covering deep-sea fishing: turning an unfeelingly massive number into a unit that citizens can grasp. Symbols use only integers (no half-symbols), with precise values written alongside.

```tw-iso
How much public housing has the government built in these 24 years?
Unit: ● = 20,000 units
Government-built | 174,891 units | 1976–1999
Total broad public housing | Over 390,000 units | Abolished by 2015
Source: Executive Yuan press release on the abolition of the National Housing Act
```

## Seat Arc `tw-arc`

Parliamentary seat composition has its own specialized chart: a semi-circular dot matrix where each seat is one dot, and parties are arranged in continuous sectors according to their order. Pie charts compare angles (which the human eye is bad at); seat arcs let you count dots directly, with the majority line drawn exactly where it should be. Here we use the 2024 Legislative Yuan election results: 113 seats, no party holds a majority; that dashed line marks the starting point of the subsequent massive recall tug-of-war. Note this is a parliamentary chart: for elections like Mayors/Magistrates where there is "one winner per district," use the City Tiles module below.

```tw-arc
2024 Legislative Yuan Seats: No party holds a majority (113 seats)
Majority: 57
KMT | 52
DPP | 51
TPP | 8
Independents | 2 | Lean Pan-Blue
Source: Central Election Commission
```

## Small Multiples `tw-multiples`

If you cram five lines into one chart, they become a mess of spaghetti; small multiples give each line its own little box, but **all boxes share the same scale**, allowing shapes to be compared directly. Here we use three shifts of nurse-to-patient ratios: a heatmap (above) gives you a precise matrix, while small multiples show you the "shape"—how every level climbs toward late night, with the steepest climb at the grassroots level. Same data, different questions, choose a different chart.

```tw-multiples
The deeper the night and the more grassroots the hospital, the more beds one nurse must manage (people)
Column: Shift | Nurse-to-Patient Ratio
--- Medical Center
Day | 6
Evening | 9
Night | 11
--- Regional Hospital
Day | 7
Evening | 11
Night | 13
--- *Community Hospital
Day | 10
Evening | 13
Night | 15
Source: Ministry of Health and Welfare announcement on three-shift nurse-to-patient ratio standards, 2024
```

## External Interactive Map `tw-map`

The previous nineteen are static images drawn at build time; this one is intentionally different. It embeds open-source interactive maps designed for "embedding," such as [Mini Taiwan Pulse](/en/technology/mini-taiwan-pulse-civic-tech), into the article. How does it coexist with our "AI crawlers can read it" principle? Through two layers. The text layer is always on the page: titles, names and links for each view, and data sources—readable by humans, screen readers, and AI crawlers. The map layer does not load by default; readers must click "Load Interactive Map" to connect to the external site, so the page makes no third-party requests until clicked.

When to use: When a text passage discusses "where things are distributed or how they move," and someone has already turned that data into an explorable map. When not to use: If you need to compare rates across cities, use the City Tiles module above so the numbers can live directly on the page.

```tw-map
36 offshore wind potential sites ranging from New Taipei to the waters off Pingtung; 21 are off the coast of Changhua.
Western Waters: Offshore Wind Potential Sites and Onshore Turbines | offshoreWindZones,osmWindTurbines | 120.55,23.85,6.8
Close-up of Changhua offshore | offshoreWindZones,osmWindTurbines | 120.22,24.08,9
Source: Mini Taiwan Pulse (Migu) Offshore Wind Potential Site Layer (accessed 2026-12-02, 36 sites); Onshore turbine positions © OpenStreetMap contributors
```

## How to Use These Modules

Each module is written as a ` ```tw-* ` block within the article's Markdown, using `|` for columns. It is automatically converted into the views seen above during build—authors do not need to write any HTML or JavaScript. The full syntax, when to use which type, how to design colors and axes without being misleading, and a pre-publication visualization checklist can all be found in [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md).

This system draws inspiration from the editorial philosophy of visual storytelling media like [The Pudding](https://pudding.cool/)—questions precede data, conclusions must be clear, and attribution is the protagonist—but it has grown its own organs suited for Taiwan.md: static, multilingual, and AI-readable. The full design context is written in the [Visualization System Design Report](https://github.com/frank890417/taiwan-md/blob/main/reports/article-visualization-design-2026-06-06.md).

To see how these modules weave a narrative within a real deep-dive article, read [Public Housing and Housing Justice](/en/society/public-housing-justice)—most of the data on this page comes from that study.

## This System Is Also Evolving

The page you are currently viewing is itself the result of three rounds of evolution. Since this is a timeline page, we use the Policy Timeline module to tell our own history:

```tw-timeline
2026-06-06 | Ten modules born | After researching The Pudding and FT chart taxonomies, the first batch emerged: Big Number, Comparison Card, Proportion Bar, Line Chart
2026-06-12 | Seventeen modules a week later | Added Slope, Dot Plot, Stacked Bar, Pyramid, City Tiles, Isotype; the viz-shot pixel validator was born the same day, because "markup exists" and "looks right" are two different things
2026-07-16 | Nineteen modules, and learned six languages | Seat Arc and Small Multiples added; system strings like "Source" now render in six languages; English/Japanese City Tiles no longer degrade into bar charts
Source: Taiwan.md Visualization System Design and Evolution Report (June 2026 to July 2026, Public on GitHub)
```

The focus of the third round was not actually new chart types, but an honest self-audit. A site-wide audit found: modules monitored by our automatic gateway had a 100% source attribution rate; the three high-frequency modules that weren't being monitored had a 40% "naked" rate. The standards had been in the editorial guide for two months, but behavior followed the shape of the instruments; so this time, we expanded the instruments to match the standards. In the same round, we caught system strings rendering as Chinese on English, Japanese, and Korean pages—not even a single Simplified Chinese character was noticed mixed into accessibility labels. For a system that claims to "make Taiwan's data readable to LLMs in six languages," these corners are more critical than new features.

Recent research also supports this path: the accuracy of multimodal AI in reconstructing chart values from images is unreliable; text nodes are what machines can truly read stably. This is why City Tiles write numbers directly on the tiles and every chart includes a hidden data table. The full research process and design decisions are written in the [Visualization System v3.0 Deep Research and Implementation Report](https://github.com/frank890417/taiwan-md/blob/main/reports/viz-module-evolution-2026-07-16.md).

**Further Reading**:

- [Public Housing and Housing Justice](/en/society/public-housing-justice) — The full story behind these housing data: how public housing went from affordable homes to an asset ladder; the primary source for most modules on this page.
- [Seeing Taiwan's 22 Counties and Cities through Data](/en/geography/data-taiwan-22-cities) — All aging data for the Dot Plot, Pyramid, and City Tiles on this page comes from this full analysis of 22 counties/cities.
- [Taiwan and the Nuclear Debate](/en/society/taiwan-nuclear-debate) — The full story behind the three referendums in the Stacked Bar: winning the debate, losing the system.
- [Medical Law](/en/society/medical-care-act) — The full story behind the nurse-to-patient ratio numbers in Small Multiples: the law can write how many beds one must tend, but not whether those hands exist.
- [The Great Recall](/en/history/great-recall-movement-2024) — The aftermath of the majority line in the Seat Arc: how a Legislative Yuan with no majority reached 31 recall cases.
- [Taiwan's Low Birth Rate Crisis](/en/society/taiwan-low-birth-rate-crisis) — Inability to afford housing and inability to have children: another side of generational justice.

## Image Sources

This article uses 1 Creative Commons licensed image, cached at `public/article-images/society/`:

- [Taipei City Skyline (Xiangshan View)](https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg) — Photo: Heeheemalu, 2026, CC BY-SA 4.0 (hero)

## References

[^1]: [Ministry of the Interior Real Estate Information Platform](https://pip.moi.gov.tw/Publicize/Info/E1050) — Official housing statistics including price-to-income ratios, mortgage burdens, and homeownership rates.

[^2]: [NCCU Real Estate Research Center](https://rer.nccu.edu.tw/article/detail/2210058908437) — Historical housing affordability indicators; source for the nationwide price-to-income ratio sequences in the line charts and proportion bars on this page.

[^3]: [Executive Yuan press release on the abolition of the National Housing Act](https://www.ey.gov.tw/Page/9277F759E41CCD91/d4afaf10-ece5-4b4f-9482-35ce16bdc657) — Official data such as cumulative public housing units (approx. 390,000+).

[^4]: [Ministry of the Interior Population Affairs Council statistics](https://www.ris.gov.tw/app/portal/346) — Percentage of population aged 65+ and Aging Index for various counties/cities at the end of 2025; source for dot plots, pyramids, city tiles, and explanatory boxes on this page. See full verification chain in 〈[Seeing Taiwan's 22 Counties and Cities through Data](/en/geography/data-taiwan-22-cities)〉.

[^5]: [Central Election Commission 2018 Referendum Case No. 16 Results (PDF)](https://web.cec.gov.tw/api/file/0132581c-18b5-4951-bc24-3cc083924666.pdf) — The "Yes" percentages for the three nuclear referendums (59%/47%/74%) are official CEC results; see case-by-case verification chain in 〈[Taiwan and the Nuclear Debate](/en/society/taiwan-nuclear-debate)〉.

[^6]: [CNA: No party holds a majority in 2024 Legislative Election](https://www.cna.com.tw/news/aipl/202401130361.aspx) — The distribution of the 113 seats in the Seat Arc (KMT 52, DPP 51, TPP 8, Independents 2) is the CEC-verified result; see verification chain in 〈[The Great Recall](/en/history/great-recall-movement-2024)〉.

[^7]: [Ministry of Health and Welfare announcement on three-shift nurse-to-patient ratio standards (2024)](https://www.mohw.gov.tw/) — The three-level × three-shift standard values for the Small Multiples; see verification chain in 〈[Medical Law](/en/society/medical-care-act)〉.
