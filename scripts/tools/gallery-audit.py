"""Offline inventory of Chinese article covers associated with Commons file pages.

Run python3 scripts/tools/gallery-audit.py > covers.jsonl (PyYAML).
One group per normalized file name on stdout, summary counts on stderr.
Candidate means the recorded fields passed a narrow filter. Verify the original
file, authorship and terms manually before reuse. No downloads or file writes.
"""
import argparse
import json
import re
import sys
import unicodedata
from collections import defaultdict
from pathlib import Path
from urllib.parse import unquote, urlsplit

import yaml

from lib.categories import CONTENT_CATEGORY_FOLDERS

LICENSE = re.compile(r"CC BY(?:-SA)? (?:1\.0|2\.0|2\.5|3\.0|4\.0)|CC0(?: 1\.0)?|Public [Dd]omain")

# Treat only equivalent labels as aliases. Keep the displayed article metadata
# and send jurisdiction-qualified labels to manual review.
LICENSE_ALIASES = {
    "公有領域 (Public domain)": "Public domain",
    "CC0 1.0 Public Domain": "CC0 1.0",
    "CC0 1.0 公有領域": "CC0 1.0",
}


class HeaderLoader(yaml.SafeLoader):
    def compose_node(self, parent, index):
        # Explicit YAML tags can invoke constructors that raise non-YAML errors.
        if getattr(self.peek_event(), "tag", None) is not None:
            raise ValueError("explicit tags are unsupported")
        return super().compose_node(parent, index)

    def construct_mapping(self, node, deep=False):
        result = super().construct_mapping(node, deep)
        if len(result) != len(node.value):
            raise ValueError("duplicate key")
        return result


def header(path):
    text = path.read_text(encoding="utf-8-sig")
    block, sep, _ = (text + "\n").partition("\n---\n")
    if not text.startswith("---\n") or not sep:
        raise ValueError("missing frontmatter")
    meta = yaml.load(block, Loader=HeaderLoader)
    if not isinstance(meta, dict):
        raise ValueError("expected mapping")
    return meta


def commons_file(source):
    if any(ord(c) < 32 for c in source):
        return None
    prefix = "/wiki/File:"
    try:
        url = urlsplit(source)
        if (url.scheme != "https" or url.netloc.lower() != "commons.wikimedia.org"
                or not url.path.startswith(prefix) or re.search(r"%(?![\da-fA-F]{2})", url.path)):
            return None
        name = unquote(url.path[len(prefix):], errors="strict").replace("_", " ")
    except ValueError:
        return None
    name = unicodedata.normalize("NFC", " ".join(name.split()))
    if not name or name in (".", "..") or re.search(r"[\\/#<>\[\]|{}\x00-\x1f]", name):
        return None
    return name


def local_asset(base, image):
    prefix = "/article-images/"
    if not image.startswith(prefix) or any(p in ("", ".", "..") for p in image[len(prefix):].split("/")):
        return False
    try:
        path = (base / image[len(prefix):]).resolve()
        return path.is_relative_to(base) and path.is_file()
    except (OSError, RuntimeError, ValueError):
        return False


def issues_for(base, articles):
    issues = set()
    licenses = set()
    for row in articles:
        license_name = LICENSE_ALIASES.get(row["license"], row["license"])
        if license_name:
            licenses.add(license_name.lower())
        if not LICENSE.fullmatch(license_name):
            issues.add("license_review")
        if not row["credit"]:
            issues.add("missing_credit")
        if not local_asset(base, row["image"]):
            issues.add("missing_asset")
    if len(licenses) > 1:
        issues.add("license_conflict")
    return sorted(issues)


def audit(root):
    counts = dict(covers=0, unmatched=0, invalid=0, candidates=0, review=0)
    groups = defaultdict(list)
    base = (root / "public/article-images").resolve()
    for folder in CONTENT_CATEGORY_FOLDERS.values():
        directory = root / "knowledge" / folder
        if not directory.is_dir():
            raise FileNotFoundError(directory)
        for path in sorted(directory.glob("*.md")):
            if path.name.startswith("_"):
                continue
            try:
                meta = header(path)
            except (yaml.YAMLError, ValueError, OverflowError, RecursionError):
                counts["invalid"] += 1
                continue
            if (meta.get("draft") or meta.get("published", True) is not True
                    or meta.get("status", "published") != "published"
                    or not (meta.get("image") or meta.get("imageSource"))):
                continue
            counts["covers"] += 1
            image, credit, license_name, source = (
                value.strip() if isinstance(value, str) else ""
                for value in (meta.get(k) for k in ("image", "imageCredit", "imageLicense", "imageSource"))
            )
            key = commons_file(source)
            if not key:
                counts["unmatched"] += 1
                continue
            groups[key].append(dict(article=path.relative_to(root).as_posix(), image=image,
                                    credit=credit, license=license_name, source=source))
    for key, articles in sorted(groups.items()):
        issues = issues_for(base, articles)
        counts["review" if issues else "candidates"] += 1
        print(json.dumps(dict(file=key, status="review" if issues else "candidate",
                              issues=issues, articles=articles)))
    print(json.dumps(counts), file=sys.stderr)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[2])
    audit(parser.parse_args().root)
