import sys, json, urllib.request, urllib.parse, concurrent.futures as cf, os
out, listfile = sys.argv[1], sys.argv[2]
d = json.load(open(listfile))
allst = {s['stationID']: s for g in d['data'] for s in g.get('item', [])}
ids = ['466900','466920','466921','466940','466990','467050','467060','467080','467350','467410','467420','467440','467441','467480','467490','467530','467540','467571','467590','467620','467650','467660','467770','466880','466910','466930','467270','467990','467110','467300','466950']
ids = sorted(set(ids) | {s['stationID'] for g in d['data'] if g.get('stationAttribute')=='cwb' for s in g.get('item', []) if not (s.get('stationEndDate') or '').strip()})
ids = [i for i in ids if i in allst]
def post(p):
    req = urllib.request.Request('https://codis.cwa.gov.tw/api/station', data=urllib.parse.urlencode(p).encode(), headers={'User-Agent':'research-client'})
    return urllib.request.urlopen(req, timeout=40).read()
def job(sid):
    res = []
    for name, p in (('monthly', dict(type='report_year', start='1896-01-01T00:00:00', end='2026-12-31T23:59:59', date='2026-01-01T00:00:00.000+08:00')),
                    ('daily202612', dict(type='report_month', start='2026-12-01T00:00:00', end='2026-12-31T23:59:59', date='2026-12-01T00:00:00.000+08:00'))):
        p.update(stn_ID=sid, stn_type='cwb')
        try:
            b = post(p); open(os.path.join(out, f'{sid}_{name}.json'), 'wb').write(b); res.append(len(b))
        except Exception as e:
            res.append(str(e))
    return sid, allst[sid]['stationName'], res
with cf.ThreadPoolExecutor(8) as ex:
    for r in ex.map(job, ids): print(r)
json.dump([allst[i] for i in ids], open(os.path.join(out,'stations_used.json'),'w'), ensure_ascii=False, indent=1)
