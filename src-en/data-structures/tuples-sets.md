# 11. Tuples and sets

A park map needs two things. Each ride has a pair of coordinates, and each visitor collects a stamp for every different ride. Swapping x and y moves the ride. Collecting the same stamp twice changes nothing. These two jobs call for different containers.

## 11.1 Fixed positions in a tuple

```python
gate = (3, 8)
x, y = gate
next_stop = (x + 1, y)
print(gate[0], gate[-1])
print(next_stop, gate)
print(type((3,)), type((3)))
```

A **tuple** is an ordered sequence whose positions cannot be reassigned. Unpacking `gate` binds its two values to `x` and `y`. To move east, make a new pair. The old one still reads `(3, 8)`.

A trailing comma makes `(3,)` a one-item tuple. Parentheses alone group an expression. Tuples support slicing and iteration. They can contain mutable items, so a list inside a tuple can still change. A tuple containing a list cannot serve as a dictionary key or set member. Unpacking also works with a list. Try `x, y = [3, 8]`.

## 11.2 One stamp per ride

```python
visits = ["wheel", "boat", "wheel", "maze"]
stamps = set()
for ride in visits:
    stamps.add(ride)
    print(ride, len(stamps))
stamps.discard("train")
print(sorted(stamps))
```

The counts are 1, 2, 2, 3. A **set** stores distinct values and supports membership tests such as `"maze" in stamps`. Use `set()` for an empty set. The expression `{}` creates an empty dictionary. `discard` leaves the set alone if a value is absent. `remove` raises `KeyError` in that case.

Use `sorted` for a predictable display. A set makes no promise to preserve the order of visits. If the order matters too, keep the original list.

## 11.3 Compare two collections

```python
ava = {"wheel", "boat", "maze"}
bo = {"maze", "train"}
print(sorted(ava & bo))
print(sorted(ava | bo))
print(sorted(ava - bo))
print(sorted(bo - ava))
```

![Ava visited wheel, boat and maze. Bo visited maze and train. Maze belongs to both sets and counts once in the union.](../images/f3-set-venn.svg)

Cover Bo’s circle, including the overlap. The two rides left in sight belong to `ava - bo`. Now cover Ava’s circle instead. Only the train ride remains.

Intersection (`&`) gives the shared ride, maze. Union (`|`) collects all four rides. Difference (`-`) keeps members of the left set missing from the right one. Ava alone visited boat and wheel. Bo alone visited train.

A set needs items whose hash and equality stay consistent while stored. A coordinate tuple of integers works well. A list cannot be a set member. Try `len({(2, 1), (2, 1), (1, 2)})` and explain why the answer is 2.

## Practice

1. **Count stops.** Count different stops on the route `[(0, 0), (1, 0), (0, 0), (0, 1)]`. Print them in sorted order.
2. **Find a missing word.** In `"Red blue red BLUE green"`, count distinct words ignoring case. Compare them with `{"red", "gold"}` and report words missing from the sentence.

[Compare sets and coordinates](../appendices/appendix-e.md#chapter-11)
