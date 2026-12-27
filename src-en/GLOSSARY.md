# Glossary

Read each example as a small test. If a word still feels abstract, follow the chapter link and trace the example with a different input.

## Values and names

| Term | Meaning | Example |
|---|---|---|
| [Assignment](foundations/variables.md) | Evaluate an expression and bind a name to its result | `age = 12` |
| Boolean | A truth value | `3 < 5` gives `True` |
| Conversion | Construct a value of a chosen type | `int("04")` gives 4 |
| Expression | Code that evaluates to a value | `3 + 4 * 2` gives 11 |
| Float | A number represented with floating-point precision | `1.25` |
| [Format string](foundations/input-output.md) | Text with embedded values or expressions | `f"{3.5:.2f}"` gives `"3.50"` |
| Integer | A whole number | `-12` |
| Interpreter | The program that executes Python code | The program invoked by `python hello.py` |
| Operator | A symbol or word that acts on values | `%` finds a remainder |
| [String](foundations/strings.md) | An immutable sequence of text characters | `"007"` |
| Type | The kind of a value, affecting the operations it supports | `type(7)` is `int` |
| Variable | A name referring to a value | `total` after `total = 5` |

## Control and functions

| Term | Meaning | Example |
|---|---|---|
| Argument | The value supplied at a call | `7` in `abs(7)` |
| Assertion | A claim checked during a test or debug run | `assert 2 + 2 == 4` |
| [Branch](control-flow/conditionals.md) | One possible path through a decision | A free ticket when `age < 6` |
| [Exception](functions/exceptions.md) | A signal that interrupts ordinary execution | `ValueError` from `int("two")` |
| [Function](functions/functions-intro.md) | A named operation you can call | `len("go")` returns 2 |
| Indentation | Leading spaces that group statements into blocks | A loop body starts one level deeper |
| Invariant | A fact preserved at a chosen point in an algorithm | Previously visited IDs are in `seen` |
| Iteration | One pass through a loop | `range(3)` yields 0, 1 and 2 in three passes |
| Module | A collection of names that can be imported | `import math` |
| Parameter | A name defined to receive an argument | `x` in `def double(x):` |
| [Recursion](functions/scope-recursion.md) | Solving a problem by calling the same function on a smaller one | `factorial(3)` uses `factorial(2)` |
| Return value | What the caller receives | `min(3, 8)` gives 3 |
| Scope | The region in which a name can be looked up | A parameter is local to a function call |
| Sentinel | A value signaling a special event | `"done"` ends entry |
| [Type hint](functions/testing-types.md) | A declaration of an expected type | `scores: list[int]` |

## Data and files

| Term | Meaning | Example |
|---|---|---|
| Alias | A second name for the same object | `other = scores` |
| CSV | A text table whose fields may be quoted | A name with a comma occupies one quoted field |
| [Dictionary](data-structures/dictionaries.md) | A mapping from keys to values | `{"A": 9}` |
| Index | A position in a sequence | `"cat"[1]` gives `"a"` |
| JSON | A text format for structured data | `{"paid": true}` in a JSON file |
| Key | A value used to identify a dictionary entry | `"A"` in `scores["A"]` |
| [List](data-structures/lists.md) | An ordered, changeable sequence | `[3, 3, 1]` |
| Mutation | A change to an existing object | `line.append("Bo")` |
| [Path](functions/files-data.md) | The location of a file or folder | `Path("data") / "scores.csv"` |
| Set | A collection of distinct hashable items | `set("aba")` has two elements |
| Slice | A selected part of a sequence | `"abc"[1:]` gives `"bc"` |
| [Tuple](data-structures/tuples-sets.md) | An ordered sequence whose positions cannot be replaced | `(3, 8)` |

## Algorithms

| Term | Meaning | Example |
|---|---|---|
| Algorithm | A procedure for solving a problem | Scan a list for a ticket |
| Base case | A case solved without another recursive call | `factorial(0)` is 1 |
| [Big O](algorithms/big-o.md) | An upper bound on growth of work or memory | One full scan takes O(n) time |
| [Binary search](algorithms/searching.md) | Narrow a sorted search interval using its middle | Discard all values known to be too small |
| Divide and conquer | Split, solve smaller parts and combine | Merge sort |
| Dynamic programming | Reuse solutions to overlapping subproblems | Count stair paths from earlier counts |
| [Greedy algorithm](algorithms/greedy-simulation.md) | Commit to a local choice at each step | Choose the earliest finishing compatible show |
| Linked list | Nodes connected by references | A node's `next` leads to its successor |
| Memoization | Store earlier call results to avoid repeated calculations | `@cache` on Fibonacci |
| Queue | A first-in, first-out collection | `deque.popleft()` serves the front |
| Simulation | Update state according to a sequence of events | A backspace removes a typed letter |
| [Stable sort](algorithms/sorting.md) | A sort preserving input order among ties | Two equal scores keep their original order |
| [Stack](algorithms/basic-structures.md) | A last-in, first-out collection | `stack.pop()` removes the most recent item |
| State | Information needed to continue a process | A room and a set of carried items |
