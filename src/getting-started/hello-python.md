<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第1章</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">约 30 分钟</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">入门</span>
</div>

# Chapter 1: 你好，Python！

在屏幕上写一句 `欢迎入园`，再把它改成你自己的名字。你改的是哪几个字符？哪些符号一直没动？

先用 `print("欢迎入园")` 试一次。引号围住要显示的文字，括号把它交给 `print`。再试着删掉引号，读一读报错中提到的名字。

[第0章](install.md)

---

## 1.0 在线环境跑起来（等不及？走这条）
不想先装东西？完全 OK。打开浏览器就行：

1. 搜 **Replit**（或 Google **Colab**、国内可访问的类似在线 Python 环境）。
2. 新建一个 **Python** 文件 / 笔记本。
3. 直接敲下面 1.1 的 `print` 代码，点"运行"。

> 💡 **要点** 在线环境把"安装 Python + 编辑器"打包成了网页，你只要会打字就能跑。等尝到甜头，再回头看 [第0章](install.md) 装本地环境也不迟。

> 📝 **注意** 下面 1.2 的**海龟画图**在部分在线环境里看不到图形窗口（它要弹窗）。`print` 版在哪都能跑；海龟画不出图时，先练 `print`，本地环境装好后再补画图体验。

---

## 1.1 你的第一行代码：`print()`
`print()` 是让电脑"说一句话"的命令。把想说的话放进**英文引号**里：

```python
print("你好，Python！")   # 运行时，引号里的内容会被原样打印出来
```

**运行后你会看到：**
```
你好，Python！
```

> 🤔 **Why 要引号？** 引号告诉 Python：这一串是"要原样输出的文字"，不是命令。漏了引号，Python 会把 `你好` 当成不认识的指令而报错。

再来几个，感受一下它能输出什么：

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

> 🧠 **计算思维聚焦（抽象 Abstraction）：** 你写的 `print("...")` 是"指令"，屏幕上出现的话是"结果"。**把"想做的事"写成"指令"让机器执行**——这就是编程最核心的一步抽象。哪怕只是打印一句话，你已经在"指挥"电脑了。

---

## 1.2 海龟画图：画出第一幅画
Python 自带一个超好玩的画图工具叫 **`turtle`（海龟）**。想象一只小海龟趴在画布上，你下"前进、转弯"的指令，它就用尾巴画出轨迹。

### 🧠 Mental Model: 海龟与画布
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
import turtle              # 把海龟工具请进来

