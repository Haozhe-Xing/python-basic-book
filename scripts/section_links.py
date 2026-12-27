"""Use heading IDs from the printed editions to link comparable topics.

The books have different outlines. Pairs in section_pairs.json are explicit,
with one Chinese and one English heading per row. A changed or unmatched
heading falls back to its chapter until both translations are checked.
"""
from pathlib import Path
import html
import json
import re
import warnings

HEADING = re.compile(r'<h2 id="([^"]+)">')
PAIRS = Path(__file__).with_name("section_pairs.json")


def pair_sections(zh, en):
    for page, pairs in json.loads(PAIRS.read_text(encoding="utf-8")).items():
        paths = (zh / page, en / page)
        texts = [p.read_text(encoding="utf-8") for p in paths]
        anchors = [set(HEADING.findall(t)) for t in texts]
        targets = [{}, {}]
        for left, right in pairs:
            if left not in anchors[0] or right not in anchors[1]:
                warnings.warn(f"Check section pair in {page}: {left} / {right}")
                continue
            if left in targets[0] or right in targets[1]:
                raise ValueError(f"Ambiguous alternate heading in {page}: {left} / {right}")
            targets[0][left] = right
            targets[1][right] = left
        for path, source, mapping in zip(paths, texts, targets):
            def add_alternate(match):
                other = mapping.get(match[1])
                if other is None:
                    return match[0]
                value = html.escape(html.unescape(other), quote=True)
                return f'<h2 id="{match[1]}" data-alternate="{value}">'
            path.write_text(HEADING.sub(add_alternate, source), encoding="utf-8")
