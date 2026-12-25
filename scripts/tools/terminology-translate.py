#!/usr/bin/env python3
"""
terminology-translate.py — 用語庫第二期：把詞義與說明翻成外語（#2172）。

中文 yaml（data/terminology/*.yaml）是唯一真相；譯文是衍生物，住
data/terminology/_i18n/{lang}.json，格式 {id: {gloss, notes, origin, taiwan_path,
china_path, fork_cause, exceptions, glossHash, textHash, model}}。中文一改，hash 對不上，
重跑就只重翻那幾筆。底線開頭的目錄，既有讀取器（index template、terminology-load）
都會跳過。

模型走在地端點（兩岸用詞說明是 PRC 雲端模型最可能拒答或改寫的主題）：
  eval "$(bash scripts/tools/lang-sync/fleet-endpoint.sh --export)"
  python3 scripts/tools/terminology-translate.py --lang es --limit 5 --dry-run
  python3 scripts/tools/terminology-translate.py --lang es,fr,de

閘門（不過就不寫入，記進 log，下次重跑會再試）：
  1. 回傳是可解析的 JSON、該有的欄位都在、原文非空的欄位譯文也非空
  2. 原文裡出現的台灣說法／中國說法（中文詞），譯文要原樣保留
  3. 主權禁用詞（mainland China、Chinese Taipei、Taiwan, Province of China…）
  4. 非中日文的目標語言，譯文裡中文字元不能多到像沒翻（扣掉原樣保留的詞）

設計：reports/design-terminology-i18n-2026-12-05.md §三第二期
"""
from __future__ import annotations

import argparse
import glob
import hashlib
import json
import os
import re
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(os.environ.get("TWMD_ROOT") or Path(__file__).resolve().parents[2])  # TWMD_ROOT：從別的工作樹跑時指定
TERM_DIR = ROOT / "data" / "terminology"
OUT_DIR = TERM_DIR / "_i18n"

LANG_NAMES = {
    "en": "English", "ja": "Japanese", "ko": "Korean", "es": "Spanish",
    "fr": "French", "de": "German", "vi": "Vietnamese", "id": "Indonesian",
    "pt": "Portuguese (Brazilian)", "hi": "Hindi", "ru": "Russian", "ar": "Arabic",
}
TEXT_FIELDS = ["notes", "origin", "taiwan_path", "china_path", "fork_cause", "exceptions"]

# 主權禁用詞：各語言指南（docs/editorial/per-language/TRANSLATION-{lang}.md）的最大公約數。
# 只擋明確的 PRC 框架用語；脈絡需要時（例如解釋這個稱呼本身）由人工放行。
BANNED = {
    "*": [r"Chinese Taipei", r"Taiwan,\s*Province of China", r"China'?s Taiwan",
          r"\brenegade province\b", r"\breunification\b"],
    "en": [r"\bmainland China\b", r"\bthe mainland\b", r"\bMainland\b"],
    "es": [r"China continental", r"\bel continente\b", r"Taipéi Chino"],
    "fr": [r"Chine continentale", r"Taipei chinois"],
    "de": [r"Festlandchina", r"Chinesisch Taipeh"],
    "pt": [r"China continental", r"Taipé Chinês"],
    "ru": [r"материков\w* Кита", r"Китайский Тайбэй"],
    "ja": [r"中国大陸", r"大陸", r"チャイニーズタイペイ", r"中華台北"],
    "ko": [r"중국 본토", r"대륙", r"차이니스 타이베이"],
    "vi": [r"đại lục", r"Đài Bắc Trung Hoa"],
    "id": [r"Tiongkok daratan", r"China daratan", r"Taipei Tionghoa"],
    "hi": [r"मुख्य भूमि चीन"],
    "ar": [r"الصين القارية", r"تايبيه الصينية", r"تايوان الصينية"],
}

# 各語言怎麼寫「中國」「台灣」。2026-12-06 第一輪把提示寫成 call the PRC "China"，
# 模型在韓、越、日、俄、阿、法文裡照字面留下英文 China／Taiwan（越南文 170 筆），
# 所以提示直接給在地寫法，閘門擋下留著英文名稱的譯文。
NATIVE = {
    "en": ("China", "Taiwan"), "ja": ("中国", "台湾"), "ko": ("중국", "대만"),
    "es": ("China", "Taiwán"), "fr": ("la Chine", "Taïwan"), "de": ("China", "Taiwan"),
    "vi": ("Trung Quốc", "Đài Loan"), "id": ("Tiongkok", "Taiwan"), "pt": ("China", "Taiwan"),
    "hi": ("चीन", "ताइवान"), "ru": ("Китай", "Тайвань"), "ar": ("الصين", "تايوان"),
}
# 這些語言的譯文裡不該出現英文拼法（es 的 China 是正確拼法，但 Taiwan 要寫 Taiwán）
LITERAL_FORBID = {
    "ja": ["China", "Taiwan"], "ko": ["China", "Taiwan"], "vi": ["China", "Taiwan"],
    "ru": ["China", "Taiwan"], "ar": ["China", "Taiwan"], "hi": ["China", "Taiwan"],
    "fr": ["China", "Taiwan"], "es": ["Taiwan"],
}

