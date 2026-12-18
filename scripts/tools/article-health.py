#!/usr/bin/env python3
"""article-health.py — SSOT 文章健檢工具.

設計提案：reports/article-health-ssot-design-2026-05-04.md
規則 canonical：docs/editorial/EDITORIAL.md

Status（2026-06-10 audit A-6 更新 — 原 docstring 停在 Phase 1「0 plugins」誤導）:
  - 25 個 plugin 已 live（lib/article_health/checks/ 自動 discover）
  - 接進 pre-commit (--profile=pre-commit) + CI deploy (--profile=ci-deploy) hard gate
  - prose-health / quote-fidelity / paragraph-rhythm / footnote 系列 / image-health 等
  - 看現役清單：article-health --list-checks

用法：
  article-health <files> [--profile=NAME] [--check=NAME] [--output=FORMAT]
  article-health --staged [--profile=pre-commit]
  article-health --all [--profile=dashboard --output=json]
  article-health --list-checks
  article-health --inventory   # auto-gen TOOL-INVENTORY-style markdown
"""

from __future__ import annotations
import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

# Windows cp950 console 強制 UTF-8（不影響 Linux/macOS）
if sys.stdout.encoding and sys.stdout.encoding.lower() not in ("utf-8", "utf8"):
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")

# Make `lib.article_health` importable when running this file directly.
_THIS = Path(__file__).resolve()
_TOOLS_DIR = _THIS.parent
sys.path.insert(0, str(_TOOLS_DIR))

from lib.article_health import (  # noqa: E402
    FileTarget,
    HealthReport,
    Severity,
    load_config,
    load_target,
    list_checks,
    TRANSLATION_LANGS,
    run_checks,
)
from lib.article_health.runner import (  # noqa: E402
    resolve_applies_to,
    explain_empty_selection,
)
from lib.article_health.config import Config, ProfileConfig  # noqa: E402


def _get_staged_md() -> list[Path]:
    """staged knowledge/*.md (zh-TW only — translations have own conventions)."""
    try:
        # core.quotePath=false 必帶：git 預設會把含非 ASCII 的路徑整條加引號並轉義成
        # "knowledge/Food/\351\254\215..."，下面的 startswith("knowledge/") 就永遠 False，
        # 於是全站 CJK 檔名的文章在 pre-commit 靜默跳過（印的是「no zh-TW ... skipping」，
        # 跟「真的沒 staged」逐字相同）。2026-08-08 已修 .husky 殼層，這裡是同型第二處。
        out = subprocess.check_output(
            ["git", "-c", "core.quotePath=false",
             "diff", "--cached", "--name-only", "--diff-filter=ACMR"],
            # quotePath=false 讓 git 吐 UTF-8 原始位元組；不指定 encoding 時 text=True
            # 走系統編碼，Windows 繁中是 cp950，解中文檔名直接拋 UnicodeDecodeError。
            text=True, encoding="utf-8",
        )
    except subprocess.CalledProcessError:
        return []
    files = []
    for line in out.splitlines():
        if not line.startswith("knowledge/"):
            continue
        # 2026-08-12 #1264：撤掉 collector 層的語言過濾。原本這裡寫死排除
        # en/ja/ko/es/fr 五語（停在五語時代的清單，站上已 12 語）——效果是
        # pre-commit --staged 對五個主要翻譯語言空轉、新六語反而通過的反向覆蓋。
        # 語言分流唯一的家是 runner.resolve_applies_to（per-check applies_to +
        # profile options_overrides），collector 只管「staged 的 knowledge md」。
        if not line.endswith(".md"):
            continue
        if Path(line).name.startswith("_"):
            continue
        files.append(Path(line))
    return files


def _get_all_zh() -> list[Path]:
    root = Path("knowledge")
    if not root.exists():
        return []
    files = []
    for cat in root.iterdir():
        # 語言清單吃 langs.py SSOT，不寫死（2026-07-24：原本停在出生戰役前的五語，
        # `--all` 會把 knowledge/{vi,id,pt,hi}/ 當成 zh-TW 分類目錄掃進來）。
        if not cat.is_dir() or cat.name in TRANSLATION_LANGS:
            continue
        for md in cat.glob("*.md"):
            if not md.name.startswith("_"):
                files.append(md)
    return files


