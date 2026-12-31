import json,sys,csv,statistics as st
raw,out=sys.argv[1:3]
S={'467410':'臺南','467480':'嘉義','467590':'恆春','467490':'臺中'}
def walk(o,acc):
    if isinstance(o,dict):
        if 'DataYearMonth' in o or 'DataDate' in o:
            k=(o.get('DataYearMonth') or o.get('DataDate'))[:7]; t=o.get('AirTemperature') or {}
            if isinstance(t.get('Mean'),(int,float)) and t['Mean']>-50: acc[k]=t['Mean']
        for v in o.values(): walk(v,acc)
    elif isinstance(o,list):
        for v in o: walk(v,acc)
rows=[]
for c,n in S.items():
    a={}; walk(json.load(open(f'{raw}/{c}_monthly.json')),a)
    for w in (1983,1998,2016,2019,2024):
        r=[n,f'{w-1}/{str(w)[2:]}']
        for y,m in((w-1,11),(w-1,12),(w,1),(w,2),(w,3)):
            b=[a[f'{yy}-{m:02d}'] for yy in range(1991,2021) if f'{yy}-{m:02d}' in a]
            v=a.get(f'{y}-{m:02d}'); r.append('' if v is None or not b else f'{v-st.mean(b):+.1f}')
        r.append(len(b)); rows.append(r)
csv.writer(open(out,'w')).writerows([['站','冬季','11月','12月','1月','2月','3月','3月基期年數']]+rows)
for r in rows: print(*r)
