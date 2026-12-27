# 24. A class score report

A teacher has six fictional results and wants a report that fits in a terminal. She asks how far apart the scores are, how the class did on average and whether the list is already in rank order. A chart should help answer those questions without hiding the actual numbers.

## 24.1 Sketch the result

| ID | Ming | Hong | Gang | Li | Qiang | Fang |
|---|---:|---:|---:|---:|---:|---:|
| Score | 92 | 78 | 85 | 96 | 64 | 88 |

Check your own arithmetic first. The sum is 503 and the mean is 503 divided by 6, about 83.83. Li has the highest score, 96. Qiang has the lowest, 64. The range is 32. Sorting the scores should leave all those statistics unchanged.

Assume unique IDs and integer scores from 0 through 100. A missing result is different from an earned zero. This report accepts only actual results and rejects an empty class. If your source uses repeated names, assign a distinct ID to each person before building the dictionary.

## 24.2 Break the problem into functions

1. Validate the data and compute a summary. Keep the full mean until display time.
2. Sort the pairs by score. When two scores tie, keep their original order.
3. Give the ranked list to the chart. Each solid block represents two points. Add a half block for an odd final point.

Try the chart for a score of 5 on paper. Two full blocks and one half block make five points. For a score of zero, show the number and no blocks. A scale starting at zero lets you compare lengths fairly.

## 24.3 Complete terminal program

Save the following as `analyze.py` and run `python analyze.py`. It reads the sample in memory and writes only to the terminal.

```python
scores = {
    "Ming": 92, "Hong": 78, "Gang": 85,
    "Li": 96, "Qiang": 64, "Fang": 88,
}

def summarize(data):
    if not data:
        raise ValueError("No scores to report")
    for name, score in data.items():
        if type(score) is not int or not 0 <= score <= 100:
            raise ValueError(f"Invalid score for {name}")
    values = data.values()
    return max(values), min(values), sum(values) / len(values)

def rank_scores(data):
    return sorted(data.items(), key=lambda pair: pair[1], reverse=True)

def bar(score):
    return "█" * (score // 2) + "▌" * (score % 2)

def report(data):
    high, low, mean = summarize(data)
    print(f"High {high} | Low {low} | Range {high - low} | Mean {mean:.2f}")
    print("Each full block represents two points")
    ranked = rank_scores(data)
    width = max(len(name) for name in data)
    for name, score in ranked:
        print(f"{name:>{width}} | {bar(score)} {score}")

if __name__ == "__main__":
    report(scores)
```

Read the first line and the first and last bars. Expect `High 96 | Low 64 | Range 32 | Mean 83.83` and the order Li, Ming, Fang, Gang, Hong, Qiang. Compare Gang's half block with the number 85. If the bars all look almost equal, check that your terminal is wide enough to avoid wrapping.

## 24.4 Check ties and missing data

Save the following as `test_report.py` in the same folder. Run it after your main program.

```python
from analyze import bar, rank_scores, scores, summarize

assert summarize(scores) == (96, 64, 503 / 6)
assert summarize({"One": 0}) == (0, 0, 0)
assert rank_scores({"B": 50, "A": 50}) == [("B", 50), ("A", 50)]
assert bar(0) == "" and bar(5) == "██▌"
for bad in [{}, {"B": -1}, {"A": 101}, {"X": "80"}]:
    try:
        summarize(bad)
    except ValueError:
        pass
    else:
        raise AssertionError(bad)
print("Report checks passed")
```

A useful extra test is to reverse the input order. The summary should be identical. The order of tied players should change to follow their new input order.

## 24.5 Optional graphics window

For a desktop with Tk support, save this as `chart.py` beside `analyze.py`. Each bar begins at the same baseline. The width is constant and one point corresponds to three steps. The normal terminal report remains usable on computers without graphics.

```python
import turtle
from analyze import rank_scores, scores

pen = turtle.Turtle()
pen.hideturtle()
pen.speed(0)
pen.pensize(22)
for i, (name, score) in enumerate(rank_scores(scores)):
    x = -175 + 70 * i
    pen.penup()
    pen.pencolor("#163453")
    pen.goto(x, -180)
    pen.write(name, align="center")
    pen.goto(x, -150)
    pen.pencolor("#14766f")
    pen.pendown()
    pen.goto(x, -150 + 3 * score)
    pen.penup()
    pen.sety(pen.ycor() + 15)
    pen.pencolor("#163453")
    pen.write(str(score), align="center")
turtle.done()
```

## 24.6 What can the data tell us?

![Six scores in descending order. Four bars cross the dashed line at the mean of 83.83.](../images/proj-bar-chart.svg)

The dashed line is a reading guide added to this figure. Which two scores fall below it?

Four scores are above the mean. That observation says nothing about why anyone received a particular score. A second quiz or the scores for each question could help you investigate further. Keep the calculation and its interpretation separate.

## Practice

1. **An extreme score.** Compute the median of `[92, 85, 64, 96, 78, 88]`. Then replace the lowest score with 4. What changes more, the mean or the median?
2. **Reject duplicate IDs.** Read a nonempty CSV with columns `id,score` and feed it to `report`. Each row should have an ID and an integer score from 0 to 100. Reject duplicate IDs instead of silently replacing a row. Use [Chapter 16B](../functions/files-data.md) for the file-handling pattern.

[Check the median and CSV loader](../appendices/appendix-e.md#chapter-24)
