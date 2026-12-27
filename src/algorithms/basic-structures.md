<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第21章</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">约 40 分钟</span>
  <span style="background:#fef2f2; color:#ef4444; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(239,68,68,0.2);">拓展</span>
</div>

# Chapter 21: 基础数据结构（栈 / 队列 / 链表模拟）

三位游客依次排队，下一位上车的是最早来的人。三次输入依次写进编辑器，点一次撤销，消失的却是最后一次输入。

把这三次操作写成 A、B、C。队列先取出 A，栈先取出 C。再试一种规则，让每张卡写明下一张在哪里，看看把新卡插到中间需要改哪几条记录。

[列表 list](../data-structures/lists.md)

---

## 🧮 算法小课堂（接第17章首发）

> 一摞盘子从最上面取，排队的人从队首离开。先想清楚下一个应该取谁，再决定用 `list` 的末尾还是 `deque` 的两端来操作。最后再看看节点之间怎样用引用连成链表。

---

## 21.1 栈（Stack）：后进先出 LIFO
栈像一摞盘子——你只能从**最上面**放（push）和拿（pop），最下面的反而最后才能拿到。这叫 **LIFO（Last In, First Out，后进先出）**。

Python 的 `list` 天然能当栈用：
- **入栈 push** = `append(x)`（加在末尾，当作"栈顶"）
- **出栈 pop** = `pop()`（拿走末尾那个）
- **看栈顶** = `list[-1]`（不拿走）

```python
stack = []
stack.append("小明")      # push：小明入栈
stack.append("小红")      # push：小红入栈（现在她在顶上）
stack.append("小刚")      # push：小刚入栈（最顶）

print(stack[-1])          # 看栈顶 → 小刚
top = stack.pop()         # 出栈：拿走小刚
print(top)                # 小刚
print(stack)              # ['小明', '小红']
```

输出：
```
小刚
小刚
['小明', '小红']
```

> 💡 **要点** 栈最适合"最后发生的，最先处理"的场景——比如浏览器"后退"按钮、文本编辑器"撤销（Ctrl+Z）"、函数调用（没错，第20章的递归就是靠系统的栈在背后记录每一步的！）。

### 🧠 Mental Model: 栈像一摞盘子

![栈在顶端放入、取出，C 先出。队列从右端加入，从左端取出，甲先出。](../images/alg2-stack-queue.svg)

上图左边就是栈：只能从 TOP 那一端 push/pop，最后放上去的 C 最先被取走。

---

## 21.2 队列（Queue）：先进先出 FIFO
队列像食堂打饭的队——**队首**先走（出队 dequeue），**队尾**新来（入队 enqueue）。这叫 **FIFO（First In, First Out，先进先出）**。

用 `list` 也能模拟，但有个坑：从 `list` **头部** `pop(0)` 要挪动后面所有元素，慢（O(n)）。Python 标准库专门给了 `collections.deque`（双端队列），两端进出都是 O(1)，排队请用它。

```python
from collections import deque

q = deque()
q.append("甲")        # 入队（到队尾）
q.append("乙")
q.append("丙")

print(q[0])           # 看队首 → 甲
first = q.popleft()   # 出队：从队首取走甲
print(first)          # 甲
print(q)              # deque(['乙', '丙'])
```

输出：
```
甲
甲
deque(['乙', '丙'])
```

> ⚠️ **提醒** 别用普通 `list` 的 `pop(0)` 当队列！每出队一次，后面所有元素都要往前挪，n 个人排队总操作数约 O(n²)。人多就卡。`deque.popleft()` 才是正解，O(1)。

> 🤔 **Why 叫 deque？** `deque` = **d**ouble-**e**nded **que**ue（双端队列）：两端都能快速进出。它既能当队列（尾进头出），也能当栈用，是个"全能选手"。

---