def _cmd_fix(args) -> int:
    """Apply auto-fixes for fix-capable plugins."""
    from lib.article_health import registry as registry_mod
    registry_mod.discover_checks()

    if args.staged:
        files = _get_staged_md()
        if not files:
            print("🔍 staged: no zh-TW knowledge/*.md staged, skipping.")
            return 0
    elif args.all:
        files = _get_all_zh()
    elif args.files:
        files = [Path(f) for f in args.files]
    else:
        print("⚠️  --fix needs files / --staged / --all", file=sys.stderr)
        return 2

    config = load_config(args.config)
    profile = config.get_profile(args.profile)

    # Resolve which checks to run --fix on. Restrict to those that export fix().
    candidates = list(registry_mod._REGISTRY.values())  # type: ignore[attr-defined]
    if args.check:
        candidates = [m for m in candidates if m.CHECK_NAME == args.check]
    elif profile and profile.checks is not None:
        names = set(profile.checks)
        candidates = [m for m in candidates if m.CHECK_NAME in names]

    fix_capable = [m for m in candidates if hasattr(m, "fix") and callable(getattr(m, "fix"))]
    if not fix_capable:
        print(f"⚠️  No fix-capable plugins among selection. Available with fix: "
              f"{[m.CHECK_NAME for m in registry_mod._REGISTRY.values() if hasattr(m,'fix')]}",
              file=sys.stderr)
        return 0
    if not args.quiet:
        print(f"🔧 Applying --fix via plugins: {[m.CHECK_NAME for m in fix_capable]}")
        if args.dry_run:
            print("   (dry-run mode — no files will be modified)")

    files_modified = 0
    total_changes = 0
    per_plugin_changes: dict[str, int] = {m.CHECK_NAME: 0 for m in fix_capable}
    for f in files:
        if not f.exists():
            continue
        target = load_target(f)
        # APPLIES_TO filter — 走 runner 的同一個解析點，不在這裡自己抄一份，
        # 否則 config 覆寫只對 run_checks 生效、對 --fix 不生效（又一組兩道尺）。
        applicable = []
        for m in fix_capable:
            applies = resolve_applies_to(m, config, profile)
            if "*" in applies or target.lang in applies:
                applicable.append(m)
        if not applicable:
            continue
        any_change = False
        for mod in applicable:
            options = config.get_check_config(mod.CHECK_NAME).options
            opts = dict(options)
            opts["dry_run"] = bool(args.dry_run)
            try:
                changed = mod.fix(target, opts)
            except Exception as e:
                print(f"⚠️  {f}: {mod.CHECK_NAME}.fix() error: {e}", file=sys.stderr)
                continue
            if changed:
                any_change = True
                if isinstance(changed, int):
                    per_plugin_changes[mod.CHECK_NAME] += changed
                    total_changes += changed
                else:
                    per_plugin_changes[mod.CHECK_NAME] += 1
                    total_changes += 1
                # Reload target after this plugin's write so the next plugin sees fresh state
                if not args.dry_run:
                    target = load_target(f)
        if any_change:
            files_modified += 1
            if not args.quiet:
                marker = "[dry-run] would fix" if args.dry_run else "✏️  fixed"
                print(f"   {marker} {f}")

    print()
    if args.dry_run:
        print(f"📋 DRY-RUN: {files_modified} file(s) would be modified.")
    else:
        print(f"✏️  Modified {files_modified} file(s).")
    if any(v for v in per_plugin_changes.values()):
        print("   per-plugin changes:")
        for n, c in per_plugin_changes.items():
            if c:
                print(f"     {n}: {c}")
    return 0


def _prose_score_and_reasons(report: HealthReport) -> tuple[int, str]:
    """Extract the prose-health score + reasons string from a report.

    The score lives in the check's summary violation message
    (`prose-health score: N — reasons`), independent of profile severity
    mapping — so a full-sweep report and a prose-health-only report yield
    identical values.
    """
    score = 0
    reasons = ""
    for r in report.results:
        if r.check != "prose-health":
            continue
        for v in r.violations:
            msg = v.message
            if msg.startswith("prose-health score:"):
                try:
                    score = int(msg.split(":")[1].strip().split()[0])
                except (IndexError, ValueError):
                    score = 0
                if "—" in msg:
                    reasons = msg.split("—", 1)[1].strip()
    return score, reasons


