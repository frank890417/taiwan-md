---
article: knowledge/Technology/台灣資安產業發展.md
stage: fifth-verify
date: 2026-12-25
session: chief-1225-5395
---

# 台灣資安產業發展｜上一輪改過的句子再對原句（加輪）

範圍：commit ecbdb17832 改到文章的 1 行，拆成 2 條。來源都用 WebFetch 重新打開，引句再過 quotecheck.py。

| 編號 | 改過的說法 | 腳註 | 判定 | 原句 | 怎麼改 |
| --- | --- | --- | --- | --- | --- |
| 1 | 首席資安研究員蔡政達（Orange Tsai）的團隊找到漏洞 | 37、40 | 撐得住 | 第 40 條「微軟安全回應中心網站也向發現漏洞的 DEVCORE 首席資安研究員暨研究組組長蔡政達致謝」；第 37 條「ProxyLogon is discovered by Orange Tsai from DEVCORE Research Team」 | 不改 |
| 2 | 微軟 3 月釋出修補程式，並在公告中致謝（段尾第 38 條換成第 40 條） | 37、40 | 撐得住 | 第 37 條 2021 年 3 月 3 日「MSRC published the patch and advisory and acknowledged DEVCORE officially」，2 月 28 日「DEVCORE agreed to be mentioned in」their advisory；第 40 條同上 | 不改 |

兩頁都沒有把「蔡政達」和「Orange Tsai」寫在同一句，是第 37 條與第 40 條各說發現者是誰，合起來對上。

同段換掉第 38 條之後，日期仍由第 37 條撐住：2020 年 10 月開始研究、12 月 10 日第一個漏洞、12 月 31 日串成攻擊、2021 年 1 月 5 日交給微軟。

文章沒有改動。

全篇跑 quotecheck.py：55 條裡 54 條對得上，第 55 條因 b3-06-quotes.jsonl 沒有原句列而列為缺；另外單獨驗過，「President Tsai Ing-wen addresses the opening of the HITCON hacking congress」對得上。

統計：查 2 撐不住 0 開不了 0
