import json
from pathlib import Path
import shutil
import subprocess
import sys
from urllib.parse import quote


ROOT = Path(__file__).resolve().parents[1]
SCRIPT = Path("scripts/tools/lang-sync/internal-link-check.py")


def test_cli_recognizes_only_working_generated_article_redirects(tmp_path):
    for relative in (SCRIPT, SCRIPT.with_name("langs.py"), Path("src/config/languages.mjs")):
        target = tmp_path / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / relative, target)
    fr = tmp_path / "knowledge/fr/Technology"
    fr.mkdir(parents=True)
    (fr / "taiwan-semiconductor-industry.md").touch()
    zh = tmp_path / "knowledge/Technology"
    zh.mkdir()
    (zh / "半導體產業.md").touch()
    alias = "/fr/technology/semiconductor-industry"
    dangling = "/fr/technology/removed"
    missing = "/fr/technology/not-a-route"
    uppercase = "/fr/Technology/semiconductor-industry"
    unexpected = "/fr/technology/semiconductor-industry//"
    localized_alias = "/fr/technology/半導體舊名"
    canonical = "/fr/technology/taiwan-semiconductor-industry"
    redirects = tmp_path / "config/redirects-generated.json"
    redirects.parent.mkdir()
    redirects.write_text(json.dumps({
        alias: canonical,
        localized_alias + "/": "/technology/半導體產業/",
        dangling: "/fr/technology/absent",
    }), encoding="utf-8")
    article = fr / "article.md"
    article.write_text(
        "\n".join(f"[link]({path})" for path in (
            canonical, alias, alias + "/?view=article#section", quote(localized_alias),
            dangling, missing, uppercase, unexpected,
        )),
        encoding="utf-8",
    )

    result = subprocess.run(
        [sys.executable, str(tmp_path / SCRIPT), str(article), "--json"],
        capture_output=True, text=True, check=False,
    )

    assert result.returncode == 1, result.stderr
    report = json.loads(result.stdout)
    assert report["files"] == 1
    assert report["dead"] == 4
    assert [url for url, _ in next(iter(report["detail"].values()))] == [
        dangling, missing, uppercase, unexpected,
    ]
