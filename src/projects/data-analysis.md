<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第24章</span>
  <span style="background:#fef9ec; color:#d97706; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(245,158,11,0.2);">约 45 分钟</span>
  <span style="background:#fef9ec; color:#d97706; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(245,158,11,0.2);">进阶</span>
</div>

# Chapter 24: 项目二 · 数据小分析《班级成绩体检》

同学交来一张成绩单。你只把分数从高到低排好，第一名的名字就变了。哪里出了错？

把姓名和分数放在同一条记录里，再给记录排序。用给出的函数接口先算一份手写的小表，核对最高分、最低分和平均分，再换成 CSV 文件，最后画出柱状图。

[第10章 列表 list](../data-structures/lists.md) · [第12章 字典 dict](../data-structures/dictionaries.md) · [第19章 排序算法](../algorithms/sorting.md)

---

## 24.1 数据从哪来：先有一份"成绩单"
为了让你立刻能跑、不依赖外部文件，我们直接把数据写进代码（术语叫"硬编码"）。用**字典**把"名字"和"分数"一一对应——这比两个并排的列表更安全（不会对错人）。

```python
# 输入数据：名字 → 分数
scores = {
    "小明": 92,
    "小红": 78,
    "小刚": 85,
    "小丽": 96,
    "小强": 64,
    "小芳": 88,
}

# 项目骨架：先只约定每一步“收什么、交什么”
def summarize(data):
    """返回 (最高分, 最低分, 平均分)。"""
    pass


def rank_scores(data):
    """返回按分数从高到低排列的 (名字, 分数) 列表。"""
    pass


def render_text_chart(ranked):
    """按排名打印文本柱状图，每 2 分画一个方块，余下 1 分画半个。"""
    pass
```

### 真实数据升级：从 `scores.csv` 读取

第一遍用内置的六人成绩，先完成统计、排序和画图。第二遍再用 [第 16B 章](../functions/files-data.md) 的方法，把下面的内容保存为 UTF-8 文件 `scores.csv`，与 `analyze.py` 放在一起。

```csv
name,score
小明,92
小红,78
小刚,85
小丽,96
小强,64
小芳,88
```

第二遍把 24.5 完整程序里从 `scores = {` 到配对的 `}` 整段换成下面的代码。保留从 `def summarize(data):` 开始的全部内容。

```python
import csv
from pathlib import Path


def load_scores(path):
    """从 UTF-8 CSV 读取“名字 → 分数”字典。

    输入契约（不满足就直接报错）：
    1. 表头是 name,score，至少一条记录，每行两列。
    2. 姓名去掉首尾空白后不为空，且不能重复；
    3. 分数是 0~100 的整数。
    """
    scores = {}
    with open(path, encoding="utf-8-sig", newline="") as stream:
        rows = csv.DictReader(stream)
        if rows.fieldnames != ["name", "score"]:
            raise ValueError("表头应为 name,score")
        for row in rows:
            key = (row["name"] or "").strip()
            if None in row or not key or key in scores:
                raise ValueError(f"第 {rows.line_num} 行列数不对、姓名为空或重复")
            try:
                score = int(row["score"] or "")
            except ValueError as err:
                raise ValueError(f"第 {rows.line_num} 行缺少整数分数") from err
            if not 0 <= score <= 100:
                raise ValueError(f"第 {rows.line_num} 行分数超出 0 到 100")
            scores[key] = score
    if not scores:
        raise ValueError("至少需要一条成绩")
    return scores


scores = load_scores(Path(__file__).with_name("scores.csv"))
```

这里的 `__file__` 是运行中的脚本路径。`with_name` 把文件名换成 `scores.csv`，所以即使从上级目录运行脚本，也能找到它旁边的文件。请先保存脚本再运行，交互解释器里一般没有 `__file__`。

用原始 CSV 跑一次，结果应与第一遍相同。然后每次只改一处，运行后恢复原文件再试下一项。

