"""Exercise both CLI paths with disposable files and no network or model."""
import importlib.util
import json
from pathlib import Path
import sys

import pytest


SCRIPT = Path(__file__).resolve().parents[1] / "scripts/tools/terminology-translate.py"
spec = importlib.util.spec_from_file_location("terminology_translate", SCRIPT)
tool = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tool)


@pytest.fixture
def run_cli(monkeypatch, tmp_path):
    monkeypatch.setattr(tool, "TERM_DIR", tmp_path)
    (tmp_path / "sample.yaml").write_text(
        "id: sample\ndisplay: {taiwan: 測試, china: 测试}\nnotes: 測試\n",
        encoding="utf-8",
    )
    monkeypatch.setattr(tool, "chat", lambda *a, **kw: pytest.fail("unexpected model call"))
    monkeypatch.setenv("OLLAMA_API_URL", "https://example.invalid")
    monkeypatch.setenv("OLLAMA_MODEL", "stub")

    def run(out, *options):
        monkeypatch.setattr(sys, "argv", [str(SCRIPT), "--lang", "en", "--out-dir", str(out), *options])
        assert tool.main() == 0

    return run


def test_revalidate_preview_reports_drops_without_saving(run_cli, tmp_path, capsys):
    file = tmp_path / "en.json"
    original = b'{"sample":{"gloss":"test","notes":"lost term","textHash":"old"}}'
    file.write_bytes(original)
    run_cli(tmp_path, "--revalidate", "--dry-run")
    assert "'text_dropped': 1" in capsys.readouterr().out
    assert file.read_bytes() == original
    run_cli(tmp_path, "--revalidate")
    assert json.loads(file.read_bytes()) == {"sample": {"gloss": "test"}}


def test_translation_preview_does_not_create_output(run_cli, tmp_path, monkeypatch, capsys):
    out = tmp_path / "new"
    monkeypatch.setattr(tool, "chat", lambda *a, **kw: '{"sample":"test"}')
    run_cli(out, "--only", "gloss", "--dry-run")
    assert '"test"' in capsys.readouterr().out
    assert not out.exists()


def test_preview_preserves_failure_log_and_normal_run_appends(run_cli, tmp_path, monkeypatch):
    log = tmp_path / "_failures.tsv"
    log.write_bytes(b"previous\n")
    monkeypatch.setattr(tool, "chat", lambda *a, **kw: "{}")
    run_cli(tmp_path, "--only", "gloss", "--dry-run")
    assert log.read_bytes() == b"previous\n"
    run_cli(tmp_path, "--only", "gloss")
    assert log.read_bytes().startswith(b"previous\nen\tgloss\tsample\t")
