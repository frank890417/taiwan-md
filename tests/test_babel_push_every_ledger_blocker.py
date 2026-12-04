import importlib.util
from pathlib import Path

MODULE_PATH = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lang-sync" / "babel-push-every.py"
SPEC = importlib.util.spec_from_file_location("babel_push_every", MODULE_PATH)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)

HEAD = "error: Your local changes to the following files would be overwritten by merge:\n"
TAIL = "Please commit your changes or stash them before you merge.\nAborting\n"
LEDGER = "data/compute/claude-usage-ledger.jsonl"


def test_ledger_alone_is_recognised_as_safe_to_commit():
    assert MODULE.ledger_only_blockers(HEAD + f"\t{LEDGER}\n" + TAIL) == [LEDGER]


def test_ledger_mixed_with_anything_else_is_left_to_a_human():
    out = HEAD + f"\t{LEDGER}\n\tknowledge/People/someone.md\n" + TAIL
    assert MODULE.ledger_only_blockers(out) == []


def test_other_blockers_and_plain_conflicts_are_not_touched():
    assert MODULE.ledger_only_blockers(HEAD + "\tdocs/semiont/MEMORY.md\n" + TAIL) == []
    assert MODULE.ledger_only_blockers("CONFLICT (content): Merge conflict in x\n") == []


# ── 2026-11-30：衍生狀態檔擋路與衝突（七篇譯文卡本機 3.7 小時）──────────────
MEMO = "reports/babel/fail-memo.json"
STATUS = "knowledge/_translation-status.json"


def test_derived_state_blockers_are_committable_but_mixed_are_not():
    assert MODULE.committable_blockers(HEAD + f"\t{MEMO}\n" + TAIL) == [MEMO]
    assert MODULE.committable_blockers(HEAD + f"\t{MEMO}\n\t{LEDGER}\n" + TAIL) == [MEMO, LEDGER]
    # 負面斷言：混了譯文或認知層就要人看
    assert MODULE.committable_blockers(HEAD + f"\t{MEMO}\n\tknowledge/ja/People/x.md\n" + TAIL) == []


def test_max_merge_keeps_the_larger_count_per_key():
    assert MODULE.max_merge_counts({"a": 1, "b": 5}, {"a": 3, "c": 2}) == {"a": 3, "b": 5, "c": 2}


def _repo_with_conflict(tmp_path, monkeypatch, extra_conflict=False):
    import json
    import subprocess

    def g(*a):
        subprocess.run(["git", *a], cwd=tmp_path, check=True, capture_output=True)

    g("init", "-q", "-b", "main")
    g("config", "user.email", "t@example.invalid")
    g("config", "user.name", "t")
    (tmp_path / "reports/babel").mkdir(parents=True)
    (tmp_path / "essay.md").write_text("base\n")
    (tmp_path / MEMO).write_text(json.dumps({"a": 1}, indent=2) + "\n")
    g("add", "-A"); g("commit", "-qm", "base")
    g("checkout", "-qb", "theirs")
    (tmp_path / MEMO).write_text(json.dumps({"a": 4, "t": 1}, indent=2) + "\n")
    if extra_conflict:
        (tmp_path / "essay.md").write_text("theirs\n")
    g("commit", "-qam", "theirs")
    g("checkout", "-q", "main")
    (tmp_path / MEMO).write_text(json.dumps({"a": 2, "o": 7}, indent=2) + "\n")
    if extra_conflict:
        (tmp_path / "essay.md").write_text("ours\n")
    g("commit", "-qam", "ours")
    subprocess.run(["git", "merge", "--no-edit", "theirs"], cwd=tmp_path, capture_output=True)
    monkeypatch.setattr(MODULE, "REPO", tmp_path)
    monkeypatch.setattr(MODULE, "log", lambda m: None)


def test_conflict_confined_to_fail_memo_is_resolved_by_max_merge(tmp_path, monkeypatch):
    import json
    _repo_with_conflict(tmp_path, monkeypatch)
    assert (tmp_path / ".git/MERGE_HEAD").exists()          # 正控制：真的停在衝突
    assert MODULE.resolve_derived_conflicts() is True
    assert not (tmp_path / ".git/MERGE_HEAD").exists()
    assert json.loads((tmp_path / MEMO).read_text()) == {"a": 4, "t": 1, "o": 7}


def test_conflict_touching_anything_else_is_left_for_a_human(tmp_path, monkeypatch):
    _repo_with_conflict(tmp_path, monkeypatch, extra_conflict=True)
    assert MODULE.resolve_derived_conflicts() is False
    assert (tmp_path / ".git/MERGE_HEAD").exists()          # 沒動它，交給呼叫端 abort
    assert "<<<<<<<" in (tmp_path / "essay.md").read_text()


# ── 2026-12-05：投稿者與 dispatcher 各新增同一份譯文（35 篇卡本機 17 小時）──────
TRANS = "knowledge/de/Lifestyle/formosa-fun-coast.md"


def _repo_with_translation_conflict(tmp_path, monkeypatch, both_modify=False):
    import subprocess

    def g(*a):
        subprocess.run(["git", *a], cwd=tmp_path, check=True, capture_output=True)

    g("init", "-q", "-b", "main")
    g("config", "user.email", "t@example.invalid")
    g("config", "user.name", "t")
    (tmp_path / "knowledge/de/Lifestyle").mkdir(parents=True)
    (tmp_path / "base.md").write_text("base\n")
    if both_modify:
        (tmp_path / TRANS).write_text("base translation\n")
    g("add", "-A"); g("commit", "-qm", "base")
    g("checkout", "-qb", "theirs")
    (tmp_path / TRANS).write_text("contributor translation\n")
    g("add", "-A"); g("commit", "-qm", "contributor PR")
    g("checkout", "-q", "main")
    (tmp_path / TRANS).parent.mkdir(parents=True, exist_ok=True)   # 空目錄切分支時會消失
    (tmp_path / TRANS).write_text("dispatcher translation\n")
    g("add", "-A"); g("commit", "-qm", "dispatcher")
    subprocess.run(["git", "merge", "--no-edit", "theirs"], cwd=tmp_path, capture_output=True)
    monkeypatch.setattr(MODULE, "REPO", tmp_path)
    monkeypatch.setattr(MODULE, "log", lambda m: None)


def test_translation_add_add_keeps_the_origin_side(tmp_path, monkeypatch):
    _repo_with_translation_conflict(tmp_path, monkeypatch)
    assert (tmp_path / ".git/MERGE_HEAD").exists()          # 正控制：真的停在衝突
    assert MODULE.is_translation_add_add(TRANS) is True
    assert MODULE.resolve_derived_conflicts() is True
    assert not (tmp_path / ".git/MERGE_HEAD").exists()
    assert (tmp_path / TRANS).read_text() == "contributor translation\n"


def test_translation_modify_modify_is_left_for_a_human(tmp_path, monkeypatch):
    _repo_with_translation_conflict(tmp_path, monkeypatch, both_modify=True)
    assert (tmp_path / ".git/MERGE_HEAD").exists()
    assert MODULE.is_translation_add_add(TRANS) is False    # 有共同祖先，不是 add/add
    assert MODULE.resolve_derived_conflicts() is False
    assert "<<<<<<<" in (tmp_path / TRANS).read_text()


def test_non_translation_paths_are_never_add_add_candidates():
    assert MODULE.is_translation_add_add("knowledge/People/someone.md") is False
    assert MODULE.is_translation_add_add("docs/semiont/MEMORY.md") is False