| 改动 | 预期结果 |
|---|---|
| 把小红改为小明 | 第 3 行姓名重复，抛出 `ValueError` |
| 把小明改为几个空格 | 第 2 行姓名为空，抛出 `ValueError` |
| 只留表头 | 提示至少需要一条成绩 |
| 把 92 改为 101 | 提示第 2 行分数超出 0 到 100 |

想继续练习异常处理，可以在调用处分别捕获找不到文件时的 `FileNotFoundError` 和数据不合要求时的 `ValueError`。

> ⚠️ **为什么要主动拒绝这几种数据，而不是"能跑就行"？**
> 假如 CSV 里出现两条 `小明`：`小明,60` 和 `小明,100`，字典会把前一条**直接覆盖**掉。程序照常输出"小明 100 分"，平均分也照常算——**看起来一切正常，其实数据已经错了**。这种 bug 最难查，因为没有任何报错提示你。
> 所以处理外部数据时，**宁可让它当场报错，也不要让它算出一个"看着像对的"答案**。更贴近真实的做法是给每位同学一个**学号**做主键，这样名字重复也没关系。

### 先组合，再看参考实现

你的程序应接收上面的 `scores`，并得到以下输出。排版可略有不同，但数值与顺序必须一致：

```text
==== 班级成绩体检 ====
最高分: 96
最低分: 64
平均分: 83.83
名次: [('小丽', 96), ('小明', 92), ('小芳', 88), ('小刚', 85), ('小红', 78), ('小强', 64)]
小丽 | ████████████████████████████████████████████████ 96
...
小强 | ████████████████████████████████ 64
```

**验收清单：**

- [ ] `summarize(scores)` 返回 `96`、`64` 和约 `83.83`，而不是只打印结果。
- [ ] `rank_scores(scores)` 不修改原字典，并把小丽排第一、小强排最后。
- [ ] `render_text_chart(...)` 按排行榜顺序输出 6 行，每 2 分画一个 `█`，余下 1 分画一个 `▌`。
- [ ] 主程序依次调用三个函数；更换 `scores` 后不需要修改函数内部代码。
- [ ] 第二遍换成 CSV 后，`load_scores` 能拒绝空白姓名、重复姓名、只有表头和越界成绩。
- [ ] 先用终端文本版完成验收；海龟图是可选升级，不阻塞通关。

先尝试把 24.2～24.4 的材料组合进这三个函数。若连续两次仍卡住，再到 24.5 展开完整参考实现。

> 💡 **要点** 为什么用字典而不是两个列表 `names` 和 `points`？因为字典保证"名字和分数永远绑在一起"。用两个列表时，万一插错一个位置，就变成"小明的分数算到小红头上"——这种 bug 极难发现。数据要"成组"，就用能成组的结构。

---

## 24.2 用列表和循环做统计
先用内置函数得到最高分、最低分、平均分，再用循环自己算一次。每读入一条成绩，想想哪些变量需要更新。参赛时按当场规则选用工具。

### 24.2.1 直接用内置函数（日常最快）

```python
highest = max(scores.values())              # 最高分
lowest  = min(scores.values())              # 最低分
average = sum(scores.values()) / len(scores)  # 平均分

print("最高分:", highest)                    # 96
print("最低分:", lowest)                     # 64
print("平均分:", round(average, 2))          # 83.83（保留 2 位小数）
```

- `scores.values()` 取出所有分数（一个"视图"，可当可迭代对象用）；
- `max` / `min` / `sum` / `len` 都是内置函数，[第10章 列表](../data-structures/lists.md) 里见过它们；
- `round(x, 2)` 把数字保留到 2 位小数。注意它是"取最近的值"而不是"逢五进一"（卡正中间时取偶数），再加上浮点数本身有精度误差，所以它是**显示用**的修约，不适合拿来做金额结算。

### 24.2.2 自己用循环写（理解原理）

