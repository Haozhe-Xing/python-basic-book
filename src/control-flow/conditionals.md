<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第6章</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">约 35 分钟</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">入门</span>
</div>

# Chapter 6: 条件判断 if —— 让程序学会"做选择"

儿童票只卖给未满 12 岁的游客。今天恰好过 12 岁生日，应该买哪一张？

把 11 岁、12 岁和 13 岁的答案写在纸上。程序跑完，再查是哪条条件决定了中间那个人的票价。边界上的例子最能帮你看清 `<` 和 `<=` 差在哪儿。

[第2章 变量](../foundations/variables.md) · [第4章 运算符](../foundations/operators.md) · [第5章 输入与输出](../foundations/input-output.md)

---

## 6.0 为什么需要"判断"
想象一个自动售货机：投入硬币后，它要决定"钱够不够？够了就出货，不够就退币"。如果售货机不会判断，它要么永远出货（亏死），要么永远不出（没人用）。**判断，让程序能应对不同情况。**

<div style="text-align:center; margin:20px 0;">
<svg width="600" height="180" viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
  <defs>
    <marker id="c6a" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L8,3 L0,6 Z" fill="#4A6CF7"/></marker>
  </defs>
  <rect x="20" y="60" width="120" height="60" rx="8" fill="#e8ecff" stroke="#4A6CF7" stroke-width="2"/>
  <text x="80" y="96" text-anchor="middle" font-size="14" fill="#1e293b">投币</text>
  <polygon points="220,90 290,55 290,125 220,90" fill="#fef9ec" stroke="#f59e0b" stroke-width="2"/>
  <text x="255" y="94" text-anchor="middle" font-size="12" fill="#1e293b">够?</text>
  <rect x="330" y="30" width="120" height="50" rx="8" fill="#dcfce7" stroke="#10b981" stroke-width="2"/>
  <text x="390" y="60" text-anchor="middle" font-size="13" fill="#16a34a">出货</text>
  <rect x="330" y="130" width="120" height="50" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>
  <text x="390" y="160" text-anchor="middle" font-size="13" fill="#dc2626">退币</text>
  <line x1="140" y1="90" x2="218" y2="90" stroke="#4A6CF7" stroke-width="2" marker-end="url(#c6a)"/>
  <line x1="290" y1="72" x2="328" y2="55" stroke="#10b981" stroke-width="2" marker-end="url(#c6a)"/>
  <line x1="290" y1="108" x2="328" y2="155" stroke="#ef4444" stroke-width="2" marker-end="url(#c6a)"/>
</svg>
<p style="color:#888; font-size:0.9em; margin-top:6px;">一个判断，分出两条路——这就是 if / else 的直觉。</p>
</div>

---

## 🔍 计算思维聚焦：决策树（Decision Tree）

把每个条件画成一个分叉，沿着标有“是”或“否”的箭头继续，就得到一棵**决策树**。到达末端的等级时，判断结束。

![决策树：用 if 给成绩分等级](../images/f2-decision-tree.svg)

> 试着让 83 分沿图走一次。够 90 分吗？沿“否”向下。够 80 分吗？沿“是”到 B，后面的条件就不用检查了。

---

## 6.1 最简单的判断：if 与 else
最基础的句型只有两棵树杈：

```python
age = 18
if age >= 18:
    print("可以入场 🎬")
else:
    print("未成年，请家长陪同 👪")
```

**要点：**
- `if 条件:` 后面必须跟**英文冒号 `:`**，下一行要**缩进**（通常 4 个空格）。
- 条件成立，就执行 `if` 下面缩进的那段；不成立，就跳去执行 `else` 下面那段。
- 缩进告诉 Python："这几行属于这个 if"。**缩进错了，逻辑就乱了。**

> 🤔 **Why 要缩进？** 别的语言用大括号 `{ }` 圈出代码块，Python 偏用**缩进**当大括号。好处是：代码看起来多整齐，层次一眼就懂。代价是：你得老老实实缩进，否则 Python 会"读不懂你的分组"。

来个生活版：

```python
weather = "下雨"
if weather == "下雨":
    print("带伞 ☂️")
else:
    print("戴墨镜 🕶️")
```

