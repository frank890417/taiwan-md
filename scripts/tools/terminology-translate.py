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
  5. 長說明另過 gate_strict：引號裡的短詞（原文有的不能掉、原文沒有的不能冒出來）、三位數以上的數字要在，長度不能短到像漏譯，
     日期與書名不能被改字、句子不能斷在一半、原文的英文字要在，
     原文沒寫「兩岸」時譯文也不能冒出 cross-strait／両岸 這類說法
長說明沒過時，把沒過的欄位連同原因送回模型重翻（--retries，預設 2 次）；還是不過就留空。

不經模型端點、由雲端訂閱的 session 自己翻時：
  python3 scripts/tools/terminology-translate.py --lang en,ja --export-pending > pending.json
  python3 scripts/tools/terminology-translate.py --import-json done.json --import-model claude-opus-5-6
匯入走同一套 gate_strict，沒過的不寫入、列出原因，結束碼 1。

長跑可以切段：--max-seconds 到時就存檔收工，下次從沒翻的接著跑。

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
import unicodedata
import urllib.request
from concurrent.futures import ThreadPoolExecutor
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

# 每語一句示範：原樣保留「」裡的中文詞，後面括號補意思，兩邊直接寫台灣、中國。
# 只用規則描述時，模型常把要討論的詞直接翻掉，讀者就看不到在比哪兩個詞（#2172）。
EXAMPLE_SRC = "台灣說「捷運」，中國說「地鐵」；台灣與中國的差別在選字。"
EXAMPLE = {
    "en": "Taiwan says 「捷運」 (metro), while China says 「地鐵」 (subway); the difference between Taiwan and China lies in the choice of characters.",
    "ja": "台湾では「捷運」（都市鉄道）、中国では「地鐵」（地下鉄）と言う。台湾と中国の違いは漢字の選び方にある。",
    "ko": "대만에서는 「捷運」(도시철도), 중국에서는 「地鐵」(지하철)이라고 한다. 대만과 중국의 차이는 한자 선택에 있다.",
    "es": "En Taiwán se dice 「捷運」 (metro) y en China 「地鐵」 (metro subterráneo); la diferencia entre Taiwán y China está en la elección de los caracteres.",
    "fr": "À Taïwan, on dit 「捷運」 (métro) et en Chine 「地鐵」 (métro souterrain) ; la différence entre Taïwan et la Chine tient au choix des caractères.",
    "de": "In Taiwan sagt man 「捷運」 (Metro), in China 「地鐵」 (U-Bahn); der Unterschied zwischen Taiwan und China liegt in der Wahl der Schriftzeichen.",
    "vi": "Đài Loan nói 「捷運」 (tàu điện đô thị), còn Trung Quốc nói 「地鐵」 (tàu điện ngầm); khác biệt giữa Đài Loan và Trung Quốc nằm ở cách chọn chữ.",
    "id": "Taiwan memakai 「捷運」 (kereta metro), sedangkan Tiongkok memakai 「地鐵」 (kereta bawah tanah); perbedaan antara Taiwan dan Tiongkok terletak pada pilihan aksaranya.",
    "pt": "Em Taiwan se diz 「捷運」 (metrô) e na China 「地鐵」 (metrô subterrâneo); a diferença entre Taiwan e China está na escolha dos caracteres.",
    "hi": "ताइवान में 「捷運」 (मेट्रो) कहते हैं और चीन में 「地鐵」 (भूमिगत रेल); ताइवान और चीन का अंतर अक्षरों के चुनाव में है।",
    "ru": "На Тайване говорят 「捷運」 (метро), а в Китае — 「地鐵」 (подземка); разница между Тайванем и Китаем — в выборе иероглифов.",
    "ar": "يقال في تايوان 「捷運」 (المترو) وفي الصين 「地鐵」 (قطار الأنفاق)؛ والفرق بين تايوان والصين في اختيار الحروف الصينية.",
}

