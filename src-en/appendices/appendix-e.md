# E. Practice answers and hints

Both editions share the same 60 practice questions, two per chapter. The Chinese edition also offers optional problems with solutions below each one.

If your output differs, trace the same input through both programs. Find the first step where the values disagree. The chapter links take you back to the questions.

## Chapter 0

[Set up Python and VS Code](../getting-started/install.md#practice)

1. Save the two lines below in `sign.py`, run the file, then change 9 to 10. Save again and check that the final line changes.
2. Check for an unsaved edit in the editor. List the terminal's folder with `dir` or `ls` and compare it with the folder shown for the open file. If two files share the name, give one a distinct name and run it explicitly.

```python
print("Open")
print(9)
```

## Chapter 1

[Hello, Python!](../getting-started/hello-python.md#practice)

1. `print("Gate", 3, "Open", sep="-")` inserts a dash at each of the two gaps.
2. Use `range(6)`, `pen.forward(50)` and `pen.left(60)`. Starting toward the right, three turns reach 180 degrees, facing left. Six turns bring the turtle back to its starting point and heading.

## Chapter 2

[Variables and data types](../foundations/variables.md#practice)

1. The saved number of seconds stays at 180 until you calculate again. The new duration is 240.
2. Converting the child count to text would concatenate the digits into `"123"`. Convert the adult count to an integer for addition.

```python
minutes = 3
old_seconds = minutes * 60
minutes = 4
print(old_seconds, minutes * 60)
adults, children = "12", 3
print(f"{int(adults) + children} tickets")
```

## Chapter 3

[Working with strings](../foundations/strings.md#practice)

1. `code[4:6]` and `code[-2:]` both give `"42"`. A single index `code[-2]` retrieves just `"4"`.
2. `split()` groups whitespace and discards blanks at both ends. The result contains exactly two words.

```python
raw = "  blue  sky  "
print("-".join(raw.upper().split()))
```

## Chapter 4

[Operators and expressions](../foundations/operators.md#practice)

1. Remove the complete hours before dividing the remainder into minutes. You get 1 hour, 2 minutes and 5 seconds.
2. The expression `(a >= 60 and b >= 60) or a + b >= 150` gives True, True and False. The second case passes on the sum alone.

```python
total = 3725
hours = total // 3600
minutes = total % 3600 // 60
seconds = total % 60
print(hours, minutes, seconds)
assert hours * 3600 + minutes * 60 + seconds == total
```

## Chapter 5

[Input and output](../foundations/input-output.md#practice)

1. Accept decimals before multiplying. A format instruction gives 7.50 even though the product would ordinarily display as 7.5.

```python
width, height = input().split()
print(f"{float(width) * float(height):.2f}")
```

2. At 59 minutes expect 0 h 59 min. At 60 expect 1 h 0 min.

```python
name = input("Name? ").strip()
minutes = int(input("Minutes? "))
print(f"{name} spent {minutes // 60} h {minutes % 60} min")
```

## Chapter 6

[Branching with if](../control-flow/conditionals.md#practice)

1. Reject the invalid region first. The sample grades are C, B, A and Invalid.
2. Preserve the negative-age check. Extend the free branch to `elif age < 6 or (age == 10 and birthday):`, with `birthday` set to a Boolean. An eleven-year-old still pays the child price.

```python
score = 75
if not 0 <= score <= 100:
    print("Invalid")
elif score >= 90:
    print("A")
elif score >= 75:
    print("B")
else:
    print("C")
```

## Chapter 7

[Repeating with while](../control-flow/while-loops.md#practice)

1. Decrement before a possible `continue`. The first value checked is 5 and the last is 0, which gets skipped.

```python
n = 6
while n > 0:
    n -= 1
    if n % 2 == 0:
        continue
    print(n)
```

2. Count the attempt before testing for success. The sample run gives High, Low, then 3. A correct opening guess counts as one attempt.

```python
attempts = 0
while True:
    guess = int(input("Guess? "))
    attempts += 1
    if guess == 37:
        break
    print("High" if guess > 37 else "Low")
print(attempts)
```

## Chapter 8

[Iterating with for and range](../control-flow/for-loops.md#practice)

1. Stop at 5 so the final count is 4.
2. The inner loop runs 4 × 6 = 24 times. The two middle rows each have four dots, giving eight.

```python
for height in range(1, 5):
    print("*" * height)

for row in range(4):
    line = ""
    for column in range(6):
        border = row in (0, 3) or column in (0, 5)
        line += "#" if border else "."
    print(line)
```

## Chapter 9

[Finding and fixing bugs](../control-flow/debugging.md#practice)

1. `list(range(1, 5))` gives `[1, 2, 3, 4]`. Change the stop to 6.
2. With `a = 0` the missing parentheses make no difference. With 4 and 6 the faulty expression gives 7. The correct average is 5.

```python
for a, b, expected in [(0, 6, 3), (4, 6, 5)]:
    assert (a + b) / 2 == expected
```

## Chapter 10

[Lists](../data-structures/lists.md#practice)

1. The states are `[7, 12, 5]`, `[7, 12]` and `[7, 9, 12]`. The popped value is 5.
2. Use a new list so that skipping one low score cannot hide its neighbor. An empty input naturally produces an empty result.

```python
items = [12, 7, 12, 5]
items.remove(12)
last = items.pop()
items.insert(1, 9)
print(last, items)
for scores in [[42, 35, 60, 91], []]:
    print([score for score in scores if score >= 60])
```

## Chapter 11

[Tuples and sets](../data-structures/tuples-sets.md#practice)

1. The three stops sort as (0, 0), (0, 1), (1, 0). Sorting tuples compares the first coordinate, then the second when the first ones tie.
2. There are three words. Gold is the only requested color missing.

```python
stops = set([(0, 0), (1, 0), (0, 0), (0, 1)])
print(len(stops), sorted(stops))
words = set("Red blue red BLUE green".lower().split())
print(len(words), sorted({"red", "gold"} - words))
```

## Chapter 12

[Dictionaries](../data-structures/dictionaries.md#practice)

1. The counts are a → 3, b → 1, n → 2. Sorting the keys changes only the display order.
2. Zero is false in an `if` test even for a registered visitor. Use a fallback only when a key is absent.

```python
counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
for ch in sorted(counts):
    print(ch, counts[ch])
records = {"A": 0, "B": 4}
for key in ["A", "B", "C"]:
    print(records.get(key, "unregistered"))
```

## Chapter 13

[Nested data](../data-structures/nested-data.md#practice)

1. Add `len(person["rides"])` for each visitor. The totals before and after the update are 2 and 3. A set would discard repeated rides.
2. Keep the list for each product when it appears again. Pen totals 5 and map totals 1.

```python
groups = {}
for product, count in [("pen", 2), ("map", 1), ("pen", 3)]:
    if product not in groups:
        groups[product] = []
    groups[product].append(count)
for product, counts in groups.items():
    print(product, sum(counts))
```

## Chapter 14

[Functions](../functions/functions-intro.md#practice)

1. Use the optional argument to add minutes after converting hours.
2. Apply the cap in each call to `award`. Two 15-point games earn 30 points even though a cap on the entire day would give 20.

```python
def minutes(hours, extra=0):
    return 60 * hours + extra

def award(points, birthday=False):
    return min(points * (2 if birthday else 1), 20)

def day_total(games, birthday=False):
    return sum(award(points, birthday) for points in games)

assert minutes(2) == 120 and minutes(2, 15) == 135
assert day_total([]) == 0
assert day_total([15, 15]) == 30
```

## Chapter 15

[Scope and recursion](../functions/scope-recursion.md#practice)

1. List addition creates a new outer list. The old roster still contains just Ava.
2. Each return adds a pair. The results travel back as `*`, `(*)` and `((*))`.

```python
def register(names):
    return names + ["Bo"]

def wrap(n):
    if n == 0:
        return "*"
    return "(" + wrap(n - 1) + ")"

roster = ["Ava"]
assert register(roster) == ["Ava", "Bo"]
assert roster == ["Ava"]
assert wrap(2) == "((*))"
```

## Chapter 16

[Modules and the standard library](../functions/modules.md#practice)

1. Multiplying the radius by twice π gives 31.42 to two decimal places.
2. Sampling without replacement from distinct IDs prevents repeats. Check the size of a set and that each ID lies in range.

```python
import math
import random

print(f"{2 * math.pi * 5:.2f}")
draw = random.Random(7).sample(range(1, 11), 3)
assert len(set(draw)) == 3
assert all(1 <= number <= 10 for number in draw)
print(draw)
```

## Chapter 16A

[Handling exceptions](../functions/exceptions.md#practice)

1. Immediately after `input`, test `if reply.strip().lower() == "quit":` and put `break` inside that branch. Conversion never sees the command.
2. Check the range after parsing. `"A"` fails during conversion while `"101"` reaches the range check.

```python
def parse_score(text):
    try:
        score = int(text)
    except ValueError as error:
        raise ValueError("Use a whole number") from error
    if not 0 <= score <= 100:
        raise ValueError("Score outside 0–100")
    return score

assert parse_score("0") == 0 and parse_score("100") == 100
```

## Chapter 16B

[Files, paths, JSON and CSV](../functions/files-data.md#practice)

1. Add `{"name": "River, Sam", "score": 9}` before saving. The first and third names need quotes around the whole field. The original equality check covers all three rows.
2. Catch only a missing file. Put `bad` in a scratch file to check that invalid text produces `json.JSONDecodeError` and stays available for inspection.

```python
from pathlib import Path
import json

def load_scores(filename):
    try:
        text = Path(filename).read_text(encoding="utf-8")
    except FileNotFoundError:
        return []
    return json.loads(text)
```

## Chapter 16C

[Type hints and automated tests](../functions/testing-types.md#practice)

1. Catch just `TypeError`. If `fare("5")` returns normally, the `else` branch makes the test fail. The example includes `fare` so you can run it here.
2. Keep both 60s and the original order. A copy made before the call detects accidental mutation.

```python
def fare(count: int) -> int:
    if type(count) is not int:
        raise TypeError("Expected an integer")
    if not 1 <= count <= 10:
        raise ValueError("Choose from 1 to 10")
    return count * (27 if count >= 5 else 30)

def test_invalid_type():
    try:
        fare("5")
    except TypeError:
        pass
    else:
        raise AssertionError("Accepted text")

def passing(scores: list[int]) -> list[int]:
    return [value for value in scores if value >= 60]

test_invalid_type()
data = [60, 59, 60, 81]
before = data.copy()
assert passing(data) == [60, 60, 81]
assert data == before and passing([]) == []
```

## Chapter 17

[How fast? A guide to Big O](../algorithms/big-o.md#practice)

1. There are `100 * 99 // 2 = 4950` and `200 * 199 // 2 = 19900` pairs. The second factor grows by slightly more than two because 199 is one more than twice 99.
2. Use the first value as the initial maximum. Check each remaining value once. This takes O(n) time and O(1) extra space. Sorting a copy has O(n log n) worst-case time and needs room for at least the copy.

## Chapter 18

[Linear and binary search](../algorithms/searching.md#practice)

1. Searching for 9 checks positions 4, 1, 2 and 3, with values 17, 5, 8 and 12. The intervals are [0, 9] → [0, 3] → [2, 3] → [3, 3] → [3, 2]. The last interval is empty.
2. On `[9, 1, 4]` search for 9. The middle value 1 sends the search right, discarding the 9 on the left. The list violated the sorted-order requirement.

## Chapter 19

[Three ways to sort](../algorithms/sorting.md#practice)

1. Bubble sort ends its first pass at `[1, 3, 2, 4]` with 4 settled. Selection sort gives `[1, 3, 4, 2]` with 1 settled. Insertion sort also gives `[1, 3, 4, 2]` but promises only that the first two are in order relative to each other.
2. Selection swaps 1 and 2A, leaving 1, 2B, 2A. Insertion shifts both larger cards right, leaving 1, 2A, 2B. A strict comparison keeps equal cards in order.

## Chapter 20

[Recursion and divide and conquer](../algorithms/recursion-divide.md#practice)

1. Label the left fours L1 and L2 and the right four R. The result is 1, 2, L1, L2, R because the left list wins every tie.
2. Three disks need seven moves. Four require seven to clear the largest, one to move it and seven to rebuild the stack, giving 15. Each subproblem removes just one disk. Merge sort approximately halves its input at every split.

## Chapter 21

[Stacks, queues and linked lists](../algorithms/basic-structures.md#practice)

1. Add `"}": "{"` to `pairs` and add `{` to the opening characters. The examples give True, False and False. The second fails on its first closing brace.
2. The queue serves A then B, leaving C and D. C goes next. With B initially on top, the stack removes B then C, leaving A at the bottom and D on top. D goes next.

## Chapter 22

[Greedy choices and simulation](../algorithms/greedy-simulation.md#practice)

1. Use shows (0, 8), (1, 3) and (3, 5). Choosing the earliest start fills the room until 8. The other two fit together because the first vacates the room exactly at 3.
2. The counts are 3, 2, 7 and 3. The peak is 7. Validate each update before recording it.

```python
occupancy = peak = 0
for change in [3, -1, 5, -4]:
    if occupancy + change < 0:
        raise ValueError("More departures than visitors")
    occupancy += change
    peak = max(peak, occupancy)
print(occupancy, peak)
```

## Chapter 23

[The castle in the mist](../projects/text-adventure.md#practice)

1. In the game file, after defining `rooms`, set `rooms["library"]["exits"]["up"] = "tower"` and `rooms["tower"] = {"text": "A bell rings.", "exits": {"down": "library"}}`. Test north, west, up, down, east to return to the hall.
2. In the treasure branch use `print("The crow bows." if "amulet" in bag else "You win!")`. Try north, take, down, open for the regular ending. Start a new game and add east, take, west before that sequence for the crow ending.

## Chapter 24

[A class score report](../projects/data-analysis.md#practice)

1. Ordered scores are 64, 78, 85, 88, 92, 96. The median is the average of 85 and 88, or 86.5. Replacing 64 with 4 leaves those two values unchanged. The mean falls by 60 / 6 = 10 to about 73.83.
2. Add this loader to `analyze.py` and call `report(read_scores("scores.csv"))` with a practice file whose first row is `id,score`. Use exactly two columns in that order. Validate each row before storing it so a repeated ID cannot silently replace the first score.

```python
import csv

def read_scores(filename):
    result = {}
    with open(filename, encoding="utf-8-sig", newline="") as stream:
        rows = csv.DictReader(stream)
        if rows.fieldnames != ["id", "score"]:
            raise ValueError("Expected the header id,score")
        for row in rows:
            key = (row["id"] or "").strip()
            if None in row or not key or key in result:
                raise ValueError(f"Extra field, missing ID or duplicate ID at line {rows.line_num}")
            try:
                score = int(row["score"] or "")
            except ValueError as err:
                raise ValueError(f"Expected an integer score at line {rows.line_num}") from err
            if not 0 <= score <= 100:
                raise ValueError(f"Score outside 0–100 at line {rows.line_num}")
            result[key] = score
    if not result:
        raise ValueError("Expected at least one result")
    return result
```

## Chapter 25

[The algorithm arena](../projects/algorithm-arena.md#practice)

1. Record a successful index, then keep searching to its left. Returning immediately could give the middle 2 at position 1.
2. With jumps of one or three, the counts are 1, 1, 1, 2, 3 and 4. Only a single-step path exists until stair 3.

```python
def first_index(values, target):
    lo, hi, found = 0, len(values) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if values[mid] < target:
            lo = mid + 1
        else:
            if values[mid] == target:
                found = mid
            hi = mid - 1
    return found

def jumps(n):
    a, b, c = 1, 1, 1
    for stair in range(3, n + 1):
        a, b, c = b, c, a + c
    return c

assert first_index([2, 2, 2, 7], 2) == 0
assert first_index([], 2) == -1
assert [jumps(n) for n in range(6)] == [1, 1, 1, 2, 3, 4]
```

## Chapter 26

[Where to go next](../projects/next-steps.md#practice)

1. The prediction uses only the first five days. The two errors become 0 and 10, giving a mean absolute error of 5. Including the last two days in the prediction would let information from the test data leak into training.
2. Use `git diff --staged` to inspect staged changes. A short README might read as follows.

```text
Run python adventure.py in a terminal.
Enter north, take, down and open, one command per line.
Expect the treasure room and a victory message.
Progress disappears when the game closes.
```
