# 16B. Files, paths, JSON and CSV

Closing the score program loses every variable in memory. We want to close it, reopen it and recover the same records. A good test includes a name with a comma, a score of zero and at least one non-ASCII character.

## 16B.1 Locate the file first

```python
from pathlib import Path

folder = Path("park-practice")
folder.mkdir(exist_ok=True)
note = folder / "hours.txt"
print(note.resolve())
note.write_text("Open at nine\n", encoding="utf-8")
print(note.read_text(encoding="utf-8").strip())
```

Use a new practice folder. This example creates or replaces `park-practice/hours.txt`. `/` joins parts of a path. A relative path begins at the current working directory, which you can inspect with `Path.cwd()`. In a saved script, `Path(__file__).resolve().parent` gives the folder containing that script.

The same encoding on both ends keeps the text legible. Use mode `"r"` to read, `"w"` to replace a file and `"a"` to append. A `with` block closes the file even if a later statement raises an exception.

## 16B.2 Choose a format

**JSON** can preserve the shape of nested lists and dictionaries. An integer stays a number. **CSV** suits a rectangular table with one record per row. Each field comes back as text by default. Quoted fields can contain commas, which makes `split(",")` unreliable.

## 16B.3 Save and reload a leaderboard

Save this as `leaderboard.py` and run it from your practice folder. It writes two demonstration files in `park-practice`. Read the files in your editor after the run.

```python
import csv
import json
from pathlib import Path

folder = Path("park-practice")
folder.mkdir(exist_ok=True)
records = [{"name": "Ava, Jr.", "score": 8},
           {"name": "Zoë", "score": 0}]

backup = folder / "demo.json"
backup.write_text(json.dumps(records, ensure_ascii=False, indent=2),
                  encoding="utf-8")
loaded = json.loads(backup.read_text(encoding="utf-8"))

table = folder / "demo.csv"
with table.open("w", encoding="utf-8", newline="") as stream:
    writer = csv.DictWriter(stream, fieldnames=["name", "score"])
    writer.writeheader()
    writer.writerows(loaded)

with table.open("r", encoding="utf-8", newline="") as stream:
    restored = []
    for row in csv.DictReader(stream):
        row["score"] = int(row["score"])
        restored.append(row)

assert records == loaded == restored
print(restored)
```

![In JSON, Zoë’s score is the number 0. DictReader returns the string "0" from CSV. The call to int restores the number.](../images/f4-file-data-roundtrip.svg)

Follow Zoë’s zero from the JSON file to the last row of the diagram. To see where the type changes, put `print(repr(row["score"]))` immediately before and after the conversion. On the second record you should see `'0'` followed by `0`.

`newline=""` lets the CSV module handle line endings. The first name stays in one field because the writer quotes it. Remove the conversion to `int` and the assertion fails. The printed digits may look familiar, but `"0"` and `0` have different types.

## 16B.4 Handle a first run

```python
import json
from pathlib import Path

try:
    text = Path("park-practice/saved.json").read_text(encoding="utf-8")
except FileNotFoundError:
    print("No saved games yet")
else:
    print(json.loads(text))
```

A missing file can be normal before the first save. Invalid JSON in an existing file needs a different response. Keep the original file for inspection and report the parsing error. Replacing it with an empty list could erase someone's work.

## Practice

1. **Commas in names.** Add `{"name": "River, Sam", "score": 9}` as the third record. Predict which names need quotes in the CSV file and run the equality check.
2. **Missing or invalid.** Write a loader that returns an empty list if the JSON file is missing and otherwise parses its contents. Explain how you would test an existing file containing the three characters `bad`.

[Review the file solutions](../appendices/appendix-e.md#chapter-16b)
