<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第1章</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">约 30 分钟</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">入门</span>
</div>

# 你好，Python！ {#chapter-1-你好python}

摩天轮有 20 个座位。第 18 张票刚卖出去，售票屏应该显示多少？这一次，你来改程序。

## 1.0 试着改一个数字 {#10-在线环境跑起来等不及走这条}

点**运行**看原来的输出。再点**编辑**，把两处 `17` 改成 `18`，重新运行。两次输出中，哪些字符变了？

想从头再试，点**重置**。如果你打开的是离线文件，看不到运行按钮，可以按[第 0 章](install.md)把两行代码保存到 `sign.py` 中运行。

```python
print("20 - 17")
print(20 - 17)
```

<details>
<summary>核对两次运行的结果</summary>

| | 第一次 | 改完以后 |
| --- | --- | --- |
| 第一行 | `20 - 17` | `20 - 18` |
| 第二行 | `3` | `2` |

第一行照原样显示引号里的文字。第二行先做减法，再显示结果。只想给游客看余票数，保留第二行就够了。

</details>

## 1.1 你的第一行代码：`print()`

在下面的例子中，把引号里的文字换成自己的名字，再点**运行**。

```python
print("欢迎入园")
```

屏幕会显示 `欢迎入园`，两边的引号不会一起显示。输入代码时，用英文半角双引号 `"` 或单引号 `'`，左右要配对。

下面三行中，哪一行会做加法？

```python
print("我叫小明")
print("1 + 1 =", 1 + 1)   # 逗号隔开，2 会先算好再拼接
print("今天天气真好")
```

**输出：**
```
我叫小明
1 + 1 = 2
今天天气真好
```

第二行的逗号把两部分隔开。引号里的 `1 + 1 =` 会原样显示，引号外的 `1 + 1` 会算成 `2`。你能用同样的写法让售票屏显示 `余票 2` 吗？

<details>
<summary>看看一种写法</summary>

```python
print("余票", 20 - 18)
```

</details>

试试 `print("入口", 3, "开放", sep=" / ")`。屏幕上会显示 `入口 / 3 / 开放`。`sep` 指定每两项之间放什么，省略时用一个空格。

