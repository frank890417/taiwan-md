# CSV 來源與欄位註解（擷取日 2026-12-23）

原始資料

- 氣象署 CODiS API `POST https://codis.cwa.gov.tw/api/station`（type=report_year 1896–2026 月值；type=report_month 2026-12 日值；stn_type=cwb）→ raw/codis/。2026-12 資料到 12/22。
- 測站清單 `https://codis.cwa.gov.tw/api/station_list` → raw/codis/station_list.json
- NOAA CPC：oni.ascii.txt、RONI.ascii.txt、wksst9120.for、rel_wksst9120.txt、sstoi.indices（https://www.cpc.ncep.noaa.gov/data/indices/）→ raw/noaa/

重跑（在任何目錄）
python3 -I scripts/fetch_codis.py raw/codis raw/codis/station_list.json
python3 -I scripts/analyze.py raw/codis raw/noaa .
python3 -I scripts/enso_now.py raw/noaa .
python3 -I scripts/checks.py . # 紀錄交叉檢查、月報驗證、taipei_winter_min.csv
python3 -I scripts/strip_html.py raw/noaa/ensodisc.html derived/ensodisc.txt

共同規則

- 氣候基期 1991–2020（臺南缺 1998/05–2001，n=26–27，見 station_normals）。
- winter_year＝一、二月所在年（DJF 2016＝2015/12–2016/02）。FMA／MAM 為同一年。
- 冬溫常年值＝1991–2020 平均；雨量常年值＝1991–2020 中位數（比照氣象署月報）。
- 雨量 -9.8 視為微量＝0（依數值型態推定，未查官方代碼表）；-9999.5、-99.5 視為缺值。
- 臺北 1992/02–1997/08 用 466921（臺北師院）補（依 CWA 測站備註）。
- comp5＝臺北、臺中、恆春、花蓮、臺東的冬溫距平平均（五站齊才算）。comp6＝臺北、臺中、臺南、恆春、花蓮、臺東的春雨占常年百分比平均（至少五站）。這是本研究自算，不是氣象署的「臺灣平均」。
- detrended＝comp5 扣掉 1951–2026 線性趨勢。
- 分類：DJF 指數 ≥0.5 聖嬰、≤-0.5 反聖嬰、其餘正常；強度用 SON／OND／NDJ／DJF 最大值（≥1.5 strong、≥2.0 very strong）。這是簡化法，不是 CPC「連續五季」事件定義。

檔案

- winter*spring_by_year.csv：1912–2026 逐年。djf_t*_／djf*anom*_（°C）、fma*mm*_／fma*pct*_、mam*\*；站碼 TPE 臺北 TXG 臺中 TNN 臺南 CYI 嘉義 HCN 恆春 HUN 花蓮 TTT 臺東。oni*_／roni\__ 1950 年前空白（空白不等於非聖嬰）。
- enso_group_summary.csv：1951–2026 分組平均、中位、高於常年的年數。
- enso_correlations.csv：DJF 指數與冬溫／春雨的 Pearson r（未做顯著性檢定）。
- warming_trends_djf.csv：冬溫線性趨勢（°C／10 年）。
- december_records_by_station.csv：各署屬站 2026/12/1–22 最高溫 vs 歷年 12 月紀錄（CODiS 月值）。status=BROKEN 只代表高於 CODiS 可查的歷史值；新站（田中 2020、高雄 467441 2022、新屋 2013、金門馬祖 2004）紀錄年限短。
- taipei_daily_202612.csv、taipei_december_max_by_year.csv（days_ge30＝該年 12 月 ≥30°C 日數）。
- enso_2026_vs_history.csv：2026 各季 ONI／RONI／週值與歷史同期最大值。
- station_normals_1991_2020.csv
