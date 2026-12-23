import sys,re,csv
nd,out=sys.argv[1:3]
def idx(fn):
    r={}
    for l in open(f'{nd}/{fn}').read().split('\n')[1:]:
        p=l.split()
        if len(p)>=3: r[(p[0],int(p[1]))]=float(p[-1])
    return r
rows=[]
for name,fn in (('ONI','oni.ascii.txt'),('RONI','RONI.ascii.txt')):
    I=idx(fn)
    for s in ['MAM','AMJ','MJJ','JJA','JAS','ASO','SON']:
        cur=I.get((s,2026)); prev=max((v,y) for (se,y),v in I.items() if se==s and y<2026)
        rows.append([name,s,cur,prev[0],prev[1],'record' if cur>prev[0] else 'not record'])
def weekly(fn,col):
    r=[]
    for l in open(f'{nd}/{fn}'):
        m=re.match(r'\s*(\d\d[A-Z]{3}\d{4})(.*)',l)
        if m:
            n=[float(x) for x in re.findall(r'-?\d+\.\d',m.group(2))]
            r.append((m.group(1),n[col]))
    return r
for name,fn,col in (('weekly Nino3.4 anomaly (OISSTv2.1, 1991-2020)','wksst9120.for',5),('weekly relative Nino3.4','rel_wksst9120.txt',2)):
    w=weekly(fn,col); cur=w[-1]; old=max((v,d) for d,v in w if not d.endswith('2026'))
    pk=max((v,d) for d,v in w if d.endswith('2026'))
    rows.append([name,cur[0],cur[1],old[0],old[1],f'2026 peak {pk[0]} {pk[1]}'])
w=csv.writer(open(f'{out}/enso_2026_vs_history.csv','w'));w.writerow(['index','season_or_week','value_2026','previous_max','previous_max_year','status']);w.writerows(rows)
for r in rows: print(r)
