"""季均溫 vs 低溫日數/季最低溫；春雨逐站三分位（基準率）。用法: raw csv out"""
import json,sys,csv,statistics as st
from math import comb
raw,wcsv,out=sys.argv[1:4]
W={int(r['winter_year']):r for r in csv.DictReader(open(wcsv))}
f=lambda x: float(x) if x not in('',None) else None
def walk(o,a):
    if isinstance(o,dict):
        k=o.get('DataYearMonth') or o.get('DataDate')
        if k: a[k[:7]]=o.get('AirTemperature') or {}
        for v in o.values(): walk(v,a)
    elif isinstance(o,list): [walk(v,a) for v in o]
def pear(x,y):
    mx,my=st.mean(x),st.mean(y); return sum((a-mx)*(b-my) for a,b in zip(x,y))/(sum((a-mx)**2 for a in x)*sum((b-my)**2 for b in y))**.5
def rank(v): 
    s=sorted(v); return [s.index(a)+(s.count(a)-1)/2 for a in v]
YR=range(1951,2027); strong=lambda k:[y for y in YR if (f(W[y][k]) or 0)>=1.5]
SO,SR=strong('oni_peak'),strong('roni_peak'); print('ONI強',SO); print('RONI強',SR)
rows=[]
for c,n in {'467410':'臺南','467480':'嘉義','467490':'臺中'}.items():
    a={}; walk(json.load(open(f'{raw}/{c}_monthly.json')),a); d={}
    for y in YR:
        m=[a.get(k,{}) for k in(f'{y-1}-12',f'{y}-01',f'{y}-02')]
        t=[q.get('Mean') for q in m]; l=[q.get('MinimumLE10Days') for q in m]; mn=[q.get('Minimum') for q in m]
        if all(isinstance(v,(int,float)) and v>-50 for v in t+l+mn): d[y]=(st.mean(t),sum(l),min(mn))
    ys=sorted(d); T=[d[y][0] for y in ys];L=[d[y][1] for y in ys];M=[d[y][2] for y in ys]
    print(n,'n',len(ys),'r(均溫,≤10日數)%.2f r(均溫,季最低)%.2f'%(pear(T,L),pear(T,M)),'spearman %.2f %.2f'%(pear(rank(T),rank(L)),pear(rank(T),rank(M))))
    late=[i for i,y in enumerate(ys) if y>=1989]
    print('  1989後 n',len(late),'r %.2f %.2f'%(pear([T[i] for i in late],[L[i] for i in late]),pear([T[i] for i in late],[M[i] for i in late])))
    for y in ys:
        rows.append([n,y,round(d[y][0],2),d[y][1],d[y][2],W[y]['oni_peak'],y in SO])
        if y in SO+[2019,2021,2018]: print('  ',y,'均%.1f(由冷到暖第%d)'%(d[y][0],sorted(T).index(d[y][0])+1),'≤10度%d天(由多到少第%d)'%(d[y][1],sorted(L,reverse=True).index(d[y][1])+1),'最低%.1f(由低第%d)'%(d[y][2],sorted(M).index(d[y][2])+1))
csv.writer(open(out,'w')).writerows([['站','冬季(1、2月所在年)','季均溫','低溫≤10度日數','季最低溫','ONI峰值','ONI強聖嬰']]+rows)
print('--春雨 2-4月 三分位(76年內) 強聖嬰落在最多/中/最少 1/3')
for s in 'TPE TXG TNN CYI HCN HUN TTT'.split():
    v={y:f(W[y][f'fma_mm_{s}']) for y in YR}; v={y:x for y,x in v.items() if x is not None}; o=sorted(v,key=v.get); N=len(o)
    def g(S): 
        c=[0,0,0]
        for y in S:
            if y in v: c[min(2,o.index(y)*3//N)]+=1
        return c[::-1]
    print(s,N,'ONI',g(SO),'RONI',g(SR),{y:N-o.index(y) for y in SO if y in v})
