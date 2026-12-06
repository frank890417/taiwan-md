#!/usr/bin/env python3
"""travel-fact-check.py — 旅遊手冊事實資料層（src/data/travel/）的結構、新鮮度與原頁比對檢查。

查三件事：
  1. 結構：每條事實的 id／claim 中英／出處／錨點／cadence／tier／confidence 齊全且合法，
     id 全域不重複、開頭等於所在檔的 chapter；claim 與 short 的中英數字集合一致；
     散文（chapters/{zh,en}/*.md）引用的 id 都存在、且不引用 unverified；
     visa-free.json 的 code 不重複、每組有 days 與 sourceAnchor。
  2. 新鮮度（--stale）：依 cadence 算期限（monthly 45／quarterly 120／semiannual 200／
     annual 400 天，event 不算），有 expires 且已過的也算逾期。
  3. 原頁比對（--probe）：每個不重複的 sourceUrl 抓一次，把 HTML 去標籤、解 entity、壓空白後，
     看 sourceAnchor 還在不在。結果 pass／anchor-missing／fetch-failed。

用法：
  python3 scripts/tools/travel-fact-check.py                 # 結構檢查；有錯 exit 1
  python3 scripts/tools/travel-fact-check.py --stale         # 印逾期清單
  python3 scripts/tools/travel-fact-check.py --probe         # 抓原頁比對錨點（不改資料）
  python3 scripts/tools/travel-fact-check.py --probe --write # pass 更新 verifiedAt；anchor-missing 降為 unverified
  python3 scripts/tools/travel-fact-check.py --json          # 機器讀（generate-dashboard-alerts.mjs §14 用），永遠 exit 0
  python3 scripts/tools/travel-fact-check.py --root <path>   # 換資料根目錄（測試用，預設 src/data/travel）

沒有資料檔時印「沒有資料」並 exit 0。
"""
import json, re, sys, html, datetime as dt
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
DEFAULT_ROOT = REPO / 'src/data/travel'

CADENCE_DAYS = {'monthly': 45, 'quarterly': 120, 'semiannual': 200, 'annual': 400}
CADENCES = set(CADENCE_DAYS) | {'event'}
TIERS = {'T1', 'T2', 'T3'}
CONFIDENCES = {'firsthand', 'high', 'single', 'unverified'}
ID_RE = re.compile(r'^[a-z0-9.-]+$')
DATE_RE = re.compile(r'^\d{4}-\d{2}-\d{2}$')
NUM_RE = re.compile(r'\d[\d,]*(?:\.\d+)?')
FACT_INLINE_RE = re.compile(r'\{\{\s*(?:fact|claim):([^}\s]+)\s*\}\}')
FENCE_RE = re.compile(r'```tw-fact[^\n]*\n(.*?)```', re.S)
# 其他 tw-* 區塊（answers／tips／dial／steps／holidays／transit-matrix…）裡任何長得像事實 id 的字串都要存在且可渲染：
# 引用了 unverified 的 id 時區塊只會靜默少一列，所以在這裡擋
ANY_FENCE_RE = re.compile(r'```(tw-[a-z-]+)[^\n]*\n(.*?)```', re.S)
ID_TOKEN_RE = re.compile(r'(?<![\w/.-])((?:basics|entry|getting-around|money-and-phone|when-to-go)\.[a-z0-9.-]*[a-z0-9])(?![\w/-])')


def parse_date(s):
    if not isinstance(s, str) or not DATE_RE.match(s):
        return None
    try:
        return dt.date.fromisoformat(s)
    except ValueError:
        return None


# 氣象署等站對簡短 UA 回 403，用完整瀏覽器 UA
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
          'August', 'September', 'October', 'November', 'December']
# 只認大寫開頭（月份名在英文一定大寫），免得把助動詞 may 當成 5 月
MONTH_RE = re.compile(r'\b(' + '|'.join(MONTHS) + r')\b')