```python
total = 0
count = 0
highest_loop = -1
for score in scores.values():
    total += score            # 累加
    count += 1
    if score > highest_loop:  # 边走边记录最大值
        highest_loop = score
print("平均分:", total / count)
print("最高分:", highest_loop)
```

先在纸上记三个数。读到一个新分数，人数加一、总分加上它，再和当前最高分比一比。循环版把这三步展开了。用 `sum` 和 `max` 重算一次，就能检查自己的记录。

---

## 24.3 排序：给成绩"排队"
想知道名次？用**排序**。Python 的 `sorted` 返回一个新的已排序列表，不改原数据。我们按分数从高到低排：

```python
# items() 返回可遍历的“键值对视图”；sorted 会据此创建新列表
# key 指定“按分数排”；reverse=True 从高到低
ranked = sorted(scores.items(), key=lambda x: x[1], reverse=True)
print(ranked)
# [('小丽', 96), ('小明', 92), ('小芳', 88), ('小刚', 85), ('小红', 78), ('小强', 64)]
```

- `scores.items()` 返回可遍历的“键值对视图”；交给 `sorted()` 后，才会得到新的列表；
- `key=lambda x: x[1]` 告诉排序："比较时看每对的第 2 个元素（分数）"，`x[0]` 才是名字；
- `reverse=True` 让大的排前面。

> 🧠 **Mental Model: 排序就像排队量身高**。`key` 就是"比什么"——这里我们比的是分数而不是名字。`sorted` 背后用的正是 [第19章 排序算法](../algorithms/sorting.md) 里讲的思路（Python 内部用 Timsort，平均 O(n log n)）。

> ⚡ **小技巧** 想看"进步空间"，把 `reverse=True` 去掉就是"从低到高"，垫底的同学立刻排第一——一眼看出谁最需要帮助。

---

## 24.4 画一张柱状图
先在终端画横条，再用海龟画竖条。两张图都从零开始，按分数从高到低排列。先看第一条和最后一条是否分别对应 96 分和 64 分。

### 24.4.1 文本柱状图

```python
print("成绩柱状图（█ 代表 2 分，▌ 代表 1 分）:")
for name, score in ranked:            # ranked 已是排好序的列表
    bar = "█" * (score // 2) + "▌" * (score % 2)
    print(f"{name} | {bar} {score}")
```

运行效果（节选）：

```
小丽 | ████████████████████████████████████████████████ 96
小明 | ██████████████████████████████████████████████ 92
小强 | ████████████████████████████████ 64
```

小刚得了 85 分。`85 // 2` 得到 42，`85 % 2` 还剩 1，所以画 42 个整块和半块。只画整块的话，84 分与 85 分的柱子看起来就一样长了。

### 24.4.2 海龟柱状图（升级版，需本地环境）

用我们熟悉的 `turtle`，每根柱子画一个**实心矩形**，高度 = `分数 × 2`。

```python
import turtle

def draw_bar(t, x, y, width, height, color, label):
    """在 (x, y) 画一个宽 width、高 height 的实心柱子，并标注。"""
    t.penup()
    t.goto(x, y)
    t.pendown()
    t.fillcolor(color)
    t.begin_fill()
    for _ in range(2):              # 画矩形：宽→高→宽→高
        t.forward(width)
        t.left(90)
        t.forward(height)
        t.left(90)
    t.end_fill()
    # 在柱子下方写名字，上方写分数
    t.penup()
    t.goto(x + width / 2, y - 20)
    t.write(label, align="center")
    t.goto(x + width / 2, y + height + 5)
    t.write(str(height // 2), align="center")   # 还原成真实分数

def turtle_bar_chart(data):
    screen = turtle.Screen()
    screen.setworldcoordinates(-50, -50, 420, 250)   # 自定义坐标系，省去手动换算
    t = turtle.Turtle()
    t.speed(0)
    t.hideturtle()
    x = 20
    for name, score in sorted(data.items(), key=lambda item: item[1], reverse=True):
        draw_bar(t, x, 0, 30, score * 2, "#4A6CF7", name)  # 高度放大 2 倍更明显
        x += 55                                          # 每根柱子向右挪
    turtle.done()

turtle_bar_chart(scores)
```

