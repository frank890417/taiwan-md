"""threads-post.py 發佈段：逾時重送用同一個容器、先記再讀回、不重發。平台全部是假的，不碰網路。"""
import argparse
import importlib.util
import json
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[1] / "scripts/tools/threads-api/threads-post.py"


class Fake:
    """假的 Threads：publish_script 依序決定每次發佈的結果。"""

    def __init__(self, mod, publish_script, verify_fails=False):
        self.mod, self.script, self.verify_fails = mod, list(publish_script), verify_fails
        self.published, self.containers = [], 0

    def post(self, path, data, token):
        if path.endswith("threads_publish"):
            self.published.append(data["creation_id"])
            step = self.script.pop(0)
            if isinstance(step, Exception):
                raise step
            return {"id": step}
        self.containers += 1
        return {"id": f"c{self.containers}"}

    def get(self, path, params=None, token=None, versioned=True):
        if path == "/me/threads":
            return {"data": []}
        if path.startswith("/c"):
            return {"status": "FINISHED"}
        if self.verify_fails:
            raise self.mod.tr.ApiError("讀不到")
        return {"id": path[1:], "permalink": f"https://t/{path[1:]}", "text": "主文"}


@pytest.fixture
def run(monkeypatch, tmp_path):
    spec = importlib.util.spec_from_file_location("threads_post_under_test", SCRIPT)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    monkeypatch.setattr(mod, "PUBLISH_LOG", tmp_path / "log.jsonl")
    monkeypatch.setattr(mod.time, "sleep", lambda s: None)
    monkeypatch.setattr(mod, "_token_or_exit", lambda: "T")
    monkeypatch.setattr(mod, "logged_out_check", lambda u: {"status": 200, "og_description": "主文"})

    def go(script, reply=None, **kw):
        fake = Fake(mod, script, **kw)
        monkeypatch.setattr(mod, "api_post", fake.post)
        monkeypatch.setattr(mod.tr, "api_get", fake.get)
        p = argparse.ArgumentParser()
        mod.add_post_args(p)
        argv = ["--text", "主文"] + (["--reply-text", reply] if reply else [])
        args = p.parse_args(argv)
        for k, v in {"confirm": None, "slug": None, "spore_id": None}.items():
            setattr(args, k, v)
        args.confirm = mod.build_plan(args)["hash"]
        rc = mod.cmd_publish(args)
        log = mod.PUBLISH_LOG
        recs = [json.loads(x) for x in log.read_text().splitlines()] if log.exists() else []
        return rc, fake, recs
    go.mod = mod
    return go


def test_timeout_resends_same_container(run):
    rc, fake, _ = run([run.mod.Unconfirmed("逾時"), "p1"])
    assert rc == 0 and fake.published == ["c1", "c1"] and fake.containers == 1


def test_unconfirmed_then_rerun_continues_same_container(run):
    rc, fake, recs = run([run.mod.Unconfirmed("逾時")] * 3)
    assert rc == 1 and set(fake.published) == {"c1"} and recs[-1]["kind"] == "attempt"
    rc, fake, _ = run(["p1"])
    assert rc == 0 and fake.published == ["c1"] and fake.containers == 0


def test_published_is_recorded_even_if_verify_fails_and_never_resent(run):
    rc, _, recs = run(["p1"], verify_fails=True)
    assert rc == 1 and any(r.get("post_id") == "p1" for r in recs)
    rc, fake, _ = run(["p2"])
    assert rc == 1 and fake.published == []


def test_explicit_rejection_is_not_retried_and_next_run_starts_fresh(run):
    rc, fake, recs = run([run.mod.tr.ApiError("不准", 10)])
    assert rc == 1 and len(fake.published) == 1 and recs[-1]["kind"] == "rejected"
    rc, fake, _ = run(["p1"])
    assert rc == 0 and fake.containers == 1


def test_reply_failure_does_not_resend_main(run):
    rc, fake, recs = run(["p1", run.mod.tr.ApiError("不准", 10)], reply="連結")
    assert rc == 1 and fake.published == ["c1", "c2"]
    rc, fake, _ = run(["p9"], reply="連結")
    assert fake.published == []