t = turtle.Turtle()        # 召出一只海龟，取名 t
t.forward(100)            # 前进 100 步，画出边①
t.right(90)              # 原地右转 90 度
t.forward(100)            # 边②
t.right(90)              # 右转
t.forward(100)            # 边③
t.right(90)              # 右转
t.forward(100)            # 边④，回到起点
t.right(90)               # 恢复初始朝向
turtle.done()             # 保持窗口（在线环境可能可省略）
```

![海龟画正方形：四步走](../images/turtle-square.svg)

从左上角出发，海龟依次向右、向下、向左、向上走。第四次前进后，它已经回到起点，却还朝上。最后一次右转让它重新朝右。试着暂时删掉最后一次右转，看看位置和朝向分别有什么变化。

> 💡 **要点** 重复的结构你已经看见了——"前进、右转"说了四次。将来学 **`for` 循环**（第二篇），可以把这两行缩进，放到 `for _ in range(4):` 下面。这就是"先能跑，再学更省事写法"的节奏。

---

## 1.3 让画"活"起来：再试几个图形
同样两只命令（`forward` 前进、`right`/`left` 转弯），换个数字就能画别的。试试：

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

现在只改两个已经见过的参数：边长 `120` 和转角 `120`。想挑战？把三次右转都改成 `72`，并把“前进 + 右转”这对命令手动写五次，看看画出什么（答案：正五边形 pentagon）。第 8 章学习 `for` 后，会把这种重复命令缩短。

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
| 在线环境 | 浏览器即用，零安装 | 不被环境卡住，先跑起来 |
| `turtle` 海龟 | `forward` 前进、`right/left` 转弯 | 用画画获得即时成就感 |
| 抽象 | 把"想做"写成"指令"让机器执行 | 编程最底层的心智模型 |
| 循环 | 四次重复同一对命令 | 第 8 章用 `for` 控制次数 |

### 常见问题

**Q1: 一定要先装环境才能学吗？**
> A: 不用。第 1.0 节的在线环境零安装就能跑 `print` 和大部分内容；海龟画图若在线看不到窗口，本地装好后再补。

**Q2: 字符串里可以写中文吗？**
> A: 可以。`print("你好")` 和 `print('你好')` 都能运行。`print(“你好”)` 的弯引号不能用来包住字符串，但可以放在直引号里面，如 `print('他说“你好”')`。

**Q3: `turtle.done()` 一定要写吗？**
> A: 本地 VS Code 运行时写上能"保持窗口不秒关"；在线环境常可省略。漏了通常也不影响画图，只是窗口可能一闪而过。

**Q4: 为什么三角形转 120 度？**
> A: 海龟沿边向前，转的是外角。三次转完一整圈，每次要转 `360 ÷ 3 = 120` 度。

### 延伸阅读

- **[第 8 章 循环 `for`](../control-flow/for-loops.md)** 学会让电脑重复执行第 1.3 节里手写了三遍的命令。
- **第一篇 · 变量与数据类型** 教你把 `t.forward(100)` 里的 `100` 存进变量，画图画得更灵活。
- **第六篇 · 综合项目** 会把这些积木拼成完整小作品（包括"算法游乐场"的第一块招牌）。

---


## 随堂练习

### 加练 1.A · 让电脑介绍你 🟢

写 3 行 `print()`：输出你的名字、喜欢的项目、今天的学习目标。

<details>
<summary>💡 提示 / 答案要点</summary>

示例：`print("我叫小龙")`、`print("我想做小游戏")`、`print("今天学会 print")`。文字要放在英文引号里。

</details>

---

### 加练 1.B · 海龟三角形 🟢

把正方形改成等边三角形：海龟需要前进几次？每次右转多少度？

<details>
<summary>💡 提示 / 答案要点</summary>

前进 3 次，每次右转 120 度。因为三角形外角是 120°，把“前进、右转”这对命令手动写三遍即可；第 8 章会学到把重复命令缩短的写法。

</details>

---

### 加练 1.C · 引号逃跑案 🟡

下面代码为什么会报错：`print(你好，Python！)`？请修复。

<details>
<summary>💡 提示 / 答案要点</summary>

没有引号，中文逗号和感叹号会被当成代码的一部分，引发语法错误。把整句文字括起来，写成 `print("你好，Python！")`。

</details>

---


---

## Practice Problems

---

**Problem 1.1 — 让电脑自我介绍** 🟢 Easy

用 `print()` 打印三行：你的名字、一句"我在学 Python"、以及 `1 + 1 =` 和计算结果。

**输出示例**
```
小明
我在学 Python
1 + 1 = 2
```

<details>
<summary>💡 展开参考解答</summary>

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

---

**Problem 1.2 — 海龟画一个更大的正方形** 🟢 Easy

修改 1.2 的代码，把边长改成 `150`，画出更大的正方形。

**输入示例** （改 `forward(100)` → `forward(150)`，其余不变）
**输出示例** 一个边长 150 的正方形

<details>
<summary>💡 展开参考解答</summary>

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

---

**Problem 1.3 — 猜图形（挑战思考）** 🟡 Medium

把 1.3 三角形代码中的每个 `t.right(120)` 改为 `t.right(72)`，再把“前进 + 右转”手动补到五组。它会画出什么正多边形？运行你改好的代码验证猜想。

**输出示例** 一个正五边形

<details>
<summary>💡 展开参考解答</summary>

**思路** 正 `n` 边形每次转角 = `360 / n`。`360 / 5 = 72`，做 5 次“前进、右转”正好绕一圈闭合，所以是正五边形。

**要点**
- 规律：边数 `n` ↔ 转角 `360/n`。
- 第 1 章先把命令写开，确保每一行都认识；第 8 章再用 `for` 缩短重复。

</details>
