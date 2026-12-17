#!/usr/bin/env python3
"""Parse downloaded sitemap XMLs -> JSONL of {loc, lastmod, links:[(lang,href)]}"""
import sys, json, re
import xml.etree.ElementTree as ET
from urllib.parse import unquote
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "x": "http://www.w3.org/1999/xhtml"}
rawdir = sys.argv[1]
out = open(sys.argv[2], "w")
n = 0
for i in range(3):
    tree = ET.parse(f"{rawdir}/sitemap-{i}.xml")
    for u in tree.getroot().findall("s:url", NS):
        loc = u.findtext("s:loc", namespaces=NS)
        lm = u.findtext("s:lastmod", namespaces=NS)
        cf = u.findtext("s:changefreq", namespaces=NS)
        links = [(l.get("hreflang"), l.get("href")) for l in u.findall("x:link", NS)]
        out.write(json.dumps({"f": i, "loc": loc, "path": unquote(loc.replace("https://taiwan.md", "")), "lastmod": lm, "cf": cf, "links": links}, ensure_ascii=False) + "\n")
        n += 1
print("urls", n)
