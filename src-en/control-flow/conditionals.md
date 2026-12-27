# 6. Branching with if

A ticket clerk offers free entry to visitors under 6, a child ticket to anyone else under 12 and a standard ticket from age 12. Which ticket should a six-year-old get? Turn the wording into examples before you write any Python.

## 6.1 One decision, several outcomes

```python
age = 6
if age < 0:
    ticket = "Check age"
elif age < 6:
    ticket = "Free"
elif age < 12:
    ticket = "Child"
else:
    ticket = "Standard"
print(ticket)
```

Python tries the conditions from the top. With age 6 the first two are false and the third is true. Python assigns `"Child"` and skips the rest of the chain. The final `print` is back at the left margin, so it runs whichever path you took.

| Age | First true condition | Ticket |
|---:|---|---|
| −1 | `age < 0` | Check age |
| 5 | `age < 6` | Free |
| 6 | `age < 12` | Child |
| 11 | `age < 12` | Child |
| 12 | None | Standard |

![Age 11 passes the under-12 test. Age 12 falls on the other side.](../images/birthday-test.svg)

A colon opens a block. Indent the lines inside it by four spaces. `elif` means "otherwise, if". A final `else` catches every remaining case. Try moving the check for 12 above the check for 6. A five-year-old will get a child ticket. The first matching rule wins.

## 6.2 Independent checks can both run

A visitor can qualify for both a birthday sticker and a season badge. Use separate `if` statements when you want to allow both results.

```python
birthday = True
member = True
if birthday:
    print("Sticker")
if member:
    print("Badge")
    if birthday:
        print("Free photo")
```

The inner test only runs for members. What happens if `member` becomes false? The first line of output survives because it belongs to a different block. For a short choice between two values, `label = "Member" if member else "Guest"` fits on one line. Prefer a full block if either branch involves several steps.

## 6.3 Build a game referee

In rock, paper, scissors there are nine valid pairs. Three tie, three are wins for the first player, and three are losses. We can use those counts to check that the last branch covers exactly what we expect.

```python
a = input("First move? ").strip().lower()
b = input("Second move? ").strip().lower()
moves = ["rock", "paper", "scissors"]

if a not in moves or b not in moves:
    print("Unknown move")
elif a == b:
    print("Tie")
elif ((a == "rock" and b == "scissors")
      or (a == "scissors" and b == "paper")
      or (a == "paper" and b == "rock")):
    print("First wins")
else:
    print("Second wins")
```

The square brackets collect the three legal moves. [Chapter 10](../data-structures/lists.md) explores lists. Enter `stone` twice. The validity check comes before equality, so two bad moves cannot earn a tie.

## Practice

1. **Grade boundaries.** Award A for 90–100, B for 75–89 and C for 0–74. Reject other integer scores. Test 74, 75, 90 and 101.
2. **A birthday exception.** Give free entry to children on their tenth birthday. Keep the original prices for everyone else. Add the exception without accepting a negative age.

[Compare branch order](../appendices/appendix-e.md#chapter-6)
