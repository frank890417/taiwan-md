# usage: analyze.py <codis_dir> <noaa_dir> <out_dir>
import json, sys, os, csv, statistics as st
cd, nd, out = sys.argv[1:4]
stations = {s['stationID']: s for s in json.load(open(f'{cd}/stations_used.json'))}
def load(sid):
    x = json.load(open(f'{cd}/{sid}_monthly.json'))['data'][0]['dts']
    r = {}
    for m in x:
        k = (int(m['DataYearMonth'][:4]), int(m['DataYearMonth'][5:7]))
        a = m.get('AirTemperature') or {}; p = m.get('Precipitation') or {}
        t = a.get('Mean'); rain = p.get('Accumulation')
        if t is not None and t < -30: t = None
        if rain is not None and rain < 0: rain = 0.0 if abs(rain + 9.8) < 0.01 else None  # -9.8 = trace (T)
        mx = a.get('Maximum')
        if mx is not None and mx < -30: mx = None
        r[k] = dict(t=t, p=rain, mx=mx, mxt=a.get('MaximumTime'), ge30=a.get('MaximumGE30Days'))
    return r
data = {sid: load(sid) for sid in stations if os.path.exists(f'{cd}/{sid}_monthly.json')}
# Taipei: fill 1992/02-1997/08 relocation gap with 466921 (CWA station remark)
tp = dict(data['466920'])
for k, v in data['466921'].items():
    if (1992, 2) <= k <= (1997, 8) and (k not in tp or tp[k]['t'] is None): tp[k] = v
NAMES = {'TPE':tp, 'TXG':data['467490'], 'TNN':data['467410'], 'CYI':data['467480'], 'HCN':data['467590'], 'HUN':data['466990'], 'TTT':data['467660']}
ZH = {'TPE':'臺北','TXG':'臺中','TNN':'臺南','CYI':'嘉義','HCN':'恆春','HUN':'花蓮','TTT':'臺東'}
def season(d, y, months, key):
    vals = [d.get((y-1 if m == 12 else y, m), {}).get(key) for m in months]
    if any(v is None for v in vals): return None
    return st.mean(vals) if key == 't' else sum(vals)
def normal(d, months, key):
    v = [season(d, y, months, key) for y in range(1991, 2021)]
    v = [a for a in v if a is not None]
    return (st.mean(v) if key == 't' else st.median(v)), len(v)   # CWA rain normal = median
