# 16C. Type hints and automated tests

A ticket rule accepts one to ten tickets. Discounts begin at five. A test with three tickets tells us very little about the switch at five or the limit at ten. Let's design checks before implementing the rule.

## 16C.1 Write down the contract

```python
def twice(value: int) -> int:
    return value * 2

print(twice(3))
print(twice("3"))  # Deliberate type mismatch
```

The colon after `value` introduces the expected input type. The arrow describes the result. An editor can warn about the second call, yet Python runs it and prints `33`. **Type hints** document intent. A runtime check is needed if the program must reject incorrect types.

`list[int]` describes a list of integers. `dict[str, int]` pairs string keys with integer values. A function that returns no useful result can be annotated `-> None`.

## 16C.2 Pick cases on both sides of each boundary

A regular ticket costs 30 credits. With five or more, every ticket costs 27. Write expected totals by hand so that a mistake in the function won't also decide the expected answer.

| Count | Expected | Why test it? |
|---|---|---|
| 0 | ValueError | Just below minimum |
| 1 | 30 | Smallest valid group |
| 4 | 120 | Last regular group |
| 5 | 135 | First discount |
| 10 | 270 | Largest valid group |
| 11 | ValueError | Just beyond maximum |

## 16C.3 Run the checks together

Save the following as `test_fare.py`. Run `python test_fare.py` in a normal interpreter without optimization. All checks should pass.

```python
def fare(count: int) -> int:
    if type(count) is not int:
        raise TypeError("Expected an integer")
    if not 1 <= count <= 10:
        raise ValueError("Choose from 1 to 10")
    return count * (27 if count >= 5 else 30)

def test_totals() -> None:
    cases: dict[int, int] = {1: 30, 4: 120, 5: 135, 10: 270}
    for count, expected in cases.items():
        assert fare(count) == expected, count

def test_limits() -> None:
    for count in [0, 11]:
        try:
            fare(count)
        except ValueError:
            pass
        else:
            raise AssertionError(f"Accepted {count}")

if __name__ == "__main__":
    test_totals()
    test_limits()
    print("Fare checks passed")
```

The explicit type check also rejects Boolean values, even though `bool` is a subclass of `int`. The error test accepts only `ValueError`. A different error escapes, and a missing error reaches `else`. Production validation uses `raise` because Python can skip assertions when optimization is enabled.

## 16C.4 Watch a test fail on purpose

Temporarily change `count >= 5` to `count > 5`. Run the file and look for `AssertionError: 5`. Which price did the function use for that group?

![Replacing greater than or equal to five with greater than five overcharges a group of five by 15 credits. Groups of four and ten still pass.](../images/f4-testing-regression-loop.svg)

Each row shows what would happen if you tested that count on its own. In a single run, the failed assertion at 5 stops `test_totals` before it reaches 10. Restore `count >= 5` and rerun the file. This time the program should print `Fare checks passed`.

If you set up the optional pytest project in [Chapter 16](modules.md), place the file there and run `uv run pytest -q test_fare.py`. The test runner discovers the two functions whose names start with `test_`.

## Practice

1. **Wrong input type.** Check that `fare("5")` raises `TypeError`. Make sure the test fails if the function starts accepting strings.
2. **Protect the input.** Write `passing(scores: list[int]) -> list[int]` for scores of 60 or higher. Test an empty list, a tie at the threshold and preservation of the original list.

[Open the test solutions](../appendices/appendix-e.md#chapter-16c)
