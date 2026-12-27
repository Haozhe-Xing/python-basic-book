"""Run selected student examples, including interactive paths and chapter upgrades.

Run with Python 3.10+ from the repository root: python3 scripts/test_book_examples.py
"""

import contextlib
import io
import itertools
import json
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, call, patch

from check_python_examples import parse_python_blocks

ROOT = Path(__file__).resolve().parents[1]
CASTLE = "projects/text-adventure"
ARENA = "projects/algorithm-arena"
SCORES = "projects/data-analysis"


def chapter(name, lang="zh"):
    return ROOT / ("src" if lang == "zh" else "src-en") / (name + ".md")


def example(name, marker, lang="zh"):
    path = chapter(name, lang)
    matches = [b.source for b in parse_python_blocks(path) if marker in b.source]
    if len(matches) != 1:
        raise AssertionError(f"{path}: expected one block containing {marker!r}, got {len(matches)}")
    return matches[0]


def run(code, replies=(), **bindings):
    stream = io.StringIO()
    answers = iter(replies)

    def read(prompt=""):
        answer = next(answers)
        print(prompt + answer)
        return answer

    ns = {"__name__": "example", "input": read, **bindings}
    with contextlib.redirect_stdout(stream):
        exec(code, ns)
    return ns, stream.getvalue()


