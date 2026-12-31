#!/usr/bin/env python3
"""
status.py — zh-TW SSOT × translation projection 狀態檢視

對每篇 zh-TW canonical (knowledge/Category/*.md) 檢查每個 active 語言的翻譯狀態：

  fresh   = en sourceCommitSha 等於 zh latest commit OR en 在 zh 之後
  stale   = zh 在 en sourceCommitSha 之後有 ≥ 1 個 commit
  missing = zh 存在、translation 不存在
  orphan  = translation 存在、zh 不存在

輸入：knowledge/ + git log + frontmatter 三欄位 (sourceCommitSha + sourceContentHash + translatedAt)
輸出：knowledge/_translation-status.json (derived cache) + console table

用法：
  python3 scripts/tools/lang-sync/status.py                    # 全語言全狀態
  python3 scripts/tools/lang-sync/status.py --lang en          # 只看英文
  python3 scripts/tools/lang-sync/status.py --status stale     # 只看 stale
  python3 scripts/tools/lang-sync/status.py --json             # JSON only (給 dashboard)
  python3 scripts/tools/lang-sync/status.py --top 30 --lang en --status missing,stale  # 待辦 list
  python3 scripts/tools/lang-sync/status.py --no-write         # 不寫 _translation-status.json

退出碼：
  0 — 成功
  1 — 內部錯誤
"""
import argparse
import hashlib
import json
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path

# --list / --json 會印出路徑跟標題；接 pipe 時 Windows 的 Python 走 cp950，
# 碰到 cp950 沒有的字（瘂弦、傅崐萁、李晧禎⋯⋯）直接拋例外。
if sys.stdout.encoding and sys.stdout.encoding.lower() not in ("utf-8", "utf8"):
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")

REPO = Path(__file__).resolve().parent.parent.parent.parent
KNOWLEDGE = REPO / "knowledge"
STATUS_JSON = KNOWLEDGE / "_translation-status.json"
from langs import ALL_TRANSLATION_LANGS
LANG_DIRS = ALL_TRANSLATION_LANGS  # SSOT: src/config/languages.mjs via langs.py (2026-07-18 出生戰役去硬編碼)
# 全檔 bytes 比例低於此值判 truncated → 強制 stale（見 classify()）。數值 SSOT 與
# audit-quality.py SUSPICIOUS_THRESHOLD / babel-dispatch.py CRITICAL_TRUNCATION_RATIO 一致。
TRUNCATION_RATIO = 0.5
# 裝甲佔位符的兩種形狀：整篇引擎的 ⟦U12⟧（translate.py tokenize_urls）與分段／
# patch 引擎的 @@LINK3@@（structured-translate.py _protect_embedded_links）。
# 判準跟 verify-translation.py「no armor placeholder residue」那條同源（兩處要一起改）。
# 判準只認**開括號**，不要求形狀完整：本班第一版寫 `⟦[^⟧]{0,12}⟧`，當天就被自己
# 的語料打臉——vi 黃大煒篇兩個 YouTube iframe 的 src 是 `⟦U1⟪`，模型把收尾括號
# 換成了另一個符號，於是那一版規則掃不到，兩支影片在站上壞了兩個月沒人知道。
# zh 母稿全庫零個 `⟦`，所以譯文裡出現它必然來自裝甲，開括號本身就是完整訊號。
ARMOR_RESIDUE_RE = re.compile(r"⟦|@@\s*LINK[^@\s]{0,8}@@")
# 位元組轉義殘留 `<0xNN>`（2026-12-24 維護班，issue #2625）：見下方 classify 的同名閘。
HEX_ESCAPE_RE = re.compile(r"<0x[0-9A-Fa-f]{2}>")


# ---------- frontmatter parsing (no yaml dep, single-line scalar only) ----------

def parse_frontmatter(content: str) -> dict:
    if not content.startswith("---"):
        return {}
    end = content.find("---", 3)
    if end == -1:
        return {}
    fm_text = content[3:end]
    result = {}
    for line in fm_text.splitlines():
        m = re.match(r"^(\w+):\s*['\"]?([^'\"\n]+?)['\"]?\s*$", line)
        if m:
            result[m.group(1)] = m.group(2)
    return result


