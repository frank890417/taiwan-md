"""多元觀點帶出處（perspectives 每條的 sourceName／url／date／kind／role，加上整組的
perspectivesMeta）經過翻譯引擎要原樣保留。

兩個欄位都不在 verify-translation.py 的 PASSTHROUGH／TRANSLATED 白名單裡，走的是引擎
「未歸類欄位一律機械複製」那條安全網（SQUEEZE §Tier 0b 同一族的 passthrough）。
這支測試把那條安全網對這兩個欄位釘住：哪天有人把它們歸進要翻的欄位或漏掉，這裡會紅。
"""
import importlib.util
import re
import sys
from pathlib import Path

import yaml

LANG_SYNC = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lang-sync"
FIXTURE = Path(__file__).resolve().parent / "fixtures" / "perspectives" / "multi-source.md"


def _load(name, filename):
    sys.path.insert(0, str(LANG_SYNC))
    spec = importlib.util.spec_from_file_location(name, LANG_SYNC / filename)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _zh_fm():
    return yaml.safe_load(FIXTURE.read_text(encoding="utf-8").split("---", 2)[1])


def test_render_field_round_trips_perspectives_with_sources():
    st = _load("structured_translate_p", "structured-translate.py")
    fm = _zh_fm()
    out = "\n".join(
        st.render_field(k, fm[k]) for k in ("perspectivesMeta", "perspectives")
    ) + "\n"
    back = yaml.safe_load(out)
    assert back["perspectives"] == fm["perspectives"]
    assert back["perspectivesMeta"] == fm["perspectivesMeta"]
    # 網址、kind、日期型別都不能走樣
    assert back["perspectives"][0]["url"] == "https://example.org/report"
    assert back["perspectives"][1]["kind"] == "official"


def test_armored_whole_engine_keeps_perspectives_block():
    tr = _load("translate_whole_p", "translate.py")
    src = FIXTURE.read_text(encoding="utf-8")
    zh = src.replace("title: '測試用：多元觀點帶出處'", "title: 'T0'\ndescription: 'D0'\ntags: ['甲']")
    system, user, ctx = tr.armor_pre(
        {"frontmatter_placeholder": {"translatedFrom": "X/Y.md"}}, zh, "en"
    )
    # 觀點內容不進 prompt：模型看不到就弄不壞
    assert "測試查核報告" not in user
    body = re.search(r"```markdown\n(.*?)\n```", user, re.S).group(1)
    out = "===TITLE===\nT\n===DESC===\nD\n===TAGS===\na\n===BODY===\n" + body
    res, err = tr.armor_post(out, ctx, {"frontmatter_placeholder": {"translatedFrom": "X/Y.md"}})
    assert err is None, err
    fm = yaml.safe_load(res.split("\n---")[0][4:])
    zh_fm = _zh_fm()
    assert fm["perspectives"] == zh_fm["perspectives"]
    assert fm["perspectivesMeta"] == zh_fm["perspectivesMeta"]
