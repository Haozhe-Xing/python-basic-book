# 19. Three ways to sort

Arrange cards marked 5, 2, 4 and 1 on a table. Each of the next three methods puts the cards in ascending order, but each makes a different promise after its first pass. Watch which part of the row becomes trustworthy.

## 19.1 Bubble the largest to the end

```python
def bubble(values):
    a = values.copy()
    for end in range(len(a) - 1, 0, -1):
        changed = False
        for j in range(end):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                changed = True
        if not changed:
            break
    return a

print(bubble([5, 2, 4, 1]))
```

Compare neighbors. After swapping 5 with 2, then 4, then 1, we have `[2, 4, 1, 5]`. The last position is settled. The next pass can end one position earlier. A pass with no exchanges proves every adjacent pair is already in order.

![Three adjacent swaps move 5 to the rightmost position. The other cards end the pass in the order 2, 4, 1.](../images/alg-bubble-pass.svg)

Slide the 5 aside. Start the next pass on the remaining three cards. The first pair stays put. Swapping 4 and 1 then puts 4 in its final place.

## 19.2 Select the smallest remaining card

```python
def selection(values):
    a = values.copy()
    for start in range(len(a) - 1):
        smallest = start
        for j in range(start + 1, len(a)):
            if a[j] < a[smallest]:
                smallest = j
        a[start], a[smallest] = a[smallest], a[start]
    return a

print(selection([5, 2, 4, 1]))
```

Remember a position while scanning. Only after the full scan do we swap 5 with 1, giving `[1, 2, 4, 5]`. This input happens to be sorted already. The algorithm still scans the remaining positions because it has only proved the first card is correct.

## 19.3 Insert into a sorted prefix

```python
def insertion(values):
    a = values.copy()
    for i in range(1, len(a)):
        card = a[i]
        j = i
        while j > 0 and a[j - 1] > card:
            a[j] = a[j - 1]
            j -= 1
        a[j] = card
    return a

for case in [[], [9], [5, 2, 4, 1], [3, 2, 3]]:
    assert insertion(case) == sorted(case)
```

Save the next card before shifting larger neighbors right. The sorted prefix grows from `[5]` to `[2, 5]`, then `[2, 4, 5]` and finally `[1, 2, 4, 5]`. Testing `j > 0` first prevents a comparison with the last element through a negative index.

## 19.4 When ties matter

Each time insertion sort shifts a larger card one place to the right, it resolves one **inversion**, a pair in which the larger value came first. In `[3, 1, 2]`, the 3 shifts twice, once for each smaller card. With n cards and I inversions, the work is O(n + I).

A **stable** sort keeps equally ranked records in their original order. The strict comparisons in bubble and insertion sort preserve ties. A long swap in selection sort can reverse them.

| Method | Already sorted | Worst case | Stable here? |
|---|---|---|---|
| Bubble with early exit | O(n) | O(n²) | Yes |
| Selection | O(n²) | O(n²) | No |
| Insertion | O(n) | O(n²) | Yes |

The examples copy the input, requiring O(n) space for the new list. The sorting loops themselves need only a few extra variables. For ordinary work, Python's stable `sorted` returns a new list with O(n log n) worst-case time under constant-time comparisons. `items.sort()` changes the list itself and returns `None`.

```python
players = [("Ava", 8), ("Bo", 9), ("Cam", 8)]
print(sorted(players, key=lambda record: record[1], reverse=True))
```

The short function after `key=` selects the score. Bo leads. Ava stays ahead of Cam because they tied and Ava appeared first.

## Practice

1. **One pass.** Trace the **first** pass of each method on `[3, 1, 4, 2]`. Mark the part whose order you can justify.
2. **Ties and stability.** Label two equal cards 2A and 2B, then put a 1 behind them. Show how selection sort reverses the two cards. How does insertion sort handle them?

[Compare the card movements](../appendices/appendix-e.md#chapter-19)
