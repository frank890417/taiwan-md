#!/usr/bin/env python3
"""對賬紅燈時，印出不同頁面兩版第一個分歧處的前後文（只診斷，不影響判定）。
用法：diffshow.py <inccheck 輸出檔> <增量 dist> <全站 dist>"""
import os, re, sys

report, inc, full = sys.argv[1:4]
paths = [
    m.group(1)
    for m in (re.match(r'\s*不同 (\S+) （增量有產）', l) for l in open(report, encoding='utf8'))
    if m
]
for rel in paths[:4]:
    a, b = os.path.join(inc, rel), os.path.join(full, rel)
    if not (os.path.isfile(a) and os.path.isfile(b)):
        print(f'[diff] {rel}：缺一邊，略過')
        continue
    x = open(a, encoding='utf8', errors='replace').read()
    y = open(b, encoding='utf8', errors='replace').read()
    i = next((k for k, (p, q) in enumerate(zip(x, y)) if p != q), min(len(x), len(y)))
    lo = max(0, i - 160)
    print(f'[diff] {rel}：第 {i} 字起不同（增量 {len(x)} 字／全站 {len(y)} 字）')
    print('  增量:', x[lo:i + 160].replace('\n', '\\n'))
    print('  全站:', y[lo:i + 160].replace('\n', '\\n'))
