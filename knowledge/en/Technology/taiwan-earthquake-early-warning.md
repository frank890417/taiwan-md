---
title: 'Earthquake Early Warning: Taiwan Can Buy a Dozen-Plus Seconds, But Not Time Near the Epicenter'
description: 'After an earthquake strikes, the first-arriving P waves travel faster with typically smaller amplitudes, while the more destructive S waves follow behind. Earthquake early warning exploits this physical gap. Since the 1999 Chi-Chi earthquake, Taiwan has progressively linked seismic observation, real-time communications, and campus disaster preparedness. The P-Alert system, operational since 2013, uses low-cost sensors to form a high-density network of 786 stations. Areas 100 km from the epicenter may gain over ten seconds of warning, while those near the epicenter may get nothing at all. The 2024 Hualien earthquake further revealed how magnitude estimation can be skewed by rupture direction and station distribution.'
date: 2026-08-19
category: 'Technology'
tags:
  [
    'Earthquake Early Warning',
    'P-Alert',
    'Disaster Prevention Technology',
    'Seismology',
    'Social Resilience',
  ]
subcategory: '防災科技'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-08-19
lastHumanReview: false
curation: 'incubating'
readingTime: 10
translatedFrom: 'Technology/地震預警系統.md'
sourceCommitSha: '3a84a6cfe6'
sourceContentHash: 'sha256:8ecbda1ce4216015'
sourceBodyHash: 'sha256:75c9a6e5a001effb'
translatedAt: '2026-12-05T14:10:07+08:00'
---

> **30-Second Overview:** Since the 1999 Chi-Chi earthquake, Taiwan has progressively linked seismic observation, real-time communications, and campus disaster preparedness. Today's earthquake early warning is not prediction; rather, after an earthquake has already occurred, it exploits the earlier-arriving P waves to issue alerts ahead of the more destructive S waves. The farther from the epicenter, the more seconds to tens of seconds may be gained; the closer to the epicenter, the more likely nothing arrives at all. The 2024 Hualien earthquake showed that the real challenge is not just speed, but whether magnitude can still be correctly estimated when the rupture direction changes.

# Wu Yimin's Low-Cost Sensors Began with a Question

At 1:47 a.m. on September 21, 1999, the Chi-Chi earthquake thrust Taiwan's earthquake disaster prevention problems from textbooks to every family's doorstep. This magnitude 7.6 quake caused over 2,400 deaths and over 11,000 injuries. Subsequent research and engineering reforms also turned "can we do one more thing before strong shaking arrives" into a national-level question.[^1]

