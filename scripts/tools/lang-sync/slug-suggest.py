#!/usr/bin/env python3
"""
slug-suggest.py — Suggest English slugs for zh-TW articles missing en counterparts.

Reads a list of zh paths (one per line, or from --skip-list) and asks owl-alpha
to propose canonical slugs (kebab-case, ASCII, < 60 chars).

Output: JSON file that can be passed to prepare-batch.py via --slug-map.

Usage:
  python3 scripts/tools/lang-sync/slug-suggest.py --input /tmp/es-skip.txt --out .lang-sync-tasks/slug-suggested.json
  python3 scripts/tools/lang-sync/slug-suggest.py --paths "People/曹興誠.md,People/陳水扁.md" --out /tmp/slugs.json
"""
import argparse, json, os, sys, urllib.request, urllib.error
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent.parent
CREDS = Path.home() / ".config/taiwan-md/credentials"
KEY_FILE = CREDS / "openrouter.key"
# 模型 slug 的 canonical 在 lang-sync/backends/openrouter.py 的 DEFAULT_FREE_MODEL。
# 這支不 import 那個套件（不同層、避免相依），所以在這裡覆寫一份並用 env 留活口。
# 改模型時兩邊都要動——`openrouter-model-audit.py` 會抓到漏掉的那邊。
OR_MODEL = os.environ.get("OPENROUTER_MODEL", "nvidia/nemotron-3-ultra-550b-a55b:free")
ENV_FILE = CREDS / ".env"


def get_api_key():
    if os.environ.get("OPENROUTER_API_KEY"):
        return os.environ["OPENROUTER_API_KEY"].strip()
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text(encoding="utf-8").splitlines():
            if line.startswith("OPENROUTER_API_KEY="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    if KEY_FILE.exists():
        return KEY_FILE.read_text(encoding="utf-8").strip()
    sys.exit("❌ No OpenRouter API key")


def call_owl(api_key, system, user):
    payload = json.dumps({
        "model": OR_MODEL,
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
        "temperature": 0.1,
        "max_tokens": 4000,
    }).encode()
    req = urllib.request.Request(
        "https://openrouter.ai/api/v1/chat/completions",
        data=payload,
        headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=300) as resp:
        d = json.loads(resp.read())
        return d.get("choices", [{}])[0].get("message", {}).get("content", "")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--input", help="file with one zh_path per line OR comma-separated")
    ap.add_argument("--paths", help="comma-separated zh paths")
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    paths = []
    if args.input:
        text = Path(args.input).read_text(encoding="utf-8").strip()
        if "," in text and "\n" not in text:
            paths = [p.strip() for p in text.split(",") if p.strip()]
        else:
            paths = [p.strip() for p in text.splitlines() if p.strip()]
    if args.paths:
        paths.extend(p.strip() for p in args.paths.split(",") if p.strip())
    paths = sorted(set(paths))
    if not paths:
        sys.exit("❌ no paths")

    print(f"📋 Suggesting slugs for {len(paths)} zh paths")

    # Read article titles to give the model context
    items = []
    for p in paths:
        zh_file = REPO / "knowledge/zh-TW" / p
        title = ""
        desc = ""
        if zh_file.exists():
            text = zh_file.read_text(errors="ignore", encoding="utf-8")
            for line in text.split("\n")[:30]:
                if line.startswith("title:"):
                    title = line.split(":", 1)[1].strip().strip("'\"")
                elif line.startswith("description:"):
                    desc = line.split(":", 1)[1].strip().strip("'\"")[:120]
        items.append({"zh_path": p, "title": title, "desc": desc})

    api_key = get_api_key()
    system = """You are a slug generator for Taiwan.md.

Generate canonical English slugs (kebab-case, ASCII only, max 60 chars) for Chinese articles.

Rules:
1. For person names: use Pinyin or commonly-used English name (e.g. 蔡英文 → tsai-ing-wen, 鄭成功 → koxinga, 曹興誠 → robert-tsao)
2. For places/concepts: use meaningful English translation (e.g. 二二八事件 → 228-incident, 戒嚴 → martial-law)
3. ALL lowercase, words separated by `-`, no special chars except `-`
4. NO file extension
5. NO slashes (`/`) — slugs are FLAT, do NOT prefix with category path (e.g. NOT `culture/tsai-ing-wen`, just `tsai-ing-wen`)
6. Output ONLY JSON: {"zh_path": "slug", ...}, no markdown fence, no commentary

Bias toward shorter, recognizable English forms over literal translation."""

    user = "Generate slugs for these:\n\n" + json.dumps(items, ensure_ascii=False, indent=2)

    print("→ Calling owl-alpha...")
    result = call_owl(api_key, system, user).strip()
    if result.startswith("```"):
        import re
        result = re.sub(r"^```(?:json)?\n?", "", result)
        result = re.sub(r"\n?```$", "", result)

    try:
        slugs = json.loads(result)
    except json.JSONDecodeError as e:
        print(f"❌ JSON parse fail: {e}")
        print(f"Raw: {result[:500]}")
        sys.exit(1)

    # 2026-06-18 babel-nightly: owl-alpha returned "culture/taiwanese-childhood-english-names"
    # despite system prompt rule 3 ("no special chars except `-`"). This created nested
    # `Culture/culture/x.md` dirs under knowledge/{lang}/. Normalize: strip everything
    # before the final `/`, so any "category/slug" form collapses to flat "slug".
    normalized = {}
    for k, v in slugs.items():
        if isinstance(v, str) and "/" in v:
            flat = v.rsplit("/", 1)[-1]
            print(f"⚠️  slug strip: {v} → {flat} ({k})")
            normalized[k] = flat
        else:
            normalized[k] = v
    slugs = normalized

    # Merge with existing slug-map if it exists
    out_path = Path(args.out)
    if out_path.exists():
        existing = json.loads(out_path.read_text(encoding="utf-8"))
        existing.update(slugs)
        slugs = existing

    out_path.write_text(json.dumps(slugs, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"✅ {len(slugs)} slugs saved to {out_path}")
    for k, v in list(slugs.items())[:10]:
        print(f"   {k} → {v}")


if __name__ == "__main__":
    main()
