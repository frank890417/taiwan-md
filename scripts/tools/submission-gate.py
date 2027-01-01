#!/usr/bin/env python3
"""submission-gate.py — 投稿標準檢查（新文章與大改）。

標準本文：docs/editorial/SUBMISSION-STANDARD.md（門檻改這裡的常數時一起改那份）。

安全前提：PR 內容是不可信輸入。本程式只用 `git show <head>:<path>` 把文章當
「資料」讀，從不 checkout、不 import、不執行 PR 的任何檔案；程式本身由呼叫端
（workflow）從主線版本取得。

沿用既有工具，不另造：腳註格式／AI 殘留／AI 腔分數走 article_health 的 plugin，
引語對來源走 audit-quotes.py。

用法：
  python3 scripts/tools/submission-gate.py --base <sha> --head <sha> [--out report.md]
  python3 scripts/tools/submission-gate.py --file knowledge/People/某人.md [--ref HEAD]
退出碼：0 通過或不適用；1 未達標；2 檢查器自己壞了（視同紅燈）。
"""
from __future__ import annotations

import argparse
import difflib
import importlib.util
import ipaddress
import re
import socket
import subprocess
import sys
import tempfile
import traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import unquote, urlsplit

TOOLS = Path(__file__).resolve().parent
sys.path.insert(0, str(TOOLS))

from lib.article_health.checks import ai_residue, footnote_format, prose_health  # noqa: E402
from lib.article_health.loader import load_target  # noqa: E402

# ── 門檻（數據依據見 docs/editorial/SUBMISSION-STANDARD.md 附錄）──────────
MIN_FOOTNOTES = 5
MIN_DOMAINS = 5
# 以下只提醒，不影響投稿結果
MIN_CJK = 2000
MIN_SECTIONS = 6
MIN_PARAGRAPHS = 20
MIN_IMAGES = 1  # 含封面
# 2027-01-01 元旦新制教訓：無封面圖的文章 OG 是純文字、分享出去沒圖。
# 封面與配圖數量維持提醒（不擋投稿），但提醒要講明後果與分級建議。
RECOMMENDED_IMAGES = ((4500, 3), (2000, 2))  # (中文字數門檻, 建議圖數含封面)
# dataviz：單篇上限同 docs/editorial/graph.md §九（精選文 8）。
MAX_VIZ_MODULES, MAX_VIZ_MODULES_FEATURED = 4, 8
# 數據型文章判定：有資料表，或制度/經濟類且數字密集。敘事型文章不因年份多被誤報。
DATA_CATEGORIES = {"Economy", "Society", "Politics", "Technology"}
DATA_TABLE_ROWS, DATA_NUMBERS = 5, 40
DESC_MIN, DESC_MAX = 50, 160  # description 同時是 OG 與搜尋摘要
MAX_PROSE_SCORE = 6
MAX_EMDASH, MAX_SEMICOLON = 15, 12  # 同 ci-deploy 既有硬門檻
# 大改＝新增中文字 ≥ 1500 且占改後全文 ≥ 40%
MAJOR_ADDED_CJK, MAJOR_ADDED_RATIO = 1500, 0.40

CATEGORIES = (
    "About|Art|Culture|Economy|Food|Geography|History|Lifestyle|Music|Nature|"
    "People|Politics|Society|Technology"
)
RE_ARTICLE = re.compile(rf"^knowledge/(?:{CATEGORIES})/[^/_][^/]*\.md$")
RE_CJK = re.compile(r"[㐀-鿿]")
RE_DEF = re.compile(r"^\[\^([^\]\s]+)\]:\s*(.*)$")
RE_REF = re.compile(r"\[\^([^\]\s]+)\](?!:)")
RE_URL = re.compile(r"\]\(<?(https?://(?:[^\s()<>]|\([^\s()]*\))+)>?\)")
RE_REF_SECTION = re.compile(r"^#{2,3}\s*(?:參考資料|延伸閱讀|資料來源|圖片來源|參考文獻|相關主題)")
RE_HEADING = re.compile(r"^(#{1,6})[ \t]+")
# 同文章渲染器的粗體延伸閱讀標記，冒號與後續內容皆可省略。
RE_BOLD_READING = re.compile(r"^\*\*延伸閱讀\*\*")
RE_MD_IMG = re.compile(r"!\[[^\]]*\]\(\s*<?([^)\s>]+)>?[^)]*\)")
RE_HTML_IMG = re.compile(r"<img\b[^>]*?\bsrc=[\"']([^\"']+)", re.I)
RE_LICENSE = re.compile(
    r"CC0|CC[ -]?BY|Creative Commons|Public Domain|公有領域|公共領域|資料開放|開放授權|公開授權|"
    r"OGDL|GFDL|Attribution|授權|自攝|作者拍攝|合理使用|fair[ -]use",
    re.I,
)
MARKER = "<!-- twmd-submission-standard -->"
MAX_URLS = 200


