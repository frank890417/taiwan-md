"""Semiont 的 Claude Code 預設與排程都要固定 Opus 版本。"""
import importlib.util
import json
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("routine_host", ROOT / "scripts/tools/routine-host/routine_host.py")
rh = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rh)

OPUS = "claude-opus-5-5"


class RoutineModelTest(unittest.TestCase):
    def test_scheduled_models(self):
        rows = rh.parse_ssot()
        self.assertEqual(rh.routine_spec("twmd-maintainer-daily")["model"], OPUS)
        self.assertEqual(rows["twmd-weekly-report-sun"]["model"], OPUS)
        self.assertEqual(rows["twmd-rewrite-daily"]["model"], OPUS)
        self.assertEqual(rows["twmd-babel-nightly"]["model"], "sonnet")
        self.assertEqual(rows["twmd-embeddings-nightly"]["model"], "haiku")
        for task, row in rows.items():
            if "opus" in row["model"]:
                self.assertEqual(row["model"], OPUS, task)

    def test_legacy_opus_alias(self):
        with patch.object(rh, "ROUTINE_MD") as table:
            table.read_text.return_value = "| `twmd-example` | Example | `0 3 * * 0` | /example | Opus |"
            self.assertEqual(rh.parse_ssot()["twmd-example"]["model"], OPUS)

    def test_project_default_and_opus_alias(self):
        settings = json.loads((ROOT / ".claude/settings.json").read_text())
        self.assertEqual(settings["model"], OPUS)
        self.assertEqual(settings["env"]["ANTHROPIC_DEFAULT_OPUS_MODEL"], OPUS)


if __name__ == "__main__":
    unittest.main()
