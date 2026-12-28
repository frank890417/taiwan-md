#!/usr/bin/env python3
"""檢查年度回顧稿 data/impact/review-2026.json。

對每張卡確認：中英文欄位齊全、至少一個 https 來源、引用的指標存在於
data/impact/2026.json，而且指標數字原樣出現在中英文正文裡；正文裡帶千分位的
數字都要是年度指標或已登記的來源數字；分享短句不超長；每張卡有 theme（五主題）
與 visual（七種畫面），五個主題都至少一張；時間線照日期排、每件有網址與中英「意義」。

用法：python3 scripts/tools/impact-review-copy-check.py [review.json] [metrics.json]
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
review_path = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'data/impact/review-2026.json'
metrics_path = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / 'data/impact/2026.json'

review = json.loads(review_path.read_text(encoding='utf-8'))
metrics = {m['id']: m['value'] for m in json.loads(metrics_path.read_text(encoding='utf-8'))['metrics']}

# 不是年度指標、但出自卡片自己來源的數字（數字 → 出處卡片）
SOURCED_NUMBERS = {
    '1,696': 'benchmark',  # OpenTWBench 方法頁、資料集
    '550,000': 'museum',  # 臺史博開放資料，關於頁時間軸
    '10,000': 'press',  # 天下：近萬字
}
FIELDS = ('kicker', 'title', 'body', 'share')
SHARE_MAX = {'zh': 50, 'en': 140}
BANNED = ('捐款', '財務', '身價', 'NFT', '以太幣')
# 網頁照這兩欄排章節與畫面（src/components/impact/），兩邊要同一份清單
THEMES = ('timeline', 'echo', 'helpers', 'dreams', 'organism')
VISUALS = ('timeline-rail', 'map-flow', 'constellation', 'counter-pulse', 'quote', 'heartbeat', 'horizon')

errors = []
fmt = lambda v: f'{v:,}'
metric_strings = {fmt(v): k for k, v in metrics.items()}

cards = review['cards']
ids = [c['id'] for c in cards]
if len(ids) != len(set(ids)):
    errors.append('卡片 id 重複')
if cards[0]['kind'] != 'opening' or cards[-1]['kind'] != 'summary':
    errors.append('第一張要是開場卡、最後一張要是總結卡')

for c in cards:
    cid = c['id']
    if c.get('theme') not in THEMES:
        errors.append(f'{cid}: theme {c.get("theme")!r} 不在 {"｜".join(THEMES)}')
    if c.get('visual') not in VISUALS:
        errors.append(f'{cid}: visual {c.get("visual")!r} 不在 {"｜".join(VISUALS)}')
    for lang in ('zh', 'en'):
        for f in FIELDS:
            if not c.get(lang, {}).get(f, '').strip():
                errors.append(f'{cid}: {lang}.{f} 空白')
        share = c[lang]['share']
        if len(share) > SHARE_MAX[lang]:
            errors.append(f'{cid}: {lang} 分享短句 {len(share)} 字，上限 {SHARE_MAX[lang]}')
        for word in BANNED:
            if word in c[lang]['body']:
                errors.append(f'{cid}: {lang} 正文出現排除詞「{word}」')
    if not c.get('focus', {}).get('zh') or not c.get('focus', {}).get('en'):
        errors.append(f'{cid}: focus 缺中文或英文')
    if not c.get('sources'):
        errors.append(f'{cid}: 沒有來源')
    for s in c.get('sources', []):
        if not s.get('url', '').startswith('https://'):
            errors.append(f'{cid}: 來源網址不是 https：{s.get("url")}')
        if not s.get('locator'):
            errors.append(f'{cid}: 來源缺核對位置')
    for mid in c.get('metrics', []):
        if mid not in metrics:
            errors.append(f'{cid}: 指標 {mid} 不在年度資料')
            continue
        v = fmt(metrics[mid])
        for lang in ('zh', 'en'):
            text = c[lang]['body']
            if v not in text:
                errors.append(f'{cid}: {lang} 正文沒有 {mid} 的數字 {v}')
    for lang in ('zh', 'en'):
        for n in re.findall(r'\d{1,3}(?:,\d{3})+', c[lang]['body'] + c[lang]['share']):
            if n in metric_strings:
                if metric_strings[n] not in c.get('metrics', []):
                    errors.append(f'{cid}: {lang} 用了 {n}（{metric_strings[n]}）但 metrics 沒登記')
            elif SOURCED_NUMBERS.get(n) != cid:
                errors.append(f'{cid}: {lang} 數字 {n} 不是年度指標，也沒登記來源')

for theme in THEMES:
    if not any(c.get('theme') == theme for c in cards):
        errors.append(f'主題 {theme} 一張卡都沒有')

dates = [t['date'] for t in review['timeline']]
if dates != sorted(dates):
    errors.append('時間線沒有照日期排')
for t in review['timeline']:
    if not t.get('url', '').startswith('https://') or not t.get('zh') or not t.get('en'):
        errors.append(f'時間線 {t["date"]} 缺網址或中英文')
    for key in ('meaningZh', 'meaningEn'):
        if not t.get(key, '').strip():
            errors.append(f'時間線 {t["date"]} 缺 {key}')

if errors:
    print('\n'.join('FAIL ' + e for e in errors))
    sys.exit(1)
print(f'{len(cards)} cards zh/en aligned, sources and metrics OK; '
      f'{len(THEMES)} themes covered, visuals OK; {len(dates)} timeline items with meaning OK')