def cjk(s: str) -> int:
    return len(RE_CJK.findall(s))


def safe(s: str, limit: int = 60) -> str:
    """PR 來的字串進留言前：拿掉會逃出行內程式碼、@ 人、插 HTML 的字元。"""
    s = re.sub(r"[`<>\r\n\t|\x00-\x1f]", " ", str(s)).replace("@", "＠").strip()
    return "`" + (s[:limit] + "…" if len(s) > limit else s or " ") + "`"


# ── git（只讀資料）────────────────────────────────────────────────────────
def git(*args: str) -> str:
    r = subprocess.run(
        ["git", "-c", "core.quotepath=false", *args], capture_output=True, check=True
    )
    return r.stdout.decode("utf-8", "replace")


def show(ref: str, path: str) -> str:
    return git("show", f"{ref}:{path}")


def exists(ref: str, path: str) -> bool:
    r = subprocess.run(["git", "cat-file", "-s", f"{ref}:{path}"], capture_output=True)
    return r.returncode == 0 and int(r.stdout or 0) > 0


def added_cjk(old: str, new: str) -> int:
    a, b = old.splitlines(), new.splitlines()
    total = 0
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == "insert":
            total += cjk("".join(b[j1:j2]))
        elif tag == "replace":
            # 行內小修（錯字、加一條腳註）只算真的多出來的字
            x, y = "".join(a[i1:i2]), "".join(b[j1:j2])
            for t, _, _, k1, k2 in difflib.SequenceMatcher(None, x, y, autojunk=False).get_opcodes():
                if t in ("insert", "replace"):
                    total += cjk(y[k1:k2])
    return total


def classify(base: str, head: str) -> tuple[list[tuple[str, str]], list[tuple[str, str]]]:
    """回傳（要檢查的 [(path, 原因)], 略過的 [(path, 原因)]）。"""
    mb = git("merge-base", base, head).strip()
    fields = git("diff", "--name-status", "-z", "-M", mb, head).split("\0")
    check, skip, i = [], [], 0
    while i < len(fields) - 1:
        st = fields[i]
        if st[0] in "RC":
            old, new = fields[i + 1], fields[i + 2]
            i += 3
        else:
            old = new = fields[i + 1]
            i += 2
        if st[0] == "D" or not RE_ARTICLE.match(new):
            continue
        if st[0] in "AC":
            check.append((new, "新文章"))
            continue
        text = show(head, new)
        add = added_cjk(show(mb, old), text)
        ratio = add / max(cjk(text), 1)
        if add >= MAJOR_ADDED_CJK and ratio >= MAJOR_ADDED_RATIO:
            check.append((new, f"大改（新增 {add} 字，占全文 {ratio:.0%}）"))
        else:
            skip.append((new, f"小修（新增 {add} 字，占全文 {ratio:.0%}）"))
    return check, skip