![1999 Chi-Chi earthquake intensity map (Public domain; USGS, via Wikimedia Commons)](https://upload.wikimedia.org/wikipedia/commons/8/81/1999_Chi-Chi_earthquake_intensity_map.jpg)

_Figure: 1999 Chi-Chi earthquake intensity map. Public domain; [Wikimedia Commons file page](https://commons.wikimedia.org/wiki/File:1999_Chi-Chi_earthquake_intensity_map.jpg).[^11]_

![1999 Chi-Chi earthquake epicenter map (Public domain; USGS, via Wikimedia Commons)](https://upload.wikimedia.org/wikipedia/commons/8/80/Taiwan_M7.6_earthquake_1999_map.jpg)

_Figure: Chi-Chi earthquake epicenter map. Public domain; [Wikimedia Commons file page](https://commons.wikimedia.org/wiki/File:Taiwan_M7.6_earthquake_1999_map.jpg).[^12]_

Professor Wu Yimin (吳逸民) of the Department of Geosciences, National Taiwan University, led a research team that later developed low-cost P-wave alert devices. These devices do not wait for the entire earthquake to finish; instead, they first read the earliest-arriving P waves and then estimate how large the subsequent shaking might be. The key to this idea is not to make instruments guess "where an earthquake will strike tomorrow," but to turn an earthquake that has already occurred into a message that can still be used in time.[^2]

📝 Curator's Note: The most counterintuitive aspect of Taiwan's earthquake early warning is that the less it resembles "prophecy," the closer it gets to technology that can truly save lives.

Starting in 1991, Taiwan gradually established free-field strong-motion stations, accumulating strong-motion data. The Chi-Chi earthquake left a wealth of near-fault records, allowing researchers to place seismic waves, ground conditions, and building responses on the same chart. A retrospective by National Dong Hwa University noted that these observational data later supported earthquake early warning, seismic design, and earthquake engineering research.[^3]

P-Alert, which began operation in 2013, assembled low-cost MEMS sensors into a high-density network. The project page of the Institute of Earth Sciences, Academia Sinica, currently lists 786 stations. They not only issue on-site alerts but also provide real-time earthquake information and waveform data, enabling researchers to rapidly produce seismic intensity maps.[^4]

The "low cost" here is not a synonym for cheapness; it is a strategy of density. If every station had to use expensive instruments, the network would be difficult to deploy densely enough. If sensor costs fall, more stations can be placed in campuses, research institutions, and different regions, allowing the system to see earlier where an earthquake starts and where it is headed.

This density also changed the uses of post-earthquake information. P-Alert does not only answer "where shook first"; it can also piece together real-time signals from each station into a seismic intensity map, letting rescue agencies see the potentially affected direction first. Research on the 2025 Chiayi Dapu earthquake showed that P-Alert produced a detailed seismic intensity map 36 seconds after the earthquake occurred. Some on-site sensors within 30 km of the epicenter may also have provided notification earlier than the regional alert.[^9]

![Chelungpu fault crossing a campus running track (CC BY-SA 2.0; Bob Yeats/Oregon State University, via Wikimedia Commons)](https://upload.wikimedia.org/wikipedia/commons/c/c7/Running_track_after_1999_Chichi_earthquake_in_Taiwan.jpg)

_Figure: On-site photo after the 1999 earthquake showing the Chelungpu fault crossing a Taiwan campus running track. Photographer Bob Yeats; source Oregon State University; [CC BY-SA 2.0 license](https://creativecommons.org/licenses/by-sa/2.0/); [Wikimedia Commons file page](https://commons.wikimedia.org/wiki/File:Running_track_after_1999_Chichi_earthquake_in_Taiwan.jpg).[^13]_

# Early Warning Is Not Prediction: P Waves Arrive First, S Waves Do More Damage

After an earthquake occurs, the first to arrive are P waves. They travel faster and typically have smaller amplitudes. The S waves and surface waves that follow often bring stronger shaking. Earthquake early warning exploits precisely this physical gap: stations first receive P waves, the system rapidly solves for location and magnitude, and then notifies areas that may be affected before the S waves arrive.[^5]

The Central Weather Administration (CWA) clearly separates this technology from earthquake prediction. Early warning is rapid notification "after an earthquake has already occurred." Prediction attempts to estimate time, location, and magnitude before an earthquake occurs, which remains work that cannot be accurately accomplished in the near term.[^5]

For Taiwan, these few seconds are not abstract scientific units. The CWA's explanation notes that current operations for moderate-to-large felt earthquakes within 10 km offshore of Taiwan's main island complete preliminary information and estimated intensity in an average of about 20 to 30 seconds after occurrence. Areas more than 100 km from the epicenter may obtain roughly 10 seconds or more of warning lead time.[^5]

Distance therefore simultaneously determines both the value and the limitation of early warning. In areas very close to the epicenter, the S wave may arrive before the system finishes interpretation, forming an early warning blind zone. In areas farther away, the message arrives a bit later but may still function in slowing trains, halting factory lines, shutting off gas, or having personnel take immediate shelter.[^5]

📝 Curator's Note: The unit of early warning is not just "accurate or not," but "who can do what first with these ten seconds."

On-site early warning directly reads P waves near the user to estimate the shaking to come at that location. Regional early warning integrates multiple stations near the hypocenter to locate, estimate magnitude, and then infer intensity for other areas. The two can form a composite system, prioritizing whichever result reaches the release threshold faster.[^3]

The CWA's mobile earthquake early warning service also explicitly states that notifications are sent approximately 10 to 15 seconds after the earthquake occurs, and only some data from stations near the epicenter are used to gain speed; therefore estimated intensity may differ from actual shaking felt.[^10]

This also explains why earthquake alerts cannot rely on just one mobile app. The value of an alert comes from the connection of stations, algorithms, communications, receiving ends, and response procedures. Missing any segment, the rest may be just a sound on a screen.

# The Hualien Earthquake Let "Fast" Meet a Direction Problem

The February 6, 2018 Hualien earthquake became an important test case for P-Alert. The research team analyzed the performance of this low-cost strong-motion network during this magnitude 6.4 earthquake and demonstrated how high-density stations rapidly produced seismic intensity maps and on-site alert information after the earthquake occurred.[^6] An academic review noted that during the 2018 Hualien earthquake, after the regional system issued an alert, the P-Alert on-site network still provided about 2 to 8 seconds of warning in some blind zones.[^6]

On April 3, 2024, a magnitude 7.4 earthquake occurred off the coast of Hualien. Subsequent research noted that the CWA system estimated magnitude 6.8 within 15 seconds. Because the estimate was low, the Taipei metropolitan area did not receive an alert under the original threshold, yet Taipei actually experienced intensity 5 Lower.[^7]

This is not a story of "total system failure," but rather a harder question: when an earthquake rupture extends rapidly in a certain direction, if the system initially sees only some stations, station distribution and data direction may cause magnitude to be overestimated or underestimated. Research found that using only northern stations produced overestimation, while using only southern stations may have produced underestimation. How stations are distributed directly affects early warning interpretation.[^7]

The 2024 Hualien earthquake also reminded people that magnitude alone does not determine damage. Research comparing the 2018 and 2024 Hualien earthquakes noted that the 2018 quake was shallower, and the Milun Fault rupture passed through Hualien City, producing extremely strong local ground motion. The 2024 quake was larger in magnitude but deeper, without the same surface rupture, so the two earthquakes' damage patterns differed.[^8]

📝 Curator's Note: A larger number does not necessarily correspond to a larger urban wound. What truly determines how people get hurt also includes depth, direction, site conditions, and buildings.

Post-Hualien earthquake research also noted that real-time early warning and earthquake data sharing networks help facilitate evacuation and response, but they are only part of resilience. Building seismic resistance, school retrofitting, local government decision-making processes, civil society organizations, and evacuation experience equally determine whether an alert can be turned into action when it sounds.[^8]

# From Stations to Factories: Who Gets the First Dozen-Plus Seconds

## A High School Freshman Turned the Early Warning Blind Zone into an App

Lin Rui (林睿) was a freshman at Fudan High School (復旦高中) in Taoyuan when he began thinking "is there a way to know an earthquake is coming even faster." He and Guo Chenyu (郭宸毓) did not start from a science fair topic or a teacher-assigned project; they bought materials first, assembled accelerometers themselves, and then transmitted the detected vibrations back to a server. This box, smaller than a power bank, cost no more than NT$800 per unit. Later the two expanded the stations, forming a cross-school 15-person ExpTech team, and created the DPIP Disaster Weather and Earthquake Rapid Reporting App.[^15] [^16]

At the time of CNA's 2024 report, the team had installed over 150 self-made seismometers in schools and private homes. DPIP transmits station signals back to the server, then estimates seismic wave arrival time and shaking magnitude based on the user's location. What it handles is not "foreknowing" earthquakes, but turning the time gap before the national-level regional alert finishes calculation into a civilian observation layer that can notify users first.[^14]

📝 Curator's Note: Lin Rui's story is not "high school students beat the CWA," but breaking disaster prevention technology into a problem a student can start: first build a sensor, get the data back, then think whether it can provide one more decision entry point for those closest to the epicenter before they receive the official alert.

DPIP later handled more than just earthquake rapid reporting. ExpTech's public repository describes it as a disaster prevention information integration platform, integrating strong-motion instant alerts, real-time seismic intensity, earthquake reports, weather, and various disaster warnings. Its TREM-Net observation network consists of two subsystems: strong-motion observation and micro-seismic observation. This shift is important: an app that started in high school ended up not just as an alert sound on a phone, but placing observation, data services, and user interface inside the same public disaster prevention problem.[^17]

DPIP also made "can a civilian app replace official alerts" the wrong question. Lin Rui and his team still need the CWA's data, reporting capability, and cooperation interfaces. Civilian stations supplement density, on-site signals, and user-end speed. When both sides know their limits, cooperation won't package a few seconds as "guaranteed safety."[^14] [^15] [^17]

The CWA lists concrete application scenarios: high-speed transport can decelerate, gas pipelines or life-support systems can shut down, factory production lines can stop, and computer hard drives can pause read/write operations. These functions do not require people to understand the entire seismology; they simply connect the alert to already-designed automatic controls.[^5]

Campuses are another application. When early promotion of strong-motion instant alerts began, the system first used elementary and secondary schools nationwide as test and promotion targets, because schools have clear response responsibilities and also have opportunities to drill "what to do when the alert sounds" during normal times.[^5]

National Dong Hwa University's retrospective also mentions that Taiwan has gradually developed on-site, regional, and composite early warning, and extended messages to applications imagined for high-speed rail, conventional rail, elevators, gas, electricity, and evacuation guidance. The question has moved from "is there an alert" to "which equipment is already connected, and which people know the next step."[^3]

More importantly, early warning data can help prioritize while shaking has not yet fully stopped. A seismic intensity map will not directly tell rescuers which building will definitely collapse, but it can place station observations, ground conditions, and rupture direction in the same space, first marking areas needing verification. This makes P-Alert's value not only in the few seconds before the alert, but also in the first information map after the alert.[^4] [^9]

For the general public, the alert's most important function is often smaller: stop running, stay away from glass, take cover in place, and move only after the main shaking passes. If all expectations are placed on how early the alert sounds, one may instead overlook that buildings, furniture anchoring, and regular drills are protection on longer time scales.

# Not Guaranteeing It Rings Every Time Is What the System Must State Clearly

Earthquake early warning has several structural limitations. Areas near the epicenter may fall into early warning blind zones. If two earthquakes occur in very quick succession, the system may struggle to distinguish waveforms. Station background noise, communication quality, or human interference may also cause false alarms. The CWA explicitly writes these limitations into its technical explanations, rather than packaging alerts as infallible guarantees.[^5]

The 2024 Hualien earthquake research laid another limitation bare: the system must make decisions while data remains incomplete, yet face uncertainties in large earthquake rupture direction, station spatial distribution, and magnitude estimation. More stable parameters, more comprehensive station deployment, and second-report information are all directions of ongoing research improvement.[^7]

Therefore, "not receiving an alert" cannot be directly equated with "no earthquake risk," and "receiving an alert" does not equal "knowing where disaster will strike." An alert is an entry point for risk communication; behind it still require building design, community organization, traffic control, medical care, and rescue to jointly take over.

📝 Curator's Note: Mature disaster prevention technology does not promise zero errors; it marks in advance where errors may occur, so people know where the next layer of protection lies.

# What Taiwan Bought Is Not the Future, But Choices

From Wu Yimin's team's low-cost P-wave sensors, to P-Alert which began operation in 2013, to the CWA's regional alerts, Taiwan has accumulated not an isolated invention, but a set of experience connecting earthquake science to public institutions.[^2] [^4] [^5] [^9]

This experience also carries Taiwan's own geographic conditions: a not-large island, frequent earthquakes, highly concentrated population and industry; station density and warning speed must be demanded simultaneously. For a society that cannot know in advance when an earthquake will strike, the most pragmatic progress is not finding a magical prophecy, but making every alert closer to reality, making every building more able to withstand shaking, and letting every person know what those few seconds can do.

When the next alert sounds, the system may only buy a few seconds for some areas. But if those seconds are already connected to the decisions of trains, factories, schools, and households, they are no longer just a countdown. They are Taiwan's way of choosing to prepare early, under the condition that earthquakes cannot be foreknown.

## References

[^1]: [A preliminary report on the 1999 Chi-Chi (Taiwan) earthquake](https://www.usgs.gov/publications/a-preliminary-report-1999-chi-chi-taiwan-earthquake) — USGS publication detail page recording the preliminary investigation report on the Chi-Chi earthquake, serving as the historical starting point for Taiwan's disaster prevention technology development.

[^2]: [Construction of a Real-Time Strong Motion Observation System Using Low-Cost P-Wave Alert Devices and Its Application in Earthquake Early Warning](https://www.airitilibrary.com/Article/Detail/U0001-0108201312590300) — Research detail page explaining the construction of a real-time strong motion observation system using low-cost MEMS sensors, and verification of early warning reports and seismic intensity map production time using 2013 earthquake cases.

[^3]: [From the 921 Earthquake to the 0403 Earthquake: A Brief Discussion on the Development of Taiwan's Earthquake Disaster Prevention Technology](https://journal.ndhu.edu.tw/%E5%BE%9E921%E5%9C%B0%E9%9C%87%E5%88%B00403%E5%9C%B0%E9%9C%87%EF%BC%8C%E6%B7%BA%E8%AB%87%E5%8F%B0%E7%81%A3%E5%9C%B0%E9%9C%87%E9%98%B2%E7%81%BD%E7%A7%91%E6%8A%80%E7%9A%84%E7%99%BC%E5%B1%95/) — National Dong Hwa University earthquake researcher retrospective on the observation network, early warning principles, application scenarios, and disaster prevention context of the 921 and 0403 earthquakes.

[^4]: [P-Alert](https://palert.earth.sinica.edu.tw/) — Academia Sinica P-Alert project page explaining the project origin, operation since 2013, and the high-density observation network of 786 stations.

[^5]: [Earthquake Rapid Reporting — Principles of Strong Motion Instant Alert](https://scweb.cwa.gov.tw/zh-tw/guidance/eew/3) — CWA explanation of the difference between early warning and prediction, P-wave and S-wave principles, warning lead time, blind zones, and false alarm limitations.

[^6]: [A Review on the Development of Earthquake Warning System Using Low-Cost Sensors in Taiwan](https://pmc.ncbi.nlm.nih.gov/articles/PMC8622038/) — Academic review using the 2018 Hualien earthquake to explain the differences between regional and on-site early warning, and P-Alert's performance providing 2 to 8 seconds of warning in blind zones.

[^7]: [Magnitude determination for earthquake early warning using P-alert low-cost sensors during 2024 Mw7.4 Hualien, Taiwan earthquake](https://www.nature.com/articles/s41598-025-97748-z) — Study of the 2024 Hualien earthquake's early magnitude estimation, underestimation problem, and the influence of rupture direction and station distribution.

[^8]: [Earthquake disaster resilience in Taiwan observed from the April 2024 ML 7.1 Hualien earthquake](https://www.frontiersin.org/journals/built-environment/articles/10.3389/fbuil.2025.1593942/full) — Multi-national research compiling the 2024 Hualien earthquake's source differences, seismic resistance measures, early warning data sharing, and disaster resilience.

[^9]: [Performance of the P-Alert real-time shakemaps system and onsite warning during the 2025 ML6.4 Dapu earthquake](https://link.springer.com/article/10.1007/s44195-025-00086-w) — Study of P-Alert's seismic intensity maps, on-site early warning, and time difference with the CWA's regional alert during the 2025 Dapu earthquake.

[^10]: [Earthquake App](https://www.cwa.gov.tw/V8/E/S/eservice/app/app_e.html) — CWA explanation that mobile earthquake early warning notifications are sent approximately 10 to 15 seconds after the earthquake occurs, and limitations on estimated intensity, blind zones, and information errors.

[^11]: [File:1999 Chi-Chi earthquake intensity map.jpg](https://commons.wikimedia.org/wiki/File:1999_Chi-Chi_earthquake_intensity_map.jpg) — Wikimedia Commons file page marking this USGS intensity map as Public domain; main text uses its original file hotlink, does not download the image.

[^12]: [File:Taiwan M7.6 earthquake 1999 map.jpg](https://commons.wikimedia.org/wiki/File:Taiwan_M7.6_earthquake_1999_map.jpg) — Wikimedia Commons file page marking this USGS Chi-Chi earthquake epicenter map as Public domain; main text uses its original file hotlink, does not download the image.

[^13]: [File:Running track after 1999 Chichi earthquake in Taiwan.jpg](https://commons.wikimedia.org/wiki/File:Running_track_after_1999_Chichi_earthquake_in_Taiwan.jpg) — Wikimedia Commons file page marking photographer Bob Yeats, source Oregon State University, license CC BY-SA 2.0; main text retains author, source, and license links.

[^14]: [High School Students Team Up to Develop DPIP Earthquake Rapid Reporting App; Self-Made Seismometers Even Set Up Customer Service to Answer Public Questions](https://www.cna.com.tw/news/ahel/202404260334.aspx) — CNA report on Lin Rui, Guo Chenyu, ExpTech team, over 150 self-made seismometers, App functions, and CWA cooperation.

[^15]: [Developed DPIP Earthquake Rapid Reporting App with 500,000 Downloads; Fudan High School Graduate Lin Rui](https://today.line.me/tw/v3/article/2DONplz) — LINE TODAY article detail page recording Lin Rui starting R&D in freshman year, low-cost sensors, 180 observation points, 15-person team, and high school development history.

[^16]: [High School Student Team Develops! Earthquake App "Signed by CWA" Sets Up Customer Service to Help Clarify](https://news.tvbs.com.tw/life/2468525) — TVBS article detail page citing CNA interview, recording Lin Rui's high school status, 15-person team, over 150 self-made seismometers, CWA cooperation, and false alarm handling.

[^17]: [ExpTechTW/DPIP: Disaster Prevention Information Platform](https://github.com/ExpTechTW/DPIP) — DPIP official public repository explaining App integration of earthquakes, weather, and disaster warnings, and introducing ExpTech-operated TREM-Net observation network and data sources.