# ---------- git helpers ----------

def git(*args: str, cwd: Path = REPO) -> str:
    try:
        out = subprocess.run(
            ["git", *args], cwd=cwd, capture_output=True, text=True,
            encoding="utf-8", check=False
        )
        return out.stdout.strip()
    except Exception:
        return ""


# ---------- 2026-05-01 γ-late3: batched git log cache ----------
# Performance optimization: replace ~4000 per-file `git log` invocations with
# ONE `git log --name-only` scan that populates a {file_path: history[]} map.
#
# Before: 94s (641 zh + 1400 translations × multiple git calls each)
# After:  ~2s (single git log + dict lookups)
#
# Graph theory was the brief — real bottleneck is git syscalls, not algorithm.
# At 640-article × 5-lang scale, dict + linear scan beats graph framework
# overhead. Re-evaluate if scale ever exceeds 10K articles or multi-hop
# translation chains (en → ja → ko) become common.

_GIT_HISTORY_CACHE = None  # {rel_path: [(sha8, sha40)]} newest-first


def _build_git_history_cache():
    """One git log call → {file_path: [(sha8, sha40)]} newest-first."""
    global _GIT_HISTORY_CACHE
    if _GIT_HISTORY_CACHE is not None:
        return _GIT_HISTORY_CACHE
    # core.quotepath=false + explicit utf-8 decode: knowledge paths are CJK, and
    # git octal-escapes non-ASCII paths by default while text=True decodes with
    # the locale codec (cp950 on Windows), either of which corrupts the cache key
    # so every CJK-named article lookup misses.
    # Pathspec `knowledge` (every path looked up lives there) + --full-history
    # (no merge simplification, so each path's list matches the unlimited log):
    # skips tree diffs and rename detection outside knowledge/. Identical cache
    # for all 17,881 knowledge paths, 3.35s → 0.72s locally (2026-10-20).
    out = subprocess.run(
        ["git", "-c", "core.quotepath=false", "log", "--name-only",
         # --no-renames（2026-11-17 CI 加速）：改名偵測要讀 blob 內容，CI 的
         # blobless clone 下每個候選都變一次網路 lazy fetch，這條查詢在
         # deploy 上要 15–40 秒，關掉後 0.7 秒。結果不變：改名的新路徑本來
         # 就有自己的紀錄，關掉只會讓已不存在的舊路徑多一筆刪除紀錄，而
         # 查表只查現存檔案。本機實測 --json 輸出前後除時間戳外逐字相同。
         "--no-renames",
         "--format=__COMMIT__|%H|%aI", "--full-history", "HEAD", "--",
         "knowledge"],
        cwd=REPO, capture_output=True, encoding="utf-8", errors="replace",
        check=False,
    ).stdout
    history = {}  # rel_path → list of (sha8, sha40, iso_date)
    cur_sha = None
    cur_date = None
    for line in out.splitlines():
        if line.startswith("__COMMIT__|"):
            parts = line.split("|", 2)
            if len(parts) >= 3:
                cur_sha = parts[1]
                cur_date = parts[2]
        elif line.strip() and cur_sha:
            history.setdefault(line, []).append((cur_sha[:8], cur_sha, cur_date))
    _GIT_HISTORY_CACHE = history
    return history


def git_last_commit(file_path: Path) -> tuple[str, str]:
    """Returns (sha8, iso8601 date) of the last commit that touched file."""
    # as_posix(): git log --name-only always emits forward slashes, so the
    # cache key must too. str() yields `knowledge\...` on Windows and never
    # matches, leaving every article with an empty sha/date.
    rel = file_path.relative_to(REPO).as_posix()
    cache = _build_git_history_cache()
    hist = cache.get(rel)
    if hist:
        sha8, _sha40, date = hist[0]  # newest-first
        return (sha8, date)
    return ("", "")