> 📝 **注意** `setworldcoordinates` 把画布左下角设成 `(-50,-50)`、右上设成 `(420,250)`，于是"柱子高度 = `score*2`（本例最高 192，满分对应 200）"正好落进画面。海龟版需要**本地环境**才能看到弹窗；在线环境跑不出图形时，用 24.4.1 的文本版一样能"看见"数据。

![六位同学按分数降序排列，四人的柱子超过 83.83 分的虚线](../images/proj-bar-chart.svg)

图中多加了一条平均分虚线，方便读数。试着只看这条线的位置，数出高于平均分的四个人。

上图就是文本柱状图的"视觉版"——柱子越长分越高，谁强谁弱一眼看清。

---

## 24.5 完整参考实现（验收后再看）

第一遍只检查内置数据的计算和显示，第二遍再检查 24.1 的文件读取和错误提示。

把下面的程序保存为 `analyze.py`。在 VS Code 打开它所在的文件夹，新建终端。Windows 用 `dir`，macOS 用 `ls`，确认能看到脚本。用第 0 章已验证的命令运行，例如在 Windows 上用 `py -3 analyze.py`，在 macOS 上用下面的命令。

```bash
python3 analyze.py
```

<details>
<summary>📦 第一遍 · 使用内置数据的 analyze.py 完整代码</summary>

```python
"""
班级成绩体检 —— 统计 + 排序 + 柱状图
运行：python analyze.py  （macOS 用 python3 analyze.py）
"""

scores = {
    "小明": 92,
    "小红": 78,
    "小刚": 85,
    "小丽": 96,
    "小强": 64,
    "小芳": 88,
}

def summarize(data):
    """返回最高分、最低分和平均分。"""
    if not data:
        raise ValueError("至少需要一条成绩")
    for name, score in data.items():
        if type(score) is not int or not 0 <= score <= 100:
            raise ValueError(f"{name} 的分数应为 0 到 100 的整数")
    values = data.values()
    return max(values), min(values), sum(values) / len(data)


def rank_scores(data):
    """按分数从高到低生成排行榜。"""
    return sorted(data.items(), key=lambda x: x[1], reverse=True)


def render_text_chart(data):
    """按排行榜顺序打印文本柱状图。"""
    print("\n成绩柱状图（█ 代表 2 分，▌ 代表 1 分）:")
    for name, score in data:
        bar = "█" * (score // 2) + "▌" * (score % 2)
        print(f"{name} | {bar} {score}")


# ---- 统计与排序 ----
highest, lowest, average = summarize(scores)
ranked = rank_scores(scores)

print("==== 班级成绩体检 ====")
print("最高分:", highest)
print("最低分:", lowest)
print("平均分:", round(average, 2))
print("\n名次:", ranked)
render_text_chart(ranked)

# ---- （可选）海龟柱状图：需要本地环境看窗口 ----
def draw_bar(t, x, y, width, height, color, label):
    t.penup()
    t.goto(x, y)
    t.pendown()
    t.fillcolor(color)
    t.begin_fill()
    for _ in range(2):
        t.forward(width)
        t.left(90)
        t.forward(height)
        t.left(90)
    t.end_fill()
    t.penup()
    t.goto(x + width / 2, y - 20)
    t.write(label, align="center")
    t.goto(x + width / 2, y + height + 5)
    t.write(str(height // 2), align="center")

def turtle_bar_chart(data):
    import turtle                 # ← 只在真要画图时才导入，纯文本流程完全不依赖它
    screen = turtle.Screen()
    screen.setworldcoordinates(-50, -50, 420, 250)
    t = turtle.Turtle()
    t.speed(0)
    t.hideturtle()
    x = 20
    for name, score in sorted(data.items(), key=lambda item: item[1], reverse=True):
        draw_bar(t, x, 0, 30, score * 2, "#4A6CF7", name)
        x += 55
    turtle.done()

# 取消下一行注释即可弹出图形窗口（在线环境可能不支持）
# turtle_bar_chart(scores)
```