CJK = re.compile(r"[一-鿿]")


def sha(*parts: str) -> str:
    return hashlib.sha1("\x1f".join(p or "" for p in parts).encode("utf-8")).hexdigest()[:12]


def one_line(v) -> str:
    return " ".join(str(v or "").split()).strip()


def load_terms() -> list[dict]:
    import yaml
    out = []
    for f in sorted(glob.glob(str(TERM_DIR / "*.yaml"))):
        if os.path.basename(f).startswith("_"):
            continue
        try:
            d = yaml.safe_load(open(f, encoding="utf-8")) or {}
        except Exception:
            continue
        disp = d.get("display") or {}
        if not d.get("id") or not disp.get("taiwan"):
            continue
        ety = d.get("etymology") or {}
        usage = d.get("usage") or {}
        out.append({
            "id": str(d["id"]),
            "category": d.get("category") or "",
            "taiwan": one_line(disp.get("taiwan")),
            "china": one_line(disp.get("china")),
            "english": one_line(d.get("english")),
            "text": {
                "notes": one_line(d.get("notes")),
                "origin": one_line(ety.get("origin")),
                "taiwan_path": one_line(ety.get("taiwan_path")),
                "china_path": one_line(ety.get("china_path")),
                "fork_cause": one_line(ety.get("fork_cause")),
                "exceptions": one_line(usage.get("exceptions")),
            },
        })
    return out


def chat(prompt: str, *, url: str, model: str, timeout: int = 300) -> str:
    body = json.dumps({
        # think:false — gemma4 預設會先「思考」幾百個 token；開著時一句短句 17 秒、
        # 配 format=json 的批次請求曾超過 15 分鐘沒回。關掉後同一句 2.3 秒（2026-12-05 實測）。
        "model": model, "stream": False, "format": "json", "think": False,
        "options": {"temperature": 0.2, "num_ctx": 8192},
        "messages": [{"role": "user", "content": prompt}],
    }).encode("utf-8")
    req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


RULES = """Rules (Taiwan.md editorial, non-negotiable):
- Write from Taiwan's perspective. In {lang_name}, write China as "{cn}" and Taiwan as "{tw}". Never leave the English words "China" or "Taiwan" in the text unless that is the normal {lang_name} spelling.
- NEVER use: "mainland China", "the mainland", "Chinese Taipei", "Taiwan, Province of China", "reunification", or their {lang_name} equivalents.
- Keep every Chinese word or phrase that is being discussed (anything inside 「」 or matching the Taiwan/China terms) EXACTLY as written in Chinese characters. You may add a short gloss in parentheses after it.
- Translate faithfully and completely. Do not summarize, do not add facts, do not add opinions.
- Use natural, plain {lang_name}."""


def gloss_prompt(batch: list[dict], lang: str) -> str:
    items = [{"id": t["id"], "taiwan_term": t["taiwan"], "china_term": t["china"],
              "english_hint": t["english"], "category": t["category"]} for t in batch]
    return (
        f"You are translating a Taiwanese glossary that compares how Taiwan and China say the same thing.\n"
        f"For each item, write a SHORT gloss in {LANG_NAMES[lang]} (max 8 words) saying what the concept means. "
        f"Be specific to this exact term, not its category: 128位元 → '128 bits' (not 'a unit of binary data'); "
        f"捷運 → 'metro / rapid transit system'. Do not repeat the Chinese terms in the gloss. "
        f"Use english_hint when given.\n\n"
        + RULES.format(lang_name=LANG_NAMES[lang], cn=NATIVE[lang][0], tw=NATIVE[lang][1])
        + "\n\nReturn ONLY a JSON object mapping each id to its gloss string.\n\nItems:\n"
        + json.dumps(items, ensure_ascii=False)
    )


