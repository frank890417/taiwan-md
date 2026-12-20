"""維護班派工模板（2026-12-19 immune，甦醒審核 D8 第 3 條）。"""
import importlib.util
import subprocess
import sys
from pathlib import Path

PATH = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "maintainer-dispatch-template.py"
SPEC = importlib.util.spec_from_file_location("maintainer_dispatch_template", PATH)
M = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(M)

# 2026-12-12 派工說明的原句（反例）：只寫 ci-deploy
DEC12_RULES = """\
4. **量測在 main 樹上**：`python3 scripts/tools/article-health.py <path> --profile=ci-deploy`。診斷不 checkout PR 分支。
6. **合併**：`--profile=ci-deploy` hard=0、CI 綠之後 `gh pr merge N`。
11. **結果檔**：寫到 /tmp/x.md
"""


def test_rendered_template_passes_its_own_check_and_fills_placeholders():
    text = M.render("審 #1 #2", "/tmp/result.md")
    assert M.check(text) == []
    assert "審 #1 #2" in text and "/tmp/result.md" in text
    assert "{{" not in text and "{task}" not in text and "{result_file}" not in text


def test_template_names_the_most_forgotten_rule_and_the_latest_violation():
    text = M.render("t", "r")
    assert "【最常漏的一條】" in text
    assert "--profile=ci-deploy" in text and "--profile=pre-commit" in text
    assert "2026-12-12" in text and "pr-review-dispatch-2026-12-12.md" in text  # 反例出處
    assert "git commit -m \"…\" -- <" in text


def test_check_flags_the_dec_12_dispatch_for_missing_pre_commit():
    missing = M.check(DEC12_RULES)
    assert any("pre-commit" in m for m in missing)
    assert any("commit 帶路徑" in m for m in missing)


def test_cli_prints_template_and_check_exit_codes(tmp_path):
    out = subprocess.run([sys.executable, str(PATH), "--task", "T", "--result-file", "/r.md"],
                         capture_output=True, text=True)
    assert out.returncode == 0 and "【維護班派工】T" in out.stdout

    good = tmp_path / "good.md"
    good.write_text(out.stdout, encoding="utf-8")
    bad = tmp_path / "bad.md"
    bad.write_text(DEC12_RULES, encoding="utf-8")
    ok = subprocess.run([sys.executable, str(PATH), "--check", str(good)], capture_output=True, text=True)
    no = subprocess.run([sys.executable, str(PATH), "--check", str(bad)], capture_output=True, text=True)
    assert ok.returncode == 0
    assert no.returncode == 1 and "pre-commit" in no.stdout


def test_pipeline_points_at_the_template():
    pipeline = (PATH.parents[2] / "docs" / "pipelines" / "MAINTAINER-PIPELINE.md").read_text(encoding="utf-8")
    assert "maintainer-dispatch-template.py" in pipeline