def _write_baseline_file(out_path: Path, total: int, flagged_files: list[dict],
                         announce=print) -> None:
    """Serialize legacy `.quality-baseline.json` schema (see _cmd_write_baseline)."""
    import datetime
    out = {
        "version": "ssot-1.0",
        "timestamp": datetime.datetime.now(datetime.timezone.utc)
            .strftime("%Y-%m-%dT%H:%M:%SZ"),
        "total": total,
        "flagged": len(flagged_files),
        "files": flagged_files,
    }
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    announce(f"✅ Wrote {total} scanned, {len(flagged_files)} flagged (score≥4) to {out_path}")


def _cmd_write_baseline(out_path: Path, config_path: str | None) -> int:
    """Write prose-health scores to legacy `.quality-baseline.json` schema
    consumed by `scripts/core/generate-dashboard-data.js`.

    Schema:
        {version, timestamp, total, flagged, files: [{file, score, reasons}]}
    where `file` is `<lowercase_category>/<filename>.md`.

    Only entries with score >= 4 are stored (matches legacy quality-scan.sh
    behavior: score 0-3 is the in-budget pass band per EDITORIAL §quality-scan
    and dashboard.template.astro qLabel logic). The dashboard reads this map
    and defaults to 0 (pass) for any article not present.
    """
    config = load_config(config_path)
    files = _get_all_zh()
    flagged_files: list[dict] = []
    total = 0
    for f in files:
        if not f.exists():
            continue
        total += 1
        target = load_target(f)
        report = run_checks(target, config, check_name="prose-health")
        score, reasons = _prose_score_and_reasons(report)
        if score >= 4:
            rel = f"{target.category.lower()}/{f.name}"
            flagged_files.append({"file": rel, "score": score, "reasons": reasons})
    _write_baseline_file(out_path, total, flagged_files)
    return 0


def _write_baseline_from_reports(out_path: Path, reports: list[HealthReport]) -> None:
    """Derive the baseline from an already-completed full sweep — the sweep's
    prose-health results are identical to a dedicated `--baseline-out` run
    (same config-level options, no profile), so one scan feeds both the
    dashboard baseline and the immune JSON instead of scanning twice.
    Announces on stderr so `--output=json` stdout stays parseable.
    """
    flagged_files: list[dict] = []
    for report in reports:
        score, reasons = _prose_score_and_reasons(report)
        if score >= 4:
            rel = f"{report.target.category.lower()}/{report.target.path.name}"
            flagged_files.append({"file": rel, "score": score, "reasons": reasons})
    _write_baseline_file(
        out_path, len(reports), flagged_files,
        announce=lambda m: print(m, file=sys.stderr),
    )


def _resolve_prose_health_options(config: Config, profile: ProfileConfig | None) -> dict:
    """Mirror runner._resolve_options for prose-health only — lets the CLI
    read `score_budget` without re-running the check pipeline."""
    base = dict(config.get_check_config("prose-health").options)
    if profile and "prose-health" in profile.options_overrides:
        base.update(profile.options_overrides["prose-health"])
    return base


def _resolve_score_budget(config: Config, profile: ProfileConfig | None) -> int:
    """score-budget gate threshold: profile options_overrides.prose-health.
    score_budget > config-level checks.prose-health.options.score_budget >
    default 3.

    2026-07-16: previously `fail_on = "score-budget"` was a no-op — it only
    ever checked hard_count (same as fail_on="hard"), so the "≤3 = pass"
    budget documented in prose_health.py's docstring and in
    REWRITE-STAGE-3-VERIFY.md §4 (自動驗證：quality-scan ≤ 3 + build) was
    never actually enforced anywhere in code. This wires the real
    threshold + makes it configurable per profile (the new `memory-diary`
    profile needs 8 — checklist-heavy memory/diary structure trips other
    prose-health dims that don't apply to that文體).
    """
    opts = _resolve_prose_health_options(config, profile)
    budget = opts.get("score_budget")
    if budget is None:
        return 3
    try:
        return int(budget)
    except (TypeError, ValueError):
        return 3


