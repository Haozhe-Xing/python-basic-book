# 14. Functions

The ticket desk, website and printed receipt all calculate the same group fare. When a discount changes, three copies of the rule can drift apart. Let's put the calculation in one place and call it wherever a fare is needed.

## 14.1 Define a job

```python
def greet(name):
    print(f"Welcome, {name}!")

greet("Ava")
greet("Bo")
```

The line starting with `def` gives the function its name and lists its **parameters**. The indented body runs each time you call the function. On the first call, the **argument** `"Ava"` becomes the value of the local name `name`. On the second call that name gets a new value.

## 14.2 Return something another line can use

```python
def fare(count, price=30):
    """Return the cost in credits for a positive number of tickets."""
    if count >= 5:
        return count * (price - 3)
    return count * price

morning = fare(2)
evening = fare(5, price=20)
print(morning, evening)
print(f"Day total {morning + evening}")
```

A **docstring** explains the function's contract. Here the caller supplies a positive count and can omit the usual price. `return` ends the call and hands its value back. In `fare(2)` the discount test fails, so Python reaches the second return and gives 60. In `fare(5, price=20)` the first return gives 85. The day total is 145.

What if you replace both `return` statements with `print(...)`? A function that reaches its end returns `None`. Now `morning` and `evening` both hold `None`, and adding them raises `TypeError`. There is another surprise. The discounted call prints both 85 and 100 because the first print no longer ends the call.

![A function ending with print(8) displays 8 and returns None. Returning 8 passes it to the caller.](../images/print-v-return.svg)

Here each row shows the only statement inside a function named `f`. The caller runs `y = f()` in a script. Which row lets the caller compute `y + 1`?

## 14.3 Separate rules from conversation

The arcade gives double points on a player's birthday, then caps each game's award at 20. A single function can serve a live game and a batch of old scores.

```python
def award(points, birthday=False):
    """Apply the birthday bonus before the per-game limit."""
    if birthday:
        points *= 2
    return min(points, 20)

total = 0
for points in [4, 12, 7]:
    total += award(points, birthday=True)
print(total)
assert award(12) == 12
assert award(12, True) == 20
```

The awards are 8, 20 and 14. The loop adds them to get 42. If you capped before doubling, the second award would be 24 and the last assertion would fail. Explain the rule in a docstring when changing the order would change the result.

## Practice

1. **A default value.** Write `minutes(hours, extra=0)`. Check `minutes(2)` and `minutes(2, 15)` without printing inside the function.
2. **A cap per game.** Write a function that adds awards for a whole list of games. Reuse `award`, which doubles birthday points before applying a 20-point limit per game. An empty list should give zero. Show why a cap on the whole day gives a different result.

[Read the function solutions](../appendices/appendix-e.md#chapter-14)
