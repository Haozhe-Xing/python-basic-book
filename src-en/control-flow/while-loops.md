# 7. Repeating with while

A ride starts with 13 people waiting. Four can board at once. Rather than calculate just the number of batches, the operator wants to see how many people are left after **each** departure. The changing quantity is the length of the line.

## 7.1 Test, act, update

```python
waiting = 13
trips = 0
while waiting > 0:
    boarding = min(4, waiting)
    waiting -= boarding
    trips += 1
    print(trips, boarding, waiting)
print("Clear")
```

`min` returns the smaller of its arguments. The last trip carries just one person. `waiting -= boarding` means `waiting = waiting - boarding`. Python returns to the condition after every pass.

| Before the test | Condition | Board | Remaining |
|---:|---|---:|---:|
| 13 | True | 4 | 9 |
| 9 | True | 4 | 5 |
| 5 | True | 4 | 1 |
| 1 | True | 1 | 0 |
| 0 | False | — | 0 |

Change 13 to 0. The body never runs, yet `Clear` still appears. Remove the subtraction and the condition stays true forever. In a terminal, Ctrl+C interrupts a running program.

## 7.2 Describe what stays true

To add the numbers from 1 to 5, keep a running total and the next number to add.

```python
n = 5
i = 1
total = 0
while i <= n:
    total += i
    i += 1
print(total)
```

Just before each test, `total` is the sum of all positive integers smaller than `i`. At the start there are none. Each pass adds the missing number and advances `i`. When `i` reaches 6, the total includes 5 and the loop stops at 15. A statement like this that stays true at each check is a **loop invariant**.

## 7.3 Let a person end a loop

The arcade awards points until a visitor enters `done`. A special stop value like this is called a **sentinel**. A blank line should do nothing. For now, assume every other reply is an integer.

```python
points = 0
while True:
    reply = input("Points or done? ").strip().lower()
    if reply == "done":
        break
    if reply == "":
        continue
    points += int(reply)
print(f"Total {points}")
```

`break` exits the nearest loop. `continue` skips the rest of this pass. With `4`, a blank line, `7` and `done`, only two additions run and the total is 11. Each new pass reads another reply. A loop that skips its only update with `continue` can get stuck.

![A blank reply skips the addition. The next reply, 7, brings the total to 11. The word done exits the loop.](../images/f2-while-flow.svg)

Swap the final two replies. If `done` arrives before `7`, the loop stops with 4 points. It never reads the 7.

## Practice

1. **Skip even numbers.** Count down from 5, printing only odd positive numbers. Use `continue` and explain where the countdown must change.
2. **Count guesses.** Make a guessing game with secret number 37. Give high or low hints, stop on success and report the number of guesses. Test 50, 25, 37. What must happen if the first guess is right?

[Trace both loops](../appendices/appendix-e.md#chapter-7)
