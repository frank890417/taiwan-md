#!/usr/bin/env python3
"""Build questions.jsonl / key.jsonl for the cloze fact-check experiment from one spec."""
import json, re, sys
from collections import Counter, OrderedDict

W = "/Users/cheyuwu/Projects/taiwan-md/.claude/worktrees/term-og-research-cff3e8"
OUT = W + "/reports/research/2026-12/writing-loop/cloze"
AUD = {"A": W + "/reports/research/2026-12/白衫軍.md", "B": W + "/reports/research/2026-12/臺灣文化協會.md"}
TYPES = {"year", "date", "num", "name", "role", "org", "place", "quote", "superlative"}
B_OTHER = ("另段", "⚠️", "另：…2001 年訂臺灣文化日只有一則報導（嘉義縣長致詞）支撐，未找到官方公告，保留並記為 ⚠️ 待補官方出處。")

# spec item: (line, ans, type, audit_row or None or "另段", extra dict)
#   extra: mask=[...] manual masks, sent="override sentence text", misfit=True (type is closest fit)
SPEC = {
"A": [
 (37, "7 月 4 日", "date", 1, {"mask": ["退伍前兩天"]}),
 (37, "多重器官衰竭", "name", None, {"misfit": True}),
 (49, "唯一", "superlative", None, {}),
 (51, "中正紀念堂", "place", None, {}),
 (51, "雷射", "name", 22, {"misfit": True}),
 (51, "萬人白T凱道送仲丘", "quote", None, {}),
 (59, "后里", "place", 3, {}),
 (59, "成功大學交通管理科學系", "org", 3, {}),
 (59, "542", "num", None, {}),
 (59, "7 月 6 日", "date", 1, {}),
 (59, "6 月 23 日", "date", 4, {}),
 (59, "隨身碟", "name", 4, {"misfit": True}),
 (59, "269", "num", None, {}),
 (59, "高山頂營區", "place", 5, {}),
 (59, "6 月 28 日", "date", 6, {"ctx_prev": True}),
 (61, "7 月 15 日", "date", None, {}),
 (61, "申誡", "name", 7, {"misfit": True}),
 (61, "臨時湊人", "quote", 8, {"misfit": True}),
 (61, "172 公分", "num", 7, {}),
 (61, "98.3 公斤", "num", 7, {}),
 (61, "7 月 3 日", "date", None, {}),
 (61, "41.6", "num", 7, {}),
 (63, "44 度", "num", 9, {}),
 (63, "三軍總醫院", "place", 9, {"ctx_prev": True}),
 (63, "彌散性血管內凝血", "name", 1, {"misfit": True}),
 (65, "設備老舊與電力問題", "quote", None, {"misfit": True}),
 (65, "8 月 2 日", "date", 2, {"mask": ["凱道晚會前一天"], "ctx_prev": True}),
 (69, "8 月 6 日", "date", None, {"anchor": "Taipei Times 在"}),
 (69, "39 名", "num", 10, {}),
 (69, "醫師、律師、工程師、上班族、老師與家庭主婦", "role", 11, {"mask": ["醫師柳林瑋"]}),
 (69, "柳林瑋", "name", 11, {}),
 (69, "批踢踢與臉書", "name", None, {}),
 (71, "5891", "num", 12, {}),
 (73, "嚴懲違法失職人員", "quote", 12, {}),
 (73, "公民社會走向成熟", "quote", 10, {}),
 (81, "7 月 20 日", "date", 14, {}),
 (81, "公民教召", "quote", 13, {}),
 (81, "約三萬人", "num", 14, {}),
 (81, "愛國西路", "place", None, {}),
 (81, "楊念祖", "name", 15, {"anchor": "副部長"}),
 (81, "后里", "place", 16, {}),
 (81, "九天後", "date", 17, {}),
 (81, "首位", "superlative", 18, {}),
 (83, "還原真相", "quote", 19, {}),
 (83, "25 萬人", "num", 19, {}),
 (83, "11 萬人", "num", 19, {}),
 (83, "20 萬人", "num", 20, {}),
 (83, "10 萬人", "num", 21, {}),
 (96, "垃圾", "name", 23, {"misfit": True}),
 (100, "晚間九點半左右", "date", 24, {"misfit": True}),
 (100, "凌虐部屬、違法懲罰、阻撓陳情、殺人與妨害性自主", "quote", 25, {}),
 (102, "8 月 6 日", "date", 26, {}),
 (102, "第 237 條", "num", None, {}),
 (102, "8 月 13 日", "date", 26, {}),
 (102, "8 月 15 日", "date", 26, {}),
 (102, "不應懲罰而懲罰", "quote", None, {"mask": ["凌虐部屬", "阻撓陳情", "公布後五個月"]}),
 (102, "2014 年 1 月 13 日", "date", 26, {"mask": ["公布後五個月"]}),
 (102, "第一批", "superlative", 27, {}),
 (102, "33 天", "num", 28, {}),
 (108, "法務部矯正署", "org", None, {"sent": "軍事監獄停用，受刑人移交法務部矯正署"}),
 (115, "2015 年 4 月 21 日", "date", 29, {}),
 (115, "15 日以下", "num", 29, {}),
 (115, "欣慰", "quote", 30, {}),
 (121, "18 名", "num", None, {"mask": ["5 人無罪"]}),
 (121, "2014 年 3 月 7 日", "date", 31, {}),
 (121, "13 人", "num", 31, {}),
 (121, "3 到 8 個月", "num", 31, {}),
 (121, "3 年", "num", 32, {}),
 (121, "2016 年", "year", None, {}),
 (121, "沈威志", "name", 33, {"anchor": "駁回上訴"}),
 (121, "4 個月", "num", 33, {}),
 (121, "四年半", "num", None, {}),
 (123, "故意", "quote", 33, {"anchor": "欠缺"}),
 (123, "軍紀鬆散", "quote", 33, {}),
 (123, "無奈但尊重", "quote", 34, {}),
 (137, "台中市第三選區", "place", None, {}),
 (137, "93,451 票", "num", 35, {}),
 (137, "楊瓊瓔", "name", 35, {}),
 (137, "體制內", "quote", 35, {}),
 (141, "2007 年", "year", 36, {}),
 (141, "2012 年", "year", 36, {}),
 (141, "新政治", "quote", 36, {}),
 (143, "24 天", "num", None, {}),
 (149, "提升申訴處理層級", "quote", None, {}),
 (151, "流著血淚", "quote", None, {}),
],
"B": [
 (48, "1921 年 10 月 17 日", "date", 1, {"ctx_next": True}),
 (48, "下午一點", "date", 1, {"misfit": True, "ctx_next": True}),
 (48, "靜修女學校", "place", 1, {"ctx_next": True}),
 (48, "三百多人", "num", 2, {"ctx_next": True}),
 (48, "67 人", "num", 4, {}),
 (48, "65 人", "num", 4, {}),
 (48, "石煥長", "name", 4, {}),
 (48, "六位", "num", 4, {"mask": ["蔡阿信、蔡阿妙、鄭希韞、周慈玉、莊烏緞、朱笑"]}),
 (48, "蔡阿妙", "name", 4, {"mask": ["鄭希韞、周慈玉、莊烏緞、朱笑"]}),
 (50, "1032 人", "num", 3, {}),
 (50, "一千餘人", "num", 2, {"mask": ["上千名"]}),
 (50, "總理", "role", 5, {}),
 (50, "副總理", "role", 6, {}),
 (50, "專務理事", "role", 5, {}),
 (50, "大安醫院", "place", 7, {}),
 (52, "馬車雙輪", "quote", 8, {}),
 (52, "趣意書", "name", 9, {}),
 (56, "蔡惠如", "name", None, {}),
 (60, "1921 年 11 月 28 日", "date", 10, {"mask": ["成立後六週"]}),
 (60, "世界文化的低能兒", "quote", 10, {}),
 (60, "智識的營養不良", "quote", 10, {}),
 (60, "最大量", "quote", 10, {}),
 (60, "二十年", "num", 10, {}),
 (62, "臺灣通史", "name", None, {}),
 (62, "1920 年", "year", 11, {}),
 (68, "台語", "name", 14, {"misfit": True}),
 (68, "798 場", "num", 12, {}),
 (68, "59 場", "num", 12, {}),
 (68, "2991 人次", "num", 12, {}),
 (68, "295981 人次", "num", 12, {}),
 (68, "約 370 人", "num", 12, {}),
 (70, "七八千人", "num", 13, {}),
 (70, "1925 年 6 月", "date", 15, {}),
 (70, "四五百人", "num", 15, {}),
 (70, "約兩千人", "num", 15, {}),
 (70, "《臺灣民報》批發處", "place", 15, {"anchor": "1925 年 6 月"}),
 (72, "葉榮鐘", "name", 16, {}),
 (72, "黃旺成", "name", 17, {}),
 (72, "兩三百人", "num", 17, {}),
 (72, "文化的", "quote", 18, {"mask": ["bûn-huà--ê"], "no_automask": True}),
 (76, "彰化", "place", 19, {}),
 (80, "成立大會出席者多數", "quote", 20, {}),
 (84, "1924 至 1926 年", "year", 21, {}),
 (84, "霧峰萊園", "place", 21, {}),
 (84, "林茂生", "name", None, {}),
 (84, "三百餘人", "num", 21, {"ctx_prev": True}),
 (84, "第三回", "num", 22, {}),
 (86, "2001 年", "year", 23, {"mask": ["八十週年"]}),
 (86, "第四回", "num", 23, {"mask": ["八十週年"]}),
 (88, "1926 年", "year", 24, {}),
 (88, "盧丙丁", "name", 24, {}),
 (88, "炎峯青年會", "org", 24, {}),
 (88, "美臺團", "org", 24, {}),
 (92, "賴和、楊逵、呂赫若", "name", 36, {}),
 (92, "郭雪湖、陳進、林玉山", "name", None, {}),
 (92, "鄧雨賢", "name", None, {}),
 (98, "1923 年", "year", None, {}),
 (98, "1926 年", "year", 25, {"ctx_prev": True}),
 (100, "1923 年 12 月", "date", None, {}),
 (100, "四個月", "num", 26, {}),
 (100, "最高峰", "superlative", None, {}),
 (100, "三百餘場", "num", 27, {}),
 (104, "1926 年", "year", None, {"ctx_prev": True}),
 (106, "台中公會堂", "place", 28, {}),
 (106, "中央委員", "role", 29, {"anchor": "蔣渭水辭"}),
 (106, "第一個", "superlative", None, {}),
 (106, "台中", "place", 30, {"anchor": "把總部遷到"}),
 (106, "糾合無產大眾", "quote", None, {}),
 (106, "五度", "num", 31, {}),
 (106, "斷裂", "quote", 31, {}),
 (108, "271 回", "num", 32, {}),
 (108, "177 回", "num", 32, {}),
 (108, "1929 年", "year", 33, {}),
 (108, "上大派", "org", 33, {}),
 (108, "支持台共", "quote", 34, {}),
 (112, "1980 年代", "year", None, {}),
 (112, "碩士論文", "name", None, {"misfit": True}),
 (126, "1932 年", "year", 35, {}),
 (126, "1930 年", "year", None, {}),
 (126, "第一次", "superlative", None, {}),
 (128, "2001 年", "year", "另段", {"mask": ["10 月 17 日"]}),
 (128, "2018 年", "year", 37, {}),
 (128, "北警察署", "place", 37, {}),
 (128, "樂為世界人", "name", 38, {}),
 (128, "會歌", "name", 38, {"misfit": True}),
],
}

