"""獨立複算：五站冬溫去趨勢、ENSO 相關、臺南 2–4 月雨量。用法: raw/codis raw/noaa/oni winter.csv"""
import json,sys,csv,statistics as st
raw,oni,wcsv=sys.argv[1:4]
def walk(o,a):
    if isinstance(o,dict):
        k=o.get('DataYearMonth') or o.get('DataDate')
        if k: a[k[:7]]=o
        for v in o.values(): walk(v,a)
    elif isinstance(o,list): [walk(v,a) for v in o]
def load(c): a={}; walk(json.load(open(f'{raw}/{c}_monthly.json')),a); return a
W={int(r['winter_year']):r for r in csv.DictReader(open(wcsv))}
O={}
for l in open(oni):
    p=l.split()
    if p and p[0]=='DJF': O[int(p[1])]=float(p[3])
x=lambda y:y-1988.5
def fit(ys,v):
    m=st.mean(ys);n=st.mean(v);b=sum((a-m)*(c-n) for a,c in zip(ys,v))/sum((a-m)**2 for a in ys);return b,n-b*m
def pear(a,b):
    m,n=st.mean(a),st.mean(b);return sum((p-m)*(q-n) for p,q in zip(a,b))/(sum((p-m)**2 for p in a)*sum((q-n)**2 for q in b))**.5
T={}
S=sys.argv[4].split(',')
for c in S:
    a=load(c)
    for y in range(1951,2027):
        t=[(a.get(k,{}).get('AirTemperature') or {}).get('Mean') for k in(f'{y-1}-12',f'{y}-01',f'{y}-02')]
        if all(isinstance(v,(int,float)) and v>-50 for v in t): T.setdefault(c,{})[y]=st.mean(t)
an={}
for y in range(1951,2027):
    v=[T[c][y]-st.mean([T[c][z] for z in range(1991,2021) if z in T[c]]) for c in S if y in T[c]]
    if v: an[y]=st.mean(v)
ys=sorted(an); b,a0=fit(ys,[an[y] for y in ys]); d={y:an[y]-a0-b*y for y in ys}
print('站',S,'n',len(ys),'每10年%.2f 累積%.2f'%(b*10,b*(ys[-1]-ys[0])))
print('r(DJF ONI,去趨勢)=%.2f'%pear([O[y] for y in ys],[d[y] for y in ys]))
strong=[1958,1966,1973,1983,1992,1998,2010,2016,2024]
print({y:round(d[y],2) for y in strong},'均',round(st.mean(d[y] for y in strong),2))
a=load('467410'); P={}
for y in range(1951,2027):
    v=[(a.get(f'{y}-0{m}',{}).get('Precipitation') or {}).get('Accumulation') for m in(2,3,4)]
    if all(isinstance(q,(int,float)) for q in v): P[y]=sum(max(q,0) for q in v)
print('臺南2-4月 n',len(P),'76年中位',round(st.median(P.values()),1),'1991-2020中位',round(st.median([P[y] for y in range(1991,2021) if y in P]),1),{y:round(P[y],1) for y in strong if y in P},'csv',{y:W[y]['fma_mm_TNN'] for y in strong})