</details>

> 📝 **为什么这里的 `import turtle` 写在函数里面？** 24.4.2 整节都在画海龟图，导入写在最上面没问题；但 24.5 是**完整程序**，海龟只是可选升级。把 `import turtle` 放进函数里，**不取消最后一行注释就永远不碰它**——即使系统缺少图形库（tkinter），纯文本统计照样跑通。这种"用到才导入"的写法，能防止可选功能拖垮主流程。

🛠️ **项目工坊：** 先跑通上面的文本版，再试着取消最后一行注释、在本地环境看海龟图——对比两种"可视化"的差别。

### 从零运行清单

1. 在 VS Code 新建 `analyze.py`，复制 24.5 的**完整代码**并保存。
2. 新建终端并核对当前目录。Windows 运行 `py -3 analyze.py` 或 `python analyze.py`，macOS 运行 `python3 analyze.py`。选用第 0 章确认过版本的命令。

3. 终端应先显示 `==== 班级成绩体检 ====`, 最高分 `96`、最低分 `64`、平均分 `83.83`，接着显示按分数排好的名次和六行文本柱状图。默认版本只在终端打印结果，**不会生成文件**。
4. 第二遍按 24.1 替换内置字典，再运行同一个脚本。先核对六人成绩没有变化，再试表里的四种错误。
5. 想看海龟图时，删除 `# turtle_bar_chart(scores)` 行首的 `#` 并再次保存、运行。看完关闭窗口，程序才会结束。

| 遇到的问题 | 怎么检查 |
|---|---|
| 找不到 `analyze.py` | 确认终端所在的目录里有保存好的文件。 |
| 缺少 `_tkinter` | 先注释掉海龟图调用，终端仍能显示成绩。图形窗口需要支持 Tk 的本地 Python。 |
| 找不到其他模块 | 核对拼写，查看是否多写了 import。核心程序仅使用标准库。 |
| 没有海龟窗口 | 先检查终端输出，再确认去掉了最后一行函数调用前面的 `#`。 |

---

## 24.6 一次测验能说明什么？

六人成绩的总和为 503，平均分约为 83.83，四人的成绩高于平均分。如果把 64 分误录成 4 分，平均分会降低 10 分。把成绩从低到高排列，中间两个数仍是 85 和 88，所以中位数仍是 86.5。

仅凭这张图，能断定哪一道题比较难吗？要回答这个问题，还得拿到每道题的得分。要看谁进步了，还得有上一次测验的结果。

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 平均分误用整除 | `sum(...) // len(...)` | `//` 会舍去小数部分 | 平均分用 `/`；展示时再用 `round(x, 2)` |
| 2 | `sorted` 改了原字典 | 以为 `ranked = sorted(scores)` 后 `scores` 变了 | `sorted` 返回新列表，不动原数据 | 需要原顺序就用原变量，需要排序用返回值 |
| 3 | `key` 写反 | `key=lambda x: x[0]` 变成"按名字排" | 分数是第 2 个元素 `x[1]` | 记住 `items()` 每对是 `(名字, 分数)`，比分数用 `x[1]` |
| 4 | 柱状图撑爆终端 | 直接用 `score` 当字符数（96 个 █） | 太长不好看 | 用 `score // 2` 或 `score // 4` 压缩宽度 |
| 5 | 海龟图坐标算错 | 柱子飞出画面看不到 | 没设好坐标系 | 用 `setworldcoordinates` 或先 `goto` 到合理位置 |

---

## 本章回顾

### 要点速查