def git_commits_between(sha: str, file_path: Path) -> int:
    """Count commits touching file since sha (exclusive). Returns -1 if sha not found."""
    rel = file_path.relative_to(REPO).as_posix()
    cache = _build_git_history_cache()
    hist = cache.get(rel)
    if not hist:
        return 0
    # Find sha (compare against sha8 prefix or sha40 startswith — git short shas
    # may be 7-12 chars depending on repo size; match by either field)
    sha_norm = sha.strip()
    for i, (sha8, sha40, _date) in enumerate(hist):
        if sha8 == sha_norm or sha40.startswith(sha_norm) or sha_norm.startswith(sha8):
            # commits 0..i-1 are AFTER sha (newer), so count = i
            return i
    return -1  # sha not found in this file's history (rebase/squash drift)


def git_diff_summary(sha: str, file_path: Path) -> str:
    """Returns +N -M summary since sha.

    LANG_SYNC_SKIP_DIFFSTAT=1 跳過（2026-08-04 build-speed）：git diff 要讀
    兩側 blob 內容，CI 的 blobless clone 下每條 stale 變一次網路 lazy fetch
    ——上千條 gap 就是 +30s 且變異大（run 30839467957 實測 prebuild 52→81s）。
    diffSummary 是資訊欄（fresh/stale 判定不靠它）；CI 的 status JSON 只餵
    dashboard 覆蓋率，缺值無害。本機 babel 排程（prioritize-batch 讀 added/
    removed）不設此 env，行為不變。
    """
    import os
    if os.environ.get("LANG_SYNC_SKIP_DIFFSTAT"):
        return ""
    rel = file_path.relative_to(REPO).as_posix()
    out = git("diff", "--shortstat", f"{sha}..HEAD", "--", rel)
    # e.g. " 1 file changed, 12 insertions(+), 3 deletions(-)"
    ins = re.search(r"(\d+) insertion", out)
    dele = re.search(r"(\d+) deletion", out)
    return f"+{ins.group(1) if ins else 0} -{dele.group(1) if dele else 0}"


# ---------- content hash ----------
#
# 兩個 hash 區分 body drift vs metadata drift（REFLEXES #38 第 2 次 instantiation）：
#
#   contentHash = 整個 body（after frontmatter）— legacy hash，包含 trailer
#   bodyHash    = 純敘事 body — strip 延伸閱讀 / 參考資料 / footer metadata block /
#                 footnote definitions（[^N]: ...）
#
# 用法：
#   - contentHash 變動 + bodyHash 同 = metadata-stale（trailer / footnote URL polish 等
#     只動 metadata，body translation 仍 valid，可走「補丁翻譯」只翻變動 section）
#   - contentHash 變動 + bodyHash 變 = stale（真 body drift，需重翻）

# Trailer section patterns（per Taiwan.md convention）
_TRAILER_PATTERNS = [
    r"\n#{1,4}\s*延伸閱讀\s*\n.*?(?=\n#{1,4}\s|\Z)",
    r"\n#{1,4}\s*參考(?:資料|來源)?\s*\n.*?(?=\n#{1,4}\s|\Z)",
    r"\n#{1,4}\s*(?:同分類更多文章|相關閱讀|延伸資源|See also)\s*\n.*?(?=\n#{1,4}\s|\Z)",
    r"\n_v\d+\.\d+[^\n]*$",  # italic footer metadata `_v1.0 | ..._`
]


def _strip_frontmatter(content: str) -> str:
    if content.startswith("---"):
        end = content.find("---", 3)
        if end != -1:
            return content[end + 3:]
    return content


def body_hash(content: str) -> str:
    """Legacy contentHash — SHA256 of full body (after frontmatter, before trailer strip)."""
    body = _strip_frontmatter(content)
    return "sha256:" + hashlib.sha256(body.encode("utf-8")).hexdigest()[:16]


def body_hash_pure(content: str) -> str:
    """Pure narrative bodyHash — strips trailer metadata sections (延伸閱讀, 參考資料, 同分類更多文章, footer metadata)
    plus footnote definitions `[^N]: ...` lines (URLs / desc may polish but body unchanged).

    Inline footnote markers `[^N]` IN body remain — they're integral to narrative.
    Wikilinks `[[X]]` remain — text content matters.
    """
    body = _strip_frontmatter(content)
    # Strip trailer sections
    for pattern in _TRAILER_PATTERNS:
        body = re.sub(pattern, "", body, flags=re.DOTALL | re.MULTILINE)
    # Strip footnote definitions block (`[^N]: ...` lines, including multi-line desc continuations until next `[^M]:` or non-indent line)
    # Greedy match: `[^X]: ...` until next `\n[^Y]:` or end
    body = re.sub(r"\n\[\^[\w-]+\]:\s.+?(?=\n\[\^|\n#|\Z)", "\n", body, flags=re.DOTALL)
    # Normalize trailing whitespace + blank lines
    body = re.sub(r"\n{3,}", "\n\n", body).strip()
    return "sha256:" + hashlib.sha256(body.encode("utf-8")).hexdigest()[:16]


