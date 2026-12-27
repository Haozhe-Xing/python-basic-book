#!/usr/bin/env python3
"""Verify built chapters, standalone navigation, diagrams and English programs."""

from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

from build_bilingual import OUT, SOURCES, chapters, switch_link
from check_python_examples import parse_python_blocks


class Links(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.ids = set()
        self.urls = []
        self.feed(page.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        for key in ("href", "src"):
            if key in attrs:
                self.urls.append(attrs[key])


def check_pages():
    pages = chapters(SOURCES["zh"])
    assert pages == chapters(SOURCES["en"])
    refs = {}
    problems = []
    for lang in SOURCES:
        book = OUT / lang
        for relative in pages + [Path("toc.html")]:
            page = book / relative
            text = page.read_text(encoding="utf-8")
            refs[page] = Links(page)
            if relative.name == "toc.html":
                assert [p.as_posix() for p in pages] == [
                    url for url in refs[page].urls if url.endswith(".html")]
            else:
                assert switch_link(relative, lang) in text, page
                assert text.count("<details>") == text.count("</details>"), page
    count = 0
    for page, parsed in refs.items():
        for url in parsed.urls:
            link = urlsplit(url)
            if link.scheme or link.netloc:
                continue
            target = (page.parent / unquote(link.path)).resolve() if link.path else page
            if target.is_dir():
                target /= "index.html"
            if not target.is_file() or (link.fragment and target in refs
                                        and unquote(link.fragment) not in refs[target].ids):
                problems.append(f"{page.relative_to(OUT)} -> {url}")
            count += 1
    for image in (SOURCES["en"] / "images").glob("*.svg"):
        for source in SOURCES.values():
            pair = source / "images" / image.name
            assert ElementTree.parse(pair).getroot().get("viewBox")
    assert not problems, "\n" + "\n".join(problems)
    print(f"Checked {len(pages)} chapter pairs and {count} local page references.")


# Input and expected phrases for interactive examples and the project tests.
CASES = {
    ("input-output", 1): ("Ava\n3\n", "Double as a count 6"),
    ("input-output", 2): ("Ava\n2  3\n", "5 tickets | 114.00 credits"),
    ("input-output", 3): ("2 3\n", "114"),
    ("conditionals", 3): ("rock\nscissors\n", "First wins"),
    ("while-loops", 3): ("4\n\n7\ndone\n", "Total 11"),
    ("exceptions", 2): ("two\n0\n11\n10\n", "Reserved 10 tickets for 300 credits"),
    ("text-adventure", 1): (" NORTH \ntake\ndown\nopen\n", "You win!"),
    ("text-adventure", 2): ("", "Map and door checks passed"),
    ("data-analysis", 1): ("", "High 96 | Low 64 | Range 32 | Mean 83.83"),
    ("data-analysis", 2): ("", "Report checks passed"),
    ("algorithm-arena", 4): ("", "All three challenges passed"),
    ("appendix-e", 5): ("2.5 3\n", "7.50"),
    ("appendix-e", 6): ("Ava\n60\n", "1 h 0 min"),
    ("appendix-e", 9): ("50\n25\n37\n", "3"),
}


def check_programs(folder):
    blocks = {}
    for page in SOURCES["en"].rglob("*.md"):
        for block in parse_python_blocks(page):
            assert block.closed, (page, block.start_line)
            compile(block.source, f"{page}:{block.start_line}", "exec")
            blocks[page.stem, block.index] = block.source
    # Reconstruct the multi-file projects exactly as described in the lessons.
    for name, chapter, indices in [
        ("fares", "modules", [2]), ("adventure", "text-adventure", [1]),
        ("analyze", "data-analysis", [1]), ("arena", "algorithm-arena", [1, 2, 3]),
        ("test_fare", "testing-types", [2]),
    ]:
        (folder / f"{name}.py").write_text(
            "\n".join(blocks[chapter, i] for i in indices), encoding="utf-8")
    assert CASES.keys() <= blocks.keys()
    drawings = 0
    for key, source in blocks.items():
        if re.search(r"^import turtle$", source, re.MULTILINE):
            drawings += 1
            continue
        if key == ("appendix-e", 21):
            source = "from test_fare import fare\n" + source + "\ntest_invalid_type()\n"
        data, expected = CASES.get(key, ("", ""))
        result = subprocess.run([sys.executable, "-c", source], cwd=folder, input=data,
                                capture_output=True, text=True, timeout=8)
        assert result.returncode == 0 and expected in result.stdout, (
            key, result.stdout, result.stderr)
    print(f"Compiled {len(blocks)} English blocks. Ran {len(blocks) - drawings} "
          f"non-graphical blocks, with {drawings} optional drawings syntax-checked.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable assertions.")
    with tempfile.TemporaryDirectory() as temp:
        check_programs(Path(temp))
    check_pages()
