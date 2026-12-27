# 9. Finding and fixing bugs

A points counter prints 12 after games worth 5, 7 and 3 points. It should say 15. There's no error message to search for. Let's catch the first place where the program stops matching our expectations.

## 9.1 Name the symptom

A **syntax error** prevents Python from parsing code, perhaps because an `if` line lacks a colon. A **runtime exception** happens while an instruction executes, such as `int("seven")`. A **logic error** lets the program finish with the wrong answer.

When Python prints a traceback, start at the last line. Read the exception name and message. Then look immediately above for the file, line number and failing expression. If several calls are listed, find the last one in your own file. For a syntax error also check the preceding line for an unfinished bracket or quote.

## 9.2 Reproduce the failure

```python
scores = [5, 7, 3]
total = 0
for i in range(len(scores) - 1):
    total += scores[i]
    print("index", i, "value", scores[i], "total", total)
print(total)
```

The square brackets group three values. `scores[i]` selects one. Compare the log with your pencil trace.

The first two log entries show indices 0 and 1, with running totals of 5 and 12. The final line simply prints `12`. Where did the entry for index 2 go? Look at the loop header. `len(scores) - 1` is 2 and `range(2)` stops before 2.

![The stop value 2 excludes index 2. The repaired loop visits 5, 7 and 3 and reaches 15.](../images/f2-debug-flow.svg)

For the single score `[3]`, the same loop uses `range(0)`. It runs zero times. The total never leaves 0. Try the repair below against both inputs.

## 9.3 Repair the cause and guard it

```python
for scores in [[], [3], [5, 7, 3], [5, -2]]:
    total = 0
    for points in scores:
        total += points
    assert total == sum(scores), scores
print("All four checks passed")
```

The direct loop visits every score. `assert` checks a claim and shows the offending list if the claim fails. Here `sum` provides an independent answer. Assertions can be disabled during optimized execution, so keep ordinary input validation in explicit branches.

## 9.4 Narrow a longer search

Imagine a 100-line program that reads scores, cleans them, calculates a total and formats a receipt. Inspect the cleaned scores first. If they are right, inspect the total next. If they are wrong, inspect the raw input. Every observation removes some possibilities.

When you're stuck, explain *each line* aloud to a friend or a rubber duck. "I stop at the last index" sounds plausible until you add "and the stop is excluded." Save the smallest failing input as a test before moving on.

## Practice

1. **A missing endpoint.** A loop meant to print 1 through 5 uses `range(1, 5)`. Write the shortest trace that shows what went wrong, then fix the stop value.
2. **A misleading test.** A program averages two scores with `a + b / 2`. Find inputs where this accidentally works and where it fails. Add an assertion for each.

[Read the debugging notes](../appendices/appendix-e.md#chapter-9)