# ---------- footnote completeness (2026-06-06) ----------

_FN_DEF_RE = re.compile(r"(?m)^\[\^[^\]]+\]:")


def count_footnote_defs(content: str) -> int:
    """Count [^n]: footnote definitions. Used to detect truncated translations:
    babel used to drop the trailing footnote block when output got truncated,
    silently shipping de-citationed translations. A translation with fewer
    footnote defs than its source is incomplete → must be re-translated."""
    return len(_FN_DEF_RE.findall(content))


# ---------- main scan ----------

def scan_zh() -> dict:
    """
    Returns: { 'Category/file.md': {'path': Path, 'sha': str, 'date': str, 'hash': str} }
    """
    result = {}
    for md in KNOWLEDGE.glob("*/*.md"):
        # Skip lang dirs (handled separately)
        if md.parent.name in LANG_DIRS:
            continue
        # Skip _Home.md / _* files
        if md.name.startswith("_"):
            continue
        # as_posix(): keys must match the forward-slash translatedFrom paths
        # from frontmatter (and stay stable across OSes in the derived cache).
        rel = md.relative_to(KNOWLEDGE).as_posix()
        content = md.read_text(encoding="utf-8")
        sha, date = git_last_commit(md)
        result[rel] = {
            "path": str(md),
            "lastCommit": sha,
            "lastModified": date,
            "contentHash": body_hash(content),
            "bodyHash": body_hash_pure(content),  # NEW: trailer-stripped pure narrative
            "footnoteDefs": count_footnote_defs(content),
            "bytes": len(content.encode("utf-8")),
        }
    return result


def scan_translations(lang: str) -> dict:
    """
    Returns: { 'Category/file.md' (zh path): {lang_data} }
    """
    result = {}
    lang_dir = KNOWLEDGE / lang
    if not lang_dir.exists():
        return result
    for md in lang_dir.rglob("*.md"):
        if md.name.startswith("_"):
            continue
        try:
            content = md.read_text(encoding="utf-8")
        except Exception:
            continue
        fm = parse_frontmatter(content)
        tf = fm.get("translatedFrom", "").replace("knowledge/", "")
        if not tf:
            continue
        sha, date = git_last_commit(md)
        result[tf] = {
            "lang": lang,
            "path": md.relative_to(KNOWLEDGE).as_posix(),
            "translatedFrom": tf,
            "sourceCommitSha": fm.get("sourceCommitSha", ""),
            "sourceContentHash": fm.get("sourceContentHash", ""),
            "sourceBodyHash": fm.get("sourceBodyHash", ""),  # NEW: trailer-stripped hash if recorded
            "translatedAt": fm.get("translatedAt", ""),
            "translationLastCommit": sha,
            "translationLastModified": date,
            "inferred": fm.get("translatedFromInferred", "") in ("true", "True"),
            "footnoteDefs": count_footnote_defs(content),
            "bytes": len(content.encode("utf-8")),
            "armorResidue": len(ARMOR_RESIDUE_RE.findall(content)),
            "hexEscape": len(HEX_ESCAPE_RE.findall(content)),
        }
    return result