# 中文端 2026-12-14 起不寫「兩岸」（字也帶立場），譯文跟著寫「台灣與中國」。
STRAIT = {
    "en": r"cross[- ]strait|sides of the (?:taiwan )?strait", "ja": r"両岸|兩岸", "ko": r"양안",
    "es": r"(?:ambos|dos) lados del estrecho|a través del estrecho|interestrech", "fr": r"deux rives|inter-?détroit|côtés du détroit",
    "de": r"beiderseits der|seiten der (?:taiwan|meer)|cross-strait", "vi": r"hai bờ", "id": r"(?:kedua|dua) sisi selat|lintas selat",
    "pt": r"(?:ambos|dois) os? ?lados do estreito|através do estreito", "hi": r"जलडमरूमध्य",
    "ru": r"(?:обоих|двух|оба|обеих) (?:берег|сторон)\w* (?:Тайваньского )?пролива|двух берегов", "ar": r"ضفتي|جانبي المضيق",
}
# 模型常認錯的專名與本站行話：原文出現才放進提示，請模型照這個意思寫成目標語言。
NAMES = {
    "重編國語辭典修訂本": "Revised Mandarin Chinese Dictionary (Taiwan's Ministry of Education)",
    "臺灣台語常用詞辭典": "Dictionary of Frequently-Used Taiwanese Taigi (Taiwan's Ministry of Education)",
    "中央社": "Central News Agency (CNA, Taiwan)", "聯合報": "United Daily News (Taiwan)",
    "自由時報": "Liberty Times (Taiwan)", "樂詞網": "the term bank of Taiwan's National Academy for Educational Research",
    "消基會": "Consumers' Foundation (Taiwan)", "台語": "Taiwanese (Taigi)",
    "閩南語": "Taiwanese (Taigi) when it is the language spoken in Taiwan, Hokkien elsewhere",
    "支語海巡": "a sweep for China-origin wording", "支語": "China-origin wording",
    "誠信標註": "note on the evidence", "誤判翻案": "a word wrongly labelled as China-origin, now corrected",
    "臺大醫院": "National Taiwan University Hospital", "台大醫院": "National Taiwan University Hospital",
    "池上": "Chishang", "愛玉": "aiyu jelly", "公視": "Public Television Service (PTS, Taiwan)", "哲宇": "Che-Yu",
    "脫單": "getting into a relationship, no longer single", "查證不成立": "checked, and the claim does not hold up",
    "奮進號": "Endeavour", "轉換器": "the site's wording converter",
}
# 最常出現的書名直接給譯名：用英文提示時，日、韓文會照抄出 China／Taiwan（#2172 試做）。
DICT_TITLE = {
    "en": "Dictionary of Common Words in Taiwan and China", "ja": "台湾・中国常用語辞典", "ko": "대만·중국 상용어 사전",
    "es": "Diccionario de palabras comunes de Taiwán y China", "fr": "Dictionnaire des mots courants de Taïwan et de Chine",
    "de": "Wörterbuch gebräuchlicher Wörter in Taiwan und China", "vi": "Từ điển từ thông dụng Đài Loan và Trung Quốc",
    "id": "Kamus Kata Umum Taiwan dan Tiongkok", "pt": "Dicionário de palavras comuns de Taiwan e da China",
    "hi": "ताइवान और चीन के सामान्य शब्दों का शब्दकोश", "ru": "Словарь общеупотребительных слов Тайваня и Китая",
    "ar": "قاموس الكلمات الشائعة في تايوان والصين",
}
# 上面的英文提示被原樣抄進非英文譯文，就是沒翻。
HINT_LEAK = re.compile(r"(?:China|PRC)-origin|note on the evidence|wording converter|wrongly labelled|term bank", re.I)
# 匯入來源的署名不是說明內容，頁面也不顯示（#2717），不送去翻。
IMPORT_CREDIT = re.compile(r"(?:^|\s+)(?:原始)?來源[:：]\s*caris-events/invade\s*\(CC0\)[\s;；,，.。]*")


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


def source_fields(t: dict) -> dict:
    """要翻的欄位：空的、只剩匯入署名的不算。"""
    out = {}
    for k, v in t["text"].items():
        v = IMPORT_CREDIT.sub(" ", v).strip()
        if v:
            out[k] = v
    return out


def quoted_terms(src: str) -> list[str]:
    """「」裡被討論的短詞。帶句讀或太長的是引述句，可以翻，不列入；
    「陸也作『衛生間』」這種辭典附註只留裡面的詞，「台灣不用」這種半句話照意思翻。"""
    found = re.findall(r"「([^「」『』]{1,12})」|『([^「」『』]{1,12})』", src)
    found = [a or b for a, b in found]
    found = [q for q in found if not re.match(r"(?:台灣|臺灣|中國)(?:不|也|都|只)", q)]
    return list(dict.fromkeys(q for q in found if CJK.search(q) and not re.search(r"[，。？！；、：…]", q)))