# ── 文章解析 ──────────────────────────────────────────────────────────────
def parse(text: str):
    lines = text.replace("\r\n", "\n").split("\n")
    fm: dict[str, tuple[int, str]] = {}
    start = 0
    if lines and lines[0].strip() == "---":
        for n in range(1, len(lines)):
            if lines[n].strip() == "---":
                start = n + 1
                break
            m = re.match(r"^(\w+):\s*(.*)$", lines[n])
            if m:
                fm[m.group(1)] = (n + 1, m.group(2).strip().strip("'\""))
    body, defs, fence, comment = [], {}, False, False
    for n in range(start, len(lines)):
        s = lines[n]
        if s.lstrip().startswith("```"):
            fence = not fence
            continue
        if fence:
            continue
        if comment:
            if "-->" not in s:
                continue
            s, comment = s.split("-->", 1)[1], False
        s = re.sub(r"<!--.*?-->", "", s)
        if "<!--" in s:
            s, comment = s.split("<!--", 1)[0], True
        m = RE_DEF.match(s)
        if m:
            defs.setdefault(m.group(1), (n + 1, m.group(2)))
            continue
        body.append((n + 1, s))
    return fm, body, defs


def main_lines(body):
    """正文（到參考資料／延伸閱讀之前）。"""
    out = []
    for n, s in body:
        if RE_REF_SECTION.match(s):
            break
        out.append((n, s))
    return out


def body_footnote_refs(body) -> set[str]:
    """排除文末資料區塊，後續同級或更高級的正文標題可恢復計數。"""
    refs = set()
    appendix_level = 0
    for _, line in body:
        heading = RE_HEADING.match(line)
        level = len(heading[1]) if heading else 0
        if level and level <= appendix_level:
            appendix_level = 0
        if appendix_level:
            continue
        if RE_REF_SECTION.match(line) or RE_BOLD_READING.match(line):
            appendix_level = level or 2
            continue
        refs.update(RE_REF.findall(line))
    return refs


def paragraphs(main) -> int:
    n, buf = 0, []
    for _, s in main + [(0, "")]:
        if s.strip():
            buf.append(s.strip())
            continue
        if buf and not re.match(r"(#|>|\||[-*]\s|\d+\.\s|!\[|<|_|---)", buf[0]):
            n += cjk("".join(buf)) >= 40
        buf = []
    return n


def image_list(fm, body):
    """[(行號, src, 同段授權文字)]，封面在前。"""
    out = []
    cover_line, cover = fm.get("image", (0, ""))
    if cover:
        out.append((cover_line, cover, " ".join(fm.get(k, (0, ""))[1] for k in ("imageLicense",)), True))
    for i, (n, s) in enumerate(body):
        for src in RE_MD_IMG.findall(s) + RE_HTML_IMG.findall(s):
            after = [s] + [x for _, x in body[i + 1 : i + 6] if x.strip()][:2]
            near = [after[0]]
            for x in after[1:]:
                if RE_MD_IMG.search(x) or x.startswith("#"):
                    break
                near.append(x)
            out.append((n, src, " ".join(near), False))
    return out


# ── 網路（只讀公開網址）──────────────────────────────────────────────────
def guard_network() -> None:
    """PR 給的網址不能打到內網／中繼資料位址；轉址也走這裡，一併擋。"""
    real = socket.getaddrinfo

    def checked(host, *a, **k):
        res = real(host, *a, **k)
        for r in res:
            if not ipaddress.ip_address(r[4][0].split("%")[0]).is_global:
                raise OSError("非公開位址")
        return res

    socket.getaddrinfo = checked


def load_audit_quotes():
    spec = importlib.util.spec_from_file_location("audit_quotes", TOOLS / "audit-quotes.py")
    mod = importlib.util.module_from_spec(spec)
    sys.modules["audit_quotes"] = mod
    spec.loader.exec_module(mod)
    return mod


def recheck_status(url: str, timeout: float = 15.0) -> int:
    """換一種請求方式再問一次（不冒充瀏覽器的 UA、只取開頭）。回 HTTP 狀態碼，問不到回 0。"""
    import urllib.error
    import urllib.request

    from lib.article_health.checks.footnote_url import _encode, _ssl_context

    req = urllib.request.Request(
        _encode(url),
        headers={"User-Agent": "curl/8.7.1", "Accept": "*/*", "Range": "bytes=0-2047"},
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=_ssl_context()) as r:
            return r.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception:  # noqa: BLE001
        return 0