def numbers(s):
    # 英文寫月份名（July to September），中文寫阿拉伯數字（7 至 9 月）：先把月份名換成數字再比，
    # 免得為了過檢查把英文寫成「July (7)」。
    s = MONTH_RE.sub(lambda m: f' {MONTHS.index(m.group(1)) + 1} ', s or '')
    return {m.replace(',', '').rstrip('.') for m in NUM_RE.findall(s)}


def norm_text(s):
    return re.sub(r'\s+', ' ', s or '').strip()


# ───────────────────────── 載入 ─────────────────────────

def load(root: Path):
    """回傳 (fact_files, visa, prose)；fact_files: [(path, doc)]。壞 JSON 以 errors 回報。"""
    errors = []
    fact_files = []
    fdir = root / 'facts'
    if fdir.is_dir():
        for p in sorted(fdir.glob('*.json')):
            try:
                doc = json.loads(p.read_text(encoding='utf-8'))
            except Exception as e:  # noqa: BLE001
                errors.append(f'{p.name}: JSON 讀不進來（{e}）')
                continue
            fact_files.append((p, doc))
    visa = None
    vp = root / 'visa-free.json'
    if vp.exists():
        try:
            visa = (vp, json.loads(vp.read_text(encoding='utf-8')))
        except Exception as e:  # noqa: BLE001
            errors.append(f'visa-free.json: JSON 讀不進來（{e}）')
    prose = []
    cdir = root / 'chapters'
    if cdir.is_dir():
        for p in sorted(cdir.glob('*/*.md')):
            prose.append(p)
    return fact_files, visa, prose, errors


def iter_facts(fact_files):
    for p, doc in fact_files:
        for f in (doc.get('facts') or []):
            if isinstance(f, dict):
                yield p, doc.get('chapter'), f


# ───────────────────────── 結構 ─────────────────────────

def zh_en(f, key, errs, fid, required=True):
    v = f.get(key)
    if v is None and not required:
        return None
    if not isinstance(v, dict) or not v.get('zh') or not v.get('en'):
        errs.append(f'{fid}: {key} 缺 zh 或 en')
        return None
    return v


# 數字不一致只警告、不擋：「第一航廈」對 Terminal 1、「85 折」對 15% off 這類寫法兩語本來就不同，
# 硬擋會逼英文寫成「July (7)」。警告列出來讓人逐條看。
WARNS = []


