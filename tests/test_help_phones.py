"""app「在台灣要找人幫忙」那七條的鎖：唯一來源是 basics.json，這裡只鎖 id、號碼、來源與核對日。"""
import copy
import json
import re
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
BASICS = REPO / 'src/data/travel/facts/basics.json'

HELP = {
    'basics.emergency.110': ('110',),
    'basics.emergency.119': ('119',),
    'basics.emergency.112': ('112',),
    'basics.emergency.165': ('165',),
    'basics.hotline.1990': ('1990',),
    'basics.hotline.tourism': ('0800-011-765',),
    'basics.phone.volte': ('110', '112', '119', 'VoLTE'),
}


def problems(facts):
    out = []
    for fact_id, numbers in HELP.items():
        found = [f for f in facts if f.get('id') == fact_id]
        if len(found) != 1:
            out.append(f'{fact_id}: 應有 1 條，實際 {len(found)}')
            continue
        f = found[0]
        for lang in ('zh', 'en'):
            text = f.get('claim', {}).get(lang, '')
            for n in numbers:
                # 前後不能再接數字，免得 1100 冒充 110
                if not re.search(rf'(?<![\d-]){re.escape(n)}(?![\d-])', text):
                    out.append(f'{fact_id}: claim.{lang} 沒有 {n}')
        if not str(f.get('sourceUrl', '')).startswith('https://'):
            out.append(f'{fact_id}: 缺來源')
        if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', str(f.get('verifiedAt'))):
            out.append(f'{fact_id}: 缺核對日')
        if f.get('cadence') not in ('monthly', 'quarterly', 'semiannual', 'annual'):
            out.append(f'{fact_id}: 缺更新週期')
        if f.get('confidence') == 'unverified':
            out.append(f'{fact_id}: 未核實')
    return out


class HelpPhones(unittest.TestCase):
    def setUp(self):
        self.facts = json.loads(BASICS.read_text(encoding='utf-8'))['facts']

    def test_real_data(self):
        self.assertEqual(problems(self.facts), [])

    def broken(self, fact_id, change):
        facts = copy.deepcopy(self.facts)
        change(facts, next(f for f in facts if f['id'] == fact_id))
        self.assertTrue(problems(facts), fact_id)

    def test_each_kind_of_breakage_is_caught(self):
        self.broken('basics.emergency.110', lambda all_, f: all_.remove(f))
        self.broken('basics.emergency.119', lambda all_, f: all_.append(f))
        self.broken('basics.emergency.112', lambda all_, f: f['claim'].update(en='1120 is the number.'))
        self.broken('basics.hotline.tourism', lambda all_, f: f['claim'].update(zh='0800-011-766'))
        self.broken('basics.emergency.165', lambda all_, f: f.update(sourceUrl=''))
        self.broken('basics.hotline.1990', lambda all_, f: f.update(verifiedAt=None))
        self.broken('basics.phone.volte', lambda all_, f: f.pop('cadence'))
        self.broken('basics.phone.volte', lambda all_, f: f.update(confidence='unverified'))


if __name__ == '__main__':
    unittest.main()