def classify(zh_data: dict, trans_data: dict) -> dict:
    """
    Returns dict with 'status', 'commitsBehind', 'reason', 'diffSummary' (when stale).

    Status enum:
      missing         — no translation file
      orphan          — translation exists but zh source missing
      fresh           — sourceCommitSha matches zh latest, OR hash match after rebase
      metadata-stale  — zh moved forward but bodyHash unchanged (only trailer 延伸閱讀 /
                        參考資料 / footer metadata 變動，body translation 仍 valid)
      stale           — zh moved forward AND bodyHash changed (true body drift, 需重翻)
    """
    if not trans_data:
        return {"status": "missing"}

    # Footnote-completeness gate (2026-06-06): a translation with fewer footnote
    # definitions than its source is truncated/incomplete (babel dropped the trailing
    # footnote block on long articles). Force stale REGARDLESS of provenance match —
    # these 263 had valid sourceContentHash yet broken bodies, so a pure hash check
    # marked them "fresh" forever. This routes them back through full re-translation.
    zh_fns = zh_data.get("footnoteDefs", 0)
    tr_fns = trans_data.get("footnoteDefs", 0)
    if zh_fns > 0 and tr_fns < zh_fns:
        return {"status": "stale", "reason": f"footnote-loss ({zh_fns}→{tr_fns})"}

    # Truncation gate (2026-09-22)：跟上面腳註閘同一個道理——全檔 bytes 比例低於
    # TRUNCATION_RATIO 的譯文是被攔腰砍斷的（ja 12,144 bytes 的 zh 只剩 2,077 bytes），
    # 但 provenance 三個 hash 都對得上就被判 fresh，此後沒有任何路徑會再碰它：
    # babel-health 每夜量到 76 份 CRITICAL(<0.5)，其中 11 份 status=fresh、65 份 stale；
    # Tier 6/7 的資格集合也只看 stale／metadata-stale。門檻跟 audit-quality.py
    # SUSPICIOUS_THRESHOLD／babel-dispatch.py CRITICAL_TRUNCATION_RATIO 同一把尺。
    # 強制 stale（不是 missing）：舊頁留著給讀者，等新譯文過閘才換——寧可 stale 也不要 missing。
    zh_bytes = zh_data.get("bytes", 0)
    tr_bytes = trans_data.get("bytes", 0)
    if zh_bytes > 0 and tr_bytes > 0 and (tr_bytes / zh_bytes) < TRUNCATION_RATIO:
        return {"status": "stale", "reason": f"truncated (ratio {tr_bytes / zh_bytes:.2f})"}

    # 裝甲殘留閘（2026-09-23）：同一個結構第三次——三條引擎都把網址換成佔位符
    # （整篇引擎 `⟦Un⟧`、分段與 patch 引擎 `@@LINKn@@`）再換回來，換不回來時
    # 佔位符直接印在讀者眼前，而 provenance 三個 hash 照樣對得上 → 永遠 fresh、
    # 永遠沒有路徑會再碰它（實測全庫 13 份，最久的兩週）。判成 stale 讓產線重翻，
    # 新譯文得過 verify-translation 那道同源閘門才換得上去——不猜原始網址（猜錯
    # 是把讀者送到別人的頁面），讓重翻整篇取代局部修補。
    if trans_data.get("armorResidue", 0):
        return {"status": "stale",
                "reason": f"armor-residue ({trans_data['armorResidue']} 個未還原佔位符)"}

    # 位元組轉義閘（2026-12-24 維護班，issue #2625）：同一個結構第四次。模型把一個字的
    # UTF-8 位元組拆成字面 `<0xE9><0xB7><0x82>` 印在頁面上（含 title／description，
    # 搜尋結果與分享預覽看得到），provenance 三個 hash 對得上 → 永遠 fresh。
    # 不能機械解碼（位元組常被改過，`鴞` 會解成 `鴮`，見 article-health hex-escape 檔頭），
    # 所以跟裝甲殘留一樣判 stale 讓產線重翻；新譯文得過 babel-dispatch verify_one 的
    # 位元組轉義閘才換得上去，舊頁在那之前照常留給讀者。
    if trans_data.get("hexEscape", 0):
        return {"status": "stale",
                "reason": f"hex-escape ({trans_data['hexEscape']} 個位元組轉義)"}

    zh_sha = zh_data["lastCommit"]
    zh_hash = zh_data["contentHash"]
    zh_body = zh_data.get("bodyHash", "")
    src_sha = trans_data["sourceCommitSha"]
    src_hash = trans_data["sourceContentHash"]
    src_body = trans_data.get("sourceBodyHash", "")

    # Case A: no sourceCommitSha at all (frontmatter not yet backfilled)
    if not src_sha:
        return {"status": "stale", "reason": "no-source-sha"}

    # Case B: pre-toolkit marker (backfill couldn't infer)
    if src_sha == "pre-toolkit":
        return {"status": "stale", "reason": "pre-toolkit"}

    # Case C: try git ancestry — count commits in zh since src_sha
    zh_path = REPO / "knowledge" / trans_data["translatedFrom"]
    if not zh_path.exists():
        return {"status": "orphan"}

    behind = git_commits_between(src_sha, zh_path)

    # Case D: src_sha vanished from git (rebase/squash) → fall back to hash
    if behind < 0:
        if src_hash and src_hash == zh_hash:
            return {"status": "fresh", "reason": "hash-match-sha-lost"}
        if src_body and zh_body and src_body == zh_body:
            return {"status": "metadata-stale", "reason": "sha-lost-body-match"}
        return {"status": "stale", "reason": "sha-lost-hash-mismatch"}

    # Case E: still on same commit → fresh
    if behind == 0:
        return {"status": "fresh", "reason": "same-commit"}

    # Case F: zh moved forward → distinguish body drift vs metadata drift
    # If we have sourceBodyHash recorded, compare:
    #   bodyHash same  → metadata-stale (trailer change only, body translation valid)
    #   bodyHash diff  → body-drift (needs re-translate)
    diff = git_diff_summary(src_sha, zh_path)
    if src_body and zh_body and src_body == zh_body:
        return {
            "status": "metadata-stale",
            "reason": "trailer-only-drift",
            "commitsBehind": behind,
            "diffSummary": diff,
        }
    # No sourceBodyHash recorded (legacy translations) OR body hash differs
    return {
        "status": "stale",
        "reason": "body-drift" if src_body else "zh-moved-forward",
        "commitsBehind": behind,
        "diffSummary": diff,
    }