FN = re.compile(r"\[\^(\d+)\]")


def clean_line(s):
    s = s.strip()
    s = re.sub(r"^>\s*", "", s)
    s = re.sub(r"^\*\*[^*]+\*\*\s*", "", s)
    if s.startswith("_") and s.endswith("_"):
        s = s[1:-1]
    return s


def split_sentences(s):
    """Split on 。！？ outside 「」; a terminator directly followed by a closing 」 that
    returns to depth 0 also ends the sentence. Footnote markers after the end stick to it."""
    segs, cur, depth, i = [], "", 0, 0
    while i < len(s):
        c = s[i]
        cur += c
        if c in "「『":
            depth += 1
        elif c in "」』":
            depth = max(0, depth - 1)
        end = (c in "。！？" and depth == 0) or (c in "」』" and depth == 0 and len(cur) >= 2 and cur[-2] in "。！？")
        if end:
            j = i + 1
            while True:
                m = FN.match(s, j)
                if not m:
                    break
                cur += m.group(0)
                j = m.end()
            segs.append(cur)
            cur, i = "", j
            continue
        i += 1
    if cur.strip():
        segs.append(cur)
    return segs


def audit_rows(path):
    rows = {}
    for l in open(path, encoding="utf-8"):
        m = re.match(r"^\|\s*(\d+)\s*\|(.*)\|\s*$", l)
        if not m:
            continue
        cols = [c.strip() for c in m.group(2).split("|")]
        n = int(m.group(1))
        res = cols[2]
        sym = "✅" if res.startswith("✅") else "❌" if res.startswith("❌") else "⚠️" if res.startswith("⚠️") else None
        assert sym, (n, res)
        rows[n] = {"sym": sym, "note": f"#{n}｜" + "｜".join(cols), "src_fn": sorted({int(x) for x in FN.findall(cols[1])})}
    return rows


