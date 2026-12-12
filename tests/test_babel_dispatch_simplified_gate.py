"""verify_one() 的 ko/ja 正文簡體字形閘門（issue #2149）。

cjk-body-simplified-check 只認 repo 內 knowledge/ 底下的檔案，所以這裡把
subprocess 換成假的，測的是 verify_one 怎麼接這道閘門：ko/ja 才呼叫、
--strict 的 exit 1 才算命中、其他語言不受影響。
"""
import importlib.util
import json
import sys
from pathlib import Path
from types import SimpleNamespace


MODULE_PATH = (
    Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lang-sync" / "babel-dispatch.py"
)
SPEC = importlib.util.spec_from_file_location("babel_dispatch_simplified_gate", MODULE_PATH)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
sys.modules["babel_dispatch_simplified_gate"] = MODULE
SPEC.loader.exec_module(MODULE)


def _fake_run(results: dict, seen: list):
    """results: 工具檔名 → (returncode, stdout)。其餘工具一律回乾淨。"""
    def run(cmd, **kw):
        seen.append(cmd)
        tool = Path(cmd[1]).name
        rc, out = results.get(tool, (0, ""))
        return SimpleNamespace(returncode=rc, stdout=out, stderr="")
    return run


def _clean_results(**overrides):
    results = {
        "target-language-check.py": (0, ""),
        "verify-translation.py": (0, json.dumps({"fails": 0, "checks": []})),
        "cjk-leak-check.py": (0, ""),
        "article-health.py": (0, "Summary: hard=0 passed=True"),
        "currency-identity-check.py": (0, ""),
        "numeral-magnitude-check.py": (0, ""),
        "degenerate-repetition-check.py": (0, ""),
    }
    results.update(overrides)
    return results


def test_ko_simplified_body_blocks(monkeypatch):
    seen = []
    monkeypatch.setattr(MODULE.subprocess, "run", _fake_run(_clean_results(**{
        "cjk-body-simplified-check.py": (1, "ko: 1/1 檔命中,3 處\n合計 3 處"),
    }), seen))
    ok, reason = MODULE.verify_one(
        "Culture/x.md", "knowledge/ko/Culture/x.md", lambda *_: None,
    )
    assert (ok, reason) == (False, "simplified-body[3]")
    gate_calls = [c for c in seen if Path(c[1]).name == "cjk-body-simplified-check.py"]
    assert gate_calls, "ko 譯文必須呼叫簡體字形閘門"
    cmd = gate_calls[0]
    assert "--strict" in cmd
    assert "--lang-of-files" in cmd and cmd[cmd.index("--lang-of-files") + 1] == "ko"


def test_clean_ko_passes(monkeypatch):
    monkeypatch.setattr(MODULE.subprocess, "run", _fake_run(_clean_results(**{
        "cjk-body-simplified-check.py": (0, "ko: 0/1 檔命中,0 處\n合計 0 處"),
    }), []))
    assert MODULE.verify_one(
        "Culture/x.md", "knowledge/ko/Culture/x.md", lambda *_: None,
    ) == (True, None)


def test_en_does_not_run_simplified_checker(monkeypatch):
    seen = []
    monkeypatch.setattr(MODULE.subprocess, "run", _fake_run(_clean_results(), seen))
    assert MODULE.verify_one(
        "Culture/x.md", "knowledge/en/Culture/x.md", lambda *_: None,
    ) == (True, None)
    assert not any(Path(c[1]).name == "cjk-body-simplified-check.py" for c in seen)


def test_tool_exit_2_does_not_block_but_is_logged(monkeypatch):
    # exit 2 = 檢查器沒量到（路徑錯、工具壞了）。不擋，但要印出來，
    # 否則閘門在路徑錯的時候就是默默放行（PR #2201 審查第 2 點）。
    logged = []
    monkeypatch.setattr(MODULE.subprocess, "run", _fake_run(_clean_results(**{
        "cjk-body-simplified-check.py": (2, "⏭️  另有 1 檔被跳過、沒有量"),
    }), []))
    assert MODULE.verify_one(
        "Culture/x.md", "knowledge/ja/Culture/x.md", lambda *a: logged.append(a[0]),
    ) == (True, None)
    assert any("cjk-body-simplified-check exit=2" in m for m in logged)
