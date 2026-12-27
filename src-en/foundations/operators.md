# 4. Operators and expressions

A boat has four seats. Seventeen passengers are waiting. A calculator says `4.25` trips. To make a plan, we need both the number of full trips and a way to tell whether anyone is left.

## 4.1 Division answers three questions

```python
people = 17
seats = 4
print(people / seats)    # 4.25
print(people // seats)   # 4
print(people % seats)    # 1
print(4 * seats + 1 == people)
```

`/` gives a quotient. `//` rounds the quotient down. `%` gives the remainder. With a positive divisor, the remainder is at least zero and smaller than the divisor. For negative numbers, try `-7 // 3` and `-7 % 3`. They give −3 and 2, and `-3 * 3 + 2` rebuilds −7.

Use `+` and `-` to add and subtract, `*` to multiply and `**` to raise to a power. In `2 + 3 * 4 ** 2`, the square makes 16, the product makes 48 and the sum gives 50. Parentheses make a different plan clear. `(2 + 3) * 4 ** 2` gives 80.

## 4.2 Combine decisions

`=` assigns a value. `==` compares two values for equality. `!=` means different. You can also compare sizes with `<`, `<=`, `>` and `>=`. Each comparison below produces a Boolean.

```python
height = 135
has_pass = True
with_adult = False
eligible = 120 <= height <= 190
print(eligible and has_pass)
print(height >= 140 or with_adult)
print(not has_pass)
```

| A | B | A and B | A or B |
|---|---|---|---|
| False | False | False | False |
| False | True | False | True |
| True | False | False | True |
| True | True | True | True |

Python evaluates `not` before `and` and `and` before `or`. Name intermediate decisions if you need to reread a rule. For example, `eligible and (has_pass or with_adult)` requires *everyone* to pass the height check.

The order of checks can also prevent an error. In `seats > 0 and people % seats == 0`, a zero seat count makes the first comparison false. Python already knows the answer and skips the division. This is called **short-circuit evaluation**.

![With 17 people and zero seats, the first test is false. With four seats Python checks the remainder, which is one.](../images/f1-truth-table.svg)

Keep `people = 17`. Both cases give `False`. Only the one on the right calculates a remainder. Swap the two tests and try zero seats on paper. Now `people % seats` would run first and raise `ZeroDivisionError`.

## 4.3 A calendar for the ticket desk

A leap year is divisible by 4, except that a century must also be divisible by 400. Write the exception out and try to find a case that would break a shorter rule.

```python
year = 1900
by_four = year % 4 == 0
century = year % 100 == 0
leap = by_four and (not century or year % 400 == 0)
print(leap)
```

1900 fails the final test. Change it to 2000, which passes. The year 2024 passes without needing the last comparison. For 2023 the very first comparison is false.

## Practice

1. **Split a duration.** Convert 3,725 seconds to hours, minutes and seconds with integer division and remainder. Verify the answer by rebuilding the original number.
2. **Admission rules.** Admission requires a score of at least 60 in each of two rounds **or** a combined score of at least 150. Write a Boolean expression. Try (60, 60), (59, 91) and (59, 90).

[Check the results](../appendices/appendix-e.md#chapter-4)
