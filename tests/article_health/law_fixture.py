"""law-citation 測試共用的手寫小索引（不打外網、不需要本機法規快取）。"""

from __future__ import annotations

from lib import law_citation as lc


def _arts(n: int, **override) -> dict:
    a = {str(i): [0] for i in range(1, n + 1)}
    a.update(override)
    return a


def _law(name, arts, *, ab=False, d="20240101", mx=None, full_rev=False, first_count=True,
         full_counts=None, mentioned=(), renames=(), empty=False):
    return {
        "n": name, "lv": "法律", "ab": ab, "d": d, "pc": "X0000000",
        "max": mx if mx is not None else max(int(k.split("-")[0]) for k in arts),
        "hist": {
            "full_counts": list(full_counts or []), "full_rev": full_rev, "first_count": first_count,
            "mentioned": list(mentioned), "empty": empty, "renames": [list(r) for r in renames],
        },
        "a": arts,
    }


FIXTURE = {
    "version": lc.INDEX_VERSION,
    "built_at": "2026-12-12T00:00:00Z",
    "source_update": {"law": "2026/12/4 上午 12:00:00", "order": "2026/12/4 上午 12:00:00"},
    "laws": [
        # 曾全文修正、第一版條數已知
        _law("國葬法", _arts(12), full_rev=True, full_counts=[7, 8, 9, 12, 12]),
        # 部分修正過、沒全文修正
        _law("勞動基準法", {**_arts(86), "30": [0] * 8, "84-1": [3, 0], "32": [0]},
             full_counts=[86], mentioned=["30", "84-1", "32"]),
        # 制定後沒修正過
        _law("國家語言發展法", _arts(18), full_counts=[18]),
        _law("中華民國刑法", {**_arts(363), "239": "D", "100": [0, 0]}, mentioned=["239", "100"]),
        _law("懲治叛亂條例", _arts(13, **{"2": [0, 0, 0]}), ab=True, d="19910522"),
        _law("性別平等工作法", _arts(40), renames=[("兩性工作平等法", "性別工作平等法"),
                                                ("性別工作平等法", "性別平等工作法")]),
        _law("性別平等教育法", _arts(38)),
        _law("地方制度法", {**_arts(88), **{f"83-{i}": [0] for i in range(1, 9)}},
             mentioned=[f"83-{i}" for i in range(1, 9)]),
        # 全文修正過、第一版沒寫條數（2026-12-12 原住民族教育法第 47 條那一型）
        _law("原住民族教育法", _arts(45), full_rev=True, first_count=False, full_counts=[35, 45]),
        _law("醫療法", _arts(123), mentioned=["1"]),
        _law("民法", _arts(1225)),
        _law("中華民國憲法", _arts(175)),
        _law("廣播電視法", _arts(50, **{"20": "D"}), mentioned=["20"]),
        _law("某某結構條例", _arts(10, **{"5": None})),
    ],
}
ALIASES = {
    "勞基法": "勞動基準法", "刑法": "中華民國刑法", "憲法": "中華民國憲法",
    "性平法": ["性別平等教育法", "性別平等工作法"], "地制法": "地方制度法", "廣電法": "廣播電視法",
}
