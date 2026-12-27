# 1. Hello, Python!

A sign painter gets paid by the line. How many lines will these three calls to `print` put on the sign? Predict the spaces and punctuation too.

```python
print("Welcome", "to the park!")
print("Ride", 2 + 3)
print("2 + 3")
```

## 1.1 From code to output

Paste the code into a Python 3 runner in your browser, or save it as `sign.py` and run `python sign.py` as in [Chapter 0](install.md). Here is what the painter sees.

```text
Welcome to the park!
Ride 5
2 + 3
```

Python runs these lines from top to bottom. Parentheses surround the information passed to `print`. A comma separates two things to display. By default Python puts a space between them and moves to the next line at the end. Quotation marks tell it to take the characters inside literally. Leave them off a calculation and Python works out the result first.

Replace the first line with `print("Welcome", "to the park!", sep=" / ")`. The new separator goes **between** the parts. A comment beginning with `#` outside quotes ends at the line break. Python ignores it when running the program.

## 1.2 Draw a square

On a local computer with a graphical desktop and Tk support, create `square.py`. Naming your file `turtle.py` can hide the library we want to use. Browser runners often cannot open a graphics window. You can still trace the pen on graph paper.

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

## 1.3 Design a new sign

To draw a regular polygon, turn a total of 360 degrees over one circuit. A triangle needs three turns of 120 degrees each. That is the angle you turn **from your current direction**. A triangle's inside angle is 60 degrees. Try tracing both choices with a pencil.

If Python points to a line with `SyntaxError`, compare the quotes and parentheses in your file with the example. A missing closing quote can make the rest of a line look like part of a message.

## Practice

1. Print `Gate-3-Open` with three separate arguments to `print`. Which part of the call controls the dashes?
2. Change the square into a regular hexagon with sides of 50 steps. Predict the heading after three sides and after six.

[See the sign and drawing solutions](../appendices/appendix-e.md#chapter-1)
