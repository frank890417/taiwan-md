#!/usr/bin/env python3
"""增量產物 vs 全站產物逐位元組對照。
用法：inccheck.py <上一次全站 A.tsv> <這次增量建出來的 inc.tsv> <這次全站 B.tsv> [gone.json]
合成結果＝A 的檔，被 inc 的檔蓋掉，再拿掉 gone 的頁；它必須跟 B 每個檔雜湊相同。
sitemap-*.xml 增量時是對全站路徑另外重產的，這裡分開報。"""
import sys,json,re
def tsv(f):
    m={}
    for l in open(f,encoding='utf8'):
        h,sz,p=l.rstrip('\n').split('\t',2); m[p]=h
    return m
A,I,B=tsv(sys.argv[1]),tsv(sys.argv[2]),tsv(sys.argv[3])
gone=set(json.load(open(sys.argv[4]))) if len(sys.argv)>4 else set()
sm=lambda p: re.match(r'sitemap-(index|\d+)\.xml$',p)
M=dict(A); M.update(I)
for g in gone: M.pop(g,None)
# 已知會隨建置時刻變的頁（全站連建兩次也不同）：dashboard 把「幾分鐘前」算進 HTML。
# 它們每次都會被重產，這裡只是不拿「兩次建置差幾分鐘」當成增量的錯。
KNOWN_NOISE=re.compile(r'^([a-z]{2}/)?dashboard/index\.html$')
noise=[p for p in B if KNOWN_NOISE.match(p) and p in I and M.get(p)!=B[p]]
bad=[p for p in B if not sm(p) and M.get(p)!=B[p] and p not in noise]
extra=[p for p in M if p not in B and not sm(p)]
smbad=[p for p in B if sm(p) and I.get(p)!=B[p]]
reused=sum(1 for p in B if p not in I)
print(f'全站 B {len(B)} 檔；增量這次產了 {len(I)} 檔，沿用上一次 {reused} 檔')
print(f'已知隨時刻變的 dashboard 頁（兩輪都有產，不計）：{len(noise)}')
print(f'跟全站不同的檔：{len(bad)}；合成結果多出來（全站沒有）的檔：{len(extra)}；sitemap 不同：{len(smbad)}')
for p in bad[:15]: print('  不同', p, '（增量有產）' if p in I else '（沿用舊檔）' if p in A else '（缺）')
for p in extra[:15]: print('  多出', p)
# 沿用舊檔的頁沒有舊內容可比（只留雜湊），改印同版面各語言的情況：
# 兩次全站建置之間變了的語言裡，哪些這次有重產、哪些沿用舊檔。
def shape(p):
    m=re.match(r'^[a-z]{2}(?:-[A-Z]{2})?/(.*)$',p)
    return (p[:-len(m.group(1))-1],m.group(1)) if m else ('zh-TW',p)
stale_shapes=sorted({shape(p)[1] for p in bad if p not in I and p in A})
for s in stale_shapes[:5]:
    changed=[p for p in B if shape(p)[1]==s and A.get(p)!=B[p]]
    redone=sorted(shape(p)[0] for p in changed if p in I)
    kept=sorted(shape(p)[0] for p in changed if p not in I)
    print(f'  版面 {s}：兩次全站之間變了 {len(changed)} 語；有重產 {" ".join(redone) or "無"}；沿用舊檔 {" ".join(kept) or "無"}')
sys.exit(1 if bad or extra else 0)
