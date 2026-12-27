# 1. Hello, Python!

## 1.0 Change a number

The Ferris wheel has 20 seats. Someone just bought ticket number 18. How many seats should the sign show now?

Select **Run** to see the first result. Select **Edit**, change both `17`s to `18` and run the code again. **Reset** restores the original example. If you opened a local copy without a Run button, save the two lines in `sign.py` and run the file as in [Chapter 0](install.md).

```python
print("20 - 17")
print(20 - 17)
```

<details>
<summary>Compare the two runs</summary>

| | First run | After the change |
|---|---|---|
| First line | `20 - 17` | `20 - 18` |
| Second line | `3` | `2` |

The first line shows the text between the quotes. The second line does the subtraction. Keep just the second line if the sign only needs the number of seats left.

</details>

## 1.1 From code to output

Now write a welcome sign. Run the first line, then replace the greeting with your own. Which of the next two lines does the addition?

```python
print("Welcome", "to the park!")
print("Ride", 2 + 3)
print("2 + 3")
```

With the original greeting, the sign reads

```text
Welcome to the park!
Ride 5
2 + 3
```

Python runs these lines from top to bottom. Parentheses surround the information passed to `print`. A comma separates two things to display. By default Python puts a space between them and moves to the next line at the end. Quotation marks tell it to take the characters inside literally. Leave them off a calculation and Python works out the result first.

Replace the first line with `print("Welcome", "to the park!", sep=" / ")`. The new separator goes **between** the parts. A comment beginning with `#` outside quotes ends at the line break. Python ignores it when running the program.

## 1.2 Draw a square

On a local computer with a graphical desktop and Tk support, create `square.py`. Naming your file `turtle.py` can hide the library we want to use. The reader cannot open a turtle window. You can still trace the pen on graph paper.

```python
import turtle

pen = turtle.Turtle()
for side in range(4):
    pen.forward(80)
    pen.left(90)

turtle.done()
```

`import` makes a library available. The next line creates a drawing turtle facing right. The two indented commands belong together. The `for` line asks Python to carry out both of them four times. The last line keeps the window open until you close it.

![The pen moves right, up, left and down. After the fourth left turn it faces right at the starting point.](../images/turtle-square.svg)

Place a pencil at the orange dot, facing right. After two sides the pen has moved 80 steps right and 80 up. Its tip is at `(80, 80)` and it faces left. Trace the last two sides. It reaches the dot facing down. The fourth `pen.left(90)` points it to the right again.

If you move `pen.left(90)` all the way to the left margin, the turtle walks four times in a straight line before turning once. **Indentation changes what repeats.** We'll explore the loop in [Chapter 8](../control-flow/for-loops.md).

## 1.3 Trace a triangle {#13-design-a-new-sign}

To draw a regular polygon, turn a total of 360 degrees over one circuit. A triangle needs three turns of 120 degrees each. That is the angle you turn **from your current direction**. A triangle's inside angle is 60 degrees. Try tracing both choices with a pencil.

If Python points to a line with `SyntaxError`, compare the quotes and parentheses in your file with the example. A missing closing quote can make the rest of a line look like part of a message.

## Practice

1. **Separators.** Print `Gate-3-Open` with three separate arguments to `print`. Which part of the call controls the dashes?
2. **Turning angles.** Change the square into a regular hexagon with sides of 50 steps. Start facing right and turn after each side. Which way do you face just after the third turn? What about the sixth? You can trace the turns on paper.

[See the sign and drawing solutions](../appendices/appendix-e.md#chapter-1)