def _prose_health_score(report: HealthReport) -> int:
    """Extract the numeric score from prose-health's score-summary
    violation (its `fix_suggestion` carries the digit string — see
    prose_health.py's final `yield`). No violation present means score 0:
    prose_health.check() only yields the summary violation when score > 0.
    """
    for r in report.results:
        if r.check != "prose-health":
            continue
        for v in r.violations:
            if v.fix_suggestion and v.fix_suggestion.isdigit():
                return int(v.fix_suggestion)
    return 0


def _effective_passed(
    report: HealthReport, fail_on: str, score_budget: int | None = None
) -> bool:
    """Whether this report passes under the active profile's fail_on rule.
    `report.passed` only checks HARD; this also respects warn/never/
    score-budget.
    """
    if fail_on == "never":
        return True
    if fail_on == "warn":
        return report.hard_count == 0 and report.warn_count == 0
    if fail_on == "score-budget":
        if report.hard_count:
            return False
        budget = score_budget if score_budget is not None else 3
        return _prose_health_score(report) <= budget
    return report.hard_count == 0


def _format_human(
    report: HealthReport,
    fail_on: str = "hard",
    score_budget: int | None = None,
    config: Config | None = None,
    profile: ProfileConfig | None = None,
    check_name: str | None = None,
) -> str:
    lines = []
    lines.append(f"🧬 {report.target.path}")
    lines.append(
        f"   lang={report.target.lang}  category={report.target.category}  "
        f"slug={report.target.slug}"
    )
    if not report.results:
        # 2026-09-05: was a single hardcoded "(no checks ran — Phase 1 has
        # empty registry)" line no matter WHY selection came back empty —
        # a 2026-05-04 Phase 1 leftover from when the registry really was
        # empty. Now that 25+ plugins are live, an empty selection is far
        # more often a designed language-scope exclusion (e.g. seo-meta's
        # APPLIES_TO=["zh-TW"] on an `en` file under ci-deploy) than an
        # actual problem — see explain_empty_selection() for the full
        # breakdown of causes. Falls back to the old line only when we
        # weren't given enough context (config) to diagnose further.
        if config is not None:
            lines.append(
                "   " + explain_empty_selection(report.target, config, profile, check_name)
            )
        else:
            lines.append("   (no checks ran — Phase 1 has empty registry)")
        return "\n".join(lines)
    for r in report.results:
        if r.skipped:
            lines.append(f"   ⊘ {r.check}  skipped: {r.skip_reason}")
            continue
        icon = "✅" if r.passed else ("🔴" if r.hard_count else "⚠️ ")
        counts = f"hard={r.hard_count} warn={r.warn_count}"
        if r.info_count:
            counts += f" info={r.info_count}"
        lines.append(f"   {icon} {r.check}  {counts}")
        # Show up to 20 violations per check (was 5, bumped 2026-05-10
        # sad-shockley feedback: tool 應該直接指出哪裡有對位句／前後文，
        # 不該 truncate 到 5 反而要 grep 自己找). 20 covers most articles
        # without spamming console; rare cases > 20 still surface tail.
        max_show = 20
        for v in r.violations[:max_show]:
            loc = f"L{v.line}" if v.line else ""
            lines.append(f"      {v.severity.value} {loc}: {v.message}")
        if len(r.violations) > max_show:
            lines.append(f"      ... and {len(r.violations) - max_show} more")
    eff = _effective_passed(report, fail_on, score_budget)
    budget_note = (
        f" score={_prose_health_score(report)}/{score_budget}"
        if fail_on == "score-budget"
        else ""
    )
    lines.append(
        f"\nSummary: hard={report.hard_count}  warn={report.warn_count}  "
        f"info={report.info_count}  passed={eff} (fail_on={fail_on}{budget_note})"
    )
    return "\n".join(lines)


def cmd_list_checks() -> int:
    items = list_checks()
    if not items:
        print("(no plugins registered yet — Phase 1 ships empty registry)")
        return 0
    print(f"{'NAME':<30} {'DIM':<20} {'SEV':<6} {'EDITORIAL':<40} FIX?")
    print("-" * 110)
    for it in items:
        fix = "✓" if it["fix_supported"] else " "
        print(
            f"{it['name']:<30} {it['dimension']:<20} "
            f"{it['default_severity']:<6} {it['editorial_ref'][:38]:<40} {fix}"
        )
    return 0