def keep_terms(src: str, tokens: list[str]) -> list[str]:
    return list(dict.fromkeys(quoted_terms(src) + [t for t in tokens if discussed(t, src)]))


def text_prompt(t: dict, lang: str, retry: dict | None = None) -> str:
    """retry：{欄位: (上次譯文, 沒過的原因)}，只重翻那幾欄。"""
    src = {k: v for k, v in source_fields(t).items() if retry is None or k in retry}
    tokens = term_tokens(t)
    joined = " ".join(src.values())
    names = {}
    for k, v in NAMES.items():
        if k in joined:
            names[k] = v.replace("China-origin", "PRC-origin").replace("Taiwan's ", "") if lang != "en" else v
    if "兩岸常用詞典" in joined:
        names["兩岸常用詞典"] = DICT_TITLE[lang]
    if "支語海巡" in names:
        names.pop("支語", None)
    keep = {k: keep_terms(v, tokens) for k, v in src.items()}
    name = LANG_NAMES[lang]
    out = (
        f"You are translating explanations from a Taiwanese glossary that compares how Taiwan and China say the same thing.\n"
        f"Readers do not read Chinese, but they must SEE the Chinese words being compared.\n"
        f"Taiwan term: {t['taiwan']}\nChina term: {t['china']}\n"
        + (f"Meaning: {t['english']}\n" if t["english"] else "")
        + f"\nTranslate every field below from Traditional Chinese into {name}.\n\n"
        + RULES.format(lang_name=name, cn=NATIVE[lang][0], tw=NATIVE[lang][1])
        + f"""
- must_keep lists, per field, the Chinese strings that MUST appear in your translation character for character (Traditional Chinese, never converted to {name} spelling or to other character forms). Write each as 「詞」 followed by a short {name} meaning in parentheses the first time.
- Everything else must be in {name}: translate ordinary sentences, category labels and long quotations. Keep book titles 《》 in Chinese and add the {name} meaning in parentheses.
- Where the source says 大陸, 中國大陸 or 大陸用語, write {name} for "China" / "usage in China". Where it says 台灣與中國, name both; do not write "cross-strait".
- Keep every number, year, date and example. Do not skip any clause.
- Never put Chinese text inside 「」 that is not in the source. Do not invent romanization. If you are not sure of the established {name} form of a name, keep the Chinese name.
- Plain text only: no Markdown, no LaTeX; keep arrows as →.

Example source: {EXAMPLE_SRC}
Example {name}: {EXAMPLE[lang]}"""
        + (f"\n\nNames and house terms (write the meaning in {name}; never copy these English hints into {name} text): " + json.dumps(names, ensure_ascii=False) if names else "")
        + "\n\nReturn ONLY a JSON object with exactly the same keys as source.\n\nmust_keep:\n"
        + json.dumps(keep, ensure_ascii=False) + "\n\nsource:\n" + json.dumps(src, ensure_ascii=False)
    )
    if retry:
        out += "\n\nYour previous translation was rejected. Fix exactly these problems and return the full corrected fields:\n"
        for k, (prev, why) in retry.items():
            out += f"- {k}: {explain(why, lang)}\n  previous: {prev}\n"
    return out


def explain(why: str, lang: str) -> str:
    kind, _, what = why.partition(":")
    return {
        "empty": "the field is missing or empty; translate it",
        "banned": f"it uses a forbidden expression (pattern {what}); write simply {NATIVE[lang][0]} or {NATIVE[lang][1]}",
        "strait": f"it says cross-strait / both sides of the strait; name {NATIVE[lang][1]} and {NATIVE[lang][0]} instead",
        "english-name": f"it leaves the English word {what}; use the {LANG_NAMES[lang]} name",
        "lost-term": f"the Chinese string {what} is missing; write 「{what}」 in Chinese characters",
        "invented-term": f"「{what}」 is not in the source; copy the Chinese string exactly from the source",
        "hint-leak": f"it copies the English hint '{what}'; express it in {LANG_NAMES[lang]}",
        "lost-number": f"the number {what} is missing",
        "changed-date": f"the date {what} is not in the source; copy dates exactly",
        "left-chinese": f"the sentence containing {what} is still Chinese; translate it into Japanese",
        "half-converted": f"「{what}」 mixes Chinese characters and Hangul inside one word; write the whole word in {LANG_NAMES[lang]}",
        "lost-latin": f"the word {what}, written in Latin letters in the source, is missing; keep it",
        "unfinished": "the last sentence is cut off; finish it",
        "too-short": "parts of the source are missing; translate every clause",
        "untranslated-cjk": f"too much Chinese is left; only must_keep strings and book titles stay in Chinese, translate the rest into {LANG_NAMES[lang]}",
    }.get(kind, why)