def check_structure(root, fact_files, visa, prose):
    errs = []
    ids = {}
    facts_by_id = {}
    for p, chapter, f in iter_facts(fact_files):
        fid = f.get('id')
        label = fid if isinstance(fid, str) and fid else f'{p.name}#?'

        def err(msg, label=label):
            errs.append(f'{label}: {msg}')

        if not isinstance(fid, str) or not fid:
            err('缺 id')
        else:
            if not ID_RE.match(fid):
                err('id 只允許小寫英數、.、-')
            if fid in ids:
                err(f'id 重複（另見 {ids[fid]}）')
            ids.setdefault(fid, p.name)
            facts_by_id.setdefault(fid, f)
            if not chapter:
                err(f'{p.name} 缺 chapter')
            elif not fid.startswith(chapter + '.'):
                err(f'id 開頭應為 "{chapter}."（所在檔 chapter）')
        claim = zh_en(f, 'claim', errs, label)
        if claim:
            nz, ne = numbers(claim['zh']), numbers(claim['en'])
            if nz != ne:
                WARNS.append(f'{label}: claim 數字不一致 zh={sorted(nz)} en={sorted(ne)}')
        short = zh_en(f, 'short', errs, label, required=False)
        if short:
            nz, ne = numbers(short['zh']), numbers(short['en'])
            if nz != ne:
                WARNS.append(f'{label}: short 數字不一致 zh={sorted(nz)} en={sorted(ne)}')
        url = f.get('sourceUrl')
        if not isinstance(url, str) or not re.match(r'^https?://', url):
            err('sourceUrl 缺或不是 http(s)')
        sn = f.get('sourceName')
        if not isinstance(sn, dict) or not sn.get('zh') or not sn.get('en'):
            err('sourceName 缺 zh 或 en')
        if not f.get('sourceAnchor') and f.get('confidence') != 'unverified':
            err('缺 sourceAnchor')
        if f.get('cadence') not in CADENCES:
            err(f"cadence 不合法：{f.get('cadence')}")
        if f.get('tier') not in TIERS:
            err(f"tier 不合法：{f.get('tier')}")
        conf = f.get('confidence')
        if conf not in CONFIDENCES:
            err(f'confidence 不合法：{conf}')
        elif conf != 'unverified' and not parse_date(f.get('verifiedAt')):
            err('confidence 非 unverified 但 verifiedAt 缺或不是 YYYY-MM-DD')
        if f.get('verifiedAt') is not None and not parse_date(f.get('verifiedAt')):
            err(f"verifiedAt 格式不合法：{f.get('verifiedAt')}")
        if f.get('expires') is not None and not parse_date(f.get('expires')):
            err(f"expires 格式不合法：{f.get('expires')}")
        for i, c in enumerate(f.get('conflicts') or []):
            if not isinstance(c, dict) or not str(c.get('sourceUrl', '')).startswith('http') or not c.get('sourceAnchor'):
                err(f'conflicts[{i}] 缺 sourceUrl 或 sourceAnchor')

    # 散文
    for p in prose:
        text = p.read_text(encoding='utf-8')
        refs = FACT_INLINE_RE.findall(text)
        for blk in FENCE_RE.findall(text):
            refs += [ln.strip() for ln in blk.splitlines() if ln.strip() and not ln.strip().startswith('+')]
        for kind, blk in ANY_FENCE_RE.findall(text):
            if kind == 'tw-fact':
                continue
            refs += ID_TOKEN_RE.findall(blk)
        rel = f'{p.parent.name}/{p.name}'
        for r in refs:
            if r not in facts_by_id:
                errs.append(f'散文 {rel}: 引用不存在的 id {r}')
            elif facts_by_id[r].get('confidence') == 'unverified':
                errs.append(f'散文 {rel}: 引用 unverified 的 id {r}')

    # visa-free
    if visa:
        vp, v = visa
        seen = {}
        for gi, g in enumerate(v.get('groups') or []):
            if not g.get('days'):
                errs.append(f'visa-free groups[{gi}]: 缺 days')
            if not g.get('sourceAnchor'):
                errs.append(f'visa-free groups[{gi}]: 缺 sourceAnchor')
            for c in g.get('countries') or []:
                code = c.get('code')
                if not code:
                    errs.append(f'visa-free groups[{gi}]: 有國家缺 code（{c.get("zh")}）')
                elif code in seen:
                    errs.append(f'visa-free: code 重複 {code}（groups[{seen[code]}] 與 groups[{gi}]）')
                else:
                    seen[code] = gi
    return errs, facts_by_id


# ───────────────────────── 逾期 ─────────────────────────

def check_stale(fact_files, today):
    stale = []
    for p, chapter, f in iter_facts(fact_files):
        fid = f.get('id', '?')
        exp = parse_date(f.get('expires'))
        if exp and exp < today:
            stale.append({'id': fid, 'reason': 'expired', 'cadence': f.get('cadence'),
                          'verifiedAt': f.get('verifiedAt'), 'expires': f.get('expires'),
                          'ageDays': (today - exp).days, 'maxAgeDays': 0, 'url': f.get('sourceUrl', '')})
            continue
        cad = f.get('cadence')
        if cad in CADENCE_DAYS:
            va = parse_date(f.get('verifiedAt'))
            if not va:
                continue  # 沒驗過的歸 unverified 計數，不算逾期
            age = (today - va).days
            if age > CADENCE_DAYS[cad]:
                stale.append({'id': fid, 'reason': 'cadence', 'cadence': cad,
                              'verifiedAt': f.get('verifiedAt'), 'expires': f.get('expires'),
                              'ageDays': age, 'maxAgeDays': CADENCE_DAYS[cad], 'url': f.get('sourceUrl', '')})
    return stale


