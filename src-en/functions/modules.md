# 16. Modules and the standard library

Your park booth needs the area of a circular sign, a random prize and an expiry date. Python comes with modules for all three. A **module** groups related names so you can reuse them from other files.

## 16.1 Choose an import style

```python
import math
import math as m
from math import sqrt

radius = 3
print(f"{math.pi * radius ** 2:.2f}")
print(m.ceil(7 / 3))
print(sqrt(49))
```

The area rounds to 28.27. `ceil` rounds up, giving 3 for the number of three-seat cabins needed by seven riders. `sqrt` finds a square root. The first import lets readers see where a function comes from. The alias `m` shortens the name. The final form brings just `sqrt` into the current file. Pick one style for a particular job.

## 16.2 Make a module of your own

Save this first program as `fares.py` in a new folder.

```python
def cost(count):
    return 30 * count

if __name__ == "__main__":
    print(cost(2))
```

Save the next one beside it as `desk.py`. Run `python desk.py` from that folder.

```python
import fares

print(fares.cost(4))
```

The second file prints 120. Run `python fares.py` directly and it prints 60. Python sets `__name__` to `"__main__"` in the file you launch. When importing `fares`, its name is `"fares"` and its demonstration stays quiet. A local file named `random.py` can hide the library module of the same name. Give your own files distinctive names.

![Running fares.py prints 60. Importing fares from desk.py skips the demonstration. The desk program prints 120.](../images/f4-module-puzzle.svg)

Suppose you delete `if __name__ == "__main__":` and move `print(cost(2))` to the left margin. Running `desk.py` would print 60 as the module loads, then 120 from the desk. Put the guard back before continuing.

## 16.3 Reproduce a prize draw

```python
import random

def draw(seed):
    rng = random.Random(seed)
    prizes = ["pin", "map", "sticker"]
    return [rng.choice(prizes) for turn in range(4)]

print(draw(7))
assert draw(7) == draw(7)
```

A **seed** lets you repeat an experiment in the same environment. A new generator starts at the same point each time you call `draw(7)`. Repeated prizes are allowed. Use `rng.sample(prizes, 2)` to choose two different positions without replacement, or `rng.randint(1, 6)` for a die with both endpoints included.

## 16.4 Dates and folders

```python
from datetime import date, timedelta
import os

opened = date(2024, 2, 28)
print(opened + timedelta(days=2))
print(os.getcwd())
```

The date is March 1 because 2024 includes February 29. `os.getcwd()` displays the working folder for this run. Relative file names start there, which will matter in [Chapter 16B](files-data.md).

## 16.5 Optional packages

The modules above belong to Python's standard library. A third-party package is installed separately. If you use `uv` and want a project with a test runner, try these commands in a practice folder.

```sh
uv init park-tests
cd park-tests
uv add --dev pytest
uv run pytest --version
```

The project records a development dependency on pytest. The built-in tests in [Chapter 16C](testing-types.md) also work without installing it.

## Practice

1. **Circumference.** Use `math` to calculate the circumference of a circle of radius 5. Show two decimal places.
2. **Repeat a draw.** Draw three distinct visitor IDs from 1 through 10 and make the draw repeatable. How will you check that the IDs are distinct?

[Check both imports](../appendices/appendix-e.md#chapter-16)