> ⚠️ **提醒** `=` 是"赋值"（把右边塞给左边），`==` 才是"判断是否相等"。`if x = 5:` 会直接报错——这是新手最常见的坑。记住口诀：**判断用双等 `==`**。

---

## 6.2 多岔路口：elif 链
生活里常常不止两个选项：成绩分 A/B/C/D、菜单分好几种。这时用 `elif`（else if 的缩写）：

```python
score = 85

if score >= 90:
    print("A 优秀 🌟")
elif score >= 80:
    print("B 良好 👍")
elif score >= 60:
    print("C 及格 ✅")
else:
    print("D 不及格 💪 加油")
```

**执行顺序很关键：** Python 从第一个 `if` 开始，**从上往下**逐个检查。一旦某个条件成立，就执行它下面那段，然后**整条链直接结束**（后面的 `elif` 不再看）。所以 `score = 85` 命中 `>= 80`，打印 "B 良好"，不会再往下判断 `>= 60`。

![条件分支的实际执行路径：score 为 83 时先跳过 90 分判断，再命中 80 分判断](../images/f2-conditional-path.svg)

*图：`score = 83` 先让 `score >= 90` 失败，再命中 `score >= 80`；命中后整条 `if / elif / else` 链停止。*

> 💡 **小技巧** 写 `elif` 链时，**把最严格（最难满足）的条件放最上面**。比如先判断 `>= 90` 再判断 `>= 80`。如果反过来先写 `>= 60`，那么 95 分也会先命中它，永远到不了 A——顺序错了，结果就错了。

> 🐛 **常见错误** 有人写 `if score >= 60: ... elif score >= 80: ...`，发现 90 分却只打印"C 及格"。原因就是顺序颠倒，90 先满足了 `>= 60` 就走了。改法：把大数条件调到前面。

---

## 6.3 案例一：成绩分等级（完整版）
把刚才的碎片拼成完整的"小评分器"：

```python
score = int(input("请输入你的分数："))

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "E"

print("你的等级是：", grade)
```

**运行示例：**
```
请输入你的分数：83
你的等级是： B
```

> 📝 **注意** `input()` 读进来的是**文字**，所以要 `int(...)` 转成数字才能和 90、80 比大小。忘了转，会报 `TypeError`（类型错误），第 9 章我们会专门拆这种报错。

### 回接：让第 5 章门票问答机按年龄选票价

第 5 章先用固定价格完成了“输入 → 计算 → 输出”。现在把年龄读进来，再让 `if / elif / else` 选择价格：

```python
age = int(input("今年几岁啦？ "))

if age < 12:
    price = 15
elif age >= 60:
    price = 20
else:
    price = 30

print(f"你的票价是 {price} 元")
```

![11 满足小于 12，刚满 12 就进入右侧。](../images/birthday-test.svg)

图里只检查第一个条件。输入 12，程序会接着试 `age >= 60`，也不满足，最后走到 `else`，所以票价是 30 元。再试试 59 岁和 60 岁。

---

## 6.4 嵌套判断：判断里面再判断
有时候，一个判断还不够，要在"是"的那条路上**再分一次岔**。这就是**嵌套（nested）if**：

```python
is_member = True
age = 16

if is_member:
    if age >= 18:
        print("会员专线，畅玩全部项目 🎢")
    else:
        print("会员少年，部分项目需家长签字 📝")
else:
    print("非会员，请先办卡 🙋")
```

> 🧠 **Mental Model:** 嵌套 if 就像"先过第一道门，进门后再过第二道门"。外层 if 是"大关卡"，内层 if 是"小关卡"。

> ⚠️ **提醒** 嵌套层数别太多（一般不超过 3 层）。层数比俄罗斯套娃还多时，人脑很容易绕晕，也更容易出 bug。如果发现自己嵌套了四五层，多半该想想：**能不能把条件合并，或者用第 4 章已学过的逻辑运算 `and` / `or` 一次判断？**

---

## 6.5 案例二：石头剪刀布

来点好玩的！写一个小游戏：你出拳，电脑随机出，程序判断谁赢。

```python
import random

options = ["石头", "剪刀", "布"]
player = input("请出（石头/剪刀/布）：").strip()
if player not in options:
    print("无效出拳，本局不计分。")
else:
    computer = random.choice(options)

    print("你出了：", player)
    print("电脑出了：", computer)

    if player == computer:
        print("平局 🤝")
    elif (player == "石头" and computer == "剪刀") or \
         (player == "剪刀" and computer == "布") or \
         (player == "布" and computer == "石头"):
        print("你赢了！🎉")
    else:
        print("你输了，再来一局？😼")
```