def check_sources(text, body, defs, fails, manual, notes):
    aq = load_audit_quotes()
    urls: dict[str, str] = {}
    for k, (_, d) in defs.items():
        m = RE_URL.search(d)
        if m:
            urls[k] = m.group(1)
    uniq = sorted(set(urls.values()))
    if len(uniq) > MAX_URLS:
        manual.append(f"網址超過 {MAX_URLS} 個，後面 {len(uniq) - MAX_URLS} 個機器沒開。")
        uniq = uniq[:MAX_URLS]

    def get(u):
        try:
            if urlsplit(u).scheme not in ("http", "https"):
                raise ValueError
            return aq.fetch_url(u, timeout=15.0, retries=1)
        except Exception:  # noqa: BLE001
            return aq.Source(u, False, "網址無法解析")

    with ThreadPoolExecutor(max_workers=6) as ex:
        src = dict(zip(uniq, ex.map(get, uniq)))
    for k, u in urls.items():
        s = src.get(u)
        if s is None:
            continue
        line = defs[k][0]
        if s.reason in ("HTTP 404", "HTTP 410"):
            again = recheck_status(u)
            if again in (404, 410):
                fails.setdefault("正確性", []).append(
                    f"第 {line} 行 腳註 {safe('^' + k, 20)} 的連結打不開（兩種方式都回 404／410）：{safe(u, 100)}。請換成打得開的來源，或附網頁典藏版網址。"
                )
            else:
                manual.append(
                    f"第 {line} 行 腳註 {safe('^' + k, 20)} 請人工確認連結：一次回 {s.reason}，複查回 {again or '連不上'}，可能是網站擋爬蟲。"
                )
        elif not s.comparable:
            why = s.reason if not s.ok else "抓到的中文內容太少（可能是外文、動態網頁或登入牆）"
            manual.append(f"第 {line} 行 腳註 {safe("^" + k, 20)} 機器讀不到來源內容（{safe(why, 50)}）。")

    # 引語與數字對來源
    atoms, uncited = aq.extract_quotes(text, 10)
    atoms = [a for a in atoms if all(urls.get(m) in src or m not in urls for m in a.marks)]
    aq.judge(atoms, {k: u for k, u in urls.items() if u in src}, src)
    hit = 0
    for a in atoms:
        if a.status == "HIT":
            hit += 1
            continue
        why = {
            "ELSEWHERE": "所掛腳註的來源找不到這句，另一條腳註的來源有，可能掛錯",
            "MISS": "所掛腳註的來源找不到這句原文",
        }.get(a.status, "來源讀不到，沒辦法比對")
        manual.append(f"第 {a.line} 行引語{safe('「' + a.text + '」', 40)}：{why}。")
    if uncited:
        manual.append(f"有 {uncited} 段引號內容沒有掛腳註，請補上出處。")
    num_miss, num_hit = [], 0
    for n, s in body:
        pos = 0
        for m in aq.RE_MARKS.finditer(s):
            seg, pos = s[pos : m.start()], m.end()
            sents = aq.RE_SENTENCE.findall(seg)
            if not sents:
                continue
            marks = aq.RE_ONE_MARK.findall(m.group(0))
            pool = [src[urls[k]] for k in marks if k in urls and urls[k] in src]
            if not pool or not all(p.comparable for p in pool):
                continue
            for num in re.findall(r"\d[\d,]*(?:\.\d+)?", aq.display_text(sents[-1])):
                d = aq.norm(num)
                if len(d) < 3:
                    continue
                if any(d in p.text for p in pool):
                    num_hit += 1
                else:
                    num_miss.append(f"第 {n} 行的數字 {safe(num, 20)}：所掛來源頁上找不到同樣寫法。")
    manual.extend(num_miss)
    notes.append(
        f"機器比對：{len(uniq)} 個來源網址開過；引語 {hit} 段、數字 {num_hit} 個在所掛來源頁上找得到相同字串"
        "（只代表字在那裡，不代表內容已查證）。"
    )


