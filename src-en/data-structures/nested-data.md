# 13. Nested data

The park needs a list of visitors. Each visitor needs an ID, a grade and a list of rides. Before choosing brackets, say which question each layer answers. Are you picking a position, looking up a named field or checking membership?

## 13.1 Follow one path

```python
visitors = [
    {"id": "A7", "grade": 8, "rides": ["maze", "boat"]},
    {"id": "B2", "grade": 7, "rides": []},
]
print(visitors[0]["rides"][1])
visitors[1]["rides"].append("wheel")
for person in visitors:
    print(person["id"], len(person["rides"]))
```

![Index 0 selects A7. The key rides gives a list. Index 1 in that list selects boat.](../images/f3-nested-data-path.svg)

Follow the outlined choice in each row. The middle row shows two of A7’s fields. What would the last index have to be to select `"maze"`?

Read `visitors[0]` as “the record for A7.” Now you have a dictionary, so use the key `"rides"`. That gives you `["maze", "boat"]`. The last index is 1 for the boat and 0 for the maze.

B2 begins with an empty list. Reading the first ride before appending one would fail. Counting rides works for both visitors. A7 has two and B2 now has one.

## 13.2 Change the view

The teacher wants one list of IDs per grade. A dictionary of lists answers that question directly.

```python
roster = [
    {"id": "A7", "grade": 8},
    {"id": "B2", "grade": 7},
    {"id": "C9", "grade": 8},
]
groups = {}
for person in roster:
    grade = person["grade"]
    if grade not in groups:
        groups[grade] = []
    groups[grade].append(person["id"])
print(groups[8])
```

On the third pass, grade 8 already exists. The new ID must be appended to its list. Moving the empty-list assignment outside the `if` would erase A7.

For a store that locates a record by product ID, try a dictionary of dictionaries. With `shop = {"P4": {"stock": 5}}`, selling a single item becomes `shop["P4"]["stock"] -= 1`.

## 13.3 Watch for shared rows

```python
wrong = [[0] * 3] * 2
right = [[0] * 3 for row in range(2)]
wrong[0][1] = 7
right[0][1] = 7
print(wrong)
print(right)
```

The first expression repeats a reference to one list. Both rows show a 7. The comprehension creates a fresh list for each row. In the second grid the bottom row stays all zeros. This is the same sharing you saw in [Chapter 10](lists.md).

![Repeated rows share one list, so the edit appears twice. A comprehension creates separate lists and only the first row changes.](../images/f3-nested-tree.svg)

Try `wrong[1][2] = 8`. Start from the second arrow in the top panel. Which value would `wrong[0][2]` now read? Both arrows end at the same row, so it reads 8.

## 13.4 Send the record as text

```python
import json

record = {"id": "A7", "rides": ["maze"], "paid": True}
message = json.dumps(record)
print(message)
print(json.loads(message)["rides"][0])
```

JSON is a text format. Notice how Python's `True` becomes `true` in the message. `loads` rebuilds the dictionary before you look up a field. [Chapter 16B](../functions/files-data.md) saves this text in a file.

## Practice

1. **Count visits.** A7 has ridden `["maze", "boat"]` and B2 has no rides yet. Add `"wheel"` to B2’s list. Count total rides before and after this change. Count repeated rides as separate visits.
2. **Group by product.** Group products `[("pen", 2), ("map", 1), ("pen", 3)]` into a dictionary of lists, then print a total for each product.

[Follow the nested solutions](../appendices/appendix-e.md#chapter-13)