**接下来用本地 Python 画图。** 书页不能弹出 `turtle` 窗口。你可以在纸上跟着走，也可以先做[随堂练习](#随堂练习)。

---

## 1.2 海龟画图：画出第一幅画
把海龟想象成一支能转向的笔。前进时它在纸上画线，转弯时只改变朝向。用带 Tk 图形支持的本地 Python 运行程序，把文件存为 `square.py`。如果起名叫 `turtle.py`，就可能挡住 Python 自带的同名模块。

### 海龟与画布 {#-mental-model-海龟与画布}
<div style="text-align:center; margin:20px 0;">
<svg width="420" height="220" viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
  <rect x="20" y="20" width="380" height="180" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
  <circle cx="80" cy="150" r="18" fill="#10b981" stroke="#fff" stroke-width="2"/>
  <circle cx="74" cy="146" r="3" fill="#fff"/>
  <circle cx="86" cy="146" r="3" fill="#fff"/>
  <line x1="98" y1="150" x2="180" y2="150" stroke="#4A6CF7" stroke-width="4"/>
  <text x="139" y="142" text-anchor="middle" font-size="13" fill="#1e293b">前进</text>
  <text x="80" y="195" text-anchor="middle" font-size="12" fill="#64748b">小海龟（听指令）</text>
  <text x="300" y="115" text-anchor="middle" font-size="13" fill="#64748b">你下指令 →</text>
  <text x="300" y="138" text-anchor="middle" font-size="13" fill="#64748b">它画轨迹</text>
</svg>
<p style="color:#888; font-size:0.9em; margin-top:6px;">你只管说"前进 100、右转 90"，画什么由海龟代劳。</p>
</div>

下面这段代码，让海龟画一个**正方形**（四条边、四个直角）：

```python
import turtle              # 导入海龟画图模块

t = turtle.Turtle()        # 创建一支画笔，取名 t
t.forward(100)            # 前进 100 步，画出边①
t.right(90)              # 原地右转 90 度
t.forward(100)            # 边②
t.right(90)              # 右转
t.forward(100)            # 边③
t.right(90)              # 右转
t.forward(100)            # 边④，回到起点
t.right(90)               # 恢复初始朝向
turtle.done()             # 保持画图窗口，直到手动关闭
```

![海龟画正方形：四步走](../images/turtle-square.svg)

从左上角出发，海龟依次向右、向下、向左、向上走。第四次前进后，它已经回到起点，却还朝上。最后一次右转让它重新朝右。试着暂时删掉最后一次右转，看看位置和朝向分别有什么变化。

每条边都用两行指令。学完[第 8 章](../control-flow/for-loops.md)，就可以把这两行放在 `for _ in range(4):` 下，让 Python 重复执行四次。

---

## 1.3 让画"活"起来：再试几个图形
把四次转弯改成三次。要让笔尖绕完一圈后朝向原来的方向，每次应转 `360 ÷ 3 = 120` 度。等边三角形的内角是 60 度，画笔每次转的是外角。

```python
import turtle
t = turtle.Turtle()

# 画一个三角形：前进、右转，重复写三次
# 每条边长 120 步，画完一条边就右转 120 度。
t.forward(120)
t.right(120)
t.forward(120)
t.right(120)
t.forward(120)
t.right(120)
turtle.done()
```

把每条边的长度从 120 改成 60，保持转角不变。先在纸上画出你预计的结果，再运行，看看形状和大小分别有什么变化。

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 用弯引号包住文字 | `print(“你好”)` | 弯引号不能标记字符串的起止，会触发 `SyntaxError` | 用直引号写 `print("你好")` |
| 2 | `print` 少了括号 | `print "你好"` | 现代 Python 必须带 `()` | 写成 `print("你好")` |
| 3 | 海龟画不出图（在线环境） | 代码对但没窗口 | 在线环境弹不了图形窗口 | 先练 `print` 版，本地装好再画 |
| 4 | 漏写 `import turtle` | `turtle.Turtle()` 报红 | 没"请进"工具就用 | 开头加上 `import turtle` |
| 5 | 转角角度算错 | 正方形用 `right(45)` | 转不够，图形不闭合 | 正方形用 `90`、三角形用 `120` |

---

## 本章回顾

### 要点速查

| 概念 | 要点 | 为什么重要 |
|------|------|------------|
| `print()` | 让电脑输出一句话，内容放英文引号 | 第一个"指挥电脑"的动作 |
| 在书中试运行 | 用编辑、运行和重置比较两次输出 | 改数字，观察文字和计算结果的区别 |
| `turtle` 海龟 | `forward` 前进、`right/left` 转弯 | 用画画获得即时成就感 |
| 抽象 | 把"想做"写成"指令"让机器执行 | 编程最底层的心智模型 |
| 循环 | 四次重复同一对命令 | 第 8 章用 `for` 控制次数 |

### 常见问题

**Q1: 一定要先装环境才能学吗？**
> 你可以先在书里运行 `print`，需要图形窗口时再安装带 Tk 的 Python。

**Q2: 字符串里可以写中文吗？**
> A: 可以。`print("你好")` 和 `print('你好')` 都能运行。`print(“你好”)` 的弯引号不能用来包住字符串，但可以放在直引号里面，如 `print('他说“你好”')`。

**Q3: `turtle.done()` 一定要写吗？**
> `turtle.done()` 在程序结束前等待窗口事件。运行脚本时加上它，画完后就有时间查看图形，再自己关闭窗口。

**Q4: 为什么三角形转 120 度？**
> A: 海龟沿边向前，转的是外角。三次转完一整圈，每次要转 `360 ÷ 3 = 120` 度。

### 延伸阅读

- **[第 8 章 循环 `for`](../control-flow/for-loops.md)** 学会让电脑重复执行第 1.3 节里手写了三遍的命令。
- **第一篇 · 变量与数据类型** 教你把 `t.forward(100)` 里的 `100` 存进变量，画图画得更灵活。
- **第六篇 · 综合项目** 会把这些积木拼成完整小作品（包括"算法游乐场"的第一块招牌）。

---

## 随堂练习

1. **分隔符**　给 `print` 分别传入 `"Gate"`、`3` 和 `"Open"`，让它输出 `Gate-3-Open`。哪一个参数决定中间的短横线？
2. **转弯角度**　从朝右开始，画一个边长为 50 步的正六边形。每走完一条边就向同一侧转一次。第 3 次和第 6 次转弯后，笔尖分别朝哪边？可以先在纸上试。

[核对两道题的解法](../appendices/appendix-e.md#第1章你好python)

**快速自测**

<details>
<summary id="加练-1a--让电脑介绍你-"><code>print("我叫", "小明")</code> 在名字前多留了一个空格。怎样只改分隔符就能去掉它？</summary>

写成 `print("我叫", "小明", sep="")`。空字符串让两个参数紧挨着输出。

</details>

<details>
<summary id="加练-1b--海龟三角形-">画等边三角形时每次只转了 60 度。走完三条边后，为什么没有回到起点？</summary>

60 度是内角。沿边走时要从前进方向转过 `180 - 60 = 120` 度，每次只转 60 度会画出半个正六边形。

</details>

<details>
<summary id="加练-1c--引号逃跑案-">下面代码为什么会报错：<code>print(你好，Python！)</code>？请修复。</summary>

没有引号，中文逗号和感叹号会被当成代码的一部分，引发语法错误。把整句文字括起来，写成 `print("你好，Python！")`。

</details>

## 选做题 {#practice-problems}

### 选做 1.1 · 让电脑自我介绍 {#problem-1-1}

用 `print()` 打印三行：你的名字、一句"我在学 Python"、以及 `1 + 1 =` 和计算结果。

**输出示例**
```
小明
我在学 Python
1 + 1 = 2
```

<details>
<summary>查看参考解答</summary>

**思路** 三行独立 `print`，第三行用逗号把文字和算式隔开，Python 会先算出 `1+1` 再拼接。

```python
print("小明")
print("我在学 Python")
print("1 + 1 =", 1 + 1)   # 逗号后接表达式，自动求值
```

**要点**
- 每个 `print(...)` 输出一行。
- 逗号分隔的多个内容会空格拼在一起。

</details>

### 选做 1.2 · 海龟画一个更大的正方形 {#problem-1-2}

修改 1.2 的代码，把边长改成 `150`，画出更大的正方形。

**输入示例** （改 `forward(100)` → `forward(150)`，其余不变）
**输出示例** 一个边长 150 的正方形

<details>
<summary>查看参考解答</summary>

**思路** 只改前进的步数，转角 `right(90)` 不变（正方形永远转直角）。

```python
import turtle
t = turtle.Turtle()
t.forward(150)
t.right(90)
t.forward(150)
t.right(90)
t.forward(150)
t.right(90)
t.forward(150)
t.right(90)
turtle.done()
```

**要点**
- 改变"前进距离"就改变大小，结构不用动。
- 这正是"抽象"的体现：命令不变，参数一改，结果就变。

</details>

### 选做 1.3 · 从转角推断图形 {#problem-1-3}

把 1.3 三角形代码中的每个 `t.right(120)` 改为 `t.right(72)`，再把“前进 + 右转”手动补到五组。它会画出什么正多边形？运行你改好的代码验证猜想。

**输出示例** 一个正五边形

<details>
<summary>查看参考解答</summary>

**思路** 正 `n` 边形每次转角 = `360 / n`。`360 / 5 = 72`，做 5 次“前进、右转”正好绕一圈闭合，所以是正五边形。

**要点**
- 规律：边数 `n` ↔ 转角 `360/n`。
- 第 1 章先把命令写开，确保每一行都认识；第 8 章再用 `for` 缩短重复。

</details>