# ── 單篇檢查 ──────────────────────────────────────────────────────────────
def check_article(ref: str, path: str, network: bool):
    text = show(ref, path)
    fails: dict[str, list[str]] = {}
    manual: list[str] = []
    notes: list[str] = []

    def fail(group, msg):
        fails.setdefault(group, []).append(msg)

    if len(text) > 1_000_000:
        fail("篇幅", "檔案超過 1 MB，請拆篇。")
        return fails, manual, notes, {}
    fm, body, defs = parse(text)
    main = main_lines(body)

    # 腳註
    refs: dict[str, int] = {}
    for n, s in body:
        for k in RE_REF.findall(s):
            refs.setdefault(k, n)
    # 純說明腳註可以保留，但只有正文引用且附來源網址的腳註計入兩項下限。
    main_refs = body_footnote_refs(body)
    domains = set()
    main_footnotes = 0
    for k, (n, definition) in defs.items():
        m = RE_URL.search(definition)
        if not m:
            continue
        try:
            host = urlsplit(m.group(1)).hostname
        except ValueError:
            host = None
        if not host:
            fail("腳註", f"第 {n} 行的來源網址缺少有效的網站名稱。")
        elif k in main_refs:
            main_footnotes += 1
            domains.add(host.removeprefix("www.").rstrip("."))
    if main_footnotes < MIN_FOOTNOTES:
        fail("腳註", f"正文實際引用且附來源網址的腳註 {main_footnotes} 個，至少要 {MIN_FOOTNOTES} 個（還差 {MIN_FOOTNOTES - main_footnotes}）。在數字、日期、引語、有爭議的說法後面加 `[^n]`，文末寫 `[^n]: [來源名稱](網址) — 這條來源說了什麼`。")
    for k, n in refs.items():
        if k not in defs:
            fail("腳註", f"第 {n} 行引用了 腳註 {safe("^" + k, 20)}，文末沒有這條定義。")
    for k, (n, _) in defs.items():
        if k not in refs:
            fail("腳註", f"第 {n} 行的腳註 {safe("^" + k, 20)} 正文沒有引用到（不計數）。請掛到對應句子或刪掉。")
    if len(domains) < MIN_DOMAINS:
        fail("腳註", f"來源網站只有 {len(domains)} 個，至少要 {MIN_DOMAINS} 個不同網站。請補上不同的報導、官方資料、研究。")

    # 篇幅結構
    n_cjk = sum(cjk(RE_MD_IMG.sub("", RE_REF.sub("", s))) for _, s in body)
    n_sec = sum(bool(re.match(r"^#{2,3} ", s)) and "30 秒" not in s and "30秒" not in s for _, s in main)
    n_par = paragraphs(main)
    if n_cjk < MIN_CJK:
        notes.append(f"中文字數 {n_cjk}，建議至少 {MIN_CJK}。")
    if n_sec < MIN_SECTIONS:
        notes.append(f"小節（`##`／`###`）{n_sec} 個，建議至少 {MIN_SECTIONS} 個。")
    if n_par < MIN_PARAGRAPHS:
        notes.append(f"段落（40 字以上的敘述段）{n_par} 段，建議至少 {MIN_PARAGRAPHS} 段。條列與表格不算。")

    # 配圖
    imgs = image_list(fm, body)
    # 授權可以寫在圖下方，也可以集中寫在文末「圖片來源」段（用檔名對）
    credits = []
    in_credit = False
    for _, s in body:
        if re.match(r"^#{2,3}\s", s):
            in_credit = "圖片來源" in s
        elif in_credit:
            credits.append(s)
    licensed = {src for _, src, near, cover in imgs if not cover and RE_LICENSE.search(near)}
    licensed |= {
        src for _, src, _, _ in imgs
        if any(Path(unquote(src)).name in c and RE_LICENSE.search(c) for c in credits)
    }
    if fm.get("image", (0, ""))[1]:
        miss = [k for k in ("imageCredit", "imageLicense", "imageSource") if not fm.get(k, (0, ""))[1]]
        if "imageLicense" in miss and RE_LICENSE.search(fm.get("imageCredit", (0, ""))[1]):
            miss.remove("imageLicense")
        if miss and fm["image"][1] not in licensed:
            fail("配圖", f"第 {fm['image'][0]} 行的封面圖缺 " + "、".join(f"`{k}`" for k in miss) + "。")
    good = set()
    for n, src, near, is_cover in imgs:
        if src.startswith(("http://", "https://", "//", "data:")):
            fail("配圖", f"第 {n} 行的圖是外部熱連結：{safe(src, 80)}。請下載存進 `public/article-images/分類/` 再引用。")
            continue
        rel = "public/" + unquote(src.split("?")[0].split("#")[0]).lstrip("/")
        if ".." in rel.split("/") or not exists(ref, rel):
            fail("配圖", f"第 {n} 行的圖檔不存在：{safe(rel, 100)}。圖檔要跟文章放在同一個 PR。")
            continue
        good.add(rel)
        if not is_cover and src not in licensed:
            fail("配圖", f"第 {n} 行的圖沒看到授權。在圖的下一行寫 `_圖說。Photo: 作者 / 出處, CC BY 4.0_`。")
    if len(good) < MIN_IMAGES:
        notes.append(f"可用的配圖 {len(good)} 張（含封面），建議至少 {MIN_IMAGES} 張。")
    if not fm.get("image", (0, ""))[1]:
        notes.append(
            "沒有封面圖：frontmatter 缺 `image:`，分享連結的 OG 預覽會是純文字、沒有圖。"
            "建議補一張開放授權封面，並填 `imageCredit`／`imageLicense`／`imageSource`。"
        )
    for cjk_at, want in RECOMMENDED_IMAGES:
        if n_cjk >= cjk_at:
            if len(good) < want:
                notes.append(f"全文 {n_cjk} 字，配圖 {len(good)} 張，建議至少 {want} 張（含封面），讓長文有呼吸點。")
            break

    # dataviz 模組（fenced block 在 parse 時被拿掉，從原文數）
    n_viz = len(re.findall(r"^```tw-[a-z-]+", text, re.M))
    featured = fm.get("featured", (0, ""))[1].lower() == "true"
    viz_cap = MAX_VIZ_MODULES_FEATURED if featured else MAX_VIZ_MODULES
    if n_viz > viz_cap:
        notes.append(
            f"視覺化模組 {n_viz} 個，超過單篇上限 {viz_cap} 個（docs/editorial/graph.md §九）。"
            "一張圖回答一個資料關係，多出來的通常是把腳註畫出來。"
        )
    table_rows = sum(1 for _, s in main if s.lstrip().startswith("|"))
    n_numbers = len(re.findall(r"\d[\d,]*(?:\.\d+)?", "\n".join(s for _, s in main)))
    category = fm.get("category", (0, ""))[1]
    data_heavy = table_rows >= DATA_TABLE_ROWS or (
        category in DATA_CATEGORIES and n_numbers >= DATA_NUMBERS
    )
    if n_viz == 0 and data_heavy:
        notes.append(
            f"這篇有資料表 {table_rows} 列、數字 {n_numbers} 個，但沒有視覺化模組。"
            "建議至少加 1 個（趨勢用 `tw-line`、兩點對照用 `tw-slope`、關鍵數字用 `tw-stat`，"
            "選型見 docs/editorial/graph.md），數字逐項掛來源。"
        )

    # description 同時是 OG 與搜尋摘要
    desc = fm.get("description", (0, ""))[1]
    if desc and not DESC_MIN <= len(desc) <= DESC_MAX:
        notes.append(
            f"description {len(desc)} 字，建議 {DESC_MIN}–{DESC_MAX} 字："
            "太短講不清這篇在講什麼，太長在 OG 與搜尋結果會被截斷。"
        )

    # 待查證一致性：標了未查證就要有人在合併前認領未核對的腳註
    curation_reason = fm.get("curationReason", (0, ""))[1]
    human_reviewed = fm.get("lastHumanReview", (0, ""))[1].lower() not in ("", "false")
    if curation_reason == "unverified" or "待查證" in text:
        if human_reviewed:
            notes.append("文章標待查證，但 lastHumanReview 已填：請確認標記是否該移除，避免讀者與維護者看到矛盾狀態。")
        else:
            manual.append(
                "文章標待查證（curationReason: unverified）且尚無人工審閱紀錄："
                "合併前請維護者在 PR 列出未核對的腳註編號並逐條核對，或明講先上線、之後補核對的期限。"
            )
    manual.append(
        "敘述審核（機器判不了，請人工或 Semiont 看）：每個制度或數字段落有沒有先講跟誰有關、"
        "讀者實際感受到什麼；有沒有真實場景或故事開段，而不是只有制度說明。"
        "清單見 docs/editorial/QUALITY-CHECKLIST.md「生活視角與故事」。"
    )

    # AI 腔（沿用 article-health）
    with tempfile.TemporaryDirectory() as td:
        p = Path(td) / path
        p.parent.mkdir(parents=True)
        p.write_text(text, encoding="utf-8")
        target = load_target(p)
        for v in ai_residue.check(target, {}):
            fail("AI 殘留", f"第 {v.line} 行：{safe(v.message, 80)}。請刪掉。")
        for v in footnote_format.check(target, {}):
            fail("腳註", f"第 {v.line} 行腳註格式不對，要寫成 `[^n]: [來源名稱](網址) — 說明`。")
        score, why = 0, ""
        for v in prose_health.check(target, {}):
            m = re.search(r"score:\s*(\d+)[^—]*—\s*(.*)", v.message)
            if m:
                score, why = int(m.group(1)), m.group(2)
    phrases = []
    for n, s in main:
        if s.lstrip().startswith(">"):
            continue
        for m in prose_health._RE_PLASTIC.finditer(re.sub(r"「[^」]*」", "", s)):
            phrases.append(f"第 {n} 行的套句 {safe(m.group(0), 30)}：直接講發生了什麼事。")
    emd = sum(s.count("——") for _, s in main if not s.lstrip().startswith((">", "_", "!", "|")))
    semi = sum(s.count("；") for _, s in main if not s.lstrip().startswith((">", "_", "!", "|")))
    if score > MAX_PROSE_SCORE or phrases or why:
        notes.append(f"AI 腔分數 {score}（建議不超過 {MAX_PROSE_SCORE}）：{safe(why, 200)}")
        notes.extend(phrases[:8])
    if emd > MAX_EMDASH:
        notes.append(f"破折號 {emd} 個，建議不超過 {MAX_EMDASH} 個。改用逗號或句號。")
    if semi > MAX_SEMICOLON:
        notes.append(f"全形分號 {semi} 個，建議不超過 {MAX_SEMICOLON} 個。改用句號斷句。")

    if network:
        check_sources(text, body, defs, fails, manual, notes)
    else:
        manual.append("這次沒有連網，連結、引語、數字都沒比對。")
    stats = {"腳註": main_footnotes, "來源網站": len(domains), "字": n_cjk, "小節": n_sec,
             "段": n_par, "圖": len(good), "封面": "有" if fm.get("image", (0, ""))[1] else "無",
             "圖表模組": n_viz, "AI腔分數": score}
    return fails, manual, notes, stats


