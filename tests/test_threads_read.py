"""threads-read.py：全帳號新留言掃描與寫入防呆（離線 fixture，不碰網路與鑰匙圈）。"""
import json
import os
import subprocess
import sys
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts/tools/threads-api/threads-read.py"


def _reply(rid, user, ts, parent):
    return {"id": rid, "text": f"text-{rid}", "username": user, "timestamp": ts,
            "permalink": f"https://x/{rid}", "replied_to": {"id": parent}}


FIXTURE = {
    "/me/threads": {"data": [{"id": "p1", "permalink": "https://x/p1", "timestamp": "2026-01-01T00:00:00+0000"}]},
    "/p1/conversation": {"data": [
        _reply("old", "reader", "2026-12-14T22:29:00+0000", "p1"),     # 台北 12-15 06:29
        _reply("new", "reader", "2026-12-14T22:31:00+0000", "p1"),     # 台北 12-15 06:31
        _reply("ours", "taiwandotmd", "2026-12-16T00:00:00+0000", "new"),
        _reply("nested", "reader2", "2026-12-16T01:00:00+0000", "ours"),
    ]},
}


def _run(tmp_path, fixture, *args):
    f = tmp_path / "fixture.json"
    f.write_text(json.dumps(fixture), encoding="utf-8")
    return subprocess.run([sys.executable, str(SCRIPT), *args], capture_output=True, text=True,
                          env={**os.environ, "THREADS_READ_FIXTURE": str(f)})


def test_replies_uses_taipei_time_and_keeps_nested(tmp_path):
    r = _run(tmp_path, FIXTURE, "replies", "--since", "2026-12-15 06:30", "--json")
    assert r.returncode == 0, r.stderr
    out = json.loads(r.stdout)
    assert [(x["username"], x["depth"]) for x in out["replies"]] == [("reader", 1), ("reader2", 3)]


def test_replies_failure_is_not_reported_as_zero(tmp_path):
    broken = {"/me/threads": FIXTURE["/me/threads"], "/p1/conversation": {"error": {"message": "boom"}}}
    r = _run(tmp_path, broken, "replies", "--since", "2026-12-15", "--json")
    assert r.returncode == 1
    assert len(json.loads(r.stdout)["failed"]) == 1


def test_write_refused_without_batch_or_in_fixture_mode(tmp_path):
    r = _run(tmp_path, FIXTURE, "harvest", "--within-days", "30", "--write", "--batch", "x")
    assert r.returncode != 0 and "fixture" in r.stderr