SEAS = {'DJF':(12,1,2), 'FMA':(2,3,4), 'MAM':(3,4,5)}
norm = {(s, n): normal(d, m, 't' if n == 'DJF' else 'p') for s, d in NAMES.items() for n, m in SEAS.items()}
with open(f'{out}/station_normals_1991_2020.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['station','season','normal(temp=mean,rain=median)','n_years','unit'])
    for (s, n), (v, c) in norm.items(): w.writerow([ZH[s], n, round(v, 2), c, 'degC' if n == 'DJF' else 'mm'])
def oni(fn):
    r = {}
    for line in open(f'{nd}/{fn}').read().split('\n')[1:]:
        p = line.split()
        if len(p) >= 3: r[(p[0], int(p[1]))] = float(p[-1])
    return r
ONI, RONI = oni('oni.ascii.txt'), oni('RONI.ascii.txt')
def phase(I, y):
    v = I.get(('DJF', y))
    if v is None: return '', '', ''
    pk = [I.get(('SON', y-1)), I.get(('OND', y-1)), I.get(('NDJ', y-1)), v]
    pk = [a for a in pk if a is not None]
    if v >= 0.5:
        m = max(pk); cl = 'El Nino very strong' if m >= 2.0 else 'El Nino strong' if m >= 1.5 else 'El Nino moderate' if m >= 1.0 else 'El Nino weak'
    elif v <= -0.5: m = min(pk); cl = 'La Nina'
    else: m = v; cl = 'Neutral'
    return v, m, cl
COMP = ['TPE','TXG','HCN','HUN','TTT']          # temperature composite (no multi-year gaps after 1911)
RCOMP = ['TPE','TXG','TNN','HCN','HUN','TTT']   # rain composite, needs >=5
rows = []
for y in range(1912, 2027):
    r = {'winter_year': y, 'winter_label': f'{y-1}/{str(y)[2:]}'}
    r['oni_djf'], r['oni_peak'], r['oni_class'] = phase(ONI, y)
    r['roni_djf'], r['roni_peak'], r['roni_class'] = phase(RONI, y)
    an = []
    for s, d in NAMES.items():
        t = season(d, y, SEAS['DJF'], 't')
        r[f'djf_t_{s}'] = '' if t is None else round(t, 2)
        r[f'djf_anom_{s}'] = '' if t is None else round(t - norm[(s, 'DJF')][0], 2)
        if t is not None and s in COMP: an.append(t - norm[(s, 'DJF')][0])
    r['djf_anom_comp5'] = round(st.mean(an), 2) if len(an) == 5 else ''
    for sea in ('FMA', 'MAM'):
        pc = []
        for s, d in NAMES.items():
            p = season(d, y, SEAS[sea], 'p')
            r[f'{sea.lower()}_mm_{s}'] = '' if p is None else round(p, 1)
            r[f'{sea.lower()}_pct_{s}'] = '' if p is None else round(100 * p / norm[(s, sea)][0])
            if p is not None and s in RCOMP: pc.append(100 * p / norm[(s, sea)][0])
        r[f'{sea.lower()}_pct_comp6'] = round(st.mean(pc)) if len(pc) >= 5 else ''
    rows.append(r)
def fit(a, b, key):
    pts = [(r['winter_year'], r[key]) for r in rows if a <= r['winter_year'] <= b and r[key] != '']
    mx, my = st.mean(p[0] for p in pts), st.mean(p[1] for p in pts)
    k = sum((x-mx)*(v-my) for x, v in pts) / sum((x-mx)**2 for x, v in pts)
    return k, my - k*mx, len(pts)
k, c, n = fit(1951, 2026, 'djf_anom_comp5')
for r in rows:
    r['djf_anom_comp5_detrended'] = '' if r['djf_anom_comp5'] == '' or r['winter_year'] < 1951 else round(r['djf_anom_comp5'] - (k*r['winter_year']+c), 2)
with open(f'{out}/winter_spring_by_year.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
# --- summaries
def corr(x, y):
    mx, my = st.mean(x), st.mean(y)
    return sum((a-mx)*(b-my) for a, b in zip(x, y)) / (sum((a-mx)**2 for a in x)*sum((b-my)**2 for b in y))**.5
S = []
modern = [r for r in rows if 1951 <= r['winter_year'] <= 2026]
for idx in ('oni', 'roni'):
    groups = {'all': modern,
              'El Nino all': [r for r in modern if r[idx+'_class'].startswith('El')],
              'El Nino strong+very strong (peak>=1.5)': [r for r in modern if r[idx+'_class'] in ('El Nino strong','El Nino very strong')],
              'El Nino very strong (peak>=2.0)': [r for r in modern if r[idx+'_class'] == 'El Nino very strong'],
              'Neutral': [r for r in modern if r[idx+'_class'] == 'Neutral'],
              'La Nina': [r for r in modern if r[idx+'_class'] == 'La Nina']}
    for g, rs in groups.items():
        for var in ('djf_anom_comp5','djf_anom_comp5_detrended','djf_anom_TPE','fma_pct_comp6','mam_pct_comp6','fma_pct_TPE','mam_pct_TPE'):
            v = [r[var] for r in rs if r[var] != '']
            if not v: continue
            above = sum(a > (0 if var.startswith('djf') else 100) for a in v)
            S.append([idx.upper(), g, var, len(v), round(st.mean(v), 2), round(st.median(v), 2), min(v), max(v), above])
with open(f'{out}/enso_group_summary.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['index','group','variable','n','mean','median','min','max','n_above_normal']); w.writerows(S)
C = []
for a, b in ((1951, 2026), (1951, 1988), (1989, 2026), (1981, 2026)):
    for idx in ('oni', 'roni'):
        for var in ('djf_anom_comp5','djf_anom_comp5_detrended','fma_pct_comp6','mam_pct_comp6','fma_pct_TPE','fma_pct_TNN','fma_pct_TXG'):
            p = [(r[idx+'_djf'], r[var]) for r in modern if a <= r['winter_year'] <= b and r[var] != '' and r[idx+'_djf'] != '']
            C.append([idx.upper()+' DJF', var, f'{a}-{b}', len(p), round(corr(*zip(*p)), 3)])
with open(f'{out}/enso_correlations.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['predictor','variable','winter_years','n','pearson_r']); w.writerows(C)
with open(f'{out}/warming_trends_djf.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['series','winter_years','n','trend_degC_per_decade'])
    for key in ('djf_anom_comp5','djf_anom_TPE','djf_anom_TXG','djf_anom_TNN','djf_anom_HCN','djf_anom_HUN','djf_anom_TTT'):
        for a, b in ((1912, 2026), (1951, 2026), (1981, 2026)):
            kk, _, nn = fit(a, b, key); w.writerow([key, f'{a}-{b}', nn, round(kk*10, 3)])
# --- December extremes
daily = []; rec = []
for sid, d in data.items():
    dj = json.load(open(f'{cd}/{sid}_daily202612.json'))['data']
    if not dj: continue
    days = []
    for m in dj[0]['dts']:
        a = m.get('AirTemperature') or {}
        if a.get('Maximum') is None or a['Maximum'] < -30: continue
        days.append((m['DataDate'][:10], a['Maximum'], a.get('MaximumTime'), a.get('Mean'), a.get('Minimum')))
    if sid == '466920':
        daily = days
    if not days: continue
    prev = sorted([(v['mx'], (v['mxt'] or '')[:10], k[0]) for k, v in d.items() if k[1] == 12 and k[0] < 2026 and v['mx'] is not None], reverse=True)
    if not prev: continue
    cur = max(days, key=lambda z: z[1])
    s = stations[sid]
    first = min(k for k in d)
    rec.append([sid, s['stationName'], s['stationStartDate'], f'{first[0]}-{first[1]:02d}', cur[1], cur[0], prev[0][0], prev[0][1], 'BROKEN' if cur[1] > prev[0][0] else 'tied' if cur[1] == prev[0][0] else 'no', 1+sum(p[0] > cur[1] for p in prev), len(prev), sum(z[1] >= 30 for z in days), days[-1][0]])
with open(f'{out}/taipei_daily_202612.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['date','tmax_c','tmax_time','tmean_c','tmin_c']); w.writerows(daily)
with open(f'{out}/december_records_by_station.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['station_id','station','station_start','first_month_in_data','max_dec2026','date_dec2026','previous_dec_record','previous_record_date','status','rank_of_2026_among_december_maxima','n_previous_decembers','days_ge30_dec2026','data_through']); w.writerows(sorted(rec))
full = {k: v for k, v in data['466920'].items()}
for k, v in data['466921'].items():
    if (1992,2) <= k <= (1997,8): full.setdefault(k, v)
top = sorted([(v['mx'], (v['mxt'] or '')[:10], v['ge30']) for k, v in full.items() if k[1] == 12 and v['mx'] is not None and k[0] < 2026], reverse=True)
with open(f'{out}/taipei_december_max_by_year.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['year','dec_tmax_c','date','days_ge30','dec_tmean_c'])
    for k, v in sorted(tp.items()):
        if k[1] == 12: w.writerow([k[0], v['mx'], (v['mxt'] or '')[:10], v['ge30'], v['t']])
pass
print('Taipei top Dec', top[:8])