def capped(items: list[str], n: int) -> list[str]:
    out = [f"- {x}" for x in items[:n]]
    if len(items) > n:
        out.append(f"- …另有 {len(items) - n} 項，修完上面的再推一次就會列出。")
    return out


# 最要緊的順序，跟每一類「怎麼補」的一句話
TOP_ORDER = ["腳註", "配圖", "正確性", "篇幅", "AI 殘留"]
HOW = {
    "腳註": "在數字、日期、引語後面掛來源，寫法是 `[^n]: [來源名稱](網址) — 說明`。",
    "配圖": "圖檔放進 `public/article-images/` 跟文章一起送，圖的下一行寫 `_圖說。Photo: 作者 / 出處, CC BY 4.0_`。",
    "正確性": "換成打得開的來源，或附網頁典藏版網址。",
    "篇幅": "請將超過大小限制的文章拆篇。",
    "AI 殘留": "請清除 AI 對話、引用佔位符與追蹤參數。",
}


def top_three(results) -> list[str]:
    out = []
    for group in TOP_ORDER:
        hit = [(path, fails[group]) for path, _, fails, *_ in results if group in fails]
        if not hit:
            continue
        first = hit[0][1][0].split("。")[0]
        first = re.sub(r"第 (\d+) 行", r"第 \1 行", first)
        where = f"{len(hit)} 篇要補" if len(results) > 1 else "要補"
        eg = f"例如 {safe(Path(hit[0][0]).stem, 30)}：" if len(results) > 1 else ""
        out.append(f"{len(out) + 1}. **{group}**（{where}）：{eg}{first}。\n   怎麼補：{HOW[group]}")
        if len(out) == 3:
            break
    return out


