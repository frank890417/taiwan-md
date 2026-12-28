"""Run the gallery audit against small, offline article trees."""
import json
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

ROOT = Path(__file__).resolve().parents[1]
TOOL = ROOT / "scripts/tools/gallery-audit.py"
SOURCE = "https://commons.wikimedia.org/wiki/File:"


@pytest.fixture
def tree(tmp_path):
    config = json.loads((ROOT / "src/config/categories.json").read_text())
    for folder in config["categoryFolders"].values():
        (tmp_path / "knowledge" / folder).mkdir(parents=True)
    asset = tmp_path / "public/article-images/a.jpg"
    asset.parent.mkdir(parents=True)
    asset.write_bytes(b"fixture")
    return tmp_path


def article(root, name="Food/a", **changes):
    fields = dict(image="/article-images/a.jpg", imageCredit="作者",
                  imageLicense="CC BY-SA 4.0", imageSource=SOURCE + "台_灣.jpg")
    fields.update(changes)
    path = root / "knowledge" / (name + ".md")
    path.write_text("---\n" + yaml.safe_dump(fields) + "---\nText", encoding="utf-8")
    return path


def run(root):
    before = {p: p.read_bytes() for p in root.rglob("*") if p.is_file()}
    result = subprocess.run([sys.executable, str(TOOL), "--root", str(root)],
                            capture_output=True, text=True, check=True)
    assert before == {p: p.read_bytes() for p in root.rglob("*") if p.is_file()}
    return [json.loads(line) for line in result.stdout.splitlines()], json.loads(result.stderr)


def test_group_and_scope(tree):
    article(tree)
    article(tree, "Art/b", imageSource=SOURCE + "%E5%8F%B0%20灣.jpg?x=1#info")
    for name in ("About/about", "Food/_index"):
        article(tree, name, imageLicense="Fair use")
    article(tree, "Food/b", draft=True)
    article(tree, "Food/c", published=False)
    article(tree, "Food/d", status="draft")
    [group], counts = run(tree)
    assert group["file"] == "台 灣.jpg"
    assert group["status"] == "candidate" and not group["issues"]
    assert len(group["articles"]) == counts["covers"] == 2


@pytest.mark.parametrize("canonical,alias", [
    ("Public domain", "公有領域 (Public domain)"),
    ("CC0 1.0", "CC0 1.0 Public Domain"),
    ("CC0 1.0", "CC0 1.0 公有領域"),
])
def test_equivalent_labels_keep_original_text(tree, canonical, alias):
    article(tree, imageLicense=canonical)
    article(tree, "Art/b", imageLicense=alias)
    [group], counts = run(tree)
    assert group["status"] == "candidate" and not group["issues"]
    assert {row["license"] for row in group["articles"]} == {canonical, alias}
    assert counts["candidates"] == 1


def test_public_domain_note_still_needs_review(tree):
    article(tree, imageLicense="Public domain")
    article(tree, "Art/b", imageLicense="Public domain (PD-Japan-oldphoto)")
    [group], counts = run(tree)
    assert group["status"] == "review"
    assert set(group["issues"]) == {"license_conflict", "license_review"}
    assert counts["candidates"] == 0


@pytest.mark.parametrize("change,issue", [
    (dict(imageLicense="Public domain"), "license_conflict"),
    (dict(imageLicense="CC BY-NC 4.0"), "license_review"),
    (dict(imageLicense="CC BY-ND 4.0"), "license_review"),
    (dict(imageLicense="Fair use"), "license_review"),
    (dict(imageLicense=None), "license_review"),
    (dict(imageCredit=False), "missing_credit"),
    (dict(image="/article-images/../outside.jpg"), "missing_asset"),
    (dict(image=None), "missing_asset"),
    (dict(image="/article-images/missing.jpg"), "missing_asset"),
])
def test_one_problem_holds_whole_group(tree, change, issue):
    article(tree)
    (tree / "public/outside.jpg").touch()
    article(tree, "Art/b", **change)
    [group], counts = run(tree)
    assert group["status"] == "review" and issue in group["issues"]
    assert counts["candidates"] == 0 and len(group["articles"]) == 2


def test_bad_inputs_are_counted(tree):
    article(tree, imageLicense="CC0 1.0")
    for i, src in enumerate([None, "https://[", SOURCE + "%FF", SOURCE + "a%2Fb",
                             SOURCE.replace("commons.", "foo@commons.") + "a.jpg"]):
        article(tree, f"Food/s{i}", imageSource=src)
    for i, tag in enumerate(['!!bool foo', '!!int ""', '!!timestamp bad']):
        article(tree, f"Food/t{i}").write_text(f"---\nx: {tag}\n---\n")
    for i, data in enumerate(["---\nx: [\n---\n", "---\n- list\n---\n",
                              "---\nimage: a\nimage: b\n---\n", "---\nx: y"]):
        article(tree, f"Food/y{i}").write_text(data)
    [group], counts = run(tree)
    assert group["status"] == "candidate"
    assert counts["unmatched"] == 5 and counts["invalid"] == 7
