# 15. Scope and recursion

Two guides each carry a sheet labeled "visitors". Changing one sheet might mean writing a new number, or it might mean adding a name to a shared roster. The same distinction matters when you call a function.

## 15.1 Which name does a line use?

```python
points = 10

def reward(points):
    points += 5
    return points

print(reward(points))
print(points)
```

The parameter `points` is **local** to one call. The name at the top of the file is **global** to this module. Both refer to 10 when the call begins. The assignment inside the function rebinds its local name to 15. Outside, `points` still refers to 10. To keep the result, write `points = reward(points)`.

A function can read a module-level name. Assigning to it anywhere inside the function normally makes the name local there. Reading that local before assigning it causes `UnboundLocalError`. A `global` declaration explicitly targets the module's binding. Passing in a value and returning the result usually makes changes easier to track.

## 15.2 A parameter can refer to a shared object

```python
def register(names):
    names.append("Bo")
    names = ["Cam"]
    return names

roster = ["Ava"]
other = register(roster)
print(roster)
print(other)
```

The append changes the existing list, so `roster` becomes `["Ava", "Bo"]`. Assigning `names` to a fresh list leaves `roster` alone. `other` gets `["Cam"]`. If the function must preserve the input, copy the list before appending.

## 15.3 Let a call solve a smaller problem

There are three ways to choose a first rider from three people. For each choice, two people remain to arrange. This gives `3 × 2 × 1` possible lines. The product is called a **factorial**. There is one way to arrange nobody, the empty line.

```python
def factorial(n):
    """Count arrangements for a nonnegative integer n."""
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(3))
```

![Calls from factorial of 3 down to 0, then results 1, 1, 2 and 6 travel back up](../images/returns.svg)

Each call has its own `n`. The call for 3 waits for the call for 2, which waits for 1, which waits for 0. The **base case** returns directly. Each waiting call can finally perform its multiplication. This pattern of a function calling itself is **recursion**.

## 15.4 Check that the smaller problem really is smaller

For a negative starting value, `n - 1` moves away from zero. Reject such inputs before recursing. Even valid inputs can be too deep for Python's call stack. Prefer a loop for long chains.

The Fibonacci sequence starts with 0 and 1. Each later value adds the previous two. A direct recursive version asks for the same smaller values many times. [Chapter 20](../algorithms/recursion-divide.md) saves those answers for reuse.

## Practice

1. **Copy the roster.** Change `register` so that it returns a roster with Bo added while preserving the caller's list.
2. **Nested parentheses.** Write a recursive function that surrounds a star with `n` pairs of parentheses. Trace the returns for `n = 2` and give a base case.

[Compare the returning values](../appendices/appendix-e.md#chapter-15)
