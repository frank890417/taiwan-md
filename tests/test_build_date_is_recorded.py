"""版面讀了建置當天的日期，就要呼叫 recordBuildDate()。

不記的話，增量建置把這頁判成「輸入沒變」，沿用昨天的 HTML（已過／下一站、
倒數天數停在舊日期）。2026-12-30 影子對賬因此亮紅燈。
"""

import json
import pathlib
import re
import shutil
import subprocess

import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1] / "src"
# 建置端常見寫法：top-level 的 const today／nowBuild／thisYear／todayIso = 現在時間
READS_DATE = re.compile(
    r"^\s*const (today\w*|now\w*|thisYear) = "
    r"(new Date\(\)|new Date\(Date\.now|resolveToday\()",
    re.M,
)


def server_code(path: pathlib.Path) -> str:
    text = path.read_text(encoding="utf-8")
    if path.suffix == ".astro":
        parts = text.split("---\n", 2)
        return parts[1] if len(parts) == 3 else ""
    return text


def test_templates_that_read_the_date_record_it():
    missing = []
    files = list((ROOT / "templates").glob("*.astro"))
    files.append(ROOT / "components/home/home-data.ts")
    for f in files:
        code = server_code(f)
        if READS_DATE.search(code) and "recordBuildDate()" not in code:
            missing.append(str(f.relative_to(ROOT)))
    assert not missing, f"讀了建置日期但沒呼叫 recordBuildDate()：{missing}"


def test_compare_treats_build_date_as_changed():
    """不需要 node 相依的守門：CI 的 Python 工作沒有裝 npm 套件，下面那支會跳過。"""
    script = ROOT.parent / "scripts/tools/verify-build-deps.mjs"
    assert "dep === '@build-date'" in script.read_text(encoding="utf-8")


@pytest.mark.skipif(
    shutil.which("node") is None
    or not (ROOT.parent / "node_modules/gray-matter").exists(),
    reason="需要 node 與 npm 相依（gray-matter）",
)
def test_plan_rebuilds_only_the_dated_page(tmp_path):
    """記號要讓那一頁重產，不能讓整輪變成全站重建。

    不認得的 `@` 記號在 plan 裡算 unknown，只要有一個就判全站，
    增量從此不再發生，影子對賬也就一路綠燈。
    """
    for name in ("a", "b"):
        d = tmp_path / name
        d.mkdir()
        (d / "inputs.json").write_text("{}")
        (d / "summaries.json").write_text("{}")
    (tmp_path / "ledger.json").write_text(
        json.dumps({"/dated/": ["@build-date"], "/plain/": []})
    )
    subprocess.run(
        [
            "node",
            str(ROOT.parent / "scripts/tools/verify-build-deps.mjs"),
            "plan",
            "--a-inputs", str(tmp_path / "a"),
            "--b-inputs", str(tmp_path / "b"),
            "--ledger-a", str(tmp_path / "ledger.json"),
            "--out", str(tmp_path / "plan.json"),
        ],
        check=True,
        capture_output=True,
        cwd=ROOT.parent,
    )
    plan = json.loads((tmp_path / "plan.json").read_text())
    assert plan["full"] is False, plan["fullReasons"]
    assert plan["pages"] == ["/dated/"]