def build_status(active_langs: list[str]) -> dict:
    zh_files = scan_zh()
    by_article = {}
    summary = {lang: {"total_zh": len(zh_files), "fresh": 0, "stale": 0, "metadata_stale": 0, "missing": 0, "orphan": 0}
                for lang in active_langs}

    # Index translations per language
    trans_by_lang = {lang: scan_translations(lang) for lang in active_langs}

    # Track orphans (translations whose zh is missing)
    orphans = {lang: [] for lang in active_langs}
    for lang, trans_map in trans_by_lang.items():
        for tf, data in trans_map.items():
            if tf not in zh_files:
                orphans[lang].append(data["path"])
                summary[lang]["orphan"] += 1

    # Walk every zh article × every language
    for zh_rel, zh_info in zh_files.items():
        entry = {
            "zh": {
                "lastCommit": zh_info["lastCommit"],
                "lastModified": zh_info["lastModified"],
                "contentHash": zh_info["contentHash"],
                "bodyHash": zh_info["bodyHash"],
            },
            "translations": {},
        }
        for lang in active_langs:
            trans = trans_by_lang[lang].get(zh_rel)
            cls = classify(zh_info, trans)
            tdata = {**(trans or {}), **cls}
            # Strip 'lang' key (already keyed)
            tdata.pop("lang", None)
            entry["translations"][lang] = tdata
            # Map status to summary key (metadata-stale → metadata_stale)
            summary_key = cls["status"].replace("-", "_")
            summary[lang][summary_key] = summary[lang].get(summary_key, 0) + 1
        by_article[zh_rel] = entry

    head = git("rev-parse", "--short", "HEAD")
    return {
        "_meta": {
            "lastUpdated": datetime.now().astimezone().isoformat(timespec="seconds"),
            "zhCommitHead": head,
            "totalZh": len(zh_files),
            "activeLanguages": active_langs,
            "summary": summary,
            "orphans": orphans,
        },
        "byArticle": by_article,
    }


# ---------- output formatting ----------

