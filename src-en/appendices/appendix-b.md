# B. Troubleshooting guide

When a program fails, record the command you ran, the input you typed and the first result that surprised you. If there's a traceback, read its final line and find the last file and line number you recognize. Check the table below before changing your code.

## Before the program starts

| Symptom | What to inspect | Smallest useful check |
|---|---|---|
| Command not found | Interpreter and terminal | Run the version command from [Chapter 0](../getting-started/install.md). Try `python3` on macOS or `py -3` on Windows. |
| Can't open file | Folder and file name | Use `dir` or `ls`. Check for an extra `.txt` extension. |
| `SyntaxError` after typing `python hello.py` | Prompt | Exit the `>>>` interpreter. Run the command in the terminal. |
| `SyntaxError` in a file | Quotes, colon or bracket | Match both ends on the indicated line and the line above it. |
| `IndentationError` or `TabError` | Block structure | Use four spaces per level throughout the block. |
| `ModuleNotFoundError` | Module name and selected interpreter | Check the spelling and environment. Your own module should be beside the importing file in [Chapter 16](../functions/modules.md). |
| Turtle window fails | Display or Tk installation | Try the terminal-only version. Check that your file is not named `turtle.py`. |

## While it runs

| Error | Example that triggers it | Repair to try |
|---|---|---|
| `NameError` | Reading `Score` after setting `score` | Check case and whether every branch assigns the variable. |
| `TypeError` | `"5" + 1` | Inspect both types. Convert the text if it represents a quantity. |
| `ValueError` | `int("5.0")` | Decide if decimals are allowed. Use [a specific handler](../functions/exceptions.md) to ask again. |
| `ZeroDivisionError` | `10 / len([])` | Decide how the program should handle no results. |
| `IndexError` | `[1, 2][2]` | Print the index and length. A positive index must be less than the length. |
| `KeyError` | `{}["score"]` | Inspect the available keys. Use `get` only when a missing value is allowed. |
| `AttributeError` | Calling `.append` on `None` | Check whether you saved the result of an in-place method such as `sort()`. |
| `UnboundLocalError` | A function reads a name before assigning it locally | Pass the value as a parameter and return the new value. |
| `RecursionError` | A call keeps asking for the same problem | Check the base case, the size of the next problem and the call depth. |
| `FileNotFoundError` | Reading a relative path from a different folder | Print `Path.cwd()` and the resolved file path. |
| `JSONDecodeError` | A file contains invalid JSON | Inspect the original text. Preserve the file while investigating. |
| `AssertionError` | An observed result differs from a test | Print actual and expected values for the smallest failing input. |

## When the program finishes with the wrong answer

- **One item is missing.** Check the stop in `range` and the right edge of any slice. Try a one-element input.
- **A loop never stops.** Use Ctrl+C in a terminal. Track the value in the condition, especially on paths containing `continue`.
- **All rows changed together.** Inspect how you created the inner lists. [Chapter 13](../data-structures/nested-data.md) compares two ways to build a grid.
- **A search reports the last item for a missing ticket.** Check for `-1` before indexing. Confirm that the input to binary search is sorted.
- **A game forgets an item.** Inspect where the bag is created. Initialize it once per game, outside the turn loop.
- **A judge rejects a correct number.** Compare spaces, extra prompts, decimal places and line endings with the required output.

## A two-minute debugging drill

A visitor types `"003"`. Your receipt prints `3`. Try this small experiment.

```python
raw = "003"
number = int(raw)
print(repr(raw), type(raw))
print(repr(number), type(number))
```

If this is an ID, keep the original string. If it is a number of tickets, the conversion is appropriate. The correct fix depends on the meaning of the field. For a longer example of narrowing down a fault, revisit [Chapter 9](../control-flow/debugging.md).