| 概念 | 要点 | 为什么重要 |
|------|------|------------|
| CSV → dict | 从真实文件读取，再把名字与分数成对保存 | 数据来源可替换，处理逻辑不变 |
| 统计三件套 | `max`/`min`/`sum`/`len`；循环版理解原理 | 日常快 + 竞赛会手写 |
| 排序 | `sorted(items(), key=lambda x:x[1], reverse=True)` | 排名、找极值的前置 |
| 文本柱状图 | `"█" * (score//2)` | 零依赖，任何环境可见 |
| 海龟可视化 | 画实心矩形，高度=分数×2 | 直观好看，需本地环境 |

### 常见问题

**Q1: 数据能从文件读吗？比如 Excel / CSV？**
> A: 可以。本章 24.1 已给出标准库 `csv` 的读取版本；先用小字典理解处理逻辑，再切换到 `scores.csv` 验证“数据来源变化，统计函数不变”。Excel 文件属于下一阶段，可先另存为 CSV 再处理。

**Q2: `sorted` 和 `list.sort()` 有什么区别？**
> A: `sorted(任何可迭代)` 返回**新**列表，原数据不动；`scores_list.sort()` 是列表的**方法**，会**原地**改掉原列表、返回 `None`。一般想要"保留原顺序"就用 `sorted`。

**Q3: 海龟图在线环境画不出来怎么办？**
> A: 没关系。文本柱状图（24.4.1）在任何环境都能跑，已经完成了"可视化"的目的。海龟版只是锦上添花，本地环境装好后随时补。

### 延伸阅读

- **[第25章 算法挑战擂台](algorithm-arena.md)** 会正式考"排序/去重/查找"——本章的 `sorted` 和"擂台法求最大"正是热身。
- **[第17章 大 O 与复杂度](../algorithms/big-o.md)** 解释为什么 `max` 是 O(n)、`sorted` 是 O(n log n)，帮你估代码的快慢。
- **[第26章 下一步去哪？](next-steps.md)** 的 AI/数据路线里，这种"清洗→统计→可视化"是 daily 基本功。

---

## 随堂练习

1. **极端分数**　给 `[92, 85, 64, 96, 78, 88]` 排序并求中位数。把最低分改成 4，平均分和中位数哪个变得更多？
2. **拒绝重复编号**　读取表头为 `id,score`、至少有一行数据的 CSV 文件。每行含一个唯一编号和一个 0 到 100 的整数分数。把结果交给 `summarize`。若编号重复，要拒绝这份数据，不能覆盖旧分数。

