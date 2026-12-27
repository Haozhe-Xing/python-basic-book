# 16A. Handling exceptions

The ticket machine accepts 1 through 10 tickets. One visitor types `two` and the next types `0`. We can give different advice in each case because the failures happen at different steps.

## 16A.1 Find the risky operation

```python
for reply in ["two", "0", "3"]:
    try:
        number = int(reply)
    except ValueError:
        print("Enter a whole number")
    else:
        print("Converted", number)
    finally:
        print("Attempt finished")
```

An **exception** interrupts the usual order of execution. In the first pass `int` raises `ValueError`. Python jumps to the matching handler. In the next two passes conversion succeeds, so `else` runs instead. `finally` runs on all three passes, including when an error is about to leave the block.

Keep the `try` block narrow. Catching every exception could hide a misspelled name or a programming mistake in the receipt code. Use `finally` when cleanup must take place regardless of the outcome.

## 16A.2 Turn a rule into a check

```python
def parse_count(text):
    try:
        count = int(text)
    except ValueError as error:
        raise ValueError("Enter a whole number") from error
    if not 1 <= count <= 10:
        raise ValueError("Choose from 1 to 10")
    return count

while True:
    reply = input("How many tickets? ")
    try:
        count = parse_count(reply)
    except ValueError as error:
        print(error)
    else:
        print(f"Reserved {count} tickets for {30 * count} credits")
        break
```

`raise` lets your function reject a value deliberately. `from error` keeps the original conversion failure available for debugging. The function knows the rules. The caller decides whether to ask again. Moving `input` inside the loop is important because every attempt needs fresh text.

Try two replies in the same run. After the second reply the program stops asking for input.

| Attempt | Reply | Branch | What you see | Next step |
|---|---|---|---|---|
| 1 | `abc` | `except` | `Enter a whole number` | Ask again |
| 2 | `3` | `else` | `Reserved 3 tickets for 90 credits` | `break` ends the loop |

## 16A.3 Walk the failure paths

Try `two`, `0`, `11` and `10` in a single run. Predict the message after each attempt.

![The reply two fails conversion, 0 and 11 fail the range check, and 10 passes both checks. Only the last reply reaches the price calculation.](../images/f4-exception-retry-flow.svg)

The first reply triggers `Enter a whole number`. Both `0` and `11` can be converted to integers, but each triggers `Choose from 1 to 10`. Only `10` produces the receipt for 300 credits.

The order protects later steps from invalid data. No failed attempt reaches the price calculation. If you enter `3.0` the integer conversion fails even though the number is mathematically whole. Decide whether your instructions and implementation agree about accepted text.

## Practice

1. **A clean exit.** Add a `quit` command, ignoring case and surrounding spaces. Where should you check it so the user sees no error?
2. **Two failure modes.** Write `parse_score(text)` for whole numbers from 0 to 100. Distinguish malformed text from an out-of-range number and try both endpoints.

[Review the two failure paths](../appendices/appendix-e.md#chapter-16a)