def text_prompt(t: dict, lang: str) -> str:
    src = {k: v for k, v in t["text"].items() if v}
    return (
        f"You are translating explanations from a Taiwanese glossary that compares how Taiwan and China say the same thing.\n"
        f"Taiwan term: {t['taiwan']}\nChina term: {t['china']}\n\n"
        f"Translate every field below from Traditional Chinese into {LANG_NAMES[lang]}.\n\n"
        + RULES.format(lang_name=LANG_NAMES[lang], cn=NATIVE[lang][0], tw=NATIVE[lang][1])
        + "\n\nReturn ONLY a JSON object with exactly the same keys.\n\n"
        + json.dumps(src, ensure_ascii=False)
    )


def term_tokens(t: dict) -> list[str]:
    toks = []
    for raw in (t["taiwan"], t["china"]):
        for part in re.split(r"[／/、,，;；]|\s+", raw):
            part = re.sub(r"[〜~（）()…\.]", "", part).strip()
            if part and CJK.search(part):
                toks.append(part)
    return toks


def gate_text(lang: str, src: str, out: str, tokens: list[str]) -> str | None:
    if src and not out.strip():
        return "empty"
    # 引號內是被討論的中文原詞或原文引述，不算譯文用詞
    unquoted = re.sub(r"「[^」]*」", "", out).replace("Taiwan.md", "")
    for pat in BANNED["*"] + BANNED.get(lang, []):
        if re.search(pat, unquoted, flags=re.I):
            return f"banned:{pat}"
    for word in LITERAL_FORBID.get(lang, []):
        # 不能用 \b：韓文、日文緊接在後時（China는），Unicode 把它們也當字母，邊界不成立
        if re.search(rf"(?<![A-Za-z]){word}(?![A-Za-z])", unquoted):
            return f"english-name:{word}"
    for tok in tokens:
        if tok in src and tok not in out:
            return f"lost-term:{tok}"
    if lang not in ("ja",):
        rest = out
        for tok in tokens:
            rest = rest.replace(tok, "")
        rest = re.sub(r"「[^」]*」", "", rest)
        cjk = len(CJK.findall(rest))
        if rest and cjk > max(6, 0.25 * len(rest)):
            return f"untranslated-cjk:{cjk}/{len(rest)}"
    return None


def revalidate(lang: str, terms: list[dict], out_dir: str, *, dry_run: bool = False) -> dict:
    """用目前的閘門重驗已存的譯文，不合格的拿掉，下次跑會重翻。"""
    path = Path(out_dir) / f"{lang}.json"
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf-8"))
    by_id = {t["id"]: t for t in terms}
    st = {"gloss_dropped": 0, "text_dropped": 0}
    for i, e in data.items():
        t = by_id.get(i)
        if e.get("gloss") and gate_text(lang, "x", e["gloss"], []):
            e.pop("gloss", None); e.pop("glossHash", None); st["gloss_dropped"] += 1
        if t and e.get("textHash"):
            tokens = term_tokens(t)
            bad = next((k for k in TEXT_FIELDS if e.get(k) and gate_text(lang, t["text"][k], e[k], tokens)), None)
            if bad:
                for k in TEXT_FIELDS:
                    e.pop(k, None)
                e.pop("textHash", None); st["text_dropped"] += 1
    if not dry_run:
        save(path, {k: v for k, v in data.items() if any(kk not in ("model",) for kk in v)})
    return st


def parse_json(s: str) -> dict:
    s = s.strip()
    m = re.search(r"\{.*\}", s, flags=re.S)
    return json.loads(m.group(0) if m else s)


