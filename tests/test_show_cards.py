"""show-cards-check.py：每一種擋法都要有會被擋下的例子。"""
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('show_cards_check', REPO / 'scripts/tools/show-cards-check.py')
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

GOOD = {'key': 'Food/蚵仔煎', 'kind': 'food', 'zh': '蚵仔煎', 'en': 'Oyster omelette',
        'ja': '牡蠣オムレツ', 'pinyin': 'é zǎi jiān'}


class ShowCards(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.tmp = Path(tmp.name)
        (self.tmp / 'Food').mkdir()
        (self.tmp / 'Food/蚵仔煎.md').write_text('x', encoding='utf-8')
        (self.tmp / 'Food/Aiyu.md').write_text('x', encoding='utf-8')

    def run_check(self, *cards):
        return mod.check({'cards': list(cards)}, self.tmp)

    def assertBlocked(self, needle, *cards):
        errors, _ = self.run_check(*cards)
        self.assertTrue(any(needle in e for e in errors), errors)

    def test_good_card_passes(self):
        self.assertEqual(self.run_check(GOOD), ([], []))

    def test_missing_article(self):
        self.assertBlocked('文章不存在', {**GOOD, 'key': 'Food/不存在'})

    def test_wrong_case_is_missing(self):
        self.assertBlocked('文章不存在', {**GOOD, 'key': 'Food/aiyu'})

    def test_bad_key_format(self):
        for key in ('蚵仔煎', 'en/Food/x', 'Food/_Food Hub', 'Food/../Food/蚵仔煎'):
            self.assertBlocked('key 格式', {**GOOD, 'key': key})

    def test_simplified(self):
        for zh in ('卤肉饭', '牛肉汤', '台铁便当'):
            self.assertBlocked('簡體字', {**GOOD, 'zh': zh})

    def test_taiwan_variants_allowed(self):
        for zh in ('台北101', '虱目魚粥', '北斗肉圓', '粽子'):
            self.assertEqual(self.run_check({**GOOD, 'zh': zh})[0], [], zh)

    def test_sentence_and_non_chinese(self):
        self.assertBlocked('只放名稱', {**GOOD, 'zh': '蚵仔煎，不要加蛋'})
        self.assertBlocked('沒有中文字', {**GOOD, 'zh': 'Oyster'})

    def test_missing_extra_and_empty_fields(self):
        for field in mod.REQUIRED:
            self.assertBlocked(f'缺欄位 {field}', {k: v for k, v in GOOD.items() if k != field})
        self.assertBlocked('缺欄位 en', {**GOOD, 'en': '  '})
        self.assertBlocked('多出欄位', {**GOOD, 'note': '不要花生'})
        self.assertBlocked('不能空', {**GOOD, 'romanTw': ''})

    def test_kind(self):
        self.assertBlocked('kind', {**GOOD, 'kind': 'medicine'})

    def test_duplicate_key(self):
        self.assertBlocked('key 重複', GOOD, GOOD)

    def test_empty_list(self):
        self.assertTrue(mod.check({'cards': []}, self.tmp)[0])

    def test_long_zh_warns_only(self):
        errors, warnings = self.run_check({**GOOD, 'zh': '白色恐怖綠島紀念園區'})
        self.assertEqual(errors, [])
        self.assertTrue(any('超過' in w for w in warnings), warnings)

    def test_exit_code(self):
        bad = self.tmp / 'bad.json'
        bad.write_text(json.dumps({'cards': [{**GOOD, 'zh': '汤'}]}), encoding='utf-8')
        self.assertEqual(mod.main(['--file', str(bad), '--knowledge', str(self.tmp)]), 1)
        bad.write_text('{', encoding='utf-8')
        self.assertEqual(mod.main(['--file', str(bad)]), 1)

    def test_real_data_passes(self):
        doc = json.loads((REPO / 'src/data/show-cards.json').read_text(encoding='utf-8'))
        self.assertEqual(mod.check(doc, REPO / 'knowledge')[0], [])


if __name__ == '__main__':
    unittest.main()
