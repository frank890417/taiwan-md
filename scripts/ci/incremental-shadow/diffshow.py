#!/usr/bin/env python3
"""對賬紅燈時，印出不同頁面兩版第一個分歧處的前後文（只診斷，不影響判定）。
用法：diffshow.py <inccheck 輸出檔> <增量 dist> <全站 dist> [基準留存的 HTML 目錄]
「增量有產」比增量產物對全站；「沿用舊檔」比基準那次留存的 HTML 對這次全站。"""
import os, re, sys

report, inc, full = sys.argv[1:4]
keep = sys.argv[4] if len(sys.argv) > 4 else ''
lines = open(report, encoding='utf8').read().splitlines()


def pick(kind):
    found = (re.match(r'\s*不同 (\S+) （%s）' % kind, l) for l in lines)
    return [m.group(1) for m in found if m]


todo = [(inc, rel, '增量') for rel in pick('增量有產')[:4]]
if keep:
    todo += [(keep, rel, '沿用') for rel in pick('沿用舊檔')[:6]]
for base, rel, label in todo:
    a, b = os.path.join(base, rel), os.path.join(full, rel)
    if not (os.path.isfile(a) and os.path.isfile(b)):
        print(f'[diff] {rel}：缺一邊，略過')
        continue
    x = open(a, encoding='utf8', errors='replace').read()
    y = open(b, encoding='utf8', errors='replace').read()
    i = next((k for k, (p, q) in enumerate(zip(x, y)) if p != q), min(len(x), len(y)))
    lo = max(0, i - 160)
    print(f'[diff] {rel}：第 {i} 字起不同（{label} {len(x)} 字／全站 {len(y)} 字）')
    print(f'  {label}:', x[lo:i + 160].replace('\n', '\\n'))
    print('  全站:', y[lo:i + 160].replace('\n', '\\n'))
