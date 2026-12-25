import importlib.util
from pathlib import Path

P = Path(__file__).resolve().parents[1] / "scripts/tools/spore-doctor.py"
spec = importlib.util.spec_from_file_location("spore_doctor", P)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


def test_token_file_states_without_leaking_content(tmp_path, monkeypatch):
    monkeypatch.setattr(m, "CREDS", tmp_path)
    monkeypatch.setattr(m, "MAC", False)
    assert m.token("demo")[0] is False
    f = tmp_path / "demo.token"
    f.write_text("SECRET-VALUE\n")
    f.chmod(0o644)
    ok, note, fix = m.token("demo")
    assert not ok and "chmod 600" in fix
    f.chmod(0o600)
    ok, note, fix = m.token("demo")
    assert ok and "SECRET" not in note + fix


def test_exit_code_reports_missing(monkeypatch, capsys):
    monkeypatch.setattr(m, "CHECKS", [("a", "b", lambda: (True, "好", "")), ("c", "d", lambda: (False, "沒有", "裝它"))])
    assert m.main() == 1
    assert "裝它" in capsys.readouterr().out
