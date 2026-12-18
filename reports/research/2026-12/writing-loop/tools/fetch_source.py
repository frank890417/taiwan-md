#!/usr/bin/env python3
"""把一個來源頁的原文逐字存成來源包裡的一個 .txt。

用法：
  python3 fetch_source.py URL OUT.txt --title "…" --publisher "…" --date YYYY-MM-DD

用 curl 取回 HTML，去掉 script/style/nav，留純文字（不經任何摘要模型）。
取回的正文少於 --min-chars（預設 400 個中日韓字）就以非零碼結束，不寫檔：
那多半是被擋、空殼頁或 JavaScript 產生的內容，改用別的方法取，並在檔頭 FETCH 標明。
"""
import argparse
import html
import re
import subprocess
import sys
from html.parser import HTMLParser

SKIP = {"script", "style", "noscript", "svg", "nav", "footer", "header", "form", "iframe"}
BLOCK = {"p", "div", "br", "li", "tr", "h1", "h2", "h3", "h4", "h5", "blockquote", "section", "article", "td"}


class Text(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in SKIP:
            self.skip += 1
        elif tag in BLOCK:
            self.out.append("\n")

    def handle_endtag(self, tag):
        if tag in SKIP and self.skip:
            self.skip -= 1
        elif tag in BLOCK:
            self.out.append("\n")

    def handle_data(self, data):
        if not self.skip:
            self.out.append(data)


def cjk(s):
    return len(re.findall(r"[\u4e00-\u9fff]", s))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("url")
    ap.add_argument("out")
    ap.add_argument("--title", default="")
    ap.add_argument("--publisher", default="")
    ap.add_argument("--date", default="")
    ap.add_argument("--min-chars", type=int, default=400)
    a = ap.parse_args()

    raw = subprocess.run(
        ["curl", "-sL", "--max-time", "40", "--compressed", "-A",
         "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
         "-H", "Accept-Language: zh-TW,zh;q=0.9,en;q=0.6", a.url],
        capture_output=True,
    ).stdout
    text = None
    for enc in ("utf-8", "big5", "cp950"):
        try:
            text = raw.decode(enc)
            break
        except UnicodeDecodeError:
            continue
    if text is None:
        text = raw.decode("utf-8", errors="replace")
    m = re.search(r"<title[^>]*>(.*?)</title>", text, re.S | re.I)
    page_title = html.unescape(m.group(1)).strip() if m else ""
    p = Text()
    p.feed(text)
    body = "".join(p.out)
    body = re.sub(r"[ \t\r\f\v]+", " ", body)
    body = re.sub(r"\n\s*\n+", "\n", body).strip()
    n = cjk(body)
    if n < a.min_chars:
        print(f"FAIL: 只取到 {n} 個中日韓字（< {a.min_chars}），沒寫檔。page_title={page_title!r}", file=sys.stderr)
        sys.exit(2)
    with open(a.out, "w", encoding="utf-8") as f:
        f.write(f"URL: {a.url}\nTITLE: {a.title or page_title}\nPUBLISHER: {a.publisher}\nDATE: {a.date}\nFETCH: curl\n\n{body}\n")
    print(f"OK {a.out} cjk={n} page_title={page_title!r}")


if __name__ == "__main__":
    main()