## 21.3 链表（Linked List）：一节一节串起来
在 CPython 中，`list` 通常用一块连续空间存放**对象引用**（对象本身不一定连续）；中间插入/删除要挪动后面的引用。链表换了个思路：**每个数据是一节"节点"，节点里除了存数据，还存"下一节在哪"的指针（`next`）**。就像寻宝游戏——每找到一个线索，它告诉你"下一个去哪找"。

我们用一个 `Node` 类来模拟（不深究内存，理解思想即可）：

```python
class Node:
    def __init__(self, data):
        self.data = data     # 这一节点存的数据
        self.next = None     # 指向下一个节点，暂时没有

# 串成  1 → 2 → 3
n1 = Node(1)
n2 = Node(2)
n3 = Node(3)
n1.next = n2        # 节点1 指向 节点2
n2.next = n3        # 节点2 指向 节点3

# 遍历整条链：从头部出发，顺着 next 一路走到 None
cur = n1
while cur is not None:
    print(cur.data)
    cur = cur.next   # 顺着指针走到下一节
```

输出：
```
1
2
3
```

```text
cur
 ↓
 n1                 n2                 n3
[data 1 | next] → [data 2 | next] → [data 3 | next] → None
```

第一次打印 1 后，`cur = cur.next` 让 `cur` 指向 n2。再走两步，它依次指向 n3 和 `None`。变的是 `cur`，三个节点之间的连线没有变。回到 `n1` 仍能读完整条链。
> 💡 **要点** 链表的强项是：**在已经找到插入/删除位置，并拿到所需节点引用的前提下**，改一下 `next` 指针就能用 O(1) 完成操作，不用挪动其他节点。若还要先查找位置，查找本身通常是 O(n)；"找第 k 个"也得从头数过去（不能像 `list[k]` 直接跳到）。**没有万能结构，只有合不合适。**

> 📝 **注意** 真实工程里 Python 常用 `list` 或 `deque` 代替手写链表（它们更快更好用）。但链表是**理解"指针/引用"和后面树、图算法**的基石——竞赛里很多数据结构都建立在它的思想上。

把甲、乙、丙按顺序放进去。要先取出丙，就按栈的规则操作。要先取出甲，就按队列的规则操作。栈和队列规定了进出顺序，链表描述的是节点之间怎样连接。

---

## 21.4 三种结构怎么选（速查表）
| 结构 | 进出规则 | 典型场景 | Python 实现 | 关键操作代价 |
|------|---------|---------|------------|------------|
| **栈 Stack** | 后进先出 LIFO | 撤销、函数调用、括号匹配 | `list` 末尾的 `append` 和 `pop()` | 追加均摊 O(1)，末尾弹出 O(1) |
| **队列 Queue** | 先进先出 FIFO | 排队、任务调度、广度优先搜索 | `deque` 右端 `append`，左端 `popleft` | 两端添加和取出均为 O(1) |
| **链表 Linked List** | 顺着 `next` 走 | 在已知节点后插入 | `Node` 对象 | 已有节点引用时在其后插入 O(1)，从头查找 O(n) |

> ⚡ **小技巧** 写题时先问自己一句："数据该从哪头进、哪头出？"——答案几乎直接告诉你该用栈还是队列。这是竞赛里省时间的肌肉记忆。

---

## ⚔️ 挑战擂台
**擂台题 21（括号匹配）**：给定一串括号如 `"((()))"` 或 `"()()()"`，用**栈**判断它们是"完全配对"还是"没配对好"。规则：遇到 `(` 入栈，遇到 `)` 出栈；最后栈空且过程中不"没东西可弹"才算配对成功。

<details>
<summary>💡 思路提示（点开）</summary>

从左到右扫：遇左括号 `append` 进栈；遇右括号时，若栈空说明"多了一个右括号"→失败，否则 `pop` 一个。扫完若栈空 → 配对成功，否则失败。这正是栈"后进先出"的典型应用。

</details>

---

## 🛠️ 项目工坊：算法游乐场 · 用栈和队列做"游乐场排队"

