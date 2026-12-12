"""cjk-body-simplified-check.py --strict 的 exit 約定（PR #2201 審查）。

babel-dispatch 的 verify_one() 與 inherited_gate_defects() 只把 exit 1 當命中、
exit 2 當「工具沒量到」。原本遇到不存在的路徑只印「跳過」再 exit 0，
閘門在路徑錯的時候會冒充乾淨。這裡用真的檢查器跑真的檔案（暫存路徑，
--lang-of-files 顯式給語言），不換 subprocess。
"""
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
CHECKER = REPO / "scripts" / "tools" / "lang-sync" / "cjk-body-simplified-check.py"


def _run(*files, lang="ko"):
    return subprocess.run(
        [sys.executable, str(CHECKER), "--files", *map(str, files),
         "--lang-of-files", lang, "--strict"],
        cwd=REPO, capture_output=True, text=True,
    )


def _write(tmp_path: Path, name: str, body: str) -> Path:
    p = tmp_path / name
    p.write_text(f"---\ntitle: 'x'\n---\n\n{body}\n", encoding="utf-8")
    return p


def test_hit_exits_1(tmp_path):
    # 「这」「发」是簡體專用字（SIMPLIFIED_ONLY_CHARS），韓文正文不該出現
    r = _run(_write(tmp_path, "hit.md", "이 문서는 这个 문제를 发표했다."))
    assert r.returncode == 1, r.stdout + r.stderr


def test_clean_exits_0(tmp_path):
    r = _run(_write(tmp_path, "clean.md", "이 문서는 臺灣 사람의 이야기를 담았다."))
    assert r.returncode == 0, r.stdout + r.stderr


def test_missing_path_exits_2_not_0(tmp_path):
    r = _run(tmp_path / "nope.md")
    assert r.returncode == 2, r.stdout + r.stderr
    assert "跳過" in r.stderr


def test_hit_wins_over_skip(tmp_path):
    # 有命中就是缺陷，即使同一批裡另有沒量到的檔
    r = _run(_write(tmp_path, "hit.md", "这个"), tmp_path / "nope.md")
    assert r.returncode == 1, r.stdout + r.stderr


def test_report_mode_still_exits_0(tmp_path):
    r = subprocess.run(
        [sys.executable, str(CHECKER), "--files", str(tmp_path / "nope.md"),
         "--lang-of-files", "ko"],
        cwd=REPO, capture_output=True, text=True,
    )
    assert r.returncode == 0, r.stdout + r.stderr
