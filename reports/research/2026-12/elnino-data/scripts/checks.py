# usage: checks.py <dir>  — station record cross-check, Taipei >=30C days, Feb 2026 validation, winter minima
import json,sys,csv
B=sys.argv[1]; C=f'{B}/raw/codis'
def mon(s): return json.load(open(f'{C}/{s}_monthly.json'))['data'][0]['dts']
def day(s): return json.load(open(f'{C}/{s}_daily202612.json'))['data'][0]['dts']
for s in ('467420','467990'):
    print(s,[(m['DataDate'][5:10],m['AirTemperature']['Maximum']) for m in day(s)[:13]])
    print(' prev',sorted([(m['AirTemperature']['Maximum'],m['DataYearMonth'][:4]) for m in mon(s) if m['DataYearMonth'][5:7]=='12' and m['DataYearMonth'][:4]<'2026' and m['AirTemperature']['Maximum'] is not None],reverse=True)[:4])
g=[]
for s in ('466920','466921'):
    g+=[((m['AirTemperature'].get('MaximumGE30Days') or 0),m['DataYearMonth'][:4],s) for m in mon(s) if m['DataYearMonth'][5:7]=='12' and (s=='466920' or '1992'<=m['DataYearMonth'][:4]<='1996')]
print('Taipei Dec days>=30 top',sorted(g,reverse=True)[:5],'n months',len(g))
M={(int(m['DataYearMonth'][:4]),int(m['DataYearMonth'][5:7])):m for m in mon('466920')}
f=M[(2026,2)]; n=[M[(y,2)] for y in range(1991,2021) if (y,2) in M and M[(y,2)]['AirTemperature']['Mean'] is not None]
extra={int(m['DataYearMonth'][:4]):m for m in mon('466921') if m['DataYearMonth'][5:7]=='02' and '1992'<=m['DataYearMonth'][:4]<='1997'}
n+= [extra[y] for y in range(1992,1998) if (y,2) not in M or M[(y,2)]['AirTemperature']['Mean'] is None]
print('Feb2026 T',f['AirTemperature']['Mean'],'normal',round(sum(x['AirTemperature']['Mean'] for x in n)/len(n),2),'rain',f['Precipitation']['Accumulation'],'normal',round(__import__('statistics').median(max(x['Precipitation']['Accumulation'],0) for x in n),2),len(n))
w=csv.writer(open(f'{B}/taipei_winter_min.csv','w'));w.writerow(['winter_year','taipei_djf_min_c','date','days_min_le10c'])
for y in range(1951,2027):
    k=((y-1,12),(y,1),(y,2))
    c=[(M[i]['AirTemperature']['Minimum'],M[i]['AirTemperature']['MinimumTime'][:10]) for i in k if i in M and M[i]['AirTemperature'].get('Minimum') is not None and M[i]['AirTemperature']['Minimum']>-30]
    if len(c)==3: w.writerow([y,*min(c),sum((M[i]['AirTemperature'].get('MinimumLE10Days') or 0) for i in k)])
R=list(csv.DictReader(open(f'{B}/winter_spring_by_year.csv')))
en=[r for r in R if int(r['winter_year'])>=1951 and r['oni_class'].startswith('El')]
print('EN FMA<80',[(r['winter_year'],r['fma_pct_comp6']) for r in en if int(r['fma_pct_comp6'])<80],'80-120',sum(80<=int(r['fma_pct_comp6'])<=120 for r in en),'>120',sum(int(r['fma_pct_comp6'])>120 for r in en))
for grp,p in (('EN',lambda c:c.startswith('El')),('Neutral',lambda c:c=='Neutral'),('LaNina',lambda c:c=='La Nina')):
    x=[int(r['fma_pct_comp6']) for r in R if int(r['winter_year'])>=1951 and p(r['oni_class'])]
    print(grp,len(x),'<80:',sum(v<80 for v in x),'>120:',sum(v>120 for v in x))