def has_digit(s):
    return bool(re.search(r"\d", s))


def mask_all(text, val, token):
    """Replace occurrences of val, but for values with digits skip matches glued to other digits."""
    if not has_digit(val):
        return text.replace(val, token)
    out, i = "", 0
    while True:
        k = text.find(val, i)
        if k < 0:
            return out + text[i:]
        before = text[k - 1] if k > 0 else ""
        after = text[k + len(val)] if k + len(val) < len(text) else ""
        glued = (val[0].isdigit() and before.isdigit()) or (val[-1].isdigit() and after.isdigit()) \
            or (val.endswith("年") and after == "代")
        out += text[i:k] + (val if glued else token)
        i = k + len(val)


def build(art):
    lines = open(f"{OUT}/{art}/article.md", encoding="utf-8").read().split("\n")
    refs = {int(m.group(1)) for l in lines for m in [re.match(r"^\[\^(\d+)\]:", l)] if m}
    rows = audit_rows(AUD[art])
    items = []
    for (ln, ans, typ, row, ex) in SPEC[art]:
        raw = lines[ln - 1]
        assert ans in raw, (art, ln, ans)
        assert typ in TYPES, typ
        if "sent" in ex:
            assert ex["sent"] in raw
            sent_raw, fns = ex["sent"], []
            pos = raw.find(ex["sent"]) + ex["sent"].find(ans)
        else:
            segs = split_sentences(clean_line(raw))
            anchor = ex.get("anchor")
            cands = [k for k, sg in enumerate(segs) if ans in FN.sub("", sg) and (not anchor or anchor in sg)]
            assert len(cands) == 1, (art, ln, ans, cands, segs)
            k = cands[0]
            sent_raw = segs[k]
            fns = [int(x) for x in FN.findall(sent_raw)]
            if not fns:
                for sg in segs[k + 1:]:
                    f2 = FN.findall(sg)
                    if f2:
                        # first marker group in a later segment of the same paragraph
                        m = re.search(r"((?:\[\^\d+\])+)", sg)
                        fns = [int(x) for x in FN.findall(m.group(1))]
                        break
            pos = raw.find(FN.sub("", sent_raw)[:8]) * 1000 + FN.sub("", sent_raw).find(ans)
        prev, nxt = "", ""
        if ex.get("ctx_next") and "sent" not in ex:
            nxt = FN.sub("", segs[k + 1]).strip()
        if ex.get("ctx_prev"):
            assert k > 0, (art, ln, ans)
            prev = FN.sub("", segs[k - 1]).strip()
        sent = FN.sub("", sent_raw).strip()
        for f in fns:
            assert f in refs, (art, ln, f)
        if row is None:
            gold, note, srcfn = "未查", "", []
        elif row == "另段":
            gold, note, srcfn = B_OTHER[1], B_OTHER[2], []
        else:
            gold, note, srcfn = rows[row]["sym"], rows[row]["note"], rows[row]["src_fn"]
        items.append(dict(line=ln, pos=pos, ans=ans, type=typ, row=row, gold=gold, note=note, srcfn=srcfn,
                          sent=sent, fns=sorted(set(fns)), mask=ex.get("mask", []), misfit=ex.get("misfit", False), noauto=ex.get("no_automask", False), prev=prev, nxt=nxt))
    items.sort(key=lambda d: (d["line"], d["pos"]))
    allvals = sorted({d["ans"] for d in items if not d["noauto"]}, key=len, reverse=True)
    qs, ks, report = [], [], []
    for i, d in enumerate(items, 1):
        qid = f"{art}{i:03d}"
        d["qid"] = qid
        t = d["sent"].replace(d["ans"], "\u0000", 1)
        if d["prev"]:
            t = mask_all(d["prev"], d["ans"], "〔…〕") + t
        if d["nxt"]:
            t = t + mask_all(d["nxt"], d["ans"], "〔…〕")
        for m in d["mask"]:
            assert m in d["sent"] or m in d["prev"] or m in d["nxt"], (qid, m)
            t = t.replace(m, "〔…〕")
        auto = []
        for v in allvals:
            if v == d["ans"]:
                continue
            t2 = mask_all(t, v, "〔…〕")
            if t2 != t:
                auto.append(v)
                t = t2
        t = t.replace("\u0000", "＿＿")
        assert "＿＿" in t, qid
        if has_digit(d["ans"]):
            assert mask_all(t, d["ans"], "@@") == t, ("LEAK", qid, t)
        else:
            assert d["ans"] not in t, ("LEAK", qid, t)
        d["q"] = t
        report.append((qid, d["line"], d["ans"], auto, t))
        qs.append(OrderedDict(qid=qid, line=d["line"], footnotes=d["fns"], question=t, type=d["type"]))
        ks.append(OrderedDict(qid=qid, article_value=d["ans"], gold=d["gold"], gold_note=d["note"],
                              audit_row=d["row"], article_sentence=d["sent"]))
    # cross-leak: any other question's answer visible in a question text
    for d in items:
        for e in items:
            if e is d or e["noauto"] or e["ans"] == d["ans"]:
                continue
            if (mask_all(d["q"], e["ans"], "@@") != d["q"]) if has_digit(e["ans"]) else (e["ans"] in d["q"]):
                raise SystemExit(f"CROSS-LEAK {e['qid']}:{e['ans']} in {d['qid']}: {d['q']}")
    # coverage of ❌/⚠️ rows
    bad_rows = sorted(n for n, r in rows.items() if r["sym"] != "✅")
    covered = {d["row"] for d in items}
    missing = [n for n in bad_rows if n not in covered]
    assert not missing, (art, "uncovered ❌/⚠️ rows", missing)
    with open(f"{OUT}/{art}/questions.jsonl", "w", encoding="utf-8") as f:
        for q in qs:
            f.write(json.dumps(q, ensure_ascii=False) + "\n")
    with open(f"{OUT}/{art}/key.jsonl", "w", encoding="utf-8") as f:
        for k in ks:
            f.write(json.dumps(k, ensure_ascii=False) + "\n")
    return items, rows, report


