import json,sys,os
d=sys.argv[1]
for sid in ['466920','466921','467490','467410','467440','467480','467590','467660','466990','466900','466940','467080']:
    x=json.load(open(f'{d}/{sid}_monthly.json'))['data'][0]['dts']
    have={}
    bad=[]
    for m in x:
        y,mo=int(m['DataYearMonth'][:4]),int(m['DataYearMonth'][5:7])
        t=(m.get('AirTemperature') or {}).get('Mean'); p=(m.get('Precipitation') or {}).get('Accumulation')
        have[(y,mo)]=(t,p)
        if (t is not None and t<-20) or (p is not None and p<0): bad.append((y,mo,t,p))
    ys=sorted(have)
    miss=[(y,mo) for y in range(ys[0][0],2026) for mo in range(1,13) if (y,mo)>ys[0] and (have.get((y,mo),(None,None))[0] is None or have.get((y,mo),(None,None))[1] is None)]
    print(sid,ys[0],ys[-1],len(miss),sorted({y for y,_ in miss}),'bad',bad[:6],len(bad))