class ReaderExamples(unittest.TestCase):
    def test_opening_ticket_count(self):
        for lang in ("zh", "en"):
            for page in ("README", "getting-started/hello-python"):
                with self.subTest(lang=lang, page=page):
                    code = example(page, 'print("20 - 17")', lang)
                    self.assertEqual(run(code)[1], "20 - 17\n3\n")
                    self.assertEqual(run(code.replace("17", "18"))[1], "20 - 18\n2\n")

    def test_chapter_index(self):
        chapters = re.findall(r"\[第(\d+[ABC]?)章 [^\]]+\]\(([^)]+)\.md\)", chapter("SUMMARY").read_text())
        self.assertEqual(len(chapters), 30)
        index = chapter("appendices/appendix-e").read_text()
        listed = re.findall(
            r"^\| \[(\d+[ABC]?\.\d+) · (.*?)\]\(\.\./(.+?)\.md#([^)]+)\)", index, re.M
        )
        self.assertEqual(len(listed), 121)
        expected = []
        key = chapter("appendices/appendix-e", "en").read_text()
        for number, name in chapters:
            text = chapter(name).read_text()
            self.assertNotIn("Practice Problems", text)
            headings = list(re.finditer(
                r"^### 选做 (\d+[ABC]?\.\d+) · (.*?) \{#([^}]+)\}$", text, re.M
            ))
            for i, heading in enumerate(headings, start=1):
                label, title, anchor = heading.groups()
                self.assertEqual(label, f"{number}.{i}")
                end = headings[i].start() if i < len(headings) else len(text)
                problem = text[heading.end():end]
                self.assertRegex(problem, r"(?s)<details>.*?<summary>.+?</summary>.+?</details>")
                expected.append((label, title, name, anchor))

            question = re.search(r"^## (?:16[A-C]\.\d+ )?随堂练习(?: \{#([^}]+)\})?$", text, re.M)
            self.assertIsNotNone(question, name)
            practice = text[question.end():].split("\n## 选做题")[0]
            heading = re.search(rf"^## 第{number}章　.*? \{{#([^}}]+)\}}$", index, re.M)
            self.assertIsNotNone(heading, name)
            answer = index[heading.end():].split("\n| 选做题")[0]
            self.assertIn(f"../appendices/appendix-e.md#{heading[1]})", practice)
            self.assertIn(f"../{name}.md#{question[1] or '随堂练习'})", answer)
            en_practice = chapter(name, "en").read_text().split("\n## Practice\n")[1]
            en_answer = key.split(f"\n## Chapter {number}\n")[1].split("\n## Chapter ")[0]
            self.assertIn(f"../appendices/appendix-e.md#chapter-{number.lower()})", en_practice)
            self.assertIn(f"../{name}.md#practice)", en_answer)
            for section in (practice, answer, en_practice, en_answer):
                self.assertEqual(re.findall(r"^([0-9]+)\. ", section, re.M), ["1", "2"], name)
        self.assertEqual(listed, expected)

    def test_practice_solutions(self):
        key = "appendices/appendix-e"
        for lang in ("zh", "en"):
            with self.subTest(lang=lang):
                ns, _ = run(example(key, "def test_invalid_type()", lang))
                lesson = run(example("functions/testing-types", "def test_totals()", "en"))[0]
                ns["fare"] = lesson["fare"]
                ns["test_invalid_type"]()
                ns["fare"] = lambda count: count * 30
                with self.assertRaises(AssertionError):
                    ns["test_invalid_type"]()
                parse = run(example(key, "def parse_score(", lang))[0]["parse_score"]
                with self.assertRaisesRegex(ValueError, "whole number"):
                    parse("A")
                with self.assertRaisesRegex(ValueError, "outside"):
                    parse("101")

        balanced = run(example(key, "def balanced("))[0]["balanced"]
        for text, expected in [("{[]}", True), ("{[}]", False), ("}", False), ("(", False), ("", True)]:
            self.assertEqual(balanced(text), expected)

    def test_practice_file_readers(self):
        for lang in ("zh", "en"):
            with self.subTest(lang=lang), tempfile.TemporaryDirectory() as folder:
                key = "appendices/appendix-e"
                load = run(example(key, "def load_scores(", lang))[0]["load_scores"]
                file = Path(folder) / "scores.json"
                self.assertEqual(load(file), [])
                file.write_text("bad", encoding="utf-8")
                with self.assertRaises(json.JSONDecodeError):
                    load(file)
                self.assertEqual(file.read_text(encoding="utf-8"), "bad")
                file.write_text("[0, 100]", encoding="utf-8")
                self.assertEqual(load(file), [0, 100])
                read = run(example(key, "def read_scores(", lang))[0]["read_scores"]
                file = Path(folder) / "scores.csv"
                file.write_text("id,score\nA,0\nB,100\n", encoding="utf-8")
                self.assertEqual(read(file), {"A": 0, "B": 100})
                for data in ("", "A,0\nA,90", "A,101", "A,90,extra", ",10", "A"):
                    file.write_text("id,score\n" + data, encoding="utf-8")
                    with self.assertRaises(ValueError):
                        read(file)

    def test_counting(self):
        name = "algorithms/big-o"
        _, output = run(example(name, "def pair_count") + "\n" + example(name, "def handshakes"))
        self.assertEqual(output, "16 6\n10000 4950\n")
        ns, _ = run(example(name, "def algo_a("))
        self.assertEqual((ns["algo_a"](10), ns["algo_b"](10)), (10, 50))
        for data, comparisons in [([1, 2, 3, 4], 3), ([2, 2, 2, 2], 3),
                                  ([4, 3, 2, 1], 6), ([2, 3, 4, 1], 5)]:
            seen = []

            class Card(int):
                def __gt__(self, other):
                    seen.append((self, other))
                    return int(self) > int(other)

            sort = run(example("algorithms/sorting", "def insertion_sort("))[0]["insertion_sort"]
            self.assertEqual(sort(list(map(Card, data))), sorted(data))
            self.assertEqual(len(seen), comparisons)
            self.assertEqual(sum(int(x) > int(y) for x, y in seen),
                             sum(x > y for x, y in itertools.combinations(data, 2)))

    def test_drawing_commands(self):
        # Only record the calls. No Tk installation or desktop is required.
        turtle = Mock()
        pen = turtle.Turtle.return_value
        with patch.dict(sys.modules, turtle=turtle), patch("time.sleep"):
            square = example("getting-started/hello-python", "恢复初始朝向")
            run(square)
            self.assertEqual(pen.method_calls, [call.forward(100), call.right(90)] * 4)
            ns, _ = run(example("functions/scope-recursion", "def draw_branch("))
            for depth, branches in [(0, 0), (1, 1), (2, 3), (5, 31)]:
                pen.reset_mock()
                ns["draw_branch"](pen, 100, depth)
                self.assertEqual(pen.forward.call_count, branches)
                self.assertEqual(pen.backward.call_count, branches)
            ns, _ = run(example("algorithms/sorting", "def bubble_pass("))
            self.assertEqual(ns["data"], [3, 5, 1, 8, 2, 9])
            frames = []
            ns["draw_bars"] = lambda data, *pair: frames.append((data.copy(), pair))
            ns["bubble_pass"]([5, 3, 8, 1, 9, 2])
            self.assertEqual([pair[0] for _, pair in frames if pair],
                             [(0, 1), (0, 1), (1, 2), (2, 3), (2, 3), (3, 4), (4, 5), (4, 5)])

    def test_english_drawing_commands(self):
        """Trace the square and bar chart without opening a Tk window."""
        turtle = Mock()
        pen = turtle.Turtle.return_value
        with patch.dict(sys.modules, turtle=turtle):
            run(example("getting-started/hello-python", "pen.forward(80)", "en"))
            self.assertEqual(pen.method_calls, [call.forward(80), call.left(90)] * 4)
            pen.reset_mock()
            pen.ycor.side_effect = lambda: pen.goto.call_args.args[1]
            report, _ = run(example(SCORES, "def rank_scores(", "en"))
            with patch.dict(sys.modules, analyze=SimpleNamespace(**report)):
                run(example(SCORES, "import turtle", "en"))
        # Follow each stroke from the baseline to its endpoint.
        ranked = [("Li", 96), ("Ming", 92), ("Fang", 88), ("Gang", 85),
                  ("Hong", 78), ("Qiang", 64)]
        labels, positions = [], []
        for i, (name, score) in enumerate(ranked):
            x = -175 + 70 * i
            labels.extend([call(name, align="center"), call(str(score), align="center")])
            positions.extend([call(x, -180), call(x, -150), call(x, 3 * score - 150)])
        self.assertEqual(pen.write.call_args_list, labels)
        self.assertEqual(pen.goto.call_args_list, positions)
        self.assertEqual(pen.sety.call_args_list, [call(3 * score - 135) for _, score in ranked])
        self.assertEqual(turtle.done.call_count, 2)

    def test_link_reversal(self):
        chapter_name = "algorithms/basic-structures"
        _, output = run(example(chapter_name, "nxt = cur.next"))
        self.assertEqual(output, "3 2 1\n")
        _, output = run(example(chapter_name, 'following = current["next"]', "en"))
        self.assertEqual(output, "3\n2\n1\n")

    def test_illustrated_examples(self):
        grid = example("control-flow/for-loops", "for column in range(4)", "en")
        self.assertEqual(run(grid)[1], "#.#.\n.#.#\n#.#.\n")
        loop = example("control-flow/while-loops", 'if reply == "done"', "en")
        self.assertEqual(run(loop, ["4", "", "7", "done"])[0]["points"], 11)
        self.assertEqual(run(loop, ["4", "", "done", "7"])[0]["points"], 4)
        rows = run(example("data-structures/nested-data", "wrong =", "en"))[0]
        self.assertIs(rows["wrong"][0], rows["wrong"][1])
        self.assertIsNot(rows["right"][0], rows["right"][1])
        rows["wrong"][1][2] = 8
        self.assertEqual(rows["wrong"][0], [0, 7, 8])
        self.assertEqual(rows["right"], [[0, 7, 0], [0, 0, 0]])
        visits = run(example("projects/next-steps", "visits =", "en"))[0]
        self.assertEqual((visits["prediction"], visits["errors"]), (20, [1, 3]))
        self.assertEqual([abs(v - visits["training"][-1]) for v in visits["test"]], [4, 8])

    def test_fare_regression(self):
        code = example("functions/testing-types", "def test_totals()", "en")
        correct = run(code)[0]
        correct["test_totals"]()
        correct["test_limits"]()
        self.assertIn("count >= 5", code)
        changed = run(code.replace("count >= 5", "count > 5"))[0]
        self.assertEqual([changed["fare"](n) for n in (4, 5, 10)], [120, 150, 270])
        with self.assertRaisesRegex(AssertionError, "^5$"):
            changed["test_totals"]()


    def test_exact_outputs(self):
        cases = [
            ("foundations/strings", 'word = "PYTHON"', [], "YTH\nPYTHON\nNOHTYP"),
            ("control-flow/while-loops", "result = 1          # 乘法单位元", ["5"], "120"),
            ("control-flow/while-loops", "result = 1          # 乘法单位元", ["0"], "1"),
            ("data-structures/lists", 'print(f"第 1 首', [], "第 1 首：晴天\n最后 1 首：七里香"),
            ("data-structures/lists", 'print("今天出勤：" + name)', [],
             "今天出勤：小明\n今天出勤：小红\n今天出勤：小刚\n今天出勤：小美\n出勤 4 人，出勤率 66.7%"),
            ("data-structures/dictionaries", 'print(f"小红 的电话', [], "小红 的电话：139\n小美 的电话：未登记"),
            ("data-structures/nested-data", 'print(f"第二个学生', [], "第二个学生：小红\n小明的分数：80"),
            ("data-structures/nested-data", 'print(f"分数最高', [], "分数最高：小红\n玩得最多：小刚"),
        ]
        for name, marker, replies, expected in cases:
            with self.subTest(marker=marker, replies=replies):
                _, output = run(example(name, marker), replies)
                self.assertEqual(output, "".join(r + "\n" for r in replies) + expected + "\n")
        for marker in ('print("分数：", score, sep="")', 'print("分数：" + str(score))'):
            _, output = run(example("control-flow/debugging", marker), score=90)
            self.assertEqual(output, "分数：90\n")

    def test_function_results(self):
        ns, output = run(example("functions/functions-intro", "def bad_double"))
        self.assertEqual(output, "8\n9\n")
        self.assertEqual(ns["good_double"](4), 8)
        _, fare = run(example("functions/functions-intro", "def fare(", "en"))
        self.assertEqual(fare, "60 85\nDay total 145\n")
        ns, _ = run(example("functions/testing-types", "def find_score("))
        self.assertEqual(ns["find_score"]({"A": 0}, "A"), 0)
        self.assertIsNone(ns["find_score"]({}, "A"))

    def test_tickets(self):
        name = "functions/exceptions"
        code = example(name, "def run_ticket_machine()")
        dialogues = re.findall(r"```text\n(购买几张票？.*?)```", chapter(name).read_text(), re.S)
        self.assertEqual(len(dialogues), 2)
        replies = iter(["三张", "3", "q"])
        _, output = run(code + "\nrun_ticket_machine()", replies)
        self.assertEqual(output, dialogues[0])
        self.assertEqual(output.count("本轮输入处理完毕。"), 2)
        self.assertEqual(list(replies), ["q"])
        _, output = run(code + "\nrun_ticket_machine()", ["q"])
        self.assertEqual(output, dialogues[1])
        self.assertNotIn("本轮", output)
        _, output = run(example(name, "def parse_count(", "en"), ["abc", "3"])
        self.assertEqual(output, "How many tickets? abc\nEnter a whole number\n"
                                 "How many tickets? 3\nReserved 3 tickets for 90 credits\n")

    def test_game_retries(self):
        guess = example("control-flow/while-loops", "if low > high:")
        ns, output = run(guess, ["", "?"] + [">"] * 6)
        self.assertEqual(re.findall(r"电脑猜 (\d+)", output), ["50", "50", "50", "25", "12", "6", "3", "1"])
        self.assertEqual(ns["tries"], 6)
        self.assertIn("反馈矛盾", output)
        game = example("control-flow/conditionals", "while you_win < 2")
        with patch("random.choice", return_value="剪刀") as choose:
            ns, _ = run(game, ["", "?", "石头", "石头"])
        self.assertEqual((ns["you_win"], ns["cpu_win"], choose.call_count), (2, 0, 2))

    def test_castle_upgrades(self):
        base = example(CASTLE, "# ---------- 1. 用字典描述整个古堡")
        health = example(CASTLE, "global current, hp")
        secret = example(CASTLE, 'scenes["secret"] =')
        ending = example(CASTLE, "issubset(inventory)")
        game = base[:base.index("def go(")] + health
        for commands, room, items, hp in [
            ("east take west quit", "entrance", ["amulet"], 3),
            ("north down open quit", "cellar", [], 3),
            ("east west east west east west", "garden", [], 0),
            ("north take down open", "treasure", ["key"], 3),
            ("north take take down open", "treasure", ["key"], 3),
        ]:
            with self.subTest(commands=commands):
                ns, output = run(game + "\nplay()", commands.split())
                self.assertEqual((ns["current"], ns["inventory"], ns["hp"]), (room, items, hp))
                self.assertEqual(output.count("探险失败"), int(hp == 0))
                self.assertEqual(output.count("通关！"), int(room == "treasure"))
        upgraded = base[:base.index("def play(")] + secret + "\n" + ending + "\nplay()"
        ns, output = run(upgraded, ["go north", " NORTH ", "take", "down", "open", "quit"])
        self.assertEqual(ns["current"], "cellar")
        self.assertIn("走不通", output)
        self.assertIn("还差藏宝图", output)
        self.assertNotRegex(output, "逃出生天|探险结束|通关")
        route = "north down open up take west north take south east down open"
        ns, output = run(upgraded, route.split())
        self.assertEqual(ns["inventory"], ["key", "map"])
        self.assertIn("铁门锁着", output)
        self.assertEqual(output.count("成功逃出生天"), 1)
        self.assertEqual(output.count("探险结束"), 1)

    def test_csv_project_from_parent_directory(self):
        base = example(SCORES, "ranked = rank_scores(scores)")
        reader = example(SCORES, "def load_scores(")
        sample = chapter(SCORES).read_text().split("```csv\n")[1].split("```")[0]
        with tempfile.TemporaryDirectory() as parent:
            folder = Path(parent) / "班级 成绩"
            folder.mkdir()
            script = folder / "analyze.py"
            csv_path = folder / "scores.csv"
            start = base.index("scores = {")
            script.write_text(base[:start] + reader + base[base.index("}", start) + 1:], encoding="utf-8")
            csv_path.write_text(sample, encoding="utf-8")
            actual = subprocess.check_output([sys.executable, "-I", str(script)], cwd=parent,
                                             encoding="utf-8", timeout=10)
            self.assertEqual(actual, run(base)[1])
            ns, _ = run(reader, __file__=str(script))
            for rows, reason in [("", "至少"), ("  ,80", "姓名为空"), ("A,90\n A ,100", "重复"),
                                 ("A,101", "超出"), ("B,-1", "超出"), ("A,3.0", "整数"),
                                 ("A", "整数"), ("A,3,4", "列数")]:
                csv_path.write_text("name,score\n" + rows, encoding="utf-8")
                with self.assertRaisesRegex(ValueError, reason):
                    ns["load_scores"](csv_path)
            csv_path.write_text('name,score\n"Li, A",0\nB,100', encoding="utf-8-sig")
            self.assertEqual(ns["load_scores"](csv_path), {"Li, A": 0, "B": 100})

    def test_report_half_blocks(self):
        report = run(example("projects/next-steps", "def report(scores: dict)"))[0]["report"]
        for score, bar in [(0, ""), (1, "▌"), (2, "█"), (5, "██▌"), (84, "█" * 42), (85, "█" * 42 + "▌")]:
            output = io.StringIO()
            with contextlib.redirect_stdout(output):
                report({"A": score})
            self.assertEqual(output.getvalue().splitlines()[-1], f"A | {bar} {score}")
        for scores in [{}, {"A": True}, {"A": 101}, {"A": -1}]:
            self.assertRaises(ValueError, report, scores)

    def test_sorting(self):
        for lang, names in [("zh", ["bubble_sort", "selection_sort", "insertion_sort"]),
                            ("en", ["bubble", "selection", "insertion"])]:
            methods = [run(example("algorithms/sorting", f"def {name}(", lang))[0][name] for name in names]
            merge = run(example("algorithms/recursion-divide", "def merge_sort(", lang)
                        if lang == "en" else example("algorithms/recursion-divide", "data = [38, 27"))[0]
            for sort in methods + [merge["merge_sort"]]:
                for size in range(6):
                    for items in itertools.product([-1, 0, 1], repeat=size):
                        data = list(items)
                        self.assertEqual(sort(data), sorted(items))
                        self.assertEqual(data, list(items))
            self.assertEqual(merge["merge"]([3, 8], [2, 7]), [2, 3, 7, 8])
            self.assertEqual(merge["merge"]([], [1]), [1])
        optimized = run(example("algorithms/sorting", "result, passes, cmp ="))[0]["bubble_sort_optimized"]
        for data in [[], [1]]:
            self.assertEqual(optimized(data), (data, 0, 0))
        self.assertEqual(optimized([1, 2, 3]), ([1, 2, 3], 1, 2))
        self.assertEqual(optimized([3, 2, 1]), ([1, 2, 3], 2, 3))

    def test_search(self):
        search = run(example("algorithms/big-o", "print(linear_search(big, 999))"))[0]["linear_search"]
        self.assertEqual(search(range(10), 1000), (False, 10))
        self.assertEqual(search(range(1000), 1000), (False, 1000))
        self.assertEqual(search(range(1000), 999), (True, 1000))
        rank = run(example("algorithms/searching", "def find_rank("))[0]["find_rank"]
        self.assertIn(rank([118, 130, 130, 142], 130), [2, 3])
        binary = [run(example(name, "def binary_search(", lang))[0]["binary_search"]
                  for lang in ("zh", "en") for name in ("algorithms/searching", ARENA)]
        ns, _ = run(example(ARENA, "def first_pos(") + "\n" + example(ARENA, "def last_pos("))
        first = run(example("appendices/appendix-e", "def first_index(", "en"))[0]["first_index"]
        for size in range(6):
            for data in itertools.combinations_with_replacement([-1, 0, 1], size):
                for target in range(-2, 3):
                    indices = [i for i, item in enumerate(data) if item == target]
                    for find in binary:
                        self.assertIn(find(data, target), indices or [-1])
                    self.assertEqual(ns["first_pos"](data, target), indices[0] if indices else -1)
                    self.assertEqual(first(data, target), indices[0] if indices else -1)
                    self.assertEqual(ns["count"](data, target), len(indices))

    def test_greedy(self):
        name = "algorithms/greedy-simulation"
        candy = run(example(name, "def max_candies("))[0]["max_candies"]
        self.assertEqual(candy(100, [10]), 10)
        self.assertEqual(candy(0, [10]), 0)
        for args in [(10, []), (10, [0]), (-1, [2]), (1.0, [0.1]), (1, [True])]:
            self.assertRaises(ValueError, candy, *args)
        coins = run(example(name, "print(min_coins(67))"))[0]["min_coins"]
        optimum = [0]
        for n in range(1, 101):
            optimum.append(1 + min(optimum[n - c] for c in [1, 5, 10, 25] if c <= n))
        self.assertEqual([coins(n) for n in range(101)], optimum)
        schedule = run(example(name, "def schedule(", "en"))[0]["schedule"]
        activities = run(example(name, "def max_activities("))[0]["max_activities"]
        for size in range(6):
            for shows in itertools.combinations(itertools.combinations(range(5), 2), size):
                best = max(k for k in range(size + 1) for subset in itertools.combinations(shows, k)
                           if all(a[1] <= b[0] for a, b in zip(subset, subset[1:])))
                self.assertEqual(activities(shows), best)
                self.assertEqual(len(schedule(shows)), best)

    def test_calls(self):
        name = "algorithms/recursion-divide"
        for marker, key, expected in [("def fib_slow(", "fib_slow", 21891), ("print(fib(20))", "fib", 39)]:
            ns, _ = run(example(name, marker))
            calls = Mock(wraps=ns[key])
            ns[key] = calls
            self.assertEqual(calls(20), 6765)
            self.assertEqual(calls.call_count, expected)
        power = run(example(name, "print(power(2, 10))"))[0]["power"]
        self.assertEqual(power(2, 10), 1024)
        self.assertEqual(run(example(ARENA, "def climb3("))[0]["climb3"](5), 13)
        self.assertEqual(run(example("appendices/appendix-e", "def jumps(", "en"))[0]["jumps"](5), 4)


if __name__ == "__main__":
    unittest.main()
