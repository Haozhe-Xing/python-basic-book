# 5. Input and output

Until now, changing the number of tickets meant editing a line of Python. Let's let a visitor place an order. The program will ask for a name, read two quantities and print a receipt.

## 5.1 Read a line of text {#51-ask-one-question}

In the web edition, put `Ava` on the first line of **Input** and `3` on the second, then select **Run**. Each call to `input()` reads one line. In a terminal you can type each reply as the program asks for it.

```python
name = input("Name? ").strip()
reply = input("Tickets? ")
print(f"{name} typed {reply!r}")
print("Double as text", reply * 2)
print("Double as a count", int(reply) * 2)
```

With `Ava` and `3`, the first doubling gives `33`. The second gives `6`. When you press Enter, `input` returns the typed text without the final line break. Even a row of digits arrives as a string. In an f-string, `!r` shows quotes around that text, which makes accidental spaces easier to spot.

![Typing 3 gives the string "3". Repeating it twice gives "33". Converting it to an integer before doubling gives 6.](../images/f1-io-flow.svg)

The quotes show the type of the value here. An ordinary `print` leaves them out. Try typing `03`. The text branch prints `0303` and the number branch still prints `6`.

Convert once near the point where the data enters the program. Use `int` for a count, `float` for a decimal measurement and leave a ticket ID like `"003"` alone. For now, enter valid numbers. [Chapter 16A](../functions/exceptions.md) will let you recover from other replies.

## 5.2 Read two values on one line

```python
name = input("Name? ").strip()
adults_text, children_text = input("Adults and children? ").split()
adults = int(adults_text)
children = int(children_text)
total = adults * 30 + children * 18
print(f"Order for {name}")
print(f"{adults + children} tickets | {total:.2f} credits")
```

A run in the terminal looks like this. Enter only the name and numbers after each question.

```text
Name? Ava
Adults and children? 2  3
Order for Ava
5 tickets | 114.00 credits
```

The two spaces between the counts are fine. `split()` groups consecutive whitespace. It produces `"2"` and `"3"`. After conversion, the adult tickets cost 60 and the child tickets cost 54. The format instruction adds decimal places for display only.

What happens if a visitor types just `2`? There are two names waiting for values and only one piece of text. Python reports `ValueError` before it reaches either `int` call. Read the failing line to distinguish missing fields from bad numbers.

## 5.3 Match a judge's output

An automated judge may supply `2 3` and expect only `114`. Prompts and extra labels then count as output. Save this version separately and compare its input with the interactive version.

```python
a, c = input().split()
print(int(a) * 30 + int(c) * 18)
```

`print` can also control line breaks. `print("Total", end=" ")` leaves the next print on the same line. `print(2, 3, sep="/")` prints `2/3`.

## Practice

1. **Decimal places.** Read width and height as decimal numbers on one line. Print the area to two decimal places. For `2.5 3` the only output should be `7.50`.
2. **The first hour.** Ask a visitor for their name and how many minutes they spent in the park, on separate lines. Print the duration as hours and minutes. Test 59 minutes and 60 minutes.

[Review the input and output solutions](../appendices/appendix-e.md#chapter-5)
