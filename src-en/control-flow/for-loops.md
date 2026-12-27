# 8. Iterating with for and range

A message board flashes one letter at a time. You could keep a counter, look up each character and remember to advance. Python can give you the next letter directly.

## 8.1 Let a sequence set the pace

```python
message = "OPEN"
for letter in message:
    print("[", letter, "]", sep="")
print("Ready")
```

On each pass, `letter` refers to the next character. The body prints `[O]`, `[P]`, `[E]` and `[N]` on separate lines. An empty string produces no flashes. A `for` loop suits a known sequence of things to visit. A `while` loop is handy when you only know the condition for stopping.

## 8.2 Generate just the positions you need

`range` describes a sequence of integers. The start is included and the stop is excluded, just like a slice.

| Expression | Values |
|---|---|
| `range(4)` | 0, 1, 2, 3 |
| `range(2, 5)` | 2, 3, 4 |
| `range(1, 8, 3)` | 1, 4, 7 |
| `range(5, 0, -2)` | 5, 3, 1 |
| `range(5, 0)` | Empty |

![With a stop of 8, accept 1, 4 and 7 and reject 10. With a stop of 0, accept 5, 3 and 1 and reject −1.](../images/range-steps.svg)

Follow the filled dots. A positive step keeps values below `stop`. A negative step keeps values above it. The hollow dots show the next candidates, already past the boundary.

The default step is 1. A step of zero raises `ValueError`. Try a countdown by running `print(list(range(5, 0, -1)))`. The `list` call collects the numbers so you can see them at once.

## 8.3 Light a grid

Give the outside loop the rows and the inside loop the columns. For a checkerboard, the sum of the two positions alternates between even and odd.

```python
for row in range(3):
    line = ""
    for column in range(4):
        if (row + column) % 2 == 0:
            line += "#"
        else:
            line += "."
    print(line)
```

```text
#.#.
.#.#
#.#.
```

![Each of three rows starts at column 0 and ends at column 3. An even sum of row and column gives a hash sign.](../images/f2-range-nested.svg)

Try extending the grid by one row. Would the new row start with a dot or a hash sign? The inner loop starts again at column 0, even though the preceding row ended at 3.

Row 3 would begin with `.` because 3 + 0 is odd. In the original three-row grid the inner body runs 12 times. Resetting `line` inside the outer loop starts each row fresh. Printing after the inner loop gives one complete row per line. Move one statement at a time and compare.

## 8.4 Grow and shrink a diamond

```python
size = 3
for row in range(2 * size - 1):
    distance = abs(row - (size - 1))
    width = 2 * (size - distance) - 1
    print(" " * distance + "*" * width)
```

`abs` removes a minus sign. Rows 0 through 4 are 2, 1, 0, 1 and 2 steps from the middle, so the widths are 1, 3, 5, 3 and 1. Try `size = 1` to check the smallest diamond.

A **list comprehension** collects the result of a repeated calculation. `[x * x for x in range(4)]` produces `[0, 1, 4, 9]`. Read it as "the square of x for each x in the range." [Chapter 10](../data-structures/lists.md) explains how to work with the result.

## Practice

1. **A triangle of stars.** Print a right triangle of height 4 with rows of 1, 2, 3 and 4 stars. Avoid a separate print call for each row.
2. **Dots inside a frame.** For a 4 by 6 grid, print `#` on the border and dots inside. How many times does the inner loop run? How many dots are there?

[Compare the two patterns](../appendices/appendix-e.md#chapter-8)