def discussed(tok: str, src: str) -> bool:
    """這個詞在這一欄是被拿來討論的（在引號裡，或「台灣說帥、帥氣」這種列舉），不是普通行文。
    「替代品」裡的「替代」、「台灣大學畢業典禮」的「畢業典禮」照意思翻就好，硬留會逼模型多塞一句。"""
    if tok not in src:
        return False
    if any(tok in q for q in re.findall(r"「([^」]*)」", src)):
        return True
    t = re.escape(tok)
    if re.match(rf"{t}(?=是|指|即|[，。（]|$)", src.strip()):  # 開頭就拿它當主詞，或整欄就是這個詞
        return True
    return bool(re.search(rf"(?:[說稱叫作寫用]|稱為|譯為|譯成|就是)(?:[^，。；「」]{{0,8}}、)*{t}(?=[，。；、（）]|$)", src))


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
    # 引號內是被討論的中文原詞或原文引述、《》是書名（《大陸用語檢索手冊》），不算譯文用詞
    unquoted = re.sub(r"「[^」]*」|《[^》]*》", "", out).replace("Taiwan.md", "")
    for pat in BANNED["*"] + BANNED.get(lang, []):
        if re.search(pat, unquoted, flags=re.I):
            return f"banned:{pat}"
    for word in LITERAL_FORBID.get(lang, []):
        # 不能用 \b：韓文、日文緊接在後時（China는），Unicode 把它們也當字母，邊界不成立
        if re.search(rf"(?<![A-Za-z]){word}(?![A-Za-z])", unquoted):
            return f"english-name:{word}"
    for tok in tokens:
        if tok not in out and discussed(tok, src):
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


def digits(s: str) -> str:
    """千分位拿掉、印地文與阿拉伯文數字換成 0-9，方便比對。"""
    s = "".join(str(unicodedata.digit(c)) if c.isdigit() and unicodedata.digit(c, None) is not None else c for c in s)
    return re.sub(r"(?<=\d)[,.\u00a0\u202f\u066c ](?=\d{3}(?!\d))", "", s)


def gate_strict(lang: str, src: str, out: str, tokens: list[str]) -> str | None:
    """新翻的長說明用：原閘門之外再擋漏引號詞、漏數字、漏句、「兩岸」說法。--revalidate 不用這支。"""
    # YAML 折行會在「、」後面留一個空格（「清淡、 不複雜」），比對前收掉
    src = re.sub(r"(?<=[，。、；：！？（）「」《》]) +(?=[一-鿿（「《])", "", src)
    why = gate_text(lang, src, out, tokens)
    if why:
        return why
    for q in quoted_terms(src):
        if q not in out:
            return f"lost-term:{q}"
    for q in re.findall(r"「([^「」]{1,12})」", out):
        # 引號裡的中文只能來自原文：擋寫錯字（擺爛→擺欄）與自己加的詞
        if CJK.search(q) and not re.search(r"[ぁ-ヿ]", q) and q.strip(" ，。") not in src:
            return f"invented-term:{q}"
    if lang != "en" and (m := HINT_LEAK.search(out)):
        return f"hint-leak:{m.group(0)}"
    if not re.search("兩岸|海峽", src) and re.search(STRAIT[lang], re.sub(r"「[^」]*」", "", out), flags=re.I):
        return "strait:"
    have = digits(out)
    for n in re.findall(r"(?<!\d)\d{3,}(?![\d萬億千百])", digits(src)):
        if n not in have:
            return f"lost-number:{n}"
    src_d = digits(src)
    for d in re.findall(r"(?<!\d)\d{4}-\d{2}(?:-\d{2})?(?!\d)", have):
        if d not in src_d:  # 2026-12 被寫成 2026-11
            return f"changed-date:{d}"
    for b in re.findall(r"《([^《》]+)》", out):  # 書名留中文就要一字不差
        if CJK.search(b) and lang != "ja" and b not in src:
            return f"invented-term:{b}"
    if lang != "ja":  # 不管用哪種引號，留下的中文都要在原文找得到（身體很誠實→身體卻很誠實）
        for run in re.findall(r"[一-鿿]{2,}", out):
            if run not in src:
                return f"invented-term:{run}"
    if lang == "ja" and (m := re.search("屬於|沒有|這個|這些|他們|還是|因為", re.sub(r"「[^」]*」|『[^』]*』|《[^》]*》|〈[^〉]*〉|（[^）]*）", "", out))):
        return f"left-chinese:{m.group(0)}"  # 日文漢字多，閘門 4 不管日文，整句沒翻會溜過去
    if m := re.search(r"[一-鿿][가-힣][一-鿿]", out):  # 誤판翻案：一個詞翻一半
        return f"half-converted:{m.group(0)}"
    for w in re.findall(r"(?<![A-Za-z0-9/._-])[A-Za-z]{3,}(?![A-Za-z0-9/._-])", re.sub(r"https?://\S+", "", src)):
        # 「for 迴圈、while 迴圈」只剩 while；縮寫（OOP→POO）與 issue 這類有當地說法的不算
        if not w.isupper() and w.lower() not in ("issue", "china", "taiwan") and w.lower() not in out.lower():
            return f"lost-latin:{w}"
    if re.search(r"[。！？]$", src) and not re.search(r"[.。!！?？।؟…)）」』》\"”“»]$", out):
        return f"unfinished:{out[-12:]}"
    if len(src) >= 40 and len(out) < len(src) * (0.8 if lang in ("ja", "ko") else 1.3):
        return f"too-short:{len(out)}/{len(src)}"
    return None


