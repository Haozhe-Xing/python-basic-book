# 22. Greedy choices and simulation

A theater can host one show at a time. Each show has a fixed start and finish. To fit as many shows as possible, should you choose the first to start, the shortest one or the first to finish? A plausible idea needs a reason it will keep working.

## 22.1 Make room for the next show

Represent each show by `(start, finish)` with `start < finish`. A show may start exactly when the previous one ends. Sort by finish time and keep each show that still fits.

```python
def schedule(shows):
    chosen = []
    for start, finish in sorted(shows, key=lambda pair: pair[1]):
        if not chosen or start >= chosen[-1][1]:
            chosen.append((start, finish))
    return chosen

print(schedule([(1, 3), (2, 5), (4, 6), (6, 8)]))
```

![Shows 1–3, 4–6 and 6–8 fit in one room. Show 2–5 overlaps the first two.](../images/schedule.svg)

The first show finishes at 3. Reject the second because it starts at 2. Accept 4–6 and then 6–8. Sorting takes O(n log n) time, followed by one O(n) scan.

## 22.2 Explain why the choice is safe

Take a schedule that already has the maximum possible number of shows. Replace its first show with the earliest finishing one. Every later show still fits, because the new first show frees the room no later. We have kept the same count and made our first choice. Repeat the argument for the remaining time.

This is an **exchange argument**. It justifies a **greedy** decision, one that commits to a local choice without returning to change it. The proof depends on the goal. It gives no guarantee about ticket revenue if shows earn different amounts.

## 22.3 Look for a counterexample

Try making change for 6 with coins worth 4, 3 and 1. Taking the largest affordable coin gives 4 + 1 + 1. Two 3s use fewer coins. The same greedy strategy can work for one set of denominations and fail for another.

![Choosing the largest affordable coin uses 4, 1 and 1. Two coins worth 3 each pay the same amount.](../images/alg2-greedy.svg)

How can we be sure two is the minimum? Beating two coins would take a single coin worth 6, and the wallet has none.

A different rule works for a single water tap. Everyone arrives together. Each person's filling time delays everyone behind them. Put shorter jobs first to minimize **total time spent waiting before service**.

```python
def total_wait(durations):
    elapsed = 0
    total = 0
    for duration in sorted(durations):
        total += elapsed
        elapsed += duration
    return total

print(total_wait([3, 1, 2]))
```

The waits are 0, 1 and 3, totaling 4. Swap two adjacent jobs of lengths 3 and 1 into shorter-first order. The second job in the pair waits two units less and later jobs start at exactly the same time. One visitor doing all three jobs still spends six units in total, whatever the order.

## 22.4 Simulate a keyboard

**Simulation** follows given events in order. Here `#` erases the last character if one exists. The entire state we need is a stack of characters.

```python
def type_text(events):
    letters = []
    for ch in events:
        if ch == "#":
            if letters:
                letters.pop()
        else:
            letters.append(ch)
    return "".join(letters)

assert type_text("abc#d") == "abd"
assert type_text("a##b") == "b"
assert type_text("##") == ""
```

For `a##b` the states are `a`, empty, empty and `b`. Each event takes amortized constant work. Joining once at the end keeps total time linear.

## Practice

1. **Schedule shows.** Construct three shows for which earliest start selects only one while earliest finish selects two. Verify that touching endpoints are allowed.
2. **Track occupancy.** Write a simulation of a park with arrivals and departures given by `[3, -1, 5, -4]`. Find the final and peak occupancy. Reject an event that would make occupancy negative.

[Review the schedule and simulation](../appendices/appendix-e.md#chapter-22)
