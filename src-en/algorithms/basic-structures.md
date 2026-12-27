# 21. Stacks, queues and linked lists

A painter wants to undo the newest brush stroke. A ride operator wants to admit the earliest arrival. Each needs to remove one item, but the correct end is different. Pick a structure by asking which item must come out next.

## 21.1 Undo with a stack

A **stack** is last in, first out. Both insertion and removal happen at the same end. A Python list works well when you use `append` and `pop` at the right end.

```python
def balanced(text):
    stack = []
    pairs = {")": "(", "]": "["}
    for ch in text:
        if ch in "([":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

for text in ["([])", "([)]", ")(", "(a", ""]:
    print(text, balanced(text))
```

For `([])` the stack grows to `["(", "["]`. The closing bracket removes the opening bracket, then the closing parenthesis empties the stack. In `([)]` the first closing symbol expects `"("` but finds `"["`. Equal totals alone cannot check nesting. The empty check protects `pop` and the last line detects an unfinished opening symbol.

## 21.2 Serve visitors in order

A **queue** is first in, first out. A double-ended queue, `deque`, supports efficient removal from the left and appending on the right.

```python
from collections import deque

line = deque(["Ava", "Bo"])
line.append("Cam")
while line:
    rider = line.popleft()
    print(rider, "remaining", len(line))
```

Ava leaves first, with two still waiting. Bo leaves next and Cam leaves last. Removing the first item of a Python list shifts later references, O(n) work. A deque takes O(1) time for one removal from either end.

![Ava, Bo and Cam arrive in that order. A stack removes Cam first. A queue removes Ava first.](../images/alg2-stack-queue.svg)

Change `line.popleft()` to `line.pop()`. The departures now read Cam, Bo, Ava. Adding and removing riders at the right end makes this deque behave like a stack.

## 21.3 Follow links by hand

A **linked list** stores a value and a link to the next node. We'll model each node with a dictionary. `None` marks the end. Keep a reference to the first node, called the head.

```python
head = None
for value in [3, 2, 1]:
    head = {"value": value, "next": head}

previous = None
current = head
while current is not None:
    following = current["next"]
    current["next"] = previous
    previous = current
    current = following
head = previous

node = head
while node is not None:
    print(node["value"])
    node = node["next"]
```

![Each pass moves one node to the front of the reversed chain. After three passes the order is 3, 2, 1.](../images/reverse-links.svg)

Cover the bottom row. After two passes, `previous` points to 2 and `current` points to 3. The next assignment to `current["next"]` links 3 to 2. To see why the order of the assignments matters, go back to pass 0. If you replace the link from 1 before saving it in `following`, how will you get to 2?

The first link you reverse leaves node 1 pointing to `None`. The saved reference in `following` still leads to 2 and then 3. Each pass handles one node. The reversal takes O(n) time and a constant number of extra references.

A link lets you insert after a *known* node in O(1) time. Finding the node at position k may require walking from the head. Use a Python list when you need frequent random access.

## Practice

1. **Three bracket types.** Extend `balanced` to support curly braces. Predict the results for `"{[]}"`, `"{[}]"` and `"}"`.
2. **Who goes next.** A queue starts with A and B. Serve one, add C, serve one, then add D. Which two remain and which comes out next? Repeat with a stack that starts with B on top of A.

[Inspect the two orders](../appendices/appendix-e.md#chapter-21)