> 贯穿项目"算法游乐场"([项目三：算法挑战擂台](../projects/algorithm-arena.md)) 继续加算法模块。本章给它加**栈（undo 撤销游客操作）**和**队列（售票口排队的游客）**。

**模块 A — 栈做"撤销上一步"（turtle 画一笔可撤销）**：用栈记录每一步画的动作，按撤销键就 `pop` 掉最后一步。

```python
import turtle

t = turtle.Turtle()
undo_stack = []   # 栈：记录每一步

def draw_step(length):
    t.forward(length)
    undo_stack.append(length)   # 把这一步压栈

def undo():
    if undo_stack:                  # 栈不空才能撤
        last = undo_stack.pop()     # 取出最后一步
        t.undo()                    # turtle 自带的撤销
        print("撤销了长度", last)

draw_step(100); draw_step(60)
undo()           # 撤掉最后画的 60
turtle.done()
```

**模块 B — 队列做"售票口排队"（纯终端）**：新游客从队尾进，窗口叫号从队首出。

```python
from collections import deque

ticket_line = deque(["小明", "小红", "小刚"])
print("现在排队：", list(ticket_line))

ticket_line.append("小美")              # 小美来排队（队尾）
print("小美来了：", list(ticket_line))

served = ticket_line.popleft()          # 窗口叫号（队首）
print("请", served, "入场！剩下：", list(ticket_line))
```

> 💡 **记住这一句：** 现在游乐场多了 **售票队列（先来先玩）和撤销栈（画错一步就退）**——数据"从哪进从哪出"，选对结构就顺了。

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 用 `list.pop(0)` 当队列 | 排队从头部弹出 | 每次挪动后面所有元素，O(n) | 用 `collections.deque` 的 `popleft()` |
| 2 | 栈用错端 | 用 `pop(0)` 当出栈 | 栈必须从同一端进出（末尾） | 入栈 `append`、出栈 `pop()` |
| 3 | 遍历链表后 `cur` 没前进 | `while cur:` 里忘了 `cur = cur.next` | 死循环，永远停在第一节 | 循环体里一定 `cur = cur.next` |
| 4 | 链表忘了把 `next` 接上 | 只建 `Node` 没设 `n1.next = n2` | 链子断成单节，遍历不到 | 建节点后把 `next` 指针串好 |
| 5 | `deque` 忘 `from collections import` | 直接 `deque()` 报红 | 没导入模块 | 文件头加 `from collections import deque` |

---

## 本章回顾

### 要点速查

| 概念 | 要点 | 为什么重要 |
|------|------|------------|
| 栈 Stack | 后进先出，`append`/`pop` | 撤销、函数调用、括号匹配 |
| 队列 Queue | 先进先出，用 `deque.popleft()` | 排队、调度、广度优先搜索 |
| 链表 | `Node` + `next` 指针串起来 | 已找到位置后插入快，理解树/图的基础 |
| 选结构 | 先看"从哪进从哪出" | 选对结构，程序快一半 |

### 常见问题

**Q1: 既然 `list` 能当栈也能当队列，为什么还要学 `deque`？**
> A: 列表末尾追加偶尔要扩容，连续追加多次，平均到每次是 O(1)，这就是“均摊”。列表从头部 `pop(0)` 要移动后面的元素。用 `deque.popleft()` 从左端取出就能省掉这些移动。

**Q2: 链表比 `list` 好在哪儿？值得手写吗？**
> A: 已经找到位置并拿到所需节点引用时，链表能通过改指针快速完成中间插入/删除；若要先查找位置，仍通常需要 O(n)。Python 里 `list`/`deque` 通常更好用。学链表主要为了**理解指针思想**——它为后面树、图、动态数据结构打底，竞赛里常考。

**Q3: 栈和队列能互相替代吗？**
> A: 不能。它们进出顺序相反：栈处理"最近的"，队列处理"最早的"。场景错配会出逻辑 bug（比如用栈排食堂队，先来的反而最后打饭）。

### 延伸阅读

