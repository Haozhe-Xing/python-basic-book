# 附录 E：习题参考答案与提示

两种语言的随堂练习共用同一组题目。每章两题，共 60 题。先对照输入和输出，再找出自己的程序从哪一步开始得到了不同的结果。

## 习题索引

下方按章列出随堂练习的解法。想继续练习，可以点表格里的题名，直接回到中文版的 121 道选做题之一。每道选做题下方都能展开解答。

## 第0章　安装开发环境：Python + VS Code（Windows / Mac 分讲） {#第0章安装开发环境python--vs-codewindows--mac-分讲}

[回到第0章的随堂练习](../getting-started/install.md#随堂练习)

1. **验证一次修改**　把下方代码保存并运行一次。再把 `9` 改成 `10`，保存后重跑。只应看到最后一行变成 `10`。
2. **找到运行的文件**　先看编辑器有没有未保存的标记，保存并重新运行。若仍显示 `Gate A`，用 `dir` 或 `ls` 查看终端所在目录里的文件，对照编辑器里的完整路径。给当前文件换个独特的名字再运行，也能排除同名文件干扰。

```python
print("Open")
print(9)
```

| 选做题与解答 | 难度 |
|---|---|
| [0.1 · 查看你的 Python 版本](../getting-started/install.md#problem-0-1) | 基础 |
| [0.2 · 打印一句问候](../getting-started/install.md#problem-0-2) | 基础 |
| [0.3 · 排查命令、解释器与工作区设置](../getting-started/install.md#problem-0-3) | 进阶 |

## 第1章　你好，Python！ {#第1章你好python}

[回到第1章的随堂练习](../getting-started/hello-python.md#随堂练习)

1. **分隔符**　`print("Gate", 3, "Open", sep="-")`。三项之间有两个空隙，`sep` 会在每个空隙放一个 `-`。试试把它换成 `"/"`。
2. **转弯角度**　每次转 `360 ÷ 6 = 60` 度。向右转 3 次后朝左，转 6 次后回到起点并朝右。把 `t.forward(50)`、`t.right(60)` 这两行重复六次即可验证。

| 选做题与解答 | 难度 |
|---|---|
| [1.1 · 让电脑自我介绍](../getting-started/hello-python.md#problem-1-1) | 基础 |
| [1.2 · 海龟画一个更大的正方形](../getting-started/hello-python.md#problem-1-2) | 基础 |
| [1.3 · 从转角推断图形](../getting-started/hello-python.md#problem-1-3) | 进阶 |

## 第2章　变量与数据类型 {#第2章变量与数据类型}

[回到第2章的随堂练习](../foundations/variables.md#随堂练习)

1. **保存计算结果**　第一次算出 180，变量保存的是这次的结果。修改分钟数不会自动更新已经保存的秒数。再算一次才得到 240。
2. **合计票数**　两个字符串相加会拼成 `"123"`。先把 `"12"` 转成整数再加，最后用 f-string 把 15 和单位放到一起。

```python
minutes = 3
old_seconds = minutes * 60
minutes = 4
print(old_seconds, minutes * 60)
adults, children = "12", 3
print(f"{int(adults) + children} tickets")
```

| 选做题与解答 | 难度 |
|---|---|
| [2.1 · 给书包贴标签](../foundations/variables.md#problem-2-1) | 基础 |
| [2.2 · 单位换算小助手](../foundations/variables.md#problem-2-2) | 基础 |
| [2.3 · 修复类型错误](../foundations/variables.md#problem-2-3) | 进阶 |
| [2.4 · 游乐场年龄分段](../foundations/variables.md#problem-2-4) | 挑战 |

## 第3章　字符串与文本处理 {#第3章字符串与文本处理}

[回到第3章的随堂练习](../foundations/strings.md#随堂练习)

1. **截取编号**　`code[4:6]` 和 `code[-2:]` 都得到 `"42"`。单个下标 `code[-2]` 只取出字符 `"4"`。
2. **整理空白**　`split()` 会忽略首尾空白，把中间连续的空白当成一个分隔处。剩下两个词，转成大写后再用短横线连接。

```python
raw = "  blue  sky  "
print("-".join(raw.upper().split()))
```

| 选做题与解答 | 难度 |
|---|---|
| [3.1 · 取首尾字符](../foundations/strings.md#problem-3-1) | 基础 |
| [3.2 · 截出用户名](../foundations/strings.md#problem-3-2) | 基础 |
| [3.3 · 两个关键词各自出现了吗？](../foundations/strings.md#problem-3-3)<br>用 `in` 分别判断两个关键词是否出现 | 进阶 |
| [3.4 · 反转暗号（挑战）](../foundations/strings.md#problem-3-4) | 挑战 |

## 第4章　运算符与表达式 {#第4章运算符与表达式}

[回到第4章的随堂练习](../foundations/operators.md#随堂练习)

1. **拆分时间**　先取整小时，剩余的秒数再分成整分钟和余秒。结果为 1 小时 2 分 5 秒。把它们换回秒数，检查 `3600 + 120 + 5`。
2. **入选条件**　`(a >= 60 and b >= 60) or a + b >= 150` 依次得到 `True`、`True`、`False`。第二组只有总分达标，第三组总分差 1 分。

```python
total = 3725
hours = total // 3600
minutes = total % 3600 // 60
seconds = total % 60
print(hours, minutes, seconds)
assert hours * 3600 + minutes * 60 + seconds == total
```

| 选做题与解答 | 难度 |
|---|---|
| [4.1 · 奇偶判断器](../foundations/operators.md#problem-4-1) | 基础 |
| [4.2 · 成绩区间判断](../foundations/operators.md#problem-4-2) | 基础 |
| [4.3 · 闰年探测器](../foundations/operators.md#problem-4-3) | 进阶 |
| [4.4 · 门禁逻辑（挑战）](../foundations/operators.md#problem-4-4) | 挑战 |

## 第5章　输入与输出 {#第5章输入与输出}

[回到第5章的随堂练习](../foundations/input-output.md#随堂练习)

1. **面积与精度**　先用 `split()` 分成两个字符串，转成 `float` 后相乘。数值 7.5 用 `.2f` 显示成 `7.50`。

```python
width, height = input().split()
print(f"{float(width) * float(height):.2f}")
```

2. **满一小时**　59 分钟是 0 小时 59 分钟。到 60 分钟，整除的结果变成 1，余数变成 0。可用第一行 `Ava`、第二行 `60` 试一遍。

```python
name = input("Name? ").strip()
minutes = int(input("Minutes? "))
print(f"{name} spent {minutes // 60} h {minutes % 60} min")
```

| 选做题与解答 | 难度 |
|---|---|
| [5.1 · 回声机器人](../foundations/input-output.md#problem-5-1) | 基础 |
| [5.2 · 年龄计算器](../foundations/input-output.md#problem-5-2) | 基础 |
| [5.3 · 两数求和器](../foundations/input-output.md#problem-5-3) | 进阶 |
| [5.4 · 多张标准票合计](../foundations/input-output.md#problem-5-4) | 挑战 |

## 第6章　条件判断 if {#第6章条件判断-if}

[回到第6章的随堂练习](../control-flow/conditionals.md#随堂练习)

1. **分数边界**　先排除范围外的分数，再从高到低判断。四个输入应依次得到 `C`、`B`、`A`、`Invalid`。
2. **生日免票**　先判断 `age < 0`。第二个分支用 `elif age < 6 or (age == 10 and birthday):` 判断免票，再用 `elif age < 12:` 判断儿童票，最后处理标准票。11 岁当天过生日仍买儿童票。

```python
score = 75
if not 0 <= score <= 100:
    print("Invalid")
elif score >= 90:
    print("A")
elif score >= 75:
    print("B")
else:
    print("C")
```

| 选做题与解答 | 难度 |
|---|---|
| [6.1 · 判断奇偶数](../control-flow/conditionals.md#problem-6-1) | 基础 |
| [6.2 · 根据年龄计算门票价格](../control-flow/conditionals.md#problem-6-2) | 进阶 |
| [6.3 · 闰年判断](../control-flow/conditionals.md#problem-6-3) | 提高 |
| [6.4 · 石头剪刀布（带比分）](../control-flow/conditionals.md#problem-6-4) | 挑战 |

## 第7章　循环 while {#第7章循环-while}

[回到第7章的随堂练习](../control-flow/while-loops.md#随堂练习)

1. **跳过偶数**　在执行 `continue` 前先减 1。下面从 6 开始，第一次判断的是 5，最后一次判断的是 0。遇到 0 会跳过打印，然后循环结束。

```python
n = 6
while n > 0:
    n -= 1
    if n % 2 == 0:
        continue
    print(n)
```

2. **记录猜测次数**　每读入一个猜测就把次数加 1，再判断是否猜中。第一局先显示 `High`、`Low`，最后显示 `3`。第二局应直接显示 `1`。

```python
attempts = 0
while True:
    guess = int(input("Guess? "))
    attempts += 1
    if guess == 37:
        break
    print("High" if guess > 37 else "Low")
print(attempts)
```

| 选做题与解答 | 难度 |
|---|---|
| [7.1 · 倒数计时](../control-flow/while-loops.md#problem-7-1) | 基础 |
| [7.2 · 求 1 到 n 的乘积（阶乘）](../control-flow/while-loops.md#problem-7-2) | 进阶 |
| [7.3 · 找出第一个大于 1000 的 7 的倍数](../control-flow/while-loops.md#problem-7-3) | 提高 |
| [7.4 · 聪明猜数字（二分策略）](../control-flow/while-loops.md#problem-7-4) | 挑战 |

## 第8章　循环 for 与 range {#第8章循环-for-与-range}

[回到第8章的随堂练习](../control-flow/for-loops.md#随堂练习)

1. **星号三角形**　`range(1, 5)` 依次产生 1、2、3、4。把这一行的星号数当成字符串的重复次数。
2. **方框里的点**　内层循环执行 `4 × 6 = 24` 次。第 1 行和第 4 行都是边框，中间两行各有 4 个点，共 8 个。

```python
for height in range(1, 5):
    print("*" * height)

for row in range(4):
    line = ""
    for column in range(6):
        border = row in (0, 3) or column in (0, 5)
        line += "#" if border else "."
    print(line)
```

| 选做题与解答 | 难度 |
|---|---|
| [8.1 · 打印 1 到 10 的平方](../control-flow/for-loops.md#problem-8-1) | 基础 |
| [8.2 · 倒三角形](../control-flow/for-loops.md#problem-8-2) | 进阶 |
| [8.3 · 打印 1 到 100 里所有 3 的倍数](../control-flow/for-loops.md#problem-8-3) | 提高 |
| [8.4 · 乘法表对角线之和](../control-flow/for-loops.md#problem-8-4) | 挑战 |

## 第9章　调试与调试思维 {#第9章调试与调试思维}

[回到第9章的随堂练习](../control-flow/debugging.md#随堂练习)

1. **循环终点**　`list(range(1, 5))` 得到 `[1, 2, 3, 4]`。想让 5 也出现，要把终点改为 6。
2. **会漏报的测试**　当 `a = 0` 时，`b / 2` 就是平均分。把输入换成 4 和 6，原式算出 7，正确值是 5。这一组能抓住漏写括号的错误。

```python
for a, b, expected in [(0, 6, 3), (4, 6, 5)]:
    assert (a + b) / 2 == expected
```

| 选做题与解答 | 难度 |
|---|---|
| [9.1 · 诊断 SyntaxError](../control-flow/debugging.md#problem-9-1) | 基础 |
| [9.2 · 诊断 TypeError](../control-flow/debugging.md#problem-9-2) | 进阶 |
| [9.3 · 用二分定位找"差一步"](../control-flow/debugging.md#problem-9-3) | 提高 |
| [9.4 · 逐个修复程序中的错误](../control-flow/debugging.md#problem-9-4) | 挑战 |

## 第10章　列表 list {#第10章列表-list}

[回到第10章的随堂练习](../data-structures/lists.md#随堂练习)

1. **追踪列表**　三步分别得到 `[7, 12, 5]`、`[7, 12]`、`[7, 9, 12]`。`pop()` 返回被取走的 5。
2. **保留原始成绩**　遍历原列表，只往新列表里放及格分。连续两个低分都会被跳过，空列表的结果也是空列表。

```python
items = [12, 7, 12, 5]
items.remove(12)
last = items.pop()
items.insert(1, 9)
print(last, items)
for scores in [[42, 35, 60, 91], []]:
    print([score for score in scores if score >= 60])
```

| 选做题与解答 | 难度 |
|---|---|
| [10.1 · 创建并访问你的歌单](../data-structures/lists.md#problem-10-1) | 基础 |
| [10.2 · 记录打卡，算出勤率](../data-structures/lists.md#problem-10-2) | 进阶 |
| [10.3 · 给成绩"加平时分"](../data-structures/lists.md#problem-10-3) | 进阶 |
| [10.4 · 去重后的真实打卡名单](../data-structures/lists.md#problem-10-4) | 挑战 |

## 第11章　元组与集合 {#第11章元组与集合}

[回到第11章的随堂练习](../data-structures/tuples-sets.md#随堂练习)

1. **不同的地点**　集合去重后剩 3 个位置。比较两个坐标时先看第一项，相同再看第二项。排序后为 `(0, 0)`、`(0, 1)`、`(1, 0)`。
2. **找出缺少的词**　统一换成小写后只有 `red`、`blue`、`green` 三个词。从待查集合中减去出现过的词，只剩 `gold`。

```python
stops = set([(0, 0), (1, 0), (0, 0), (0, 1)])
print(len(stops), sorted(stops))
words = set("Red blue red BLUE green".lower().split())
print(len(words), sorted({"red", "gold"} - words))
```

| 选做题与解答 | 难度 |
|---|---|
| [11.1 · 用元组存坐标并求距离](../data-structures/tuples-sets.md#problem-11-1) | 基础 |
| [11.2 · 集合去重统计不重复访客](../data-structures/tuples-sets.md#problem-11-2) | 进阶 |
| [11.3 · 找出两班都选修的同学](../data-structures/tuples-sets.md#problem-11-3) | 进阶 |
| [11.4 · 根据共同好友推荐朋友](../data-structures/tuples-sets.md#problem-11-4) | 挑战 |

## 第12章　字典 dict {#第12章字典-dict}

[回到第12章的随堂练习](../data-structures/dictionaries.md#随堂练习)

1. **字母计数**　应依次输出 `a 3`、`b 1`、`n 2`。先统计，最后只给键排序，就能按指定顺序输出。
2. **区分零和缺失**　A 已登记，只是次数为 0。零和缺省返回的 `None` 都会让 `if` 判断为假。给 `get` 指定默认值，只在键缺失时使用它。

```python
counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
for ch in sorted(counts):
    print(ch, counts[ch])
records = {"A": 0, "B": 4}
for key in ["A", "B", "C"]:
    print(records.get(key, "unregistered"))
```

| 选做题与解答 | 难度 |
|---|---|
| [12.1 · 通讯录：增、查、防崩](../data-structures/dictionaries.md#problem-12-1) | 基础 |
| [12.2 · 成绩查表机](../data-structures/dictionaries.md#problem-12-2) | 进阶 |
| [12.3 · 投票计数](../data-structures/dictionaries.md#problem-12-3) | 进阶 |
| [12.4 · 两科总分排行榜](../data-structures/dictionaries.md#problem-12-4) | 挑战 |

## 第13章　嵌套与结构化数据 {#第13章嵌套与结构化数据}

[回到第13章的随堂练习](../data-structures/nested-data.md#随堂练习)

1. **游玩次数**　更新前是 `2 + 0 = 2`，更新后是 `2 + 1 = 3`。应累加各列表的长度。如果先转成集合，重复游玩的记录就会合并。
2. **按商品分组**　第一次看见一个商品名时，先建空列表。再遇到它时，向原列表追加。最后 `pen` 对应 `[2, 3]`，总数 5，`map` 对应 `[1]`，总数 1。

```python
groups = {}
for product, count in [("pen", 2), ("map", 1), ("pen", 3)]:
    if product not in groups:
        groups[product] = []
    groups[product].append(count)
for product, counts in groups.items():
    print(product, sum(counts))
```

| 选做题与解答 | 难度 |
|---|---|
| [13.1 · 读取嵌套里的字段](../data-structures/nested-data.md#problem-13-1) | 基础 |
| [13.2 · 字典套列表：统计每组人数](../data-structures/nested-data.md#problem-13-2) | 进阶 |
| [13.3 · 分别找出最高分游客和游玩项目最多的游客](../data-structures/nested-data.md#problem-13-3) | 进阶 |
| [13.4 · 把游乐场档案导出成 JSON](../data-structures/nested-data.md#problem-13-4) | 挑战 |

## 第14章　函数入门 {#第14章函数入门}

[回到第14章的随堂练习](../functions/functions-intro.md#随堂练习)

1. **默认参数**　先把小时数乘 60，再加额外的分钟数。省略第二个参数时它就是 0，两次调用应分别返回 120 和 135。
2. **每局积分上限**　平日两局各得 15 分，分别结算后共 30 分。如果先加再限制，结果只有 20 分。把上限写进单局函数，外层只做累加。

```python
def minutes(hours, extra=0):
    return 60 * hours + extra

def award(points, birthday=False):
    return min(points * (2 if birthday else 1), 20)

def day_total(games, birthday=False):
    return sum(award(points, birthday) for points in games)

assert minutes(2) == 120 and minutes(2, 15) == 135
assert day_total([]) == 0
assert day_total([15, 15]) == 30
```

| 选做题与解答 | 难度 |
|---|---|
| [14.1 · 写个求平方的函数](../functions/functions-intro.md#problem-14-1) | 基础 |
| [14.2 · 带默认参数的问候](../functions/functions-intro.md#problem-14-2) | 进阶 |
| [14.3 · 重构：把重复代码变成函数](../functions/functions-intro.md#problem-14-3) | 进阶 |
| [14.4 · 迷你计算器](../functions/functions-intro.md#problem-14-4) | 挑战 |

## 第15章　作用域与递归初步 {#第15章作用域与递归初步}

[回到第15章的随堂练习](../functions/scope-recursion.md#随堂练习)

1. **名单副本**　使用列表加法能得到一个新的外层列表。返回值为 `["Ava", "Bo"]`，原名单里仍然只有 Ava。
2. **递归加括号**　当 `n == 0` 时只返回星号。每次返回给上一层时加一对括号，依次得到 `*`、`(*)`、`((*))`。

```python
def register(names):
    return names + ["Bo"]

def wrap(n):
    if n == 0:
        return "*"
    return "(" + wrap(n - 1) + ")"

roster = ["Ava"]
assert register(roster) == ["Ava", "Bo"]
assert roster == ["Ava"]
assert wrap(2) == "((*))"
```

| 选做题与解答 | 难度 |
|---|---|
| [15.1 · 写递归算 n 的阶乘](../functions/scope-recursion.md#problem-15-1) | 基础 |
| [15.2 · 递归倒计时](../functions/scope-recursion.md#problem-15-2) | 进阶 |
| [15.3 · 局部 vs 全局](../functions/scope-recursion.md#problem-15-3) | 进阶 |
| [15.4 · 递归反转字符串](../functions/scope-recursion.md#problem-15-4) | 挑战 |

## 第16章　模块与标准库 {#第16章模块与标准库}

[回到第16章的随堂练习](../functions/modules.md#随堂练习)

1. **圆的周长**　半径乘 `2 * math.pi`，保留两位小数得到 `31.42`。
2. **重现抽奖结果**　固定随机种子，用 `sample` 从没有重复项的范围中抽取。再检查集合大小是否为 3，以及每个编号是否都在允许的范围内。

```python
import math
import random

print(f"{2 * math.pi * 5:.2f}")
draw = random.Random(7).sample(range(1, 11), 3)
assert len(set(draw)) == 3
assert all(1 <= number <= 10 for number in draw)
print(draw)
```

| 选做题与解答 | 难度 |
|---|---|
| [16.1 · 用 math 算球体积](../functions/modules.md#problem-16-1) | 基础 |
| [16.2 · 用 random 模拟掷骰子](../functions/modules.md#problem-16-2) | 进阶 |
| [16.3 · from 导入与别名](../functions/modules.md#problem-16-3) | 进阶 |
| [16.4 · 把函数拆成双文件模块](../functions/modules.md#problem-16-4)<br>双文件模块：导入时执行顶层代码、`__main__` 入口 | 进阶 |
| [16.5 · 闭园幸运抽奖](../functions/modules.md#problem-16-5) | 挑战 |

## 第16A章　错误与异常处理 {#chapter-16a错误与异常处理}

[回到第16A章的随堂练习](../functions/exceptions.md#16a10-practice-problems)

1. **退出售票机**　在 16A.7 中，把原来的退出条件改成 `if text.strip().lower() in ("q", "quit"):`，保留下面的 `return`。两种指令都能在程序尝试转成整数前退出。
2. **区分两类错误**　`"A"` 在转成整数时失败，`"101"` 能转成整数，但超出范围。分别在这两步说明原因，别忘了 0 和 100 都应通过。

```python
def parse_score(text):
    try:
        score = int(text)
    except ValueError as error:
        raise ValueError("Use a whole number") from error
    if not 0 <= score <= 100:
        raise ValueError("Score outside 0–100")
    return score

assert parse_score("0") == 0 and parse_score("100") == 100
```

| 选做题与解答 | 难度 |
|---|---|
| [16A.1 · 安全计算年龄](../functions/exceptions.md#problem-16a1-安全计算年龄--easy)<br>转换并校验 0 到 120 的年龄，失败时抛出 `ValueError` | 基础 |
| [16A.2 · 安全除法](../functions/exceptions.md#problem-16a2-安全除法--medium)<br>分别处理转换失败和除数为零 | 进阶 |
| [16A.3 · 判断执行顺序](../functions/exceptions.md#problem-16a3-判断执行顺序--medium)<br>判断 `except`、`else`、`finally` 的执行顺序 | 进阶 |
| [16A.4 · 电影票输入器](../functions/exceptions.md#problem-16a4-电影票输入器--challenge)<br>反复读取并校验 1 到 6 的票数 | 挑战 |

## 第16B章　文件、路径与结构化数据 {#chapter-16b文件路径与结构化数据}

[回到第16B章的随堂练习](../functions/files-data.md#16b11-practice-problems)

1. **姓名中的逗号**　第一条和第三条记录中的姓名自带逗号，整个姓名字段要加双引号，例如 `"River, Sam",9`。用 `csv.DictWriter` 写入，读回后把每个 `row["score"]` 转成整数，再用 `assert records == restored` 比较。
2. **文件缺失或损坏**　只捕获 `FileNotFoundError`。用临时文件写入 `bad`，调用下方函数，应得到 `json.JSONDecodeError`，原文件内容还在。合法内容 `[]` 也会解析成空列表，不能凭返回值倒推文件不存在。

```python
from pathlib import Path
import json

def load_scores(filename):
    try:
        text = Path(filename).read_text(encoding="utf-8")
    except FileNotFoundError:
        return []
    return json.loads(text)
```

| 选做题与解答 | 难度 |
|---|---|
| [16B.1 · 每日一句](../functions/files-data.md#problem-16b1-每日一句--easy)<br>用 `Path`、`with` 和 UTF-8 写入并读取中文文本 | 基础 |
| [16B.2 · 安全读取留言](../functions/files-data.md#problem-16b-2)<br>捕获 `FileNotFoundError` 并返回默认文字 | 进阶 |
| [16B.3 · JSON 任务清单](../functions/files-data.md#problem-16b-3)<br>保存并读回 JSON，筛选未完成任务 | 进阶 |
| [16B.4 · CSV 阅读记录](../functions/files-data.md#problem-16b-4)<br>用 `DictWriter`、`DictReader` 读写并汇总页数 | 挑战 |

## 第16C章　类型提示与自动化测试 {#chapter-16c类型提示与自动化测试}

[回到第16C章的随堂练习](../functions/testing-types.md#16c12-practice-problems)

1. **意外的参数类型**　只捕获预期的 `TypeError`。如果函数正常返回，就在 `else` 里让测试失败。下面的售票函数把 1 到 10 张视为有效数量，满 5 张时每张从 30 降到 27。
2. **保护原列表**　用 `[60, 59, 60, 81]` 检查顺序、边界和重复值。先复制输入，再调用函数，最后比较原列表和副本。

```python
def fare(count: int) -> int:
    if type(count) is not int:
        raise TypeError("Expected an integer")
    if not 1 <= count <= 10:
        raise ValueError("Choose from 1 to 10")
    return count * (27 if count >= 5 else 30)

def test_invalid_type():
    try:
        fare("5")
    except TypeError:
        pass
    else:
        raise AssertionError("Accepted text")

def passing(scores: list[int]) -> list[int]:
    return [value for value in scores if value >= 60]

test_invalid_type()
data = [60, 59, 60, 81]
before = data.copy()
assert passing(data) == [60, 60, 81]
assert data == before and passing([]) == []
```

| 选做题与解答 | 难度 |
|---|---|
| [16C.1 · 补全类型提示](../functions/testing-types.md#problem-16c1-补全类型提示--easy)<br>标注列表参数与可能为 `None` 的返回值 | 基础 |
| [16C.2 · 设计三类测试](../functions/testing-types.md#problem-16c-2)<br>设计正常、边界和错误测试输入 | 进阶 |
| [16C.3 · 测试温度转换](../functions/testing-types.md#problem-16c-3)<br>实现温度转换并用测试函数检查三个值 | 进阶 |
| [16C.4 · 测试错误情况](../functions/testing-types.md#problem-16c-4)<br>测试正常百分比和 `ValueError` 错误路径 | 挑战 |

## 第17章　算法与效率入门（Big-O 直觉） {#第17章算法与效率入门big-o-直觉}

[回到第17章的随堂练习](../algorithms/big-o.md#随堂练习)

1. **配对次数**　`100 × 99 ÷ 2 = 4950`，`200 × 199 ÷ 2 = 19900`。第一个因子翻倍，另一个因子从 99 变成 199，比翻倍还多 1。
2. **找最大值的代价**　用首项初始化最大值，逐项比较，时间是 O(n)，额外空间是 O(1)。复制后排序，最坏时间是 O(n log n)，至少还要为副本留出 O(n) 空间。

| 选做题与解答 | 难度 |
|---|---|
| [17.1 · 判断复杂度（口算）](../algorithms/big-o.md#problem-17-1) | 基础 |
| [17.2 · 数出真实操作次数](../algorithms/big-o.md#problem-17-2) | 进阶 |
| [17.3 · 设计更快的"找最大值"](../algorithms/big-o.md#problem-17-3) | 基础 |
| [17.4 · 两个有序列表合并要多少次？](../algorithms/big-o.md#problem-17-4) | 提高 |

## 第18章　搜索算法（线性 / 二分） {#第18章搜索算法线性--二分}

[回到第18章的随堂练习](../algorithms/searching.md#随堂练习)

1. **追踪区间**　依次查看下标 4、1、2、3，对应的值是 17、5、8、12。区间变化是 `[0, 9] → [0, 3] → [2, 3] → [3, 3] → [3, 2]`。最后左端大于右端，查找结束。
2. **构造反例**　在 `[9, 1, 4]` 里找 9。中间的 1 比 9 小，算法向右找，第一步就丢掉了左侧的 9。排好序才能根据中间值排除一整段。

| 选做题与解答 | 难度 |
|---|---|
| [18.1 · 线性查找改造：返回所有下标](../algorithms/searching.md#problem-18-1) | 基础 |
| [18.2 · 用二分查找判断目标是否存在](../algorithms/searching.md#problem-18-2) | 进阶 |
| [18.3 · 比较二分查找和线性查找的次数](../algorithms/searching.md#problem-18-3) | 进阶 |
| [18.4 · 查找有序数组中重复值的最左位置](../algorithms/searching.md#problem-18-4) | 提高 |

## 第19章　排序算法（冒泡 / 选择 / 插入） {#第19章排序算法冒泡--选择--插入}

[回到第19章的随堂练习](../algorithms/sorting.md#随堂练习)

1. **第一轮排序**　冒泡得到 `[1, 3, 2, 4]`，4 已归位。选择排序得到 `[1, 3, 4, 2]`，1 已归位。插入排序也得到 `[1, 3, 4, 2]`，但这一步只能保证前两项彼此有序。
2. **相同数值的次序**　选择排序把 1 和 2A 交换，得到 1、2B、2A。插入排序把两张较大的牌依次右移，结果是 1、2A、2B。同值时不移动，原来的先后顺序得以保留。

| 选做题与解答 | 难度 |
|---|---|
| [19.1 · 跑通三种排序](../algorithms/sorting.md#problem-19-1) | 基础 |
| [19.2 · 给身高排序（游乐场实战）](../algorithms/sorting.md#problem-19-2) | 进阶 |
| [19.3 · 哪种排序比较元素的次数最少？](../algorithms/sorting.md#problem-19-3) | 进阶 |
| [19.4 · 让冒泡排序提前结束](../algorithms/sorting.md#problem-19-4) | 提高 |

## 第20章　递归与分治（进阶选读） {#第20章递归与分治}

[回到第20章的随堂练习](../algorithms/recursion-divide.md#随堂练习)

1. **相等时先取谁**　左边的两个 4 标为 L1、L2，右边的 4 标为 R。出队顺序是 1、2、L1、L2、R。两次比较相等时都先取左边。
2. **汉诺塔的步数**　先用 7 步移走上面三层，移动最大盘用 1 步，再用 7 步搬回三层，共 15 步。汉诺塔每次分出两个规模为 `n - 1` 的问题，归并排序的两个子问题分别约为原规模的一半。

| 选做题与解答 | 难度 |
|---|---|
| [20.1 · 用归并排序排列成绩](../algorithms/recursion-divide.md#problem-20-1) | 基础 |
| [20.2 · 用记忆化算第 20 个斐波那契数](../algorithms/recursion-divide.md#problem-20-2) | 进阶 |
| [20.3 · 汉诺塔步数规律](../algorithms/recursion-divide.md#problem-20-3) | 进阶 |
| [20.4 · 递归实现快速幂](../algorithms/recursion-divide.md#problem-20-4) | 提高 |

## 第21章　基础数据结构（栈 / 队列 / 链表） {#第21章基础数据结构栈--队列--链表}

[回到第21章的随堂练习](../algorithms/basic-structures.md#随堂练习)

1. **匹配三类括号**　用字典把每种右括号对应到它的左括号。左括号入栈，右括号必须能和栈顶配对。结果依次为 `True`、`False`、`False`。第二个字符串读到 `}` 时栈顶是 `[`，第三个字符串一开始栈就为空。
2. **下一位是谁**　队列先取走 A、B，剩下 C、D，下一个是 C。栈先取走 B、C，剩下栈底的 A 和栈顶的 D，下一个是 D。

```python
def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in pairs.values():
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return not stack

for sample in ["{[]}", "{[}]", "}"]:
    print(balanced(sample))
```

| 选做题与解答 | 难度 |
|---|---|
| [21.1 · 用栈判断括号是否配对](../algorithms/basic-structures.md#problem-21-1) | 基础 |
| [21.2 · 用队列模拟食堂打饭](../algorithms/basic-structures.md#problem-21-2) | 进阶 |
| [21.3 · 逐个反转链表中的指针](../algorithms/basic-structures.md#problem-21-3) | 进阶 |
| [21.4 · 用栈实现队列](../algorithms/basic-structures.md#problem-21-4) | 提高 |

## 第22章　贪心与模拟 {#第22章贪心与模拟}

[回到第22章的随堂练习](../algorithms/greedy-simulation.md#随堂练习)

1. **选择演出**　可取 `(0, 8)`、`(1, 3)`、`(3, 5)`。开始最早的那场占到 8 点。先看 3 点结束的那场，恰好能赶上 3 点开始的下一场。
2. **园内人数**　每次更新后依次有 3、2、7、3 人，最后 3 人，最高 7 人。更新前先检查新人数是否小于零。

```python
occupancy = peak = 0
for change in [3, -1, 5, -4]:
    if occupancy + change < 0:
        raise ValueError("More departures than visitors")
    occupancy += change
    peak = max(peak, occupancy)
print(occupancy, peak)
```

| 选做题与解答 | 难度 |
|---|---|
| [22.1 · 贪心找零：换一种金额](../algorithms/greedy-simulation.md#problem-22-1) | 基础 |
| [22.2 · 退格模拟打字](../algorithms/greedy-simulation.md#problem-22-2) | 进阶 |
| [22.3 · 排队接水：换一组数据](../algorithms/greedy-simulation.md#problem-22-3) | 进阶 |
| [22.4 · 预算内买最多糖果（贪心）](../algorithms/greedy-simulation.md#problem-22-4) | 提高 |

## 第23章　项目一：互动文字冒险 {#第23章项目一互动文字冒险}

[回到第23章的随堂练习](../projects/text-adventure.md#随堂练习)

1. **加一座塔**　在游戏开始前设置 `scenes["library"]["choices"]["up"] = "tower"`，再加入 `scenes["tower"] = {"desc": "钟响了。", "choices": {"down": "library"}, "item": None}`。用 `all(dest in scenes for room in scenes.values() for dest in room["choices"].values())` 检查所有目的地。从入口依次走 `north → west → up → down → east` 应回到大厅。
2. **两种结局**　在 `if current == "treasure":` 里把通关提示改为 `print("护身符亮了！" if "amulet" in inventory else "通关！")`。普通结局走 `north → take → down → open`。重新开始，先走 `east → take → west` 拿护身符，再走上述路线。

| 选做题与解答 | 难度 |
|---|---|
| [23.1 · 加一个"暗道"场景](../projects/text-adventure.md#problem-23-1) | 基础 |
| [23.2 · 给游戏加"血量"](../projects/text-adventure.md#problem-23-2) | 进阶 |
| [23.3 · 让胜利条件更讲究](../projects/text-adventure.md#problem-23-3) | 提高 |
| [23.4 · 把古堡画成"可玩地图文件"](../projects/text-adventure.md#problem-23-4) | 挑战 |

## 第24章　项目二：数据小分析 {#第24章项目二数据小分析}

[回到第24章的随堂练习](../projects/data-analysis.md#随堂练习)

1. **极端分数**　排序后为 64、78、85、88、92、96。中间两数的平均值为 86.5。把 64 改成 4 不影响中间两数，平均分却下降了 `60 ÷ 6 = 10` 分，约为 73.83。
2. **拒绝重复编号**　在独立练习文件中保存下面的函数，把它和本章的 `summarize` 放在一起，用 `print(summarize(read_scores("scores.csv")))` 显示最高分、最低分和平均分。先用一个正常文件验证，再复制一行制造重复编号，确认错误指出了这一行。

```python
import csv

def read_scores(filename):
    result = {}
    with open(filename, encoding="utf-8-sig", newline="") as stream:
        rows = csv.DictReader(stream)
        if rows.fieldnames != ["id", "score"]:
            raise ValueError("Expected the header id,score")
        for row in rows:
            key = (row["id"] or "").strip()
            if None in row or not key or key in result:
                raise ValueError(f"Extra field, missing ID or duplicate ID at line {rows.line_num}")
            try:
                score = int(row["score"] or "")
            except ValueError as err:
                raise ValueError(f"Expected an integer score at line {rows.line_num}") from err
            if not 0 <= score <= 100:
                raise ValueError(f"Score outside 0–100 at line {rows.line_num}")
            result[key] = score
    if not result:
        raise ValueError("Expected at least one result")
    return result
```

| 选做题与解答 | 难度 |
|---|---|
| [24.1 · 找出"需要加油"的同学](../projects/data-analysis.md#problem-24-1) | 基础 |
| [24.2 · 按名字排序（而不是分数）](../projects/data-analysis.md#problem-24-2) | 基础 |
| [24.3 · 统计"及格率"](../projects/data-analysis.md#problem-24-3) | 进阶 |
| [24.4 · 给数据"分组"（区间统计）](../projects/data-analysis.md#problem-24-4) | 提高 |
| [24.5 · 换成"运动数据"做分析](../projects/data-analysis.md#problem-24-5) | 挑战 |

## 第25章　项目三：算法挑战擂台 {#第25章项目三算法挑战擂台}

[回到第25章的随堂练习](../projects/algorithm-arena.md#随堂练习)

1. **第一次命中**　第一次命中可能在下标 1，实际应返回 0。记下命中位置，把右端点移到它的左边，继续查找更早的 2。
2. **改变步长**　从第 0 级到第 5 级依次有 1、1、1、2、3、4 种走法。从第 3 级起，最后一步来自前一级或前三级，所以把这两处的走法数相加。

```python
def first_index(values, target):
    lo, hi, found = 0, len(values) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if values[mid] < target:
            lo = mid + 1
        else:
            if values[mid] == target:
                found = mid
            hi = mid - 1
    return found

def jumps(n):
    a, b, c = 1, 1, 1
    for stair in range(3, n + 1):
        a, b, c = b, c, a + c
    return c

assert first_index([2, 2, 2, 7], 2) == 0
assert first_index([], 2) == -1
assert [jumps(n) for n in range(6)] == [1, 1, 1, 2, 3, 4]
```

| 选做题与解答 | 难度 |
|---|---|
| [25.1 · 验证第一次出现的位置](../projects/algorithm-arena.md#problem-25-1) | 进阶 |
| [25.2 · 统计出现次数](../projects/algorithm-arena.md#problem-25-2) | 进阶 |
| [25.3 · 爬楼梯升级：一次可跨 1/2/3 级](../projects/algorithm-arena.md#problem-25-3) | 提高 |
| [25.4 · 自己命题并解出](../projects/algorithm-arena.md#problem-25-4) | 挑战 |

## 第26章　下一步去哪？ {#第26章下一步去哪}

[回到第26章的随堂练习](../projects/next-steps.md#随堂练习)

1. **检验预测**　前五天的总人数仍是 100，预测值是 20。两次绝对误差变为 0 和 10，均值为 5。预测时还看不到后两天的数据，把它们算进预测值会泄露测试数据。
2. **交付项目**　用 `git diff --staged` 检查暂存的改动。以古堡游戏为例，可以这样写。

```text
在终端运行 python adventure.py。
依次输入 north、take、down、open，每条指令占一行。
预期进入藏宝室，看到“通关！”。
关闭游戏后进度不会保存。
```

| 选做题与解答 | 难度 |
|---|---|
| [26.1 · 写下你的路线宣言](../projects/next-steps.md#problem-26-1) | 基础 |
| [26.2 · 用 Git 存起你的第一个项目](../projects/next-steps.md#problem-26-2) | 基础 |
| [26.3 · 把成绩项目改成可复用函数](../projects/next-steps.md#problem-26-3) | 进阶 |
| [26.4 · 为开源项目找一个能复现的小问题](../projects/next-steps.md#problem-26-4) | 提高 |
| [26.5 · 设计下一个作品](../projects/next-steps.md#problem-26-5) | 挑战 |

## 使用方式

选一道没做对的题，换一组输入，先在纸上写出预期结果，再运行程序。比如查找题可以试试空列表、目标缺失或同一个值连续出现三次。
