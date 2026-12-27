# 25. The algorithm arena

Bring three blank sheets, one per problem. Write down the input, the exact output and a tiny case that could break your first idea. These are original practice problems in the style of beginner programming contests. Each solution is a callable function, so the tests can compare results directly.

Save your functions in `arena.py`. Run the checks in section 25.4 after all three tasks. If one fails, return to the smallest failing case before changing any code.

## 25.1 Locate a ticket

Given a list of integers sorted in nondecreasing order and an integer target, return any matching zero-based index or `-1` if absent. Aim for O(log n) time and O(1) extra space. Avoid `index`, `bisect` and slicing.

| List | Target | Answer |
|---|---:|---|
| `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]` | 23 | 5 |
| `[2, 5, 8]` | 6 | −1 |
| `[]` | 1 | −1 |
| `[7]` | 7 | 0 |

<details>
<summary>Hint for the last candidate</summary>

A closed interval includes both ends. If the left and right endpoints are equal, you still have a candidate. After testing it, move a boundary past the tested position.

</details>

<details>
<summary>Reference solution and trace</summary>

```python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
```

For the first case the middle values are 16, 56 and 23. The closed interval shrinks from [0, 9] to [5, 9] to [5, 6]. Each failed probe removes at least half the remaining candidates. Only three index variables are needed.

</details>

## 25.2 Clean a list of IDs

Given an unsorted list of integers, return a **new** ascending list of its distinct values. Preserve the input. For `[4, -1, 4, 0, -1]` return `[-1, 0, 4]`. Empty input should give an empty list.

<details>
<summary>Hint for choosing containers</summary>

A set can answer whether an ID has appeared. A sorted list supplies the requested order. Decide which step should happen first when there are many duplicates.

</details>

<details>
<summary>Reference solution and cost</summary>

```python
def dedupe_and_sort(nums):
    unique = set(nums)
    return sorted(unique)
```

If n numbers have k distinct values, building the set takes expected O(n) time with ordinary integer keys. Sorting k values costs O(k log k) time in the worst case. The new collection and result require O(k) space. No operation modifies the original list.

</details>

## 25.3 Count paths up the stairs

A climb consists of steps of size one or two. Given a nonnegative integer n, count the ways to reach exactly n. Order matters. For three stairs the paths are 1 + 1 + 1, 1 + 2 and 2 + 1. There is one way to climb zero stairs, the empty path.

Write a direct recursive version, a version that remembers earlier answers and an iterative version keeping only two previous counts. Compare the three on small inputs. Use the iterative one for n = 1,000.

<details>
<summary>Hint about the final move</summary>

![For three stairs, two paths finish with one step and one path finishes with a jump of two. The two groups are disjoint.](../images/proj-arena.svg)

Cover the colored final moves. The first two rows now show every way to reach stair 2. The last row shows the only way to reach stair 1.

For a staircase of at least two stairs, every path ends in a single step from n − 1 or a double step from n − 2. The groups never overlap. Add their counts. Start with one path to zero and one path to one.

</details>

<details>
<summary>Three complete solutions</summary>

```python
from functools import cache

def climb_rec(n):
    if n <= 1:
        return 1
    return climb_rec(n - 1) + climb_rec(n - 2)

@cache
def climb_memo(n):
    if n <= 1:
        return 1
    return climb_memo(n - 1) + climb_memo(n - 2)

def climb_dp(n):
    if n <= 1:
        return 1
    previous, current = 1, 1
    for step in range(2, n + 1):
        previous, current = current, previous + current
    return current
```

| Step | Previous after update | Current after update |
|---:|---:|---:|
| 1 | 1 | 1 |
| 2 | 1 | 2 |
| 3 | 2 | 3 |
| 4 | 3 | 5 |
| 5 | 5 | 8 |

The recursive tree repeats subproblems and grows exponentially. The cache computes at most n + 1 different values, but deep calls can still hit Python's recursion limit. The loop uses O(n) additions and a constant number of working integers. This is **dynamic programming** with just the last two results retained. For very large n those integers themselves take more bits and each addition costs more.

</details>

## 25.4 A local judge

Put this file, `test_arena.py`, next to `arena.py` and run `python test_arena.py`. The slow recursive solution participates only in small cases.

```python
from arena import binary_search, dedupe_and_sort
from arena import climb_rec, climb_memo, climb_dp

for data in [[], [7], [1, 3, 5], [1, 1, 2, 4]]:
    for target in range(9):
        index = binary_search(data, target)
        if target in data:
            assert 0 <= index < len(data) and data[index] == target
        else:
            assert index == -1

for data in [[], [4, -1, 4, 0, -1], [3, 3], [5, 1]]:
    before = data.copy()
    result = dedupe_and_sort(data)
    assert data == before and result is not data
    assert result == sorted(set(before))

for n, expected in enumerate([1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]):
    assert climb_rec(n) == climb_memo(n) == climb_dp(n) == expected
assert climb_memo(40) == climb_dp(40) == 165580141
assert climb_dp(1000) == climb_dp(999) + climb_dp(998)
print("All three challenges passed")
```

The membership check in the judge takes linear time. That's fine for small test data. It gives us an independent way to check whether the search function should have found a match.

## Practice

1. **The first match.** Require the **first** matching position in task one. Explain why an immediate return on equality can be wrong. Try `[2, 2, 2, 7]`.
2. **Change the jumps.** Allow jumps of 1 or 3 stairs. Work out the counts for zero through five by hand, then adapt the loop and test it.

[See the two variations](../appendices/appendix-e.md#chapter-25)
