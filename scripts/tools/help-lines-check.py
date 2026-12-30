#!/usr/bin/env python3
"""help-lines-check.py — 檢查多語求助卡資料 src/data/help-lines.json。

查三件事：
  1. 結構：每條都有號碼、tel、中英服務對象、至少一個官方出處（網址＋逐字錨點）、核對日。
  2. 號碼：tel 只含數字（國外號碼可帶 +），而且跟顯示的號碼去掉符號後一致。
  3. 逾期：核對日超過 --days 天（預設 180）就報。

用法：python3 scripts/tools/help-lines-check.py [--days 180]
沒問題回 0，有問題逐條印出並回 1。不連網；錨點要人或瀏覽器打開官方頁核對。
"""
import argparse
import datetime as dt
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
DATA = ROOT / 'src/data/help-lines.json'
OFFICIAL = re.compile(r'^https://([a-z0-9-]+\.)*(gov\.tw|taiwan\.net\.tw)/')  # taiwan.net.tw 是觀光署官方站
DATE = re.compile(r'^\d{4}-\d{2}-\d{2}$')


def bilingual(v):
    return isinstance(v, dict) and all(isinstance(v.get(k), str) and v[k].strip() for k in ('zh', 'en'))


def check(days):
    d = json.loads(DATA.read_text(encoding='utf-8'))
    today = dt.date.today()
    bad, seen = [], set()

    def sources(item, where):
        srcs = item.get('sources') or []
        if not srcs:
            bad.append(f'{where}：沒有官方出處')
        for s in srcs:
            url = s.get('url', '')
            if not OFFICIAL.match(url):
                bad.append(f'{where}：出處不是官方網址（gov.tw、觀光署 taiwan.net.tw） {url}')
            if not (s.get('anchor') or '').strip():
                bad.append(f'{where}：{url} 沒有逐字錨點')
            if not bilingual(s.get('name')):
                bad.append(f'{where}：{url} 缺中英機關名')
            if s.get('pageUpdated') is not None and not DATE.match(str(s['pageUpdated'])):
                bad.append(f'{where}：pageUpdated 格式錯 {s["pageUpdated"]}')
        v = item.get('verifiedAt')
        if not (isinstance(v, str) and DATE.match(v)):
            bad.append(f'{where}：沒有核對日')
        elif (today - dt.date.fromisoformat(v)).days > days:
            bad.append(f'{where}：核對日 {v} 超過 {days} 天，要重新打開官方頁核對')

    for l in d.get('lines', []):
        where = f'lines/{l.get("id")}'
        if l.get('id') in seen:
            bad.append(f'{where}：id 重複')
        seen.add(l.get('id'))
        for k in ('name', 'who'):
            if not bilingual(l.get(k)):
                bad.append(f'{where}：缺中英 {k}')
        for k in ('languages', 'hours', 'note'):
            if l.get(k) is not None and not bilingual(l[k]):
                bad.append(f'{where}：{k} 要嘛 null，要嘛中英都有')
        tel, num = l.get('tel', ''), l.get('number', '')
        if not re.fullmatch(r'\d{3,12}', tel):
            bad.append(f'{where}：tel 只能是數字 {tel!r}')
        if re.sub(r'\D', '', num) != tel:
            bad.append(f'{where}：顯示號碼 {num} 跟 tel {tel} 對不上')
        ab = l.get('abroad')
        if ab is not None:
            if not re.fullmatch(r'\+\d{6,15}', ab.get('tel', '')):
                bad.append(f'{where}：國外 tel 要寫成 +國碼號碼')
            elif re.sub(r'\D', '', ab.get('number', '')) != ab['tel'][1:]:
                bad.append(f'{where}：國外顯示號碼跟 tel 對不上')
        sources(l, where)

    for r in d.get('resources', []):
        where = f'resources/{r.get("id")}'
        for k in ('name', 'body', 'languages'):
            if not bilingual(r.get(k)):
                bad.append(f'{where}：缺中英 {k}')
        sources(r, where)

    n = len(d.get('lines', [])) + len(d.get('resources', []))
    if bad:
        print('\n'.join(bad))
        print(f'{len(bad)} 個問題（共 {n} 條）')
        return 1
    print(f'求助卡資料沒問題：{len(d["lines"])} 支電話、{len(d["resources"])} 個資源，核對日都在 {days} 天內')
    return 0


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--days', type=int, default=180)
    sys.exit(check(p.parse_args().days))
