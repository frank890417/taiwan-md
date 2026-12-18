#!/usr/bin/env python3
"""把增量這次的帳併進上一次的帳，並（選用）跟全站建置的帳對照。
用法：ledgermerge.py A.json inc.json allpaths-glob out.json [full.json]"""
import sys,json,glob,unicodedata,urllib.parse
A=json.load(open(sys.argv[1])); I=json.load(open(sys.argv[2]))
norm=lambda p:(lambda q: q[:-1] if len(q)>1 and q.endswith('/') else q)(unicodedata.normalize('NFC',urllib.parse.unquote(p)))
allp=set()
for f in glob.glob(sys.argv[3]):
    for p,t in json.load(open(f)): allp.add(norm(p))
M={}
gone=[]
for k,v in A.items():
    if k.startswith('/') and norm(k) not in allp: gone.append(k); continue
    M[k]=v
for k,v in I.items():
    if k=='@init': continue
    M[k]=v   # 這次有產的頁、這次有碰到的群組，用新的
json.dump(M,open(sys.argv[4],'w'),ensure_ascii=False)
def f(p):
    if p=='/404/': return '404.html'
    d=unicodedata.normalize('NFC',p).lstrip('/')
    return d+'index.html' if p.endswith('/') else d
json.dump([f(g) for g in gone],open(sys.argv[4]+'.gone.json','w'),ensure_ascii=False)
print(f'併帳：上一次 {sum(1 for k in A if k.startswith("/"))} 頁，這次重產 {sum(1 for k in I if k.startswith("/"))} 頁，刪除 {len(gone)} 頁')
if len(sys.argv)>5:
    F=json.load(open(sys.argv[5]))
    ks=set(k for k in F if k!='@init')|set(k for k in M if k!='@init')
    diff=[k for k in ks if sorted(M.get(k) or [])!=sorted(F.get(k) or [])]
    pg=[k for k in diff if k.startswith('/')]
    print(f'併出來的帳 vs 全站建置的帳：不同 {len(diff)} 筆（頁 {len(pg)}、群組 {len(diff)-len(pg)}）')
    for k in diff[:8]:
        a,b=set(M.get(k) or []),set(F.get(k) or []); print('  ',k[:70],'併有全站沒有',list(a-b)[:2],'全站有併沒有',list(b-a)[:2])
