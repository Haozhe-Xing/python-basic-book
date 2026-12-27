# 10. Lists

You wrote the names of three riders in order. A fourth arrives, one leaves, and a friend asks who is still waiting. A **list** keeps values in order and lets you change that order as the day unfolds.

## 10.1 Read one position or a section

```python
line = ["Ava", "Bo", "Cam"]
print(len(line), line[0], line[-1])
print(line[1:3])
print("Bo" in line)
```

Like strings, lists count from zero, accept negative indices and stop a slice just before its end. `line[1:3]` gives `["Bo", "Cam"]`. The index `line[3]` is out of range. A slice such as `line[3:]` can safely give an empty list.

## 10.2 Keep a log of edits

```python
line = ["Ava", "Bo", "Cam"]
line.append("Di")
line.insert(1, "Eli")
first = line.pop(0)
line.remove("Cam")
line[0] = "Eli R."
print(first, line)
```

| Operation | Waiting, from front to back |
|---|---|
| Append Di | Ava, Bo, Cam, Di |
| Insert Eli at 1 | Ava, Eli, Bo, Cam, Di |
| Pop position 0 | Eli, Bo, Cam, Di |
| Remove Cam | Eli, Bo, Di |
| Correct the first name | Eli R., Bo, Di |

`pop` removes and returns an item. With no index, it takes the last item. `remove` finds the first matching value and raises `ValueError` if it cannot find one. Check membership first when someone may already have left. For a long line with frequent front removals, [a queue](../algorithms/basic-structures.md) will be more efficient.

## 10.3 Two names can share one list

```python
scores = [8, 5, 7]
desk = scores
snapshot = scores.copy()
desk[1] = 9
print(scores)
print(snapshot)
```

![Two names point at the updated list. The copy still holds 8, 5 and 7.](../images/alias.svg)

Assignment binds `desk` to the same list as `scores`. Changing an item through either name affects what both see. The copied list keeps its original middle score. If a list contains other lists, a simple copy shares those inner objects. [Chapter 13](nested-data.md) shows how that can matter.

## 10.4 Build a roll call

```python
names = ["Ava", "Bo", "Cam", "Di"]
present = ["Ava", "Di"]
absent = []
for name in names:
    if name not in present:
        absent.append(name)
for position, name in enumerate(absent, start=1):
    print(position, name)
```

`enumerate` provides a counter alongside each value. The report has Bo at 1 and Cam at 2. Building a new list avoids shifting positions in the list you are currently visiting.

## Practice

1. **Trace a list.** Given `[12, 7, 12, 5]`, remove the first 12, remove the last item and store it as `last` and insert 9 at position 1. Predict each intermediate list.
2. **Keep the originals.** Produce a list of passing scores (at least 60) while keeping the original list unchanged. Test two consecutive failures and an empty list.

[Check the list edits](../appendices/appendix-e.md#chapter-10)