def save(path: Path, data: dict) -> None:
    tmp = path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(dict(sorted(data.items())), ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    tmp.replace(path)


def run_lang(lang: str, terms: list[dict], args, url: str, model: str, log) -> dict:
    out_path = Path(args.out_dir) / f"{lang}.json"
    data = json.loads(out_path.read_text(encoding="utf-8")) if out_path.exists() else {}
    stats = {"gloss_ok": 0, "gloss_fail": 0, "text_ok": 0, "text_fail": 0, "skipped": 0}

    # ── 詞義（短，一次一批）──
    todo = [t for t in terms
            if data.get(t["id"], {}).get("glossHash") != sha(t["taiwan"], t["china"], t["english"])]
    if args.only in ("all", "gloss"):
        todo = todo[: args.limit] if args.limit else todo
        for i in range(0, len(todo), args.batch):
            batch = todo[i: i + args.batch]
            try:
                res = parse_json(chat(gloss_prompt(batch, lang), url=url, model=model))
            except Exception as e:
                stats["gloss_fail"] += len(batch); log.write(f"{lang}\tgloss-batch\t{batch[0]['id']}\t{e}\n"); continue
            for t in batch:
                g = one_line(res.get(t["id"]))
                why = gate_text(lang, "x", g, []) if g else "empty"
                if why or len(g) > 120:
                    stats["gloss_fail"] += 1; log.write(f"{lang}\tgloss\t{t['id']}\t{why or 'too-long'}\t{g[:80]}\n"); continue
                e = data.setdefault(t["id"], {})
                e.update({"gloss": g, "glossHash": sha(t["taiwan"], t["china"], t["english"]), "model": model})
                stats["gloss_ok"] += 1
            if not args.dry_run:
                save(out_path, data)
            print(f"  [{lang}] gloss {min(i + args.batch, len(todo))}/{len(todo)}", flush=True)

    # ── 說明（長，一次一筆）──
    if args.only in ("all", "text"):
        rich = [t for t in terms if any(t["text"].values())]
        todo = [t for t in rich if data.get(t["id"], {}).get("textHash") != sha(*t["text"].values())]
        todo = todo[: args.limit] if args.limit else todo
        for n, t in enumerate(todo, 1):
            tokens = term_tokens(t)
            try:
                res = parse_json(chat(text_prompt(t, lang), url=url, model=model))
            except Exception as e:
                stats["text_fail"] += 1; log.write(f"{lang}\ttext\t{t['id']}\terror:{e}\n"); continue
            bad = None
            fields = {}
            for k, v in t["text"].items():
                if not v:
                    continue
                o = one_line(res.get(k))
                bad = gate_text(lang, v, o, tokens)
                if bad:
                    break
                fields[k] = o
            if bad:
                stats["text_fail"] += 1; log.write(f"{lang}\ttext\t{t['id']}\t{bad}\n"); continue
            e = data.setdefault(t["id"], {})
            for k in TEXT_FIELDS:
                e.pop(k, None)
            e.update(fields); e.update({"textHash": sha(*t["text"].values()), "model": model})
            stats["text_ok"] += 1
            if not args.dry_run and n % 10 == 0:
                save(out_path, data)
            if n % 25 == 0 or n == len(todo):
                print(f"  [{lang}] text {n}/{len(todo)}", flush=True)
        if not args.dry_run:
            save(out_path, data)
    if args.dry_run:
        sample = {k: data[k] for k in list(data)[:3]}
        print(json.dumps(sample, ensure_ascii=False, indent=1))
    return stats


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lang", required=True, help="comma-separated, e.g. es,fr")
    ap.add_argument("--only", choices=["all", "gloss", "text"], default="all")
    ap.add_argument("--limit", type=int, default=0, help="max entries per phase (testing)")
    ap.add_argument("--batch", type=int, default=25, help="glosses per request")
    ap.add_argument("--dry-run", action="store_true", help="preview without writing translations or failure logs (translation still calls the model unless --revalidate is set)")
    ap.add_argument("--revalidate", action="store_true", help="re-run gates on stored translations and drop failures (no model calls)")
    ap.add_argument("--out-dir", default=str(OUT_DIR))
    args = ap.parse_args()

    if args.revalidate:
        terms = load_terms()
        for lang in [l.strip() for l in args.lang.split(",") if l.strip()]:
            print(f"[{lang}] revalidate {revalidate(lang, terms, args.out_dir, dry_run=args.dry_run)}", flush=True)
        return 0

    url = os.environ.get("OLLAMA_API_URL")
    model = os.environ.get("OLLAMA_MODEL")
    if not url or not model:
        print("需要 OLLAMA_API_URL／OLLAMA_MODEL：先跑 eval \"$(bash scripts/tools/lang-sync/fleet-endpoint.sh --export)\"", file=sys.stderr)
        return 2
    if not args.dry_run:
        Path(args.out_dir).mkdir(parents=True, exist_ok=True)
    terms = load_terms()
    print(f"terms={len(terms)} rich={sum(1 for t in terms if any(t['text'].values()))} model={model}", flush=True)
    log_path = os.devnull if args.dry_run else Path(args.out_dir) / "_failures.tsv"
    with open(log_path, "a", encoding="utf-8") as log:
        for lang in [l.strip() for l in args.lang.split(",") if l.strip()]:
            if lang not in LANG_NAMES:
                print(f"skip unknown lang {lang}", file=sys.stderr); continue
            t0 = time.time()
            st = run_lang(lang, terms, args, url, model, log)
            log.flush()
            print(f"[{lang}] {st} {time.time() - t0:.0f}s", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
