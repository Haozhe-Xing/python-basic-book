# C. The Zen of Python in practice

Tim Peters collected nineteen short observations on writing Python. You can read them in a fresh interpreter with one line.

```python
import this
```

Some of the lines appear to disagree with each other. That's useful. They give you questions to ask when two versions of a program both run. Read the original lines in order, then try the corresponding review questions below.

## Nineteen questions to ask during a review

| Line | Idea | A practical question |
|---:|---|---|
| 1 | Beauty | Would aligning the columns of the score report make a mistake easier to spot? |
| 2 | Explicit intent | Does `duration_minutes` tell the next reader what `d` would leave unclear? |
| 3 | Simplicity | Can a direct loop replace the index arithmetic? |
| 4 | Organizing complexity | Could a map of rooms hold the routes separately from movement logic? |
| 5 | Shallow nesting | Can an early return handle invalid input before the main work begins? |
| 6 | Breathing room | Would a blank line separate reading from calculation? |
| 7 | Readability | Can a classmate explain your condition without translating every symbol? |
| 8 | Consistent rules | Does an empty list follow the same return contract as a full one? |
| 9 | Practical judgment | Does a special check for an empty class prevent an invalid mean? |
| 10 | Visible failures | Will a corrupt save file produce a useful message? |
| 11 | Intentional silence | Is a missing first save expected, and is that specific case handled? |
| 12 | Ambiguity | Does `03/04` mean March 4 or April 3? Could the format specify the order? |
| 13 | Familiar solutions | Is there a standard library tool such as `csv.DictReader` for this task? |
| 14 | Learning conventions | Which familiar shortcut still needs an explanation for a new teammate? |
| 15 | Getting started | Can you run one working example today? |
| 16 | Timing | Have you decided what counts as success before rewriting everything? |
| 17 | Hard explanations | Why does the algorithm discard half the list? Can you justify each step? |
| 18 | Easy explanations | Can you turn your explanation into a test that might disprove it? |
| 19 | Namespaces | Would `math.sqrt` make the source of this operation clearer? |

## Try a small review

A score of zero is valid. An absent score should print `Missing`. Predict which record the following program misreports.

```python
scores = {"A": 0, "B": 9}
for player in ["A", "B", "C"]:
    print(player, scores.get(player) or "Missing")
```

The output calls A missing because zero counts as false. Writing the fallback explicitly gives a more direct description of the rule.

```python
scores = {"A": 0, "B": 9}
for player in ["A", "B", "C"]:
    print(player, scores.get(player, "Missing"))
```

Now the output reads A 0, B 9 and C Missing. The change preserves the difference between an earned zero and no record. This is a useful place to apply lines 2, 7 and 12 together. Add both cases to a test before changing your own [score report](../projects/data-analysis.md).
