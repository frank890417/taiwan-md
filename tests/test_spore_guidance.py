"""寫作目標保留，示例不強制變成填表或字數門檻。"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class SporeGuidanceTest(unittest.TestCase):
    def test_writing_guidance(self):
        factory = ROOT / "docs/factory"
        skill = ROOT / ".claude/skills/twmd-spore/SKILL.md"
        for path in [skill, factory / "SPORE-WRITING.md", factory / "SPORE-PIPELINE.md"]:
            with self.subTest(path=path.name):
                body = path.read_text()
                self.assertIn("好奇", body)
                self.assertIn("共鳴", body)
                self.assertFalse(re.search(r"先答完|答案寫進 blueprint|動筆前先答|任一題.*重寫", body))

    def test_platform_examples(self):
        for platform, phrase in [("IG", "一樣要過"), ("FB", "後面 4 到 6 段，連同圖說 400 到 650 字。")]:
            with self.subTest(platform=platform):
                body = (ROOT / f"docs/factory/SPORE-{platform}-PIPELINE.md").read_text()
                self.assertIn("發佈需要哲宇點頭", body)
                self.assertIn("授權", body)
                self.assertFalse(phrase in body)

    def test_facebook_opening_and_tags_are_examples(self):
        body = (ROOT / "docs/factory/SPORE-FB-PIPELINE.md").read_text()
        self.assertIn("摺疊", body)
        self.assertNotIn("要有人物、衝突、問題和連結", body)
        self.assertNotIn("摺疊線之前約 90 字以內", body)
        self.assertNotRegex(body, r"不要做.*超過 5 個主題標籤")