**运行示例：**
```
请出（石头/剪刀/布）：布
你出了： 布
电脑出了： 石头
你赢了！🎉
```

> 💡 **要点** 这里用 `and`（并且）和 `or`（或者）把多个小条件拼成了一个大条件。`(A 且 B) 或 (C 且 D)` 这种"组合拳"，正是决策树里"一个分叉要同时满足好几件事"的写法。

> 📝 **注意** 那行结尾的 `\` 是"换行继续符"，告诉 Python"这行没完，下一行还是我"。它让长条件读起来更清爽。刚学可以先不写 `\`，把整条条件放一行。

> 🧮 **算法小课堂（前置彩蛋）：** 你刚才写的"判断胜负"本质是在枚举**所有 winning 的组合**。将来算法篇讲"暴力枚举 / 状态判断"时，你会认出它——很多问题都能先列出"哪些情况算赢"，再逐条检查。第 18 章起系统讲算法时，这就是你的老朋友。

---

## 6.6 三元表达式：一行搞定小选择

如果判断只是为了给一个变量挑两个值里的一个，可以用更短的"一行写法"——**三元表达式**：

```python
age = 20
status = "成年" if age >= 18 else "未成年"
print(status)   # 成年
```

读作：**`真值 if 条件 else 假值`**。意思是：条件成立就取前面那个，不成立就取 `else` 后面那个。

> 🤔 **Why 要三元？** 它适合"二选一赋值"这种超简单的场景，写一行比写四行 `if / else` 更利落。但**别滥用**：判断一复杂（超过两个分支、要执行多句），还是老老实实写完整的 `if / elif / else`，可读性更好。

对比一下：

```python
# 完整写法
if age >= 18:
    status = "成年"
else:
    status = "未成年"

