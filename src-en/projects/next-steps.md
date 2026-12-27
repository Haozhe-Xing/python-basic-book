# 26. Where to go next

Open a project you finished last week. Can you run it without looking at the chapter? Can you describe one input that would expose a mistake? The answers will tell you more about what to practice than a list of language features.

## 26.1 Choose a question you want to answer

| Direction | A small investigation | Evidence that it works |
|---|---|---|
| Programming contests | How can I answer many lookups after one sort? | Compare indices or membership against a simple scan on tiny cases |
| Data and machine learning | Can earlier observations predict a later one? | Compare a simple prediction with actual held-out values |
| Web development | Can a visitor submit a valid order from a form? | Check a valid order, a missing field and a rejected count locally |
| Open source | Can a new reader run my project from its instructions? | Repeat the steps in a clean folder and record what was missing |

For USACO-style practice, start with simulation, sorting and complete search on small inputs. Read the constraints before choosing an algorithm. Keep an error log organized by the **first wrong assumption**. A missing boundary and an inefficient search need different repairs.

## 26.2 Try a prediction before adding libraries

Here are counts for seven days. Suppose you know the first five days and want to predict the final two using one constant number. Set the prediction using only the earlier observations.

```python
visits = [18, 20, 22, 25, 15, 19, 23]
training = visits[:5]
test = visits[5:]
prediction = sum(training) / len(training)
errors = [abs(actual - prediction) for actual in test]
print(prediction, errors, sum(errors) / len(errors))
```

![The first five daily counts average 20. Predictions stay at 20 on both test days. The absolute errors for 19 and 23 are 1 and 3.](../images/proj-roadmap.svg)

Imagine you are making both predictions at the end of day 5. The first five counts add to 100, so the prediction is 20. Now look at the test days on the right. Day 6 is one below the line. Day 7 is three above it. The mean absolute error is `(1 + 3) / 2 = 2`.

Compare that with predicting the **last training value**, 15, on both days. The errors are 4 and 8. A rule that used the previous day’s actual count would use 19 for day 7. That would require waiting for day 6 to finish before making the second prediction. Two test days are too few to decide which rule usually works best.

For a web project, keep `parse_count` from [Chapter 16A](../functions/exceptions.md) independent of the interface. A terminal and a web handler can both pass it text and decide how to display a validation failure. Start with fictional data and a local application.

## 26.3 Keep a history with Git

Git saves selected versions of your work in a local repository. In a **new practice folder** containing only `analyze.py` and your `README.md`, run the following terminal commands if Git is installed.

```sh
git init
git status
git add analyze.py README.md
git diff --staged
git commit -m "Report six sample scores"
git log --oneline
```

`git add` stages the content at that moment. `git diff --staged` shows what the next commit will include. Save another change to the README, then run `git diff`. That shows unstaged edits. Stage the file again when you want the new text in the next commit. Git may ask you to configure an author name and email before your first commit.

Keep credentials, local environments and private student records out of the repository. Use a `.gitignore` file for local files such as `.venv/` and `__pycache__/`. These commands record local history only.

## 26.4 Plan a week of practice

On the first day, write one question, two sample inputs and the result you expect. Build the simplest working version the next day. On day three, add a failing case and repair the cause. Spend the fourth day explaining the implementation aloud. On day five, give yourself a fresh folder and follow your own run instructions.

For further reading, try the [Python tutorial](https://docs.python.org/3/tutorial/), [USACO Guide](https://usaco.guide/) or [Pro Git](https://git-scm.com/book/en/v2). Pick a section that helps with the next step in your project. For a first open-source contribution, reproduce a small documentation problem and prepare a local improvement before deciding whether to submit it.

## Practice

1. **Test a forecast.** Start with `[18, 20, 22, 25, 15, 19, 23]`. Predict the last two days using the mean of the first five. Change the last two actual counts to 20 and 30. Without rerunning, predict the new mean absolute error. Why must the prediction stay at 20?
2. **Share a project.** Write a four-line README for one project. Include a command, sample input or data, expected output and one limitation. Identify the Git command that reviews a staged version.

[Check the prediction and a sample README](../appendices/appendix-e.md#chapter-26)