def tidy(s) -> str:
    """模型偶爾把箭頭寫成 LaTeX（\\r 還會被 JSON 吃成換行），或夾 Markdown 星號。"""
    s = re.sub(r"\$\s*(?:\\r|\r|\\)?(?:r?ightarrow|to)\s*\$", "→", str(s or ""))
    return one_line(re.sub(r"\*+(?=\S)([^*]+?)\*+", r"\1", s))


def translate_text(t: dict, lang: str, *, url: str, model: str, retries: int) -> tuple[dict, dict, int]:
    """回（過關的欄位, {欄位: 沒過原因}, 用了幾次呼叫）。只把沒過的欄位送回去重翻。"""
    src, tokens = source_fields(t), term_tokens(t)
    good: dict = {}
    retry: dict | None = None
    calls = 0
    for _ in range(retries + 1):
        calls += 1
        try:
            res = parse_json(chat(text_prompt(t, lang, retry), url=url, model=model))
        except ValueError:  # 回傳不是合法 JSON：當成整批沒翻，再試一次
            res = {}
        bad = {}
        for k in (retry or src):
            o = tidy(res.get(k))
            why = gate_strict(lang, src[k], o, tokens)
            if why:
                bad[k] = (o, why)
            else:
                good[k] = o
        if not bad:
            return good, {}, calls
        retry = bad
    return good, {k: why for k, (_, why) in retry.items()}, calls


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
    tmp.write_text(json.dumps(dict(sorted(data.items())), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)


def pending(lang: str, terms: list[dict], out_dir: str) -> list[dict]:
    """還沒有長說明譯文的詞（從沒翻過，或上次沒過）；中文改過的舊譯文不算。"""
    path = Path(out_dir) / f"{lang}.json"
    data = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    return [t for t in terms if source_fields(t) and not data.get(t["id"], {}).get("textHash")]


def import_texts(path: str, terms: list[dict], out_dir: str, model: str, dry_run: bool = False) -> dict:
    """收人工或雲端訂閱翻好的長說明：{id: {lang: {欄位: 譯文}}}。過 gate_strict 才寫入，沒過的不寫並列出原因。"""
    batch = json.loads(Path(path).read_text(encoding="utf-8"))
    by_id = {t["id"]: t for t in terms}
    stats: dict = {"ok": 0, "fail": []}
    store: dict = {}
    for tid, langs in batch.items():
        t = by_id.get(tid)
        for lang, res in langs.items():
            if not t or lang not in LANG_NAMES:
                stats["fail"].append((lang, tid, "unknown-id-or-lang")); continue
            src, tokens = source_fields(t), term_tokens(t)
            fields = {k: tidy(res.get(k)) for k in src}
            bad = {k: w for k in src if (w := gate_strict(lang, src[k], fields[k], tokens))}
            if bad:
                stats["fail"].append((lang, tid, "；".join(f"{k}={w}" for k, w in bad.items()))); continue
            if lang not in store:
                f = Path(out_dir) / f"{lang}.json"
                store[lang] = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
            e = store[lang].setdefault(tid, {})
            for k in TEXT_FIELDS:
                e.pop(k, None)
            e.update(fields); e.update({"textHash": sha(*t["text"].values()), "model": model})
            stats["ok"] += 1
    if not dry_run:
        for lang, data in store.items():
            save(Path(out_dir) / f"{lang}.json", data)
    return stats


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
        # 從沒翻過的先、短的先：同樣的算力補到最多張卡
        todo.sort(key=lambda t: (bool(data.get(t["id"], {}).get("textHash")), sum(map(len, source_fields(t).values()))))
        todo = todo[: args.limit] if args.limit else todo
        if args.ids:
            want = set(args.ids.split(","))
            todo = [t for t in rich if t["id"] in want]
        deadline = time.time() + args.max_seconds if args.max_seconds else float("inf")

        def work(t):
            if time.time() > deadline:
                return t, None
            try:
                return t, translate_text(t, lang, url=url, model=model, retries=args.retries)
            except Exception as e:
                return t, ({}, {"_": f"error:{e}"}, 0)

        with ThreadPoolExecutor(args.workers) as pool:
            for n, (t, res) in enumerate(pool.map(work, todo), 1):
                if res is None:
                    stats["skipped"] += 1; continue
                fields, bad, _calls = res
                if bad:
                    stats["text_fail"] += 1
                    log.write(f"{lang}\ttext\t{t['id']}\t{'；'.join(f'{k}={w}' for k, w in bad.items())}\n"); continue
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
    ap.add_argument("--lang", default="", help="comma-separated, e.g. es,fr")
    ap.add_argument("--only", choices=["all", "gloss", "text"], default="all")
    ap.add_argument("--limit", type=int, default=0, help="max entries per phase (testing)")
    ap.add_argument("--ids", default="", help="comma-separated term ids; re-translate these explanations only")
    ap.add_argument("--retries", type=int, default=2, help="re-ask with the rejection reason, per explanation")
    ap.add_argument("--workers", type=int, default=1, help="parallel explanation requests")
    ap.add_argument("--max-seconds", type=int, default=0, help="stop starting new explanations after this long, per language")
    ap.add_argument("--batch", type=int, default=25, help="glosses per request")
    ap.add_argument("--dry-run", action="store_true", help="preview without writing translations or failure logs (translation still calls the model unless --revalidate is set)")
    ap.add_argument("--revalidate", action="store_true", help="re-run gates on stored translations and drop failures (no model calls)")
    ap.add_argument("--out-dir", default=str(OUT_DIR))
    ap.add_argument("--export-pending", action="store_true", help="print untranslated explanations as JSON {id: {need, keep, src}} (no model calls)")
    ap.add_argument("--import-json", default="", help="write translations from {id: {lang: {field: text}}}, only those passing the gates (no model calls)")
    ap.add_argument("--import-model", default="", help="model name recorded with --import-json")
    args = ap.parse_args()

    if args.import_json:
        if not args.import_model:
            ap.error("--import-json 要一起給 --import-model（記下是誰翻的）")
        st = import_texts(args.import_json, load_terms(), args.out_dir, args.import_model, args.dry_run)
        for lang, tid, why in st["fail"]:
            print(f"FAIL {lang}\t{tid}\t{why}")
        print(f"import ok={st['ok']} fail={len(st['fail'])}")
        return 1 if st["fail"] else 0
    if not args.lang:
        ap.error("--lang 必填")
    if args.export_pending:
        out: dict = {}
        terms = load_terms()
        for lang in [l.strip() for l in args.lang.split(",") if l.strip()]:
            for t in pending(lang, terms, args.out_dir):
                row = out.setdefault(t["id"], {"need": [], "taiwan": t["taiwan"], "china": t["china"], "english": t["english"],
                                               "keep": {k: keep_terms(v, term_tokens(t)) for k, v in source_fields(t).items()},
                                               "src": source_fields(t)})
                row["need"].append(lang)
        print(json.dumps(out, ensure_ascii=False, indent=1))
        return 0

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
