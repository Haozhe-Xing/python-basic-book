# 18. Linear and binary search

You have ten ticket IDs and need the position of 23. A missing ID must give `-1`. The key question is what you know about the order of the IDs before starting.

## 18.1 Scan any list

```python
def linear_search(values, target):
    for index, value in enumerate(values):
        if value == target:
            return index
    return -1

print(linear_search([7, 2, 9, 4, 1], 4))
print(linear_search([], 4))
```

The first match is at position 3. With no items, the body never runs and the function returns −1. Keep the final return *outside* the loop. A mismatch at the first position tells you nothing about later ones. The worst case takes n inspections.

Check for `-1` before using the result as a list index. In Python `values[-1]` would read the last item of a nonempty list.

## 18.2 Discard a region only with evidence

Suppose the list is sorted in ascending order, with repeats allowed. If the middle value is 17 and we want 23, everything through that middle position is too small. If the next middle value is 34, everything from there to the right is too large.

![Three binary search probes at 17, 34 and 23. Surviving intervals shrink from 0–9 to 5–9 to 5–6.](../images/probes.svg)

| low | high | mid | Value | Next action |
|---:|---:|---:|---:|---|
| 0 | 9 | 4 | 17 | Move low to 5 |
| 5 | 9 | 7 | 34 | Move high to 6 |
| 5 | 6 | 5 | 23 | Return 5 |

## 18.3 Keep both endpoints

```python
def binary_search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        mid = (low + high) // 2
        if values[mid] == target:
            return mid
        if values[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

tickets = [2, 5, 8, 12, 17, 23, 28, 34, 41, 50]
assert binary_search(tickets, 23) == 5
assert binary_search(tickets, 9) == -1
assert binary_search([4], 4) == 0
assert binary_search([], 4) == -1
```

At the top of the loop, if a match exists, at least one is between `low` and `high` inclusive. When the endpoints meet, one candidate remains. After a failed comparison we move past `mid`, so the region always shrinks. Once the endpoints cross, no candidate remains.

With duplicates, the code returns a matching index. It makes no promise to return the first. [The arena](../projects/algorithm-arena.md) gives you a variation to try.

## 18.4 Account for the preparation

A million sorted IDs need at most 20 middle positions checked. An unsuccessful linear search inspects all one million. Both implementations use O(1) extra space. Sorting unsorted data first costs time and may change the original positions. For a single lookup on an unsorted list, a scan is often the natural choice. For many queries on a stable sorted list, each binary search costs O(log n).

## Practice

1. **Trace the bounds.** Use binary search to find 9 in `[2, 5, 8, 12, 17, 23, 28, 34, 41, 50]`. Include both endpoints and round the middle index down. Write every pair of endpoints, including the final empty interval.
2. **A counterexample.** Show a three-element list where binary search misses a present target because the list is out of order. Which discarded region hid it?

[Check the search traces](../appendices/appendix-e.md#chapter-18)
