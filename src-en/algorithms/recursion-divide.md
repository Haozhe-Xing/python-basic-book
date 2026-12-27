# 20. Recursion and divide and conquer

Imagine two friends returning stacks of tickets in numerical order. To combine them, you only need to compare the two top tickets. The smaller one must be the next ticket in the combined stack. What if each friend used the same plan on half a stack?

## 20.1 Merge two sorted lists

Suppose the left half is `[2, 5]` and the right half is `[1, 4]`. Take 1 from the right, 2 from the left, then 4 from the right. The right half is empty. Copy the remaining 5. At each step the result is sorted and contains the smallest items so far.

![The list 5, 2, 4, 1 splits into singletons. Neighboring runs merge to 2, 5 and 1, 4 before the final merge.](../images/merge.svg)

```python
def merge(left, right):
    i = j = 0
    result = []
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result

def merge_sort(items):
    if len(items) <= 1:
        return items.copy()
    mid = len(items) // 2
    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))

for data in [[], [5, 2, 4, 1], [3, 3, 1], [7]]:
    assert merge_sort(data) == sorted(data)
```

Try `merge([3, 8], [2, 7])`. Compare 3 with 2, then 3 with 7, then 8 with 7. The right list is exhausted. `extend` copies the remaining 8 without advancing either index. There were three comparisons and four output items.

`extend` adds each leftover item separately. Taking from the left on a tie preserves stability. The base case handles both one item and no items. Every larger list splits into two shorter lists, so the calls eventually reach that base case.

## 20.2 Count levels and work per level

For eight tickets, the group sizes fall from 8 to 4 to 2 to 1. There are three levels of merging. Each level processes all eight tickets across its groups. In general there are about log₂ n levels, with O(n) work at each level, including slices. This gives O(n log n) time. Lists in use at the same time need O(n) additional storage, and the call depth grows as O(log n).

## 20.3 A different split in the Tower of Hanoi

Move a stack of disks from A to C using B. Move only one top disk at a time and never place a larger disk on a smaller one. To free the bottom disk, first move all the smaller ones to B. Move the bottom disk to C. Move the smaller stack from B onto it.

```python
def move(n, start, spare, end):
    if n == 0:
        return
    move(n - 1, start, end, spare)
    print(start, "->", end)
    move(n - 1, spare, start, end)

move(2, "A", "B", "C")
```

The moves are A to B, A to C, then B to C. Two subproblems each have size `n - 1` here. The move count doubles and gains one at each level, giving `2 ** n - 1`. Recursion alone tells you little about speed.

## 20.4 Save answers to repeated questions

For Fibonacci numbers, calculating `fib(5)` asks for `fib(4)` and `fib(3)`. The first of those asks for `fib(3)` again. **Memoization** stores a result the first time a set of arguments appears.

```python
from functools import cache

@cache
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(10))
print(fib.cache_info())
```

For nonnegative n, only n + 1 distinct arguments are possible. The result for 10 is 55. The cache avoids repeated work while still requiring a stack of waiting calls. [The arena](../projects/algorithm-arena.md) replaces a similar stack with two running values.

## Practice

1. **A tie during merging.** Merge `[1, 4, 4]` and `[2, 4]` on paper, labeling each 4 by its origin. Take from the left on a tie. Which 4 comes last?
2. **Tower of Hanoi.** Derive the number of moves for four Hanoi disks from the value for three. Why is the growth different from merge sort?

[See the merge and disk traces](../appendices/appendix-e.md#chapter-20)