[核对两道题的解法](../appendices/appendix-e.md#第24章项目二数据小分析)

**快速自测**

<details>
<summary id="加练-24a--平均分-">成绩为 <code>[80, 90, 70]</code>，平均分是多少？用代码思路说明。</summary>

总和 240，人数 3，平均 80。代码可用 `sum(scores) / len(scores)`。

</details>

<details>
<summary id="加练-24b--前三名-">两人分数相同，希望按姓名升序显示。对 <code>scores.items()</code> 应用什么排序键？</summary>

用 `key=lambda pair: (-pair[1], pair[0])`。先按分数的相反数升序排列，分数相同再按姓名升序排列。

</details>

<details>
<summary id="加练-24c--文字柱状图-">分数 8、5、3，怎样用星号画成三行柱状图？</summary>

每个分数打印对应数量的 `*`：`print("*" * score)`。这就是最小可视化。

</details>

## 选做题 {#practice-problems}

每次只改一项统计规则，用同一张成绩单对照修改前后的结果。

### 选做 24.1 · 找出"需要加油"的同学 {#problem-24-1}

在统计之后，打印出所有分数**低于平均分**的同学名字。提示：遍历 `scores.items()`，用 `if score < average` 判断。

<details>
<summary>查看参考解答</summary>

**思路** 先有平均分，再过滤。

```python
print("低于平均分的同学：")
for name, score in scores.items():
    if score < average:
        print(f"  {name}（{score} 分）")
```

**要点**
- `average` 用前面算好的浮点数比较。
- 遍历 `items()` 同时拿到名字和分数。

</details>

### 选做 24.2 · 按名字排序（而不是分数） {#problem-24-2}

把 `ranked` 改成"按名字从小到大"排（英文就是字母顺序；**中文是按字符编码排的，不一定等于拼音顺序**，做完记得留意这一点）。只改 `sorted` 的参数，其余不动。

<details>
<summary>查看参考解答</summary>

**思路** 排序键换成名字（每对第 0 个），并去掉 `reverse`。

```python
by_name = sorted(scores.items(), key=lambda x: x[0])   # 按名字，默认升序
print(by_name)
```

**要点**
- `x[0]` 是名字，`x[1]` 是分数——换键就换排序依据。
- 默认 `reverse=False`（升序），不用写。
- ⚠️ **中文不是拼音排序：** Python 比的是字符的 Unicode 编码。`sorted(['张三', '李四'])` 得到 `['张三', '李四']`，而按拼音应该是"李四、张三"在前——两者不一样。英文名字则是正常的字母顺序（`['apple', 'pear']`）。真要按拼音排中文名，得另外给每个名字配一个拼音字符串当排序键。

</details>

### 选做 24.3 · 统计"及格率" {#problem-24-3}

设定 60 分及格。计算并输出：及格人数、不及格人数、及格率（百分比，保留 1 位小数）。

<details>
<summary>查看参考解答</summary>

**思路** 用计数器统计及格人数，再算比例。

```python
passed = 0
for score in scores.values():
    if score >= 60:
        passed += 1
total = len(scores)
rate = passed / total * 100
print(f"及格 {passed} 人，不及格 {total - passed} 人，及格率 {rate:.1f}%")
```

**要点**
- `{rate:.1f}` 是格式化输出，保留 1 位小数。
- 及格率 = 及格人数 / 总人数 × 100。

</details>

### 选做 24.4 · 给数据"分组"（区间统计） {#problem-24-4}

把分数分成三档：优秀(≥90)、良好(70–89)、待加油(<70)。输出每档有哪些人。提示：用字典 `buckets = {"优秀":[], "良好":[], "待加油":[]}` 收集。

<details>
<summary>查看参考解答</summary>

**思路** 遍历时按区间 append 到对应列表。

```python
buckets = {"优秀": [], "良好": [], "待加油": []}
for name, score in scores.items():
    if score >= 90:
        buckets["优秀"].append(name)
    elif score >= 70:
        buckets["良好"].append(name)
    else:
        buckets["待加油"].append(name)
for grade, names in buckets.items():
    print(f"{grade}: {names}")
```

**要点**
- 用列表 `append` 把人归到对应档。
- `elif` 保证每个分数只进一个桶（区间不重叠）。

</details>

### 选做 24.5 · 换成"运动数据"做分析 {#problem-24-5}

把 `scores` 改成一组"本周每日跑步里程"（比如 `{"周一":3.2, "周二":5.1, ...}`），复用本章的统计+排序+柱状图代码，算出总里程、单日最长/最短、并画里程柱状图。（提示：柱状图宽度可用 `int(mile * 10)` 控制。）

<details>
<summary>查看参考解答</summary>

**思路** 数据换成浮点里程，统计函数几乎不变；柱状图把 `score//2` 换成 `int(mile*10)`。

```python
runs = {"周一": 3.2, "周二": 5.1, "周三": 2.0, "周四": 4.4, "周五": 6.0}
total = sum(runs.values())
best = max(runs.values()); worst = min(runs.values())
ranked = sorted(runs.items(), key=lambda x: x[1], reverse=True)
print(f"总里程 {total:.1f} km，最长 {best}，最短 {worst}")
for day, km in ranked:
    print(f"{day} | {'█' * int(km * 10)} {km}")
```

**要点**
- 同一套逻辑适配不同数据 = 抽象的价值。
- 浮点用 `int(km*10)` 转成整数个字符，避免 `█" * 3.2` 报错。

</details>

---

> 💡 **记住这一句：** 数据本身不会说话，是你用"统计→排序→可视化"这条流水线，替它开了口。
