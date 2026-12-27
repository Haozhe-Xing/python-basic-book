#!/usr/bin/env python3
"""Build both independent mdBooks. Keep the existing Chinese build untouched."""

import argparse
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

from section_links import pair_sections
from python_runtime import prepare_runtime, install_runtime

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "book-bilingual"
SOURCES = {"zh": ROOT / "src", "en": ROOT / "src-en"}


def chapters(source):
    summary = (source / "SUMMARY.md").read_text(encoding="utf-8")
    paths = re.findall(r"\]\(([^)]+\.md)\)", summary)
    files = {p.relative_to(source).as_posix() for p in source.rglob("*.md")}
    if len(set(paths)) != len(paths) or files != set(paths) | {"SUMMARY.md"}:
        raise ValueError(f"Duplicate or unlisted chapters in {source}")
    return [Path("index.html" if p == "README.md" else p).with_suffix(".html")
            for p in paths]


def build_edition(stage, lang):
    # Reuse the theme, search options and scripts from the single-language book.
    edition = stage / lang
    edition.mkdir()
    config = (ROOT / "book.toml").read_text(encoding="utf-8")
    if lang == "en":
        for key, value in {
            "language": "en",
            "title": "Think Like a Computer Scientist with Python",
            "description": "A first course in Python with worked examples, algorithms and three projects.",
        }.items():
            config, count = re.subn(rf"(?m)^{key} *=.*$", f'{key} = "{value}"', config)
            if count != 1:
                raise ValueError(f"Expected one {key} in book.toml")
    (edition / "book.toml").write_text(config, encoding="utf-8")
    shutil.copytree(SOURCES[lang], edition / "src")
    for folder in ("scripts", "styles"):
        shutil.copytree(ROOT / folder, edition / folder, ignore=shutil.ignore_patterns("__pycache__"))
    subprocess.run(["mdbook", "build", str(edition)], check=True)
    output = edition / "book"
    if not (output / "toc.html").is_file():
        raise RuntimeError("This build requires mdBook 0.5 with toc.html support.")
    return output


def switch_link(page, lang):
    other, label = ("zh", "中文") if lang == "en" else ("en", "English")
    # Relative paths work both under a site prefix and when opened from disk.
    url = "../" * len(page.parts) + other + "/" + page.as_posix()
    return (f'<a class="language-switch" lang="{other}" hreflang="{other}" '
            f'href="{url}" rel="alternate">{label}</a>')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--pages", action="store_true", help="Also enhance the existing book/ Chinese site")
    args = parser.parse_args()
    pages = chapters(SOURCES["zh"])
    if pages != chapters(SOURCES["en"]):
        raise ValueError("The English and Chinese chapter paths or order differ.")
    OUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".stage-", dir=OUT) as folder:
        stage = Path(folder)
        books = {lang: build_edition(stage, lang) for lang in SOURCES}
        for lang, book in books.items():
            for path in pages + [Path("print.html")]:
                page = book / path
                text = page.read_text(encoding="utf-8")
                marker = '<div class="right-buttons">'
                if text.count(marker) != 1 or f'<html lang="{lang}"' not in text:
                    raise ValueError(f"Unexpected mdBook template or language in {page}")
                text = text.replace(marker, marker + switch_link(path, lang))
                page.write_text(text, encoding="utf-8")
        pair_sections(books["zh"], books["en"])
        runtime = stage / "runtime"
        if prepare_runtime(runtime):
            for book in books.values():
                install_runtime(runtime, book, pages)
            if args.pages:
                install_runtime(runtime, ROOT / "book", pages)
        for lang, book in books.items():
            target = OUT / lang
            if target.exists():
                os.rename(target, stage / f"old-{lang}")
            os.rename(book, target)
    print(f"Built {len(pages)} matching chapters per language in {OUT}")


if __name__ == "__main__":
    main()