def cmd_inventory() -> int:
    """Auto-gen markdown inventory (replaces hand-maintained TOOL-INVENTORY)."""
    items = list_checks()
    print("# Article Health — Auto-generated check inventory\n")
    print("> Auto-gen by `scripts/tools/article-health.py --inventory`. Do not edit by hand.\n")
    print(f"Total checks: {len(items)}\n")
    print("| Check | Dimension | Default Severity | Editorial Ref | Auto-fix? |")
    print("|---|---|---|---|---|")
    for it in items:
        fix = "✓" if it["fix_supported"] else "—"
        print(
            f"| `{it['name']}` | {it['dimension']} | "
            f"{it['default_severity']} | {it['editorial_ref']} | {fix} |"
        )
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(
        description="SSOT 文章健檢工具 (Phase 1 entry point)",
    )
    parser.add_argument("files", nargs="*", type=Path, help="Files to check")
    parser.add_argument("--profile", default="release-pr", help="Profile name from config")
    parser.add_argument("--check", default=None, help="Run only this single check")
    parser.add_argument(
        "--output", choices=["human", "json"], default="human", help="Output format"
    )
    parser.add_argument("--staged", action="store_true", help="Use git staged files")
    parser.add_argument("--all", action="store_true", help="Sweep all zh-TW knowledge/*.md")
    parser.add_argument("--list-checks", action="store_true", help="List registered plugins")
    parser.add_argument("--inventory", action="store_true", help="Auto-gen markdown inventory")
    parser.add_argument("--config", default=None, help="Path to config.toml")
    parser.add_argument(
        "--quiet", action="store_true", help="Only summary, no per-violation lines"
    )
    parser.add_argument(
        "--baseline-out",
        default=None,
        help="Write prose-health scores to this path in legacy quality-baseline.json schema "
             "(consumed by scripts/core/generate-dashboard-data.js). Implies --all + --check=prose-health.",
    )
    parser.add_argument(
        "--fix",
        action="store_true",
        help="Apply auto-fixes for plugins that support it (cjk-punct, frontmatter-title halfwidth, "
             "format-structure list-wikilink, footnote-format). Files are modified in place. "
             "Combine with --check=NAME to scope. Use --dry-run to preview without writing.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="With --fix, show what would change without writing.",
    )
    parser.add_argument(
        "--network",
        action="store_true",
        help="Enable network-bound checks (footnote-url HEAD probes); same as "
             "ARTICLE_HEALTH_NETWORK=1. FACTCHECK-PIPELINE documents this flag.",
    )
    parser.add_argument(
        "--jobs",
        type=int,
        default=None,
        help="同時跑幾個行程（預設自動：檔案少於 64 個單行程，否則用核心數、上限 8；"
             "也可設 ARTICLE_HEALTH_JOBS）。1 = 單行程。輸出與順序不受影響。",
    )
    args = parser.parse_args()

    # FACTCHECK-PIPELINE 寫的是 `--check=footnote-url --network`，2026-10-09 之前
    # 這個旗標不存在，照文件打只會拿到 usage 錯誤；網路檢查一直只認環境變數。
    if args.network:
        os.environ["ARTICLE_HEALTH_NETWORK"] = "1"
    elif args.check == "footnote-url" and os.environ.get("ARTICLE_HEALTH_NETWORK") != "1":
        # 沒開網路時 footnote-url 一個網址都不打，卻照樣印 ✅ hard=0 warn=0——
        # 「沒量」借用了「量了沒事」的符號（REFLEXES #85）。單獨點名這把尺時講清楚。
        print(
            "⚠️  footnote-url 沒有開網路：這次一個網址都沒量，下方的 0 不代表連結都活著。"
            "要真的量請加 --network（或 ARTICLE_HEALTH_NETWORK=1）。",
            file=sys.stderr,
        )

    # Dedicated baseline run (legacy behavior: implies --all + prose-health only).
    # With --all the baseline is derived from the full sweep instead — one scan
    # feeds both outputs (2026-08-04 build-speed: CI ran the same sweep twice).
    if args.baseline_out and not args.all:
        return _cmd_write_baseline(Path(args.baseline_out), args.config)

    if args.fix:
        return _cmd_fix(args)

    # 未知的 --check 名字要當場炸，不能靜默跑 0 項還 exit 0（REFLEXES #83 (d)）。
    # 病史：2026-08-14 在一棵還沒有 fence-prose 的樹上跑 `--check=fence-prose`，
    # 輸出是「(no checks ran)」+ exit 0，grep 🔴 得 0 —— 跟「全站乾淨」逐字無法
    # 區分，差點被當成驗收通過寫進收官報告。打錯字、跑在舊 checkout、plugin 還沒
    # merge，三種情況都會走到這裡，而三種都不該回綠。
    if args.check:
        from lib.article_health import registry as _reg
        _known = {m.CHECK_NAME for m in _reg.discover_checks().values()}
        if args.check not in _known:
            print(
                f"⚠️  未知的 check 名稱：{args.check}\n"
                f"   已註冊的有：{', '.join(sorted(_known))}\n"
                f"   （若這個 plugin 剛加，確認目前的 checkout 有那個檔案）",
                file=sys.stderr,
            )
            return 2

    if args.list_checks:
        return cmd_list_checks()
    if args.inventory:
        return cmd_inventory()

    # Resolve file list
    if args.staged:
        files = _get_staged_md()
        if not files:
            print("🔍 staged: no zh-TW knowledge/*.md staged, skipping.")
            return 0
    elif args.all:
        files = _get_all_zh()
    elif args.files:
        files = [Path(f) for f in args.files]
    else:
        parser.print_help()
        return 0

    config = load_config(args.config)
    existing: list[Path] = []
    for f in files:
        if not f.exists():
            print(f"⚠️  {f}: not found", file=sys.stderr)
            continue
        existing.append(f)

    # 全站掃描改多核心（lib/article_health/parallel.py）：每篇各自獨立，
    # 報告內容與順序跟單行程相同。檔案少（pre-commit）或 --jobs 1 時走原路。
    from lib.article_health.parallel import resolve_jobs, run_parallel  # noqa: E402
    jobs = resolve_jobs(args.jobs, len(existing))
    reports: list[HealthReport] = []
    if jobs > 1:
        reports = run_parallel(existing, args.config, args.profile, args.check, jobs)
    else:
        for f in existing:
            target = load_target(f)
            report = run_checks(
                target, config, profile_name=args.profile, check_name=args.check
            )
            reports.append(report)

    # Sweep-mode baseline (see dispatch note above): derive from this sweep's
    # prose-health results, no second scan.
    if args.baseline_out and args.all:
        _write_baseline_from_reports(Path(args.baseline_out), reports)

    # Resolve fail_on once for both display + exit code
    profile = config.get_profile(args.profile)
    fail_on = profile.fail_on if profile else "hard"
    score_budget = (
        _resolve_score_budget(config, profile) if fail_on == "score-budget" else None
    )

    # Output
    if args.output == "json":
        payload = {
            "fail_on": fail_on,
            **({"score_budget": score_budget} if score_budget is not None else {}),
            "reports": [
                {
                    **r.as_dict(),
                    "effective_passed": _effective_passed(r, fail_on, score_budget),
                }
                for r in reports
            ],
        }
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    else:
        for r in reports:
            print(_format_human(r, fail_on, score_budget, config, profile, args.check))
            if r is not reports[-1]:
                print()

    # Exit code
    if fail_on == "never":
        return 0
    total_hard = sum(r.hard_count for r in reports)
    total_warn = sum(r.warn_count for r in reports)
    if fail_on == "hard":
        return 1 if total_hard else 0
    if fail_on == "warn":
        return 1 if (total_hard or total_warn) else 0
    if fail_on == "score-budget":
        # 2026-07-16: was a no-op (just checked hard_count) — now actually
        # enforces the per-profile score_budget (default 3) via
        # _resolve_score_budget + _prose_health_score. See docstring on
        # _resolve_score_budget for the pre-fix gap this closes.
        failed = any(
            not _effective_passed(r, fail_on, score_budget) for r in reports
        )
        return 1 if failed else 0
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