# ───────────────────────── probe ─────────────────────────

_page_cache = {}


def fetch_text(url):
    """回傳 (text, None) 或 (None, 錯誤字串)。"""
    if url in _page_cache:
        return _page_cache[url]
    try:
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        with urllib.request.urlopen(req, timeout=20) as r:
            raw = r.read()
            ctype = r.headers.get('Content-Type', '')
            hdr = r.headers.get_content_charset()
        m = re.search(rb'<meta[^>]+charset=["\']?([A-Za-z0-9_-]+)', raw[:4096], re.I)
        cands = [c for c in (hdr, m.group(1).decode('ascii', 'ignore') if m else None) if c]
        cands += ['utf-8', 'big5', 'cp950']
        s = None
        for enc in cands:
            try:
                s = raw.decode(enc)
                break
            except (LookupError, UnicodeDecodeError):
                continue
        if s is None:
            s = raw.decode('utf-8', 'replace')
        s = re.sub(r'(?is)<(script|style|noscript)\b.*?</\1>', ' ', s)
        s = re.sub(r'(?s)<!--.*?-->', ' ', s)
        s = re.sub(r'(?s)<[^>]+>', ' ', s)
        s = norm_text(html.unescape(s))
        res = (s, None)
    except urllib.error.HTTPError as e:
        res = (None, f'HTTP {e.code}')
    except Exception as e:  # noqa: BLE001
        res = (None, f'{type(e).__name__}: {e}')
    _page_cache[url] = res
    return res


def probe_one(url, anchors):
    """anchors: [字串]；回傳 (status, detail)。"""
    text, e = fetch_text(url)
    if text is None:
        return 'fetch-failed', e
    missing = [a for a in anchors if norm_text(html.unescape(a)) not in text]
    if missing:
        return 'anchor-missing', missing[0]
    return 'pass', ''


ROOT_FOR_PROBE = []


