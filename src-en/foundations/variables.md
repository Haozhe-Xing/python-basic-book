# 2. Variables and data types

A ticket costs 30 credits in the morning and 35 after lunch. You already sold two morning tickets. If you change the price on the board, will the morning receipt change too?

## 2.1 Follow a name through time

A **variable** is a name you give to a value. An assignment evaluates the expression to the right of `=`, then binds the name on the left to that result. Read these lines in order.

```python
price = 30
old_price = price
receipt = 2 * price
price = price + 5
print(old_price, receipt, price)
```

| Just after | `price` | `old_price` | `receipt` |
|---|---:|---:|---:|
| First assignment | 30 | — | — |
| Second assignment | 30 | 30 | — |
| Third assignment | 30 | 30 | 60 |
| Fourth assignment | 35 | 30 | 60 |

![After the new price takes effect, old_price stays at 30 and receipt at 60.](../images/price-change.svg)

When Python computes `price + 5` it can still see 30. Only after that does it bind `price` to 35. The name `old_price` still refers to 30, and the receipt has already been calculated. To get the new total, run the calculation again.

## 2.2 Four kinds of value

Type tells Python how to interpret an operation. What should doubling a ticket number do?

```python
ticket = "007"
count = 7
rate = 1.5
paid = False
print(ticket * 2, count * 2)
print(type(ticket), type(count), type(rate), type(paid))
```

A `str` is text. Doubling it repeats the text to make `007007`. An `int` is a whole number. Doubling 7 produces 14. A `float` represents a number with a fractional part or an approximation to one. A `bool` represents `True` or `False`. Capitalization matters. The text `"False"` has five characters and is a different value from `False`.

Choose names that describe a quantity, such as `height_cm`. Use letters, digits and underscores, starting with a letter or underscore. Leave Python's keywords such as `for` alone and avoid naming a variable `print` or `str`. You may need those tools later.

## 2.3 Convert deliberately

```python
visitor = "Maya"
ticket = "007"
count_text = "2"
count = int(count_text)
price = float("12.50")
total = count * price
print(f"{visitor} | pass {ticket} | {total:.2f} credits")
print(str(count) + " seats")
```

The leading `f` inserts each value inside braces into the message. The format `.2f` shows two decimal places, so the amount appears as `25.00`. The pass still reads `007`. Converting it with `int` would lose the leading zeros. Decide whether you intend to calculate with a value before converting it.

Try `int(3.9)` and `int(-3.9)`. Both drop the fractional part toward zero. `int("3.9")` instead raises `ValueError` because that text doesn't spell an integer. To convert a decimal string to a number, call `float` first.

## Practice

1. **A saved value.** A ride lasts 3 minutes. Save its duration in seconds, then change the minutes to 4. Show the old and new number of seconds.
2. **Ticket totals.** An order contains `"12"` adult and `3` child tickets. Print `15 tickets` without changing the original values. Explain what would happen if you converted the 3 to text instead.

[Compare your calculations](../appendices/appendix-e.md#chapter-2)
