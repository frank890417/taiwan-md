"""law-citation plugin：嚴重度分流、沒有資料時說「沒有檢查」、ci-deploy 關掉時不出現在結果裡。"""

from __future__ import annotations

import json
from pathlib import Path

import pytest

from lib import law_citation as lc
from lib.article_health import registry, run_checks
from lib.article_health.checks import law_citation as plugin
from lib.article_health.config import load_config
from lib.article_health.loader import load_target

from .law_fixture import ALIASES, FIXTURE

REPO = Path(__file__).resolve().parents[2]


@pytest.fixture()
def index_file(tmp_path):
    p = tmp_path / "law-db" / "index.json"
    p.parent.mkdir()
    p.write_text(json.dumps(FIXTURE, ensure_ascii=False), encoding="utf-8")
    lc.clear_memo()
    yield p
    lc.clear_memo()


@pytest.fixture()
def fixture_aliases(monkeypatch):
    real = lc.load_aliases
    monkeypatch.setattr(lc, "load_aliases", lambda path=None: dict(ALIASES))
    yield
    monkeypatch.setattr(lc, "load_aliases", real)


def _target(tmp_path, body):
    f = tmp_path / "sample.md"
    f.write_text("---\ntitle: 'x'\n---\n\n" + body, encoding="utf-8")
    t = load_target(f)
    assert t.lang == "zh-TW"  # 推不出 zh-TW 的話 APPLIES_TO 會讓控制整個不跑而看起來全綠
    return t


def test_plugin_severity_split(tmp_path, index_file, fixture_aliases):
    t = _target(tmp_path, "依《國葬法》第 99 條。\n\n刑法第 239 條。\n\n《台灣關係法》第 2 條。\n\n台灣第一條鐵路。\n")
    vs = list(plugin.check(t, {"index_path": str(index_file)}))
    sev = [(v.severity.value, v.message.split("：")[0]) for v in vs]
    assert ("warn", "確定錯") in sev
    assert ("info", "現行條文為（刪除）") in sev
    assert any(v.severity.value == "info" and "無法判定" in v.message for v in vs)
    assert len(vs) == 3  # 第一條鐵路不出聲
    warn = [v for v in vs if v.severity.value == "warn"][0]
    assert warn.line == 5  # frontmatter 3 行 + 空行 → 正文第一行是檔案第 5 行


def test_plugin_no_data_says_unchecked(tmp_path):
    lc.clear_memo()
    t = _target(tmp_path, "依《國葬法》第 11 條辦理。\n")
    vs = list(plugin.check(t, {"index_path": str(tmp_path / "nope.json")}))
    assert len(vs) == 1 and vs[0].severity.value == "warn"
    assert "沒有法規資料，沒有檢查" in vs[0].message
    lc.clear_memo()


def test_plugin_no_data_quiet_when_no_citation(tmp_path):
    lc.clear_memo()
    t = _target(tmp_path, "台灣第一條鐵路從基隆出發。\n")
    assert list(plugin.check(t, {"index_path": str(tmp_path / "nope.json")})) == []
    lc.clear_memo()


def test_plugin_disabled_option(tmp_path, index_file):
    t = _target(tmp_path, "依《國葬法》第 99 條。\n")
    assert list(plugin.check(t, {"index_path": str(index_file), "enabled": False})) == []


def test_runner_selects_for_zh_and_skips_disabled_profile(tmp_path, index_file, fixture_aliases):
    """真的 config：release-pr 會跑它；ci-deploy 顯性關掉，結果裡不該出現（也就不會印假 ✅）。"""
    registry.reset_registry()
    cfg_text = (REPO / "scripts/tools/article-health.config.toml").read_text(encoding="utf-8")
    cfg_text += f'\n[checks.law-citation.options]\nindex_path = "{index_file}"\n'
    cfg_path = tmp_path / "cfg.toml"
    cfg_path.write_text(cfg_text, encoding="utf-8")
    config = load_config(cfg_path)
    t = _target(tmp_path, "依《國葬法》第 99 條。\n")
    rep = run_checks(t, config, profile_name="release-pr", check_name="law-citation")
    assert [r.check for r in rep.results] == ["law-citation"]
    assert rep.results[0].warn_count == 1
    rep2 = run_checks(t, config, profile_name="ci-deploy", check_name="law-citation")
    assert rep2.results == []
    registry.reset_registry()


def test_plugin_line_number_survives_fenced_code(tmp_path, index_file, fixture_aliases):
    """程式碼區塊被遮罩時換行也被蓋掉；回報的行號仍要對得上原檔。"""
    body = "開頭。\n\n```\n第一行\n第二行\n第三行\n```\n\n依《國葬法》第 99 條。\n"
    t = _target(tmp_path, body)
    vs = [v for v in plugin.check(t, {"index_path": str(index_file)}) if v.severity.value == "warn"]
    assert len(vs) == 1
    lines = t.text.splitlines()
    assert "第 99 條" in lines[vs[0].line - 1]
