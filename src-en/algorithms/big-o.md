# 17. How fast? A guide to Big O

Your program checks whether any two passes share an ID. It feels instant with ten visitors. Before opening day, the park asks about ten thousand. What would you count to predict the extra work?

## 17.1 Count a useful operation

An **algorithm** is a sequence of steps for solving a problem. Start by checking whether it gives the right answer. Then choose an input size, here `n` pass IDs, and an operation to count. For the simplest duplicate check, count comparisons between pairs.

```python
def duplicate_check(ids):
    checks = 0
    for i in range(len(ids)):
        for j in range(i + 1, len(ids)):
            checks += 1
            if ids[i] == ids[j]:
                return True, checks
    return False, checks

for ids in [[1, 1, 3, 4], [1, 2, 3, 4], list(range(10))]:
    print(duplicate_check(ids))
```

The first group needs one comparison. For four different passes the first has three partners, the next two, then one, then none. That's six comparisons. Ten distinct passes need 45. Each pair is counted once because `j` starts after `i`. If both loops started at zero and ran to the end with no early return, four passes would give 16 ordered pairs. Those would include a pass paired with itself, as well as both orders of every distinct pair.

![For four distinct IDs, the upper triangle contains three pairs, then two, then one. A full square would compare each ID with itself and repeat pairs.](../images/alg-bigo-curve.svg)

Read the row number as `i` and the column number as `j`. Point to cell (0, 2). Comparing (2, 0) later would ask the very same question. Starting `j` at `i + 1` keeps just one copy.

## 17.2 Describe growth

In the worst case, no match stops the loops early. The number of comparisons is `n * (n - 1) // 2`. Double a large `n` and this grows to nearly four times its old value. We call this **quadratic growth**.

Big O describes an upper bound on growth for sufficiently large inputs. We usually give the tightest simple bound we know. Say which case and which input size you're discussing. A best-case match here takes constant work even though the worst case is O(n²).

| Work pattern | 8 items | 16 items | 32 items | Growth |
|---|---:|---:|---:|---|
| Read one known list position | 1 | 1 | 1 | O(1) |
| Halve until one remains | 3 | 4 | 5 | O(log n) |
| Visit each item | 8 | 16 | 32 | O(n) |
| Compare distinct pairs | 28 | 120 | 496 | O(n²) |

The second row counts halvings for powers of two. A binary search may also test the final item. Those extra checks matter for exact counts, yet the growth pattern is unchanged.

## 17.3 Trade memory for time

```python
def has_duplicate(ids):
    seen = set()
    for value in ids:
        if value in seen:
            return True
        seen.add(value)
    return False

assert has_duplicate([2, 1, 2])
assert not has_duplicate([2, 1, 3])
assert not has_duplicate([])
```

Before each pass, `seen` contains exactly the previous IDs. Finding a value there proves it occurred earlier. With ordinary integer keys and average constant-time set operations, the full pass takes expected O(n) time. The set may store all n IDs, costing O(n) extra space. The pair check only needs a few counters.

## 17.4 Read code for hidden work

Two consecutive full scans cost about `2n` steps, still O(n). A loop inside another loop can also be linear when the inner loop always runs exactly four times. Conversely, `x in a_list` looks like one operation but may scan the entire list. Count the work inside the lines as well as the lines themselves.

## Practice

1. **Count pairs.** Calculate the number of distinct pairs for 100 and 200 items. Explain why the ratio is a little above four.
2. **The cost of a maximum.** Estimate work and extra space for finding the largest value in one nonempty list by keeping only the largest value seen. Compare this with sorting a copy first.

[Review the growth estimates](../appendices/appendix-e.md#chapter-17)
