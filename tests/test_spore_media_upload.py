import importlib.util
from pathlib import Path

import pytest

P = Path(__file__).resolve().parents[1] / "scripts/tools/spore-media-upload.py"
spec = importlib.util.spec_from_file_location("spore_media_upload", P)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
PNG = b"\x89PNG\r\n\x1a\n" + b"x" * 20


def test_key_changes_with_content_and_ignores_extension():
    a, b = m.object_key("demo", PNG), m.object_key("demo", PNG + b"y")
    assert a != b and a.startswith("spores/demo/") and a.endswith(".png")
    assert a == m.object_key("demo", PNG)


@pytest.mark.parametrize("slug,data", [("中文", PNG), ("../x", PNG), ("ok", b"GIF89a"), ("ok", PNG + b"0" * m.MAX_BYTES)])
def test_rejects_bad_input(slug, data):
    with pytest.raises(ValueError):
        m.object_key(slug, data)


def test_skips_upload_when_already_there(tmp_path, monkeypatch):
    f = tmp_path / "a.png"
    f.write_bytes(PNG)
    monkeypatch.setattr(m, "fetch", lambda url: PNG)
    monkeypatch.setattr(m.subprocess, "run", lambda *a, **k: pytest.fail("不該再傳"))
    assert m.upload(f, "demo")[1] == "已經在上面"


def test_mismatch_after_upload_is_an_error(tmp_path, monkeypatch):
    f = tmp_path / "a.png"
    f.write_bytes(PNG)
    monkeypatch.setattr(m, "fetch", lambda url: b"other")
    monkeypatch.setattr(m.subprocess, "run", lambda *a, **k: None)
    monkeypatch.setattr(m.time, "sleep", lambda s: None)
    with pytest.raises(RuntimeError):
        m.upload(f, "demo")


def test_clean_url_is_never_fetched_before_upload(tmp_path, monkeypatch):
    """先碰正式網址會讓邊緣快取 404。"""
    f = tmp_path / "a.png"
    f.write_bytes(PNG)
    events = []
    monkeypatch.setattr(m, "fetch", lambda url: (events.append(url), PNG if "put" in events else None)[1])
    monkeypatch.setattr(m.subprocess, "run", lambda *a, **k: events.append("put"))
    url, note = m.upload(f, "demo")
    assert note == "已上傳並核對"
    assert url not in events[:events.index("put")] and events[-1] == url