def render(results, skipped):
    failed = [r for r in results if r[2]]
    out = [MARKER]
    if not results:
        out.append("## 投稿標準：這次不適用\n\n沒有新文章或大改（小修錯字、翻譯同步、工程改動不檢查）。")
    elif failed:
        out.append(f"## 投稿標準：{len(failed)} 篇還差一點\n\n謝謝你投稿！不用一次看完，先處理這幾件最要緊的：\n")
        out += top_three(failed)
        out.append("\n改完 push 到同一個分支，這則留言會自動更新。其他細項收在下面。")
    else:
        out.append(f"## 投稿標準：{len(results)} 篇通過\n\n謝謝你投稿！機器能檢查的項目都過了，接下來由維護者人工審閱。")
    for path, why, fails, manual, notes, stats in results:
        n = sum(len(v) for v in fails.values())
        label = f"未通過（{n} 項）" if fails else "通過"
        out.append(f"\n<details><summary>{label}：{safe(path, 120)}（{why}）</summary>\n")
        if stats:
            out.append("｜".join(f"{k} {v}" for k, v in stats.items()))
        for group, items in fails.items():
            out.append(f"\n**{group}**（{len(items)}）")
            out += capped(items, 12)
        if manual:
            out.append(f"\n**請人工查證**（{len(manual)}，不擋合併）")
            out += capped(manual, 40)
        if notes:
            out.append("\n**提醒（不擋合併）**")
            out.extend(f"- {x}" for x in notes)
        out.append("\n</details>")
    if skipped:
        out.append(f"\n略過 {len(skipped)} 個檔案：" + "、".join(f"{safe(p, 80)}（{w}）" for p, w in skipped[:10]))
    tail = ("\n---\n完整標準：[投稿標準](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/SUBMISSION-STANDARD.md)。"
            "機器不能判斷事實真假，通過不等於已查證。")
    body = "\n".join(out)
    if len(body) > 58000:
        body = body[:58000] + "\n…（太長，完整內容見 Actions 紀錄）\n</details>"
    return body + "\n" + tail


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base")
    ap.add_argument("--head")
    ap.add_argument("--file", action="append", help="直接檢查指定文章（不看 diff）")
    ap.add_argument("--ref", default="HEAD")
    ap.add_argument("--out", type=Path)
    ap.add_argument("--no-network", action="store_true")
    a = ap.parse_args(argv)
    if not a.no_network:
        guard_network()
    if a.file:
        ref, todo, skipped = a.ref, [(f, "指定檢查") for f in a.file], []
    else:
        if not (a.base and a.head):
            ap.error("需要 --base 與 --head，或 --file")
        ref = a.head
        todo, skipped = classify(a.base, a.head)
    results = []
    for path, why in todo[:20]:
        results.append((path, why, *check_article(ref, path, not a.no_network)))
    report = render(results, skipped)
    if len(todo) > 20:
        report += f"\n\n這個 PR 有 {len(todo)} 篇，只檢查了前 20 篇，請拆成較小的 PR。"
    if a.out:
        a.out.write_text(report, encoding="utf-8")
    print(report)
    return 1 if any(r[2] for r in results) or len(todo) > 20 else 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except SystemExit:
        raise
    except Exception:  # noqa: BLE001 — 壞掉要紅燈，不能默默放行
        traceback.print_exc()
        sys.exit(2)