- **[第22章 贪心与模拟](greedy-simulation.md)** 的"模拟题"里，排队、状态维护经常用到队列和栈。
- **[项目三：算法挑战擂台](../projects/algorithm-arena.md)** 中，括号匹配、广度优先搜索等题都直接用到本章结构。
- 链表思想会延伸到树与图（更高阶），为 [下一步去哪？](../projects/next-steps.md) 的算法竞赛进阶铺路。

---

## 随堂练习

1. **匹配三类括号**　用栈写一个 `balanced(text)`，检查圆括号、方括号和花括号能否逐一配对。输入中只有这六种字符。写下 `"{[]}"`、`"{[}]"` 和 `"}"` 的判断结果。
2. **下一位是谁**　先依次放入 A 和 B，再做四个操作。取走一个，加入 C，取走一个，加入 D。用队列和栈各做一遍，分别还剩谁？谁会先被取走？

[核对两道题的解法](../appendices/appendix-e.md#第21章基础数据结构栈--队列--链表)

**快速自测**

<details>
<summary id="加练-21a--撤销栈-">文本编辑器撤销操作更像栈还是队列？为什么？</summary>

像栈。最后做的操作最先撤销，符合 LIFO 后进先出。

</details>

<details>
<summary id="加练-21b--排队叫号-">自习室只按领号先后安排座位。已有两人等候时，新来的人应该排在哪一端？</summary>

在队尾加入，在队首取出。用 `deque` 时可以分别调用 `append` 和 `popleft`。

</details>

<details>
<summary id="加练-21c--deque-选择-">为什么用普通列表 <code>pop(0)</code> 模拟队列不理想？</summary>

因为列表头部弹出后，后面的元素都要前移，单次 O(n)。`deque.popleft()` 从左端弹出，单次 O(1)。

</details>

## 选做题 {#practice-problems}

如果还没学过 `class`，先完成 21.1 和 21.2。后两题可以对照代码画出指针和栈的变化，暂时不需要自己定义类。

### 选做 21.1 · 用栈判断括号是否配对 {#problem-21-1}

用栈实现：输入 `"()()()"`，输出它是否完全配对（True/False）。可参考擂台题思路。

**输入示例** `"()()()"`
**输出示例** `True`

<details>
<summary>查看参考解答</summary>

**思路** 左括号入栈；右括号时若栈空则失败，否则弹一个；最后栈空即成功。

```python
def is_balanced(s):
    stack = []
    for ch in s:
        if ch == "(":
            stack.append(ch)
        elif ch == ")":    # 遇到右括号才处理
            if not stack:   # 没东西可弹 → 多了一个右括号
                return False
            stack.pop()
        # 如果题目允许普通字符，直接忽略它们
    return len(stack) == 0  # 栈空才完全配对

print(is_balanced("()()()"))   # True
print(is_balanced("(()"))      # False
```

**要点** 输出 `True`。栈的"后进先出"恰好匹配括号"后开的先闭合"。

</details>

### 选做 21.2 · 用队列模拟食堂打饭 {#problem-21-2}

有 5 位游客依次到来：`["小明","小红","小刚","小美","小帅"]`。每轮窗口叫号（队首）入场，请模拟并打印每轮"谁入场、还剩谁"。

**输入示例** `names = ["小明","小红","小刚","小美","小帅"]`
**输出示例** 依次打印 `请 小明 入场！... 请 小帅 入场！`

<details>
<summary>查看参考解答</summary>

**思路** 全部入队后，不断 `popleft()` 直到队空，每轮打印队首姓名与剩余名单。

```python
from collections import deque

names = ["小明", "小红", "小刚", "小美", "小帅"]
q = deque(names)

while q:
    served = q.popleft()
    print(f"请 {served} 入场！剩下：{list(q)}")
```

**要点** 严格按 FIFO 出队，`小明`最先、`小帅`最后。这就是队列"先来先服务"的本色。

</details>

### 选做 21.3 · 逐个反转链表中的指针 {#problem-21-3}

> 📝 这题中的 `class Node` 仅供阅读理解：它把节点数据和相关操作放在一起，是“把数据和操作打包”的预览。现在不要求你写出或改写 `class`，只需观察 `next` 如何把节点串起来、反转时如何改变指向。

给定一个单向链表 `1 → 2 → 3`，写代码把它**反转**成 `3 → 2 → 1`，并遍历打印。要求用 `Node` 类，手动改 `next` 指针。

**输入示例** `1 → 2 → 3`
**输出示例** `3 2 1`

<details>
<summary>💡 进阶选读 / 阅读理解：展开参考解答</summary>

先用手指按住节点 2。第一轮要让节点 1 的 `next` 改指 `None`。改完再顺着节点 1 找，还能找到节点 2 吗？

![反转前，三个节点都在右边。每轮把右边的第一个节点接到左边的最前面。](../images/reverse-links.svg)

`prev` 指向左边的链头，`cur` 指向右边的链头。改动 `cur.next` 之前，先用 `nxt` 记下右边的第二个节点。它就是下一轮的 `cur`。最后一轮右边只剩节点 3，记下的 `nxt` 是 `None`，循环就此结束。

```python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

# 建链 1 → 2 → 3
n1, n2, n3 = Node(1), Node(2), Node(3)
n1.next, n2.next = n2, n3
head = n1

# 反转
prev = None
cur = head
while cur is not None:
    nxt = cur.next     # 暂存下一个
    cur.next = prev    # 调头：指向前面
    prev = cur         # prev 右移
    cur = nxt          # cur 右移
head = prev            # 新的头是原来的尾

# 遍历打印
out = []
while head is not None:
    out.append(str(head.data))
    head = head.next
print(" ".join(out))   # 3 2 1
```

盖住图的最后一行。第二轮结束时，`prev` 指向节点 2，`cur` 指向节点 3。最后一次执行 `cur.next = prev`，会把哪两个节点连起来？从节点 3 出发，试着读出整条链。

</details>

### 选做 21.4 · 用栈实现队列 {#problem-21-4}

> 📝 这题中的 `class QueueWithStacks` 仅供阅读理解：它把队列的数据（两个栈）和操作（入队、出队）打包在一起，是“把数据和操作打包”的预览。现在不要求你写出或改写 `class`，重点是读懂两个栈如何配合保持先来先服务的顺序。

不用 `deque`，只用两个**栈**（`list` 的 `append`/`pop`）实现一个"队列"：支持 `enqueue(x)`（入队）和 `dequeue()`（出队，返回队首）。说明思路并给出可运行代码。

**输入示例** 依次 `enqueue(1)`, `enqueue(2)`, `enqueue(3)`, 再 `dequeue()`
**输出示例** `1`（队首先出）

<details>
<summary>💡 进阶选读 / 阅读理解：展开参考解答</summary>

**思路：** 一个栈 `in_stack` 负责接新元素（入队直接 `append`）。出队时，若 `out_stack` 空，就把 `in_stack` 所有元素倒进 `out_stack`——这一"倒"，顺序就反过来了，`out_stack` 的栈顶正好是**最早入队**的那个。之后从 `out_stack` `pop` 即可。

```python
class QueueWithStacks:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def enqueue(self, x):
        self.in_stack.append(x)          # 入队：压进 in 栈

    def dequeue(self):
        if not self.out_stack:           # out 空才倒一次
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        if not self.out_stack:
            raise IndexError("队列为空，无法出队")
        return self.out_stack.pop()      # 出队：从 out 栈顶取（最早来的）

q = QueueWithStacks()
q.enqueue(1); q.enqueue(2); q.enqueue(3)
print(q.dequeue())   # 1
print(q.dequeue())   # 2
```

**要点** 每个元素最多被"倒"一次，均摊下来每次进出仍是 O(1)。这是竞赛里"用简单结构拼出复杂结构"的经典思维训练——也呼应了第20章分治"把问题换角度拆"。

</details>
