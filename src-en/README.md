# What can Python do? {#what-can-you-build-with-python}

You’ll write **a text adventure** that tracks the key in your backpack, and **a grade calculator** that finds the class average and draws a bar chart.

A Ferris wheel has 20 seats. You’ve sold 17 tickets. The two lines below differ by a pair of quotation marks. Predict which line will show the number of free seats, then select **Run**.

```python
print("20 - 17")
print(20 - 17)
```

<details>
<summary>See what each line displays</summary>

```text
20 - 17
3
```

The second line works out how many seats are left. The first shows the subtraction sign too. The quotation marks tell Python to take `20 - 17` as text. In both cases, `print` displays the result.

</details>

Another ticket sells. Select **Edit**, change both `17`s to `18` and run the code again. **Reset** brings back the original example.

<div class="first-lesson">

[Build the ticket sign in Chapter 1 →](getting-started/hello-python.md)

</div>

In the web edition, try any example with a **Run** button right on the page. To save programs or open a `turtle` drawing window, follow the [setup instructions in Chapter 0](getting-started/install.md).

## Python at the amusement park

Does someone have to edit the code every time a ticket sells? In [Chapter 2](foundations/variables.md) you give the ticket count a name so you can reuse the calculation. In [Chapter 6](control-flow/conditionals.md) you can make the sign say “Sold out” when the last seat goes.

## Try to break the rule

**Come back after Chapter 6.** Seventeen people want to ride together. Each cabin seats four. How many cabins should the attendant reserve?

![Four full cabins and a fifth with one rider](images/cabins.svg)

One idea is to divide by four, drop the fractional part and add one cabin. Try that rule with exactly twenty people. Who would sit in the extra cabin?

<details>
<summary>Check the seating plan and read the program</summary>

With seventeen riders, four cabins fill up and one person still needs a seat. Twenty riders fill five cabins exactly. Both groups need five cabins, but only the first group has someone left over.

```python
people = 17
seats = 4
full = people // seats      # cabins filled
waiting = people % seats    # riders left over
cabins = full
if waiting > 0:
    cabins = full + 1
print(cabins)
```

| People | Full cabins | Waiting | Cabins to reserve |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 17 | 4 | 1 | 5 |
| 20 | 5 | 0 | 5 |

Change the group size to 21 and the program prints `6`. Keep the same group but give each cabin five seats. Now five cabins are enough. [Chapter 4](foundations/operators.md) explains how to find the remainder.

</details>

## A route through the park

If this is your first program, follow [Chapter 1](getting-started/hello-python.md) through Chapter 9. Start by writing a welcome sign, then keep a ticket machine running for a whole queue. Once you can work with [lists](data-structures/lists.md) and [functions](functions/functions-intro.md), start planning a project.

- Write [a castle adventure](projects/text-adventure.md) that remembers which keys a player has picked up.
- Turn a class record into a bar chart in [the score report](projects/data-analysis.md).
- Compare the speed of different solutions in [Chapter 17](algorithms/big-o.md) before trying [the algorithm arena](projects/algorithm-arena.md).

## A way to study with a friend

One person predicts the output. The other runs the program. If the two disagree, find the first line that surprised you. Swap roles and change just one thing, like the quotation marks in the opening example.

The two practice questions in each chapter match across languages. Check your work in [the answer key](appendices/appendix-e.md), look up an error in [the troubleshooting guide](appendices/appendix-b.md) or try an example from [the glossary](GLOSSARY.md).
