# What can you build with Python?

Seventeen friends want to ride the Ferris wheel together. Each cabin has four seats. A friend does the division and gets 4.25. The attendant needs a whole number of cabins. What should the ticket machine print?

You can solve this without a computer. Four full cabins carry sixteen people. The seventeenth needs another cabin. The interesting work begins when the next group arrives and there are exactly twenty people. A rule that *always* adds one cabin would book six. We need a rule that works for both groups.

```python
people = 17
seats = 4
full = people // seats
waiting = people % seats
cabins = full
if waiting > 0:
    cabins = full + 1
print(cabins)
```

Read the first two lines as facts the program starts with. The middle lines work out how many cabins are full and how many people are still waiting. The indented line runs only when someone needs another seat. The last line displays the answer. You'll learn each symbol in the first six chapters.

![Four cabins holding four people each, followed by a fifth cabin with one rider](images/cabins.svg)

## Try to break the rule

Before running anything, cover the last column and fill it in yourself. Each row tests a different decision.

| People | Full cabins | Waiting | Cabins to book |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 17 | 4 | 1 | 5 |
| 20 | 5 | 0 | 5 |

Now change `people` to `21`. Expect six cabins. What changes if a cabin seats five? With twenty-one riders there will be four full cabins and one extra rider, so you need five. You've already used two habits of programmers. You separated the facts that change from the steps that stay the same, and you checked a rule with examples you understand.

## A route through the park

We'll use one small amusement park to explore quite different jobs. At the gate you calculate fares. At the arcade you keep scores. As the park fills up, looking up a ticket one at a time starts to feel slow. That's a good moment to study algorithms.

- To get something on screen today, open [Hello, Python!](getting-started/hello-python.md). For saved projects, start with [installation](getting-started/install.md).
- Follow Chapters 2–9 to read input, make decisions and debug a loop. Use Chapters 10–16C to keep records, write reusable functions, save files and check your work.
- Try [the castle adventure](projects/text-adventure.md) or [the score report](projects/data-analysis.md) once functions feel comfortable. The projects run with Python alone.
- For programming contests, work through [growth rates](algorithms/big-o.md) and Chapters 18–22 before attempting [the arena](projects/algorithm-arena.md). The deeper recursion examples can wait until you've traced a few calls on paper.

## A way to study with a friend

One person predicts the output. The other types the code exactly. If the two disagree, find the first line where your predictions differ. Swap jobs, change one input and run it again.

At the end of each chapter, try the practice questions before opening [the answer key](appendices/appendix-e.md). The [troubleshooting guide](appendices/appendix-b.md) starts with what you see on screen. The [glossary](GLOSSARY.md) gives you examples to run when a word feels slippery.