# 三元写法（等价，更短）
status = "成年" if age >= 18 else "未成年"
```

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 判断用单等号 `=` | `if x = 5:` | `=` 是赋值不是判断，语法报错 | 改成 `==` |
| 2 | `if` 后漏冒号 | `if score > 60` | 语法要求必须跟 `:` | 末尾加 `:` |
| 3 | `elif` 顺序颠倒 | 先 `>=60` 再 `>=90` | 大分数先命中宽松条件，到不了高级 | 大数条件放最上面 |
| 4 | 缩进不齐 | if 下两行缩进不一致 | Python 靠缩进分块，错乱就报错或逻辑错 | 统一用 4 空格缩进 |
| 5 | `input` 忘了转数字 | `score = input(...); if score >= 60` | 文字不能和数比较，报 TypeError | 套 `int(input(...))` |
| 6 | 忘记 `else` 也可能不执行 | 多个 `if` 并列而非 `elif` | 每个 `if` 都会独立判断，可能全跑 | 互斥选项用 `elif` 链 |

---

## 本章回顾

### 要点速查

| 概念 | 要点 | 为什么重要 |
|------|------|------------|
| `if / else` | 二选一的分岔 | 程序第一次"会做选择" |
| `elif` 链 | 多选项从上往下判断 | 成绩分等级、菜单等靠它 |
| 顺序原则 | 最严格条件放最上 | 顺序错，结果就错 |
| 嵌套 if | 判断里再判断 | 处理"大关卡套小关卡" |
| `==` vs `=` | 双等判断、单等赋值 | 混用是头号报错源 |
| 三元表达式 | `a if 条件 else b` | 二选一赋值时更短 |

### 常见问题

**Q1: `if` 后面一定要写 `else` 吗？**
> A: 不一定要。如果"不成立时啥也不做"，可以只写 `if` 不写 `else`。只有"两种情况都要处理"时才加 `else`。

**Q2: 一个 `if` 下面能写很多行吗？**
> A: 能。只要它们**缩进一致**，就属于这个 `if` 的代码块，条件成立时会被一起执行。

**Q3: `elif` 和并列写多个 `if` 有什么差别？**
> A: `elif` 是"互斥链"——命中一个就结束，后面的不看了；多个独立 `if` 则**每个都会检查**。想让选项互斥，用 `elif`。

**Q4: 三元表达式能替代所有 `if` 吗？**
> A: 不能，也不该。它只适合"二选一赋值"这种极简场景。分支多、要做多件事时，完整 `if / elif / else` 更清晰。

### 延伸阅读

- **[第7章 循环 while](while-loops.md)** 会教你"反复判断 + 做事"，比如猜数字游戏里不断 `if` 比较大小。
- **[第8章 循环 for 与 range](for-loops.md)** 讲"机械重复"，常和 `if` 搭配：循环里套判断（如"只打印偶数"）。
- **[第9章 调试与调试思维](debugging.md)** 专门拆 `if` 写错时的典型报错（尤其 `==` / `=` 混淆）。
- **算法篇** 的"状态判断 / 枚举"思路，就是这一章石头剪刀布的胜利组合判断的升级版。

---

## 随堂练习

1. **分数边界**　把整数成绩分档。90 到 100 分为 A，75 到 89 分为 B，0 到 74 分为 C，其他整数显示 `Invalid`。测试 74、75、90、101。
2. **生日免票**　负数年龄无效，未满 6 岁免票，满 6 岁但未满 12 岁买儿童票，其他人买标准票。现在只让刚满 10 岁并且当天过生日的孩子也免票。用布尔变量 `birthday` 表示是否过生日，怎样保留其余规则？

[核对两道题的解法](../appendices/appendix-e.md#第6章条件判断-if)

**快速自测**

<details>
<summary id="加练-6a--身高门卫-">变量 <code>height</code> 表示身高。写判断：身高 ≥ 120 可以玩过山车，否则去儿童区。</summary>

`if height >= 120:` 放行；`else:` 输出去儿童区。注意冒号和缩进。

</details>

<details>
<summary id="加练-6b--成绩四档-">先用 <code>if score &gt;= 60</code> 判定及格，再用 <code>elif score &gt;= 90</code> 判定优秀，95 分会落在哪一档？</summary>

第一项成立，后面不会再检查。要把优秀单列出来，应先判断 `score >= 90`。

</details>

<details>
<summary id="加练-6c--多条件入场-">只有年龄 ≥ 10 且有门票 <code>has_ticket=True</code> 时才能入场。写出判断。</summary>

条件是 `age >= 10 and has_ticket`。两个条件都要满足，所以用 `and`。

</details>

## 选做题 {#practice-problems}

给每个条件各找一个刚好满足和一个刚好不满足的值。

### 选做 6.1 · 判断奇偶数 {#problem-6-1}

让用户输入一个整数，如果是偶数打印 `"偶数"`，否则打印 `"奇数"`。

**输入示例** `7`
**输出示例** `奇数`

<details>
<summary>查看参考解答</summary>

**思路** 偶数能被 2 整除（余数为 0），用取余 `%` 判断。

```python
n = int(input("输入一个整数："))
if n % 2 == 0:
    print("偶数")
else:
    print("奇数")
```

**要点**
- `n % 2 == 0` 是"判断是否被 2 整除"的标准写法。
- 别忘了 `int(input(...))` 把输入转成数字。

</details>

### 选做 6.2 · 根据年龄计算门票价格 {#problem-6-2}

某游乐场门票：年龄 < 6 免费，6–17 半价（20 元），18–59 全价（40 元），≥ 60 优惠（25 元）。输入非负整数年龄，输出应付票价。

**输入示例** `15`
**输出示例** `半价 20 元`

<details>
<summary>查看参考解答</summary>

**思路** 四个互斥区间，用 `if / elif / else` 链，注意把范围边界写对。

```python
age = int(input())
if age < 6:
    print("免费")
elif age <= 17:
    print("半价 20 元")
elif age <= 59:
    print("全价 40 元")
else:
    print("优惠 25 元")
```

**要点**
- 区间判断要衔接好：上一个是 `< 6`，下一个用 `<= 17`，不会重叠也不会漏。
- 最严格/最小的范围放在最前面更稳妥。

</details>

### 选做 6.3 · 闰年判断 {#problem-6-3}

年份 `y` 是闰年，当且仅当：(1) 能被 400 整除；或 (2) 能被 4 整除但不能被 100 整除。输入年份，打印 `"闰年"` 或 `"平年"`。

**输入示例** `2000` / `1900` / `2024`
**输出示例** `闰年` / `平年` / `闰年`

<details>
<summary>查看参考解答</summary>

**思路** 把规则翻译成"或"组合。闰年 = 能被400整除，或者（能被4整除 且 不能被100整除）。

```python
y = int(input("输入年份："))
if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):
    print("闰年")
