"""check-places.py — places.json 的每一種擋法至少一個會失敗的例子，外加真資料要過。"""

import copy
import datetime
import importlib.util
import json
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
TODAY = datetime.date(2026, 12, 24)


def _load():
    spec = importlib.util.spec_from_file_location("check_places", REPO / "scripts/tools/check-places.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


MOD = _load()

GOOD = {
    "id": "taipei-101",
    "name": {"zh-TW": "台北101", "en": "Taipei 101", "ja": "台北101"},
    "lat": 25.033611, "lon": 121.564722,
    "precision": "point", "county": "台北市",
    "sourceUrl": "https://www.wikidata.org/wiki/Q83101",
    "secondSourceUrl": "https://www.taiwan.net.tw/m1.aspx?id=1",
    "verifiedAt": "2026-12-24", "status": "open",
    "articles": [{"key": "Geography/台北101", "role": "subject"}],
}


@pytest.fixture(scope="module")
def boundaries():
    return MOD.load_boundaries()


@pytest.fixture()
def knowledge(tmp_path):
    (tmp_path / "Geography").mkdir()
    (tmp_path / "Geography" / "台北101.md").write_text("x", encoding="utf-8")
    return tmp_path


def _codes(places, boundaries, knowledge):
    errors, _ = MOD.check_places(places, boundaries, knowledge, TODAY)
    return {code for _, code, _ in errors}


def _with(**changes):
    p = copy.deepcopy(GOOD)
    p.update(changes)
    return p


def test_good_place_passes(boundaries, knowledge):
    assert MOD.check_places([GOOD], boundaries, knowledge, TODAY) == ([], [])


@pytest.mark.parametrize("changes, code", [
    ({"lat": 35.68, "lon": 139.76}, "outside-taiwan"),              # 東京
    ({"lat": 24.48, "lon": 118.09}, "outside-taiwan"),              # 廈門，離金門很近
    ({"lat": 121.564722, "lon": 25.033611}, "outside-taiwan"),      # 經緯度寫反
    ({"county": "高雄市"}, "wrong-county"),
    ({"county": "新北市"}, "wrong-county"),                          # 相鄰縣市也要擋
    ({"county": "連江縣", "lat": 25.964, "lon": 119.991}, "wrong-county"),  # 東犬燈塔，落在海上
    ({"articles": [{"key": "Geography/沒有這篇", "role": "subject"}]}, "missing-article"),
    ({"articles": [{"key": "../Geography/台北101", "role": "subject"}]}, "missing-article"),
    ({"sourceUrl": ""}, "missing-source"),
    ({"secondSourceUrl": None}, "missing-source"),
    ({"secondSourceUrl": GOOD["sourceUrl"]}, "missing-source"),
    ({"verifiedAt": ""}, "bad-verified-at"),
    ({"verifiedAt": "2026/12/24"}, "bad-verified-at"),
    ({"verifiedAt": "2026-02-30"}, "bad-verified-at"),
    ({"verifiedAt": "2027-01-01"}, "bad-verified-at"),
    ({"precision": "exact"}, "bad-precision"),
    ({"status": "demolished"}, "bad-status"),
    ({"county": "臺北市"}, "bad-field"),
    ({"id": "Taipei 101"}, "bad-field"),
    ({"name": {"zh-TW": "台北101", "en": "Taipei 101"}}, "bad-field"),
    ({"lat": "25.03"}, "bad-field"),
    ({"articles": []}, "bad-field"),
    ({"articles": [{"key": "Geography/台北101", "role": "main"}]}, "bad-field"),
    ({"articles": GOOD["articles"] * 2}, "bad-field"),
])
def test_bad_place_is_blocked(changes, code, boundaries, knowledge):
    assert _codes([_with(**changes)], boundaries, knowledge) == {code}


@pytest.mark.parametrize("field, code", [
    ("sourceUrl", "missing-source"), ("secondSourceUrl", "missing-source"),
    ("verifiedAt", "bad-verified-at"), ("precision", "bad-precision"),
    ("status", "bad-status"), ("articles", "bad-field"), ("lat", "bad-field"),
])
def test_absent_field_is_blocked(field, code, boundaries, knowledge):
    p = copy.deepcopy(GOOD)
    del p[field]
    assert _codes([p], boundaries, knowledge) == {code}


def test_duplicate_id_is_blocked(boundaries, knowledge):
    assert _codes([GOOD, GOOD], boundaries, knowledge) == {"duplicate-id"}


@pytest.mark.parametrize("county, lat, lon", [
    ("澎湖縣", 23.5648, 119.5639), ("金門縣", 24.425, 118.319), ("連江縣", 26.2228, 119.9814),
    ("台東縣", 22.05, 121.5333), ("台東縣", 22.6612, 121.4900), ("宜蘭縣", 24.8419, 121.9517),
])
def test_outer_islands_are_inside(county, lat, lon, boundaries, knowledge):
    assert _codes([_with(county=county, lat=lat, lon=lon)], boundaries, knowledge) == set()


def test_launch_threshold():
    counties = list(MOD.COUNTY_CODES)
    enough = [{"county": counties[i % 16]} for i in range(80)]
    assert MOD.launch_gaps(enough) == []
    assert len(MOD.launch_gaps(enough[:79])) == 1
    assert len(MOD.launch_gaps([{"county": counties[i % 15]} for i in range(80)])) == 1


def test_cli_exit_codes(tmp_path):
    real = json.loads(MOD.PLACES.read_text("utf-8"))
    small = tmp_path / "small.json"
    small.write_text(json.dumps(real[:1]), encoding="utf-8")
    assert MOD.main(["--file", str(small)]) == 0
    assert MOD.main(["--file", str(small), "--require-launch"]) == 1
    bad = tmp_path / "bad.json"
    bad.write_text(json.dumps([{**real[0], "status": "?"}]), encoding="utf-8")
    assert MOD.main(["--file", str(bad)]) == 1
    assert MOD.main(["--file", str(tmp_path / "none.json")]) == 1


def test_real_places_pass_launch():
    assert MOD.main(["--require-launch"]) == 0
