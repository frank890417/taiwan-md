#!/usr/bin/env python3
"""show-cards-check.py — src/data/show-cards.json（給店家、司機看的中文字卡）檢查。

擋（exit 1）：欄位缺或多、kind 不是 food／place、key 格式錯或文章不存在、key 重複、
zh 有簡體字、zh 像句子（含標點或空白）或沒有漢字。
提醒（不擋）：zh 超過 8 個字（大字卡一行放不下）、不同 key 用同一個 zh。
看不出來的事：店家看不看得懂，要人看。

  python3 scripts/tools/show-cards-check.py [--file <json>] [--knowledge <dir>]
"""
import argparse, json, re, sys
from collections import Counter
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
LIB = REPO / 'scripts/tools/lib'
REQUIRED = ('key', 'kind', 'zh', 'en', 'ja', 'pinyin')
OPTIONAL = ('romanTw',)
KINDS = ('food', 'place')
ZH_MAX = 8
# knowledge/ 底下的中文分類夾（大寫開頭）；語言夾與 _Hub 頁不算文章
KEY_RE = re.compile(r'^[A-Z][A-Za-z]+/[^/_.][^/]*$')
SENTENCE_RE = re.compile(r'[\s，。、！？；：,.!?;:]')
HAN_RE = re.compile(r'[\u3400-\u9fff]')


def simplified_chars():
    """簡體專用字 − 台灣慣用字白名單（tw-variant-chars.mjs，單一來源）。"""
    chars = set()
    for line in (LIB / 'simplified-only-chars.txt').read_text(encoding='utf-8').splitlines():
        if not line.startswith('#'):
            chars.update(line.strip())
    src = (LIB / 'tw-variant-chars.mjs').read_text(encoding='utf-8')
    lists = re.findall(r"Array\.from\(\s*'([^']+)'", src)
    if len(lists) < 3:
        raise RuntimeError('tw-variant-chars.mjs 格式變了，讀不到白名單')
    return chars - set(''.join(lists))


def article_exists(knowledge: Path, key: str) -> bool:
    # 逐字比對目錄內容：macOS 不分大小寫，is_file() 會放過 CI 上找不到的 key
    category, name = key.split('/')
    folder = knowledge / category
    return folder.is_dir() and f'{name}.md' in {p.name for p in folder.iterdir()}


def check(doc, knowledge: Path):
    """回傳 (errors, warnings)。"""
    errors, warnings = [], []
    cards = doc.get('cards') if isinstance(doc, dict) else None
    if not isinstance(cards, list) or not cards:
        return ['cards 必須是非空陣列'], warnings
    bad = simplified_chars()
    keys, names = Counter(), Counter()
    for i, card in enumerate(cards):
        if not isinstance(card, dict):
            errors.append(f'#{i}: 不是物件')
            continue
        label = card.get('key') or f'#{i}'
        for f in REQUIRED:
            if not isinstance(card.get(f), str) or not card[f].strip():
                errors.append(f'{label}: 缺欄位 {f}')
        for f in OPTIONAL:
            if f in card and (not isinstance(card[f], str) or not card[f].strip()):
                errors.append(f'{label}: {f} 有給就不能空')
        for f in sorted(set(card) - set(REQUIRED) - set(OPTIONAL)):
            errors.append(f'{label}: 多出欄位 {f}')
        if card.get('kind') and card['kind'] not in KINDS:
            errors.append(f"{label}: kind 只能是 food／place，拿到 {card['kind']}")
        key = card.get('key')
        if isinstance(key, str) and key:
            keys[key] += 1
            if not KEY_RE.match(key):
                errors.append(f'{label}: key 格式要是「分類/檔名」')
            elif not article_exists(knowledge, key):
                errors.append(f'{label}: 文章不存在 knowledge/{key}.md')
        zh = card.get('zh')
        if isinstance(zh, str) and zh.strip():
            names[zh] += 1
            hit = ''.join(sorted(set(zh) & bad))
            if hit:
                errors.append(f'{label}: zh 有簡體字「{hit}」')
            if SENTENCE_RE.search(zh):
                errors.append(f'{label}: zh 只放名稱，不能有標點或空白（{zh}）')
            if not HAN_RE.search(zh):
                errors.append(f'{label}: zh 沒有中文字（{zh}）')
            if len(zh) > ZH_MAX:
                warnings.append(f'{label}: zh 有 {len(zh)} 個字，超過 {ZH_MAX}（{zh}）')
    errors += [f'{k}: key 重複 {n} 次' for k, n in keys.items() if n > 1]
    warnings += [f'zh「{z}」用了 {n} 次' for z, n in names.items() if n > 1]
    return errors, warnings


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('--file', type=Path, default=REPO / 'src/data/show-cards.json')
    ap.add_argument('--knowledge', type=Path, default=REPO / 'knowledge')
    args = ap.parse_args(argv)
    try:
        doc = json.loads(args.file.read_text(encoding='utf-8'))
    except (OSError, ValueError) as e:
        print(f'❌ 讀不到 {args.file}: {e}')
        return 1
    errors, warnings = check(doc, args.knowledge)
    for w in warnings:
        print(f'⚠️  {w}')
    for e in errors:
        print(f'❌ {e}')
    kinds = Counter(c.get('kind') for c in doc.get('cards', []) if isinstance(c, dict)) if isinstance(doc, dict) else Counter()
    print(f"字卡 {sum(kinds.values())} 張（食物 {kinds['food']}、地點 {kinds['place']}）：錯誤 {len(errors)}、提醒 {len(warnings)}")
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