def run_probe(fact_files, visa, write, today):
    results = []  # (label, status, detail)
    today_s = today.isoformat()
    dirty = set()
    for p, chapter, f in iter_facts(fact_files):
        fid = f.get('id', '?')
        # probeUrl：讀者頁的數字由 JS 載入時（氣象署月平均、颱風百問），改抓資料片段比對
        url = f.get('probeUrl') or f.get('sourceUrl')
        if not isinstance(url, str) or not f.get('sourceAnchor'):
            results.append((fid, 'fetch-failed', 'sourceUrl 或 sourceAnchor 缺'))
            continue
        status, detail = probe_one(url, [f['sourceAnchor']])
        if status == 'pass':
            for c in f.get('conflicts') or []:
                cu, ca = c.get('sourceUrl'), c.get('sourceAnchor')
                if cu and ca:
                    s2, d2 = probe_one(cu, [ca])
                    if s2 != 'pass':
                        status, detail = s2, f'conflicts：{d2}'
                        break
        results.append((fid, status, detail))
        if write and status == 'pass':
            f['verifiedAt'] = today_s
            dirty.add(p)
        elif write and status == 'anchor-missing':
            f['confidence'] = 'unverified'
            f['verifiedAt'] = None
            f['note'] = f'{today_s} probe：原頁找不到錨點' + (('。' + f['note']) if f.get('note') else '')
            dirty.add(p)
    if visa:
        vp, v = visa
        url = v.get('sourceUrl')
        anchors = [g['sourceAnchor'] for g in v.get('groups') or [] if g.get('sourceAnchor')]
        anchors += [n['sourceAnchor'] for n in v.get('notes') or [] if n.get('sourceAnchor')]
        if url and anchors:
            for i, a in enumerate(anchors):
                s, d = probe_one(url, [a])
                results.append((f'visa-free#{i}', s, d))
            if write and all(s == 'pass' for lbl, s, d in results if lbl.startswith('visa-free#')):
                v['verifiedAt'] = today_s
                dirty.add(vp)
    # climate.json：氣候平均值逐站逐項、颱風逐月表
    cp = ROOT_FOR_PROBE[0] / 'climate.json' if ROOT_FOR_PROBE else None
    if cp and cp.exists():
        c = json.loads(cp.read_text(encoding='utf-8'))
        n = c.get('normals') or {}
        pat = n.get('probeUrlPattern')
        for st in n.get('stations') or []:
            for it, a in (st.get('anchors') or {}).items():
                if pat:
                    s, d = probe_one(pat.format(item=it), [a])
                    results.append((f'climate#{st.get("id")}.{it}', s, d))
        t = c.get('typhoons') or {}
        if t.get('probeUrl') and t.get('sourceAnchor'):
            s, d = probe_one(t['probeUrl'], [t['sourceAnchor']])
            results.append(('climate#typhoons', s, d))
    if write:
        docs = {p: doc for p, doc in fact_files}
        if visa:
            docs[visa[0]] = visa[1]
        for p in dirty:
            p.write_text(json.dumps(docs[p], ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return results


# ───────────────────────── main ─────────────────────────

def main(argv):
    root = DEFAULT_ROOT
    if '--root' in argv:
        root = Path(argv[argv.index('--root') + 1])
    ROOT_FOR_PROBE.append(root)
    today = dt.date.today()
    fact_files, visa, prose, load_errs = load(root)
    facts = list(iter_facts(fact_files))
    as_json = '--json' in argv

    if not facts and not visa and not load_errs:
        if as_json:
            print(json.dumps({'facts': 0, 'errors': [], 'stale': [], 'confidence': {}}, ensure_ascii=False))
        else:
            print('旅遊手冊：沒有資料（src/data/travel/facts 與 visa-free.json 都還沒有）')
        return 0

    errs, _ = check_structure(root, fact_files, visa, prose)
    errs = load_errs + errs
    stale = check_stale(fact_files, today)
    conf = {}
    for _, _, f in facts:
        conf[f.get('confidence')] = conf.get(f.get('confidence'), 0) + 1

    if as_json:
        print(json.dumps({
            'facts': len(facts),
            'errors': errs,
            'stale': stale,
            'confidence': conf,
        }, ensure_ascii=False))
        return 0

    if '--probe' in argv:
        results = run_probe(fact_files, visa, '--write' in argv, today)
        counts = {}
        for lbl, s, d in results:
            counts[s] = counts.get(s, 0) + 1
            mark = {'pass': '✅', 'anchor-missing': '❌', 'fetch-failed': '⚠️ '}[s]
            print(f'  {mark} {lbl}\t{s}\t{d}'.rstrip())
        print(f'probe：{len(results)} 項，' + '、'.join(f'{k} {v}' for k, v in sorted(counts.items())) +
              ('（已寫回）' if '--write' in argv else ''))
        return 0

    if '--stale' in argv:
        for s in stale:
            print('\t'.join(str(s[k]) for k in ('id', 'cadence', 'verifiedAt', 'ageDays', 'url')))
        return 0

    print(f'旅遊事實 {len(facts)} 條：結構錯誤 {len(errs)}、逾期 {len(stale)}、confidence '
          + ' '.join(f'{k}={v}' for k, v in sorted(conf.items(), key=lambda x: str(x[0]))))
    for e in errs:
        print('  ❌', e)
    for w in WARNS:
        print('  ⚠️ ', w)
    for s in stale:
        print(f"  ⏰ {s['id']}（{s['cadence']}，驗於 {s['verifiedAt']}，已 {s['ageDays']} 天）{s['url']}")
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
