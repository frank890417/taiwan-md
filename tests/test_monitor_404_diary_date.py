"""diary-date-mismatch — 日記後綴是真的、日期不對的 404 家族。

誕生 2026-12-11：404 監測 12-09 那一列翻倍，主因是爬蟲拿舊日記的後綴套上
最近幾天的日期，四千多次全落在 `unknown`。
"""

import importlib.util
import pathlib

import pytest

REPO = pathlib.Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def mod():
    path = REPO / "scripts/tools/monitor-404.py"
    spec = importlib.util.spec_from_file_location("monitor_404", path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


@pytest.fixture
def diary(mod, tmp_path, monkeypatch):
    """假的日記目錄，免得測試跟著真實日記漂。"""
    for name in ("2026-07-10-230836-hub-template", "2026-04-12-γ-late7"):
        (tmp_path / f"{name}.md").write_text("# x\n", encoding="utf-8")
    monkeypatch.setattr(mod, "DIARY_DIR", tmp_path)
    mod.diary_slugs.cache_clear()
    yield
    mod.diary_slugs.cache_clear()


def _family(mod, path):
    return mod.classify(path, set(), {}, {}, {})[0]


@pytest.mark.parametrize(
    "path",
    [
        "/semiont/diary/2026-12-08-230836-hub-template/",
        "/en/semiont/diary/2026-12-08-230836-hub-template",
        # 希臘字母檔名在網址上是拉丁拼法
        "/semiont/diary/2026-12-06-gamma-late7/",
    ],
)
def test_real_suffix_wrong_date(mod, diary, path):
    assert _family(mod, path) == "diary-date-mismatch"


@pytest.mark.parametrize(
    "path",
    [
        # 日期正確：那是別的問題（頁面沒建出來），不能被這族吃掉
        "/semiont/diary/2026-07-10-230836-hub-template/",
        # 後綴根本不存在
        "/semiont/diary/2026-12-08-no-such-entry/",
        # 日記底下多一層的相對連結
        "/semiont/diary/2026-12-08-230836-hub-template/null",
    ],
)
def test_leaves_neighbours_alone(mod, diary, path):
    assert _family(mod, path) != "diary-date-mismatch"