if __name__ == "__main__":
    summary = {}
    for art in "AB":
        items, rows, report = build(art)
        verbose = "-v" in sys.argv
        for qid, ln, ans, auto, t in report:
            if verbose or auto:
                print(qid, ln, repr(ans), "AUTO-MASKED:", auto if auto else "", "|", t)
        tc = Counter(d["type"] for d in items)
        gc = Counter(d["gold"] for d in items)
        rowsym = Counter(r["sym"] for r in rows.values())
        mis = [(d["qid"], d["ans"], d["type"]) for d in items if d["misfit"]]
        nofn = [d["qid"] for d in items if not d["fns"]]
        offsrc = [(d["qid"], d["ans"], d["fns"], d["srcfn"]) for d in items
                  if d["gold"] == "✅" and d["srcfn"] and not set(d["srcfn"]) & set(d["fns"])]
        rowmap = {}
        for d in items:
            if d["row"] is not None and d["gold"] != "✅":
                rowmap.setdefault(d["row"], []).append(d["qid"])
        summary[art] = dict(n=len(items), types=dict(tc), gold=dict(gc), audit_table=dict(rowsym), misfit=mis,
                            no_footnote=nofn, gold_ok_source_not_in_footnotes=offsrc, bad_row_to_qids=rowmap)
    print(json.dumps(summary, ensure_ascii=False, indent=1))
    json.dump(summary, open("/private/tmp/claude-501/s/158265844190/scratchpad/summary.json", "w"), ensure_ascii=False, indent=1)