def print_summary_table(status: dict, lang_filter: str | None):
    print(f"\nTranslation status @ {status['_meta']['zhCommitHead']}")
    print(f"   zh-TW canonical articles: {status['_meta']['totalZh']}")
    print(f"   Updated: {status['_meta']['lastUpdated']}\n")

    # MetaStale 欄 2026-10-16 補上：之前表格不印它，fresh+stale+missing 對不上總數，
    # 一批 description 改寫累積的 356 份在表上看不見（babel-pulse 同時報 gap=410）。
    print(f"{'Lang':<6} {'Fresh':>6} {'Stale':>6} {'MetaStale':>10} {'Missing':>8} {'Orphan':>7} {'Coverage':>10}")
    print("-" * 61)
    for lang, s in status["_meta"]["summary"].items():
        if lang_filter and lang != lang_filter:
            continue
        meta = s.get("metadata_stale", 0)
        translated = s["fresh"] + s["stale"] + meta
        coverage = (translated / s["total_zh"] * 100) if s["total_zh"] else 0
        print(f"{lang:<6} {s['fresh']:>6} {s['stale']:>6} {meta:>10} {s['missing']:>8} {s['orphan']:>7} {coverage:>9.1f}%")
    print()


def print_article_list(status: dict, lang: str, status_filter: set[str], top: int | None):
    rows = []
    for zh_rel, entry in status["byArticle"].items():
        t = entry["translations"].get(lang, {})
        if t.get("status") in status_filter:
            rows.append((zh_rel, t))
    # Sort: NEWEST first (cheyu 2026-04-30: 「預設抓最新的翻譯不是最舊的」).
    # Both stale and missing ordered by zh lastModified descending — recent
    # zh edits get translated first while context is fresh in cheyu's mind,
    # avoiding long-tail backlog accumulation.
    #
    # Implementation uses Python's stable sort + two-pass:
    #   pass 1: sort all rows by zh lastModified DESC (newest first)
    #   pass 2: sort by status priority (stale=0, missing=1, other=2);
    #           stable sort preserves the DESC order from pass 1 inside groups.
    rows.sort(
        key=lambda r: status["byArticle"][r[0]]["zh"]["lastModified"],
        reverse=True,
    )

    def status_priority(t):
        s = t.get("status")
        return 0 if s == "stale" else 1 if s == "missing" else 2

    rows.sort(key=lambda r: status_priority(r[1]))
    if top:
        rows = rows[:top]

    if not rows:
        print(f"   (no articles match filter)")
        return

    print(f"\n{len(rows)} articles ({', '.join(status_filter)}) for [{lang}]")
    print(f"{'Status':<10} {'Behind':>7} {'Diff':<14} {'zh-TW article'}")
    print("-" * 80)
    for rel, t in rows:
        s = t.get("status", "?")
        behind = str(t.get("commitsBehind", "")) if s == "stale" else ""
        diff = t.get("diffSummary", "") if s == "stale" else ""
        print(f"{s:<10} {behind:>7} {diff:<14} {rel}")
    print()


# ---------- main ----------

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--lang", default="", help="Filter by language code (default: all)")
    p.add_argument("--status", default="", help="Comma-separated: fresh,stale,missing,orphan")
    p.add_argument("--top", type=int, default=None, help="Show top N articles in list")
    p.add_argument("--json", action="store_true", help="Print JSON to stdout (no table)")
    p.add_argument("--no-write", action="store_true", help="Don't write _translation-status.json")
    p.add_argument("--list", action="store_true", help="Print article list (requires --lang)")
    args = p.parse_args()

    active = LANG_DIRS if not args.lang else [args.lang]
    if args.lang and args.lang not in LANG_DIRS:
        print(f"FAIL: Unknown lang: {args.lang}. Available: {LANG_DIRS}", file=sys.stderr)
        sys.exit(1)

    # Always scan all 5 langs for the JSON cache; --lang filter is for display only
    status = build_status(LANG_DIRS)

    if not args.no_write:
        STATUS_JSON.write_text(
            json.dumps(status, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )

    if args.json:
        print(json.dumps(status, ensure_ascii=False, indent=2))
        return

    print_summary_table(status, args.lang or None)

    if args.list or args.status:
        if not args.lang:
            print("WARN: --list / --status needs --lang to be useful. Showing 'en' by default.")
            args.lang = "en"
        sf = set(args.status.split(",")) if args.status else {"stale", "missing"}
        print_article_list(status, args.lang, sf, args.top)


if __name__ == "__main__":
    main()