else:
    print("平年")
```

**要点**
- `and` 的优先级比 `or` 高，但加括号更清楚，也避免歧义。
- 注意 `!=`（不等于）的写法。

</details>

### 选做 6.4 · 石头剪刀布（带比分） {#problem-6-4}

把 6.5 的石头剪刀布升级成先赢两场的比赛。平局不加分，非法输入不算一局。提示：这里可以先试用第 7 章的 `while` 循环。

一次可能的对局（含玩家输入）：

```text
第 1 局，请出（石头/剪刀/布）：石头
你出了 石头，电脑出了 布 → 你输
第 2 局，请出（石头/剪刀/布）：布
你出了 布，电脑出了 石头 → 你赢
第 3 局，请出（石头/剪刀/布）：剪刀
你出了 剪刀，电脑出了 布 → 你赢
🏆 你以 2:1 拿下总冠军！
```

<details>
<summary>查看参考解答</summary>

**思路** 用一个 `while` 循环（第 7 章会细讲）不断对局，直到某方赢满 2 场；每局复用 6.5 的胜负判断逻辑。

```python
import random
options = ["石头", "剪刀", "布"]
you_win = 0
cpu_win = 0
round_num = 1

while you_win < 2 and cpu_win < 2:
    player = input(f"第 {round_num} 局，请出（石头/剪刀/布）：").strip()
    if player not in options:
        print("请重新出拳，本局不计分。")
        continue
    computer = random.choice(options)
    print(f"你出了 {player}，电脑出了 {computer}", end=" → ")
    if player == computer:
        print("平局")
    elif (player == "石头" and computer == "剪刀") or \
         (player == "剪刀" and computer == "布") or \
         (player == "布" and computer == "石头"):
        print("你赢")
        you_win += 1
    else:
        print("你输")
        cpu_win += 1
    round_num += 1

if you_win == 2:
    print(f"🏆 你以 {you_win}:{cpu_win} 拿下总冠军！")
else:
    print(f"🏆 电脑以 {cpu_win}:{you_win} 拿下总冠军！")
```

**要点**
- `while ... and ...` 让循环在"双方都没到 2 胜"时继续。
- `continue` 让程序重新询问。因为还没有抽取电脑的出拳、更新比分或增加局号，输入空行不会让你输掉一局。

</details>

---

## 🛠️ 项目工坊：算法游乐场 · 第6章「抽奖转盘」

还记得吗？[第1章](../getting-started/hello-python.md) 我们给游乐场画了招牌，之前的"门票问答机"守在门口。这章我们给它加一个**抽奖转盘**：游客转一下，程序用 `if / elif / else` 决定中什么奖。

下面是一段**自包含**代码（直接复制就能跑，不依赖任何新库）：

```python
import random

# 抽奖转盘：转到 1~100 的数字，依区间发奖
spin = random.randint(1, 100)

if spin <= 5:
    prize = "🥇 一等奖：游乐场年卡"
elif spin <= 20:
    prize = "🥈 二等奖：限量徽章"
elif spin <= 50:
    prize = "🥉 三等奖：冰淇淋券"
else:
    prize = "🎟️ 谢谢参与：小贴纸"

print(f"转盘停在 {spin} → {prize}")
```

**现在游乐场多了「抽奖转盘」**：用一串 `if / elif / else` 把"转到哪个数"映射到"中什么奖"，门槛越低的奖，中奖区间越大。这正是决策树在真实项目里的样子。

> 💡 **小技巧** 想让大奖更稀有？把 `spin <= 5` 改成 `spin <= 2` 就行。改数字不改动结构，这就是"参数化"的小雏形。

---

> 💡 **记住这一句：** `if` 让程序第一次有了"脑子"——**根据情况走不同的路，是世界变聪明的第一步**。

翻到 [第7章 循环 while](while-loops.md)，我们要让程序学会"一件事情反复做"，比如一边累加积分、一边判断有没有达标。
