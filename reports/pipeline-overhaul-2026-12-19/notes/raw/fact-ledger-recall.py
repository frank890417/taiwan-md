import json,subprocess,collections,re,sys,os
S='/private/tmp/claude-501/s/540207940221/scratchpad'
rows=[json.loads(l) for l in open('reports/pipeline-overhaul-2026-12-19/notes/raw/factcheck-labels.jsonl')]
groups=collections.defaultdict(list)
for r in rows: groups[(r['article'],r['commit'])].append(r)
def nz(s): return re.sub(r'[\s\W_]+','',s or '')
tot=collections.Counter(); bycat=collections.defaultdict(collections.Counter); per=[]
for (art,c),rs in groups.items():
    try: txt=subprocess.run(['git','show',f'{c}^:{art}'],capture_output=True,text=True,check=True).stdout
    except Exception as e: print('skip',art,c); continue
    p=f'{S}/before-{abs(hash((art,c)))}.md'; open(p,'w').write(txt)
    r=subprocess.run(['python3','scripts/tools/fact-ledger.py',art,'--text',p,'--json','--cache-dir',f'{S}/flc'],capture_output=True,text=True)
    try: d=json.loads(r.stdout)
    except Exception: print('fail',art,r.stderr[-200:]); continue
    d=d[0] if isinstance(d,list) else d
    if 'files' in d: d=d['files'][0]
    atoms=d['atoms']; res=d['residual']
    A=[(nz(a.get('sentence')),a) for a in atoms]; R={(a.get('line'),a.get('raw')) for a in res}
    sent_all={s for s,_ in A}; sent_res={s for s,a in A if (a.get('line'),a.get('raw')) in R}
    hard={s for s,a in A if a.get('status') in('MISS','ELSEWHERE') or (a.get('status')=='HIT' and a.get('near') is False)}
    for lab in rs:
        b=nz(lab['before'])
        if lab['category']==8 and lab.get('footnote_scope')=='定義行': k='fn-def'
        else: k='body'
        has=[s for s in sent_all if s and (s in b or b in s or (len(s)>12 and s[:12] in b))]
        inres=any(s in sent_res for s in has); inhard=any(s in hard for s in has)
        for key in ('all',lab['category_name'],lab['mech']):
            bycat[key]['n']+=1; bycat[key]['atom']+=bool(has); bycat[key]['res']+=inres; bycat[key]['hard']+=inhard
    per.append((art,c,len(rs),len(atoms),len(res),len(sent_all),len(sent_res),len(hard)))
    tot['sent']+=len(sent_all); tot['sent_res']+=len(sent_res); tot['hard']+=len(hard); tot['atoms']+=len(atoms); tot['res']+=len(res)
out={'per_article':per,'totals':tot,'by':{k:dict(v) for k,v in bycat.items()}}
json.dump(out,open('reports/pipeline-overhaul-2026-12-19/notes/raw/fact-ledger-recall.json','w'),ensure_ascii=False,indent=1)
print(dict(tot))
for k,v in bycat.items(): print(k,v['n'],'有原子',round(v['atom']/v['n'],3),'進待判',round(v['res']/v['n'],3),'硬訊號',round(v['hard']/v['n'],3))
