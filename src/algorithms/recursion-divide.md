<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第20章</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">约 40 分钟</span>
  <span style="background:#fef2f2; color:#ef4444; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(239,68,68,0.2);">拓展</span>
</div>

# Chapter 20: 递归与分治（汉诺塔 / 归并 / 记忆化）

要把两叠已经排好序的牌合成一叠，每次只比较两张顶牌，把小的拿走就够了。那最初的两叠有序牌从哪里来？

不断把牌分成两半，直到每叠只剩一张。回过头来，每一步都只需合并两叠已经排好的牌。再遇到重复计算的小问题时，试着把算过的结果记下来。

[作用域与递归初步](../functions/scope-recursion.md) · [排序算法](sorting.md)

---

## 🧮 算法小课堂（接第17章首发）

> **分治 = 把难问题砍成能下手的小块。**
>
> 第17章我们学会了用 Big-O 给算法"称重"。这一章开始，我们要**主动设计**更快的算法。分治是第一个大招：一个问题如果**能拆成结构相同的小问题**，就非常适合用递归来做。后面第21、22章的栈/队列、贪心，本质上也都是"把大问题换一种角度拆"的思路。

---

## 20.1 递归回顾：函数自己叫自己
先温习一下。递归函数有两样东西不能少：

1. **基线条件（base case）**：最小、不用再拆就能直接给答案的情况——它是递归的"刹车"。
2. **递归条件（recursive case）**：把问题缩小一点、再调用自己。

```python
def countdown(n):
    if n <= 0:                 # ① 基线条件：到 0 就停
        print("发射！🚀")
        return
    print(n)
    countdown(n - 1)           # ② 递归：把 n 减 1 再叫自己

countdown(3)
```

输出：
```
3
2
1
发射！🚀
```

> 🤔 **Why 一定要基线条件？** 没有它，函数会"自己叫自己"永远不停，直到电脑报错 `RecursionError`（递归太深）。**基线条件就是告诉程序：到这里别再拆了，该往回走了。**

### 🧠 Mental Model: 递归像俄罗斯套娃

<div style="text-align:center; margin:20px 0;">
<svg width="560" height="200" viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
  <defs>
    <marker id="ar20" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#4A6CF7"/></marker>
  </defs>
  <rect x="20" y="40" width="160" height="120" rx="8" fill="#e8ecff" stroke="#4A6CF7" stroke-width="2"/>
  <text x="100" y="108" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">大问题</text>
  <line x1="180" y1="100" x2="248" y2="100" stroke="#4A6CF7" stroke-width="2" marker-end="url(#ar20)"/>
  <rect x="250" y="55" width="130" height="90" rx="8" fill="#e8ecff" stroke="#4A6CF7" stroke-width="2"/>
  <text x="315" y="105" text-anchor="middle" font-size="14" fill="#1e293b">小一点</text>
  <line x1="380" y1="100" x2="428" y2="100" stroke="#4A6CF7" stroke-width="2" marker-end="url(#ar20)"/>
  <rect x="430" y="70" width="110" height="60" rx="8" fill="#dcfce7" stroke="#10b981" stroke-width="2"/>
  <text x="485" y="105" text-anchor="middle" font-size="13" fill="#1e293b">基线</text>
  <text x="280" y="170" text-anchor="middle" font-size="13" fill="#64748b">一路拆到「最小块」才能直接回答</text>
</svg>
</div>

<p style="color:#888; font-size:0.9em; margin-top:6px;">大问题一层层套小问题，最里面那个最小块能直接答，再一层层把答案"包"回去。</p>

---

## 20.2 分治思想：拆 → 解 → 合
分治三步走，记牢这六个字就够：

| 步骤 | 英文 | 在干嘛 |
|------|------|--------|
| **拆** | Divide | 把大问题分成几个结构相同的子问题 |
| **解** | Conquer | 子问题足够小就直接解（基线）；否则继续拆 |
| **合** | Combine | 把子问题的答案合并成原问题的答案 |

> 💡 **要点** 分治的"合"往往是最巧妙的一步。比如排序，拆开容易，难的是**怎么把两个已经排好序的堆，快速并成一个大有序堆**。下一节归并排序就是这个问题的完整答案。

🔍 **计算思维聚焦（分解 Decomposition）：** 分治是"分解"这一计算思维的典型体现——你不是硬刚整个问题，而是把它切成**彼此独立、结构相同**的小块，分而治之。这种思路在算法竞赛里随处可见。

---

## 20.3 归并排序：O(n log n) 的排序王牌
[上一章](sorting.md)的三种排序在最坏情况下都要做平方量级的比较。归并排序把列表不断对半拆开，再逐层合并。每一层处理约 n 个元素，层数约为 log₂ n，总时间复杂度是 **O(n log n)**。以 8 个元素为例，合并要做 3 层。换成 16 个元素时，每层工作量翻倍，还要多合并一层。

### 思路

1. **拆**：把数组从中间切成两半，一直切到每堆只剩 1 个数（1 个数天然有序）。
2. **合**：把两个**已经有序**的堆，用"每次都比队首、取小的"的方式合并成一个大有序堆。

![5、2、4、1 拆成四个单独的数，再两两合并，最后得到 1、2、4、5](../images/merge.svg)

最后一轮左边是 `[2, 5]`，右边是 `[1, 4]`。先比 2 和 1，取 1。再比 2 和 4，取 2。接着比 5 和 4，取 4。右边已经空了，左边剩下的 5 直接接到末尾。每轮只用比两边最前面的数，因为两边已经各自排好序。

### 代码

```python
def merge_sort(arr):
    # 基线条件：长度 <= 1 已经有序，直接返回一个副本
    if len(arr) <= 1:
        return arr[:]
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])    # 递归排左半
    right = merge_sort(arr[mid:])   # 递归排右半
    return merge(left, right)       # 合并两个有序部分

def merge(left, right):
    result = []
    i = j = 0
    # 两个堆都还有数时，谁小取谁
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    # 哪边还有剩的，直接接在后面（剩的那边本来就有序）
    result.extend(left[i:])
    result.extend(right[j:])
    return result

data = [38, 27, 43, 3, 9, 82, 10]
print(merge_sort(data))   # [3, 9, 10, 27, 38, 43, 82]
```

具体追踪 `merge([3, 8], [2, 7])`。`i` 指向左边下一个候选元素，`j` 指向右边下一个候选元素；表中记录的是每步操作完成后的状态：

| 步骤 | 比较或操作 | `i` | `j` | `result` |
|------|------------|-----|-----|----------|
| 初始 | 两边都从下标 0 开始 | 0 | 0 | `[]` |
| 1 | 比较 `3` 和 `2`，取 `2` | 0 | 1 | `[2]` |
| 2 | 比较 `3` 和 `7`，取 `3` | 1 | 1 | `[2, 3]` |
| 3 | 比较 `8` 和 `7`，取 `7` | 1 | 2 | `[2, 3, 7]` |
| 4 | `result.extend(left[i:])` 补入 `[8]` | 1 | 2 | `[2, 3, 7, 8]` |

第 3 步后 `j == len(right)`，循环停止。两次 `extend` 依次接上 `[8]` 和 `[]`，不会改变 `i` 或 `j`。指针最终为 (1, 2)，一共比较 3 次，输出 4 项。若一边原来就是空列表，直接接上另一边，不用比较元素。

> 🐛 **常见错误** 写 `merge` 时漏了最后两行 `result.extend(...)`。一旦某一边先取完，另一边剩下的数就丢了，结果会"缺斤少两"。**两边取完才算合并完。**

### 复杂度（用"数操作次数"直觉）

- **拆的层数**：每次对半切，7 个数切到单片大约要 log₂(7) ≈ 3 层；n 个数约 log₂(n) 层。
- **每层的工作量**：合并两段时，一次比较取走一项，余下部分直接接上。每层合并处理的元素总数至多为 n，切片复制也只需线性工作量。
- **总操作数 ≈ n × log₂(n)** → 记作 **O(n log n)**。

当 n = 1000 时，n² = 1,000,000，n log₂ n 约为 9966，前者约为后者的 100 倍。要知道同一台机器上两个程序相差多少秒，还要实际计时。

> ⚡ **小技巧** `merge_sort` 返回的是**新列表**，原列表始终没被改动。要拿到结果必须接住它：`sorted_data = merge_sort(data)`；只写 `merge_sort(data)` 不赋值的话，`data` 还是乱序的。
>
> 注意基线那行写的是 `return arr[:]`，不是 `return arr`。看起来只差两个字符，后果却不一样：如果直接返回原对象，当输入是 `[]` 或只有 1 个元素时，函数会把**原列表本身**交出去。之后你往"结果"里 `append` 一个数，原数据也跟着变了——这叫**别名共享**，是新手很难察觉的一类 bug。`arr[:]` 先复制一份，把这个例外抹平。

---

## 20.4 汉诺塔：递归的"招牌魔术"
汉诺塔是理解递归最经典的玩具：三根柱子 A、B、C，A 上从下到上叠着 n 个从小到大（底大顶小）的圆盘，要把整摞移到 C，规则是**一次只能搬一个，且大盘不能压小盘**。

### 递归怎么想

要搬 n 个盘到 C，可以想成：
1. 先把**上面 n−1 个**从 A 借道 C 搬到 B（腾出底下的盘）；
2. 把**最大的第 n 个**从 A 直接搬到 C；
3. 再把那 n−1 个从 B 借道 A 搬到 C。

注意第 1、3 步和"搬 n 个"是**同一类问题，只是规模小 1**——完美递归。

```python
def hanoi(n, source, target, helper):
    if n == 1:
        # 基线：只剩 1 个盘，直接搬
        print(f"把圆盘 1 从 {source} 移到 {target}")
        return
    hanoi(n - 1, source, helper, target)   # 上面 n-1 个：A→B（借 C）
    print(f"把圆盘 {n} 从 {source} 移到 {target}")  # 最大的那个：A→C
    hanoi(n - 1, helper, target, source)   # 上面 n-1 个：B→C（借 A）

hanoi(3, "A", "C", "B")
```

输出：
```
把圆盘 1 从 A 移到 C
把圆盘 2 从 A 移到 B
把圆盘 1 从 C 移到 B
把圆盘 3 从 A 移到 C
把圆盘 1 从 B 移到 A
把圆盘 2 从 B 移到 C
把圆盘 1 从 A 移到 C
```

> 汉诺塔最少要移动 2ⁿ−1 次。写递归时，只要说明怎样借助一次较小规模的搬运腾出最大的盘子，再完成剩下的搬运。用循环也可以实现，但要自己记录尚未完成的任务。

> 📝 **注意** 如果你只关心"最少要几步"而不关心具体怎么搬，答案是 `2**n - 1` 步。3 个盘 7 步，4 个盘 15 步，8 个盘就要 255 步——这就是为什么电脑擅长它、人脑会晕。

---

## 20.5 记忆化：别让电脑做重复功
从 F(0) = 0、F(1) = 1 开始，斐波那契数列是 0、1、1、2、3、5、8、13……后面每一项都是前两项的和。先直接把规则写成函数。

```python
def fib_slow(n):
    if n <= 1:
        return n
    return fib_slow(n - 1) + fib_slow(n - 2)

print(fib_slow(10))   # 55
```

算 `fib_slow(3)` 时，会调用 `fib_slow(2)` 和 `fib_slow(1)`。前者又要调用 `fib_slow(1)` 和 `fib_slow(0)`。算上最初那次，一共调用 5 次。

记 C(n) 为总调用次数，C(0) = C(1) = 1。其他情况下，C(n) = 1 + C(n−1) + C(n−2)，其中 1 表示当前这次调用。把 C(n) + 1 看成新数列，它从 2、2 开始，每项是前两项的和，所以 C(n) = 2F(n+1) − 1。C(40) = 331,160,281。调用次数按指数增长，O(2ⁿ) 是一个较宽松的上界。

### 记忆化（Memoization）来救场

**记忆化 = 算过的值存进字典，下次直接取，不重算。** 这就是"用空间换时间"。

```python
def fib(n, memo=None):
    if memo is None:
        memo = {}            # 缓存字典：键是 n，值是 fib(n)
    if n in memo:           # 算过就直接返回，省得重算
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)   # 存好再返回
    return memo[n]

print(fib(50))   # 12586269025，瞬间出结果
```

> 试着传入空字典 `memo = {}`，运行 `fib(3, memo)`。此时 `memo` 是 `{2: 1, 3: 2}`。0 和 1 直接返回，没有写入缓存，因此 `fib(1)` 仍会调用两次。一次求解中，每个 k ≥ 2 的状态只做一次加法，合计 O(n) 次加法。

> ⚠️ **提醒** 记忆化的 `memo` 字典一定要在**最外层**创建并一路传下去（像上面用默认参数 `memo=None` 再初始化）。如果每次递归都新建空字典，缓存就失效了，又变回慢版本。

### 🧠 Mental Model: 记忆化像"抄作业本"

<div style="text-align:center; margin:20px 0;">
<svg width="520" height="150" viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
  <rect x="30" y="30" width="200" height="90" rx="8" fill="#e8ecff" stroke="#4A6CF7" stroke-width="2"/>
  <text x="130" y="62" text-anchor="middle" font-size="14" fill="#1e293b">第一次算 fib(8)</text>
  <text x="130" y="86" text-anchor="middle" font-size="13" fill="#64748b">认真算，写进本子</text>
  <rect x="290" y="30" width="200" height="90" rx="8" fill="#dcfce7" stroke="#10b981" stroke-width="2"/>
  <text x="390" y="62" text-anchor="middle" font-size="14" fill="#1e293b">下次再要 fib(8)</text>
  <text x="390" y="86" text-anchor="middle" font-size="13" fill="#64748b">翻本子，直接抄 ✅</text>
</svg>
</div>

<p style="color:#888; font-size:0.9em; margin-top:6px;">算过一次就记下来，再问同样的问题，不用重算——这就是记忆化的全部秘密。</p>

---

## ⚔️ 挑战擂台

**擂台题 20** 对非负整数 `exp`，用递归实现 `power(base, exp)`。偶数指数时只算一次一半指数的幂，再把结果自乘。奇数指数时先提出一个 `base`。为什么乘法次数只按对数增长？

<details>
<summary>💡 思路提示（点开）</summary>

拆：`power(b, e)`，若 `e == 0` 返回 1（基线）；若 `e` 是偶数，先算一半 `half = power(b, e//2)` 返回 `half * half`；若 `e` 奇数，返回 `b * power(b, e-1)`。这叫"快速幂"，复杂度 O(log exp)。

</details>

---

## 🛠️ 项目工坊：算法游乐场 · 递归套娃装饰 + 身高排序

> 贯穿项目"算法游乐场"([项目三：算法挑战擂台](../projects/algorithm-arena.md)) 继续加算法模块。本章给它加两样：**递归套娃装饰**（用 turtle 画层层嵌套的"礼物盒"）和**归并排序给游客按身高排队**。

**模块 A — 递归套娃装饰（turtle）**：一层套一层画方框，正是递归"拆到最小再往回包"的视觉版。

```python
import turtle

t = turtle.Turtle()
t.speed(0)
t.penup()

def nested_box(size, depth):
    if depth == 0:                 # 基线：最里层画个小点就停
        t.dot(4, "#10b981")
        return
    # ① 从中心走到这一层的"左上角"（每层都从同一个中心出发）
    t.setheading(90)               # 朝上
    t.forward(size / 2)
    t.setheading(180)              # 朝左
    t.forward(size / 2)
    t.setheading(0)                # 朝右，准备画
    t.pendown()
    for _ in range(4):             # 顺时针画一圈方框
        t.forward(size)
        t.right(90)
    t.penup()

    # ② 画完先回到中心，里层才有同一个中心可套
    t.setheading(0)
    t.forward(size / 2)
    t.setheading(-90)              # 朝下
    t.forward(size / 2)

    # ③ 从中心再画小一号的一层
    nested_box(size * 0.7, depth - 1)

nested_box(160, 4)
turtle.done()
```

> ⚠️ **为什么中间要"回到中心"这一步？** 如果把画笔留在上一层的角上直接递归，每层都会从旧角点往同一方向让开，方框就一层层往外漂、而不是层层套住。**递归的每一层都要从同一个起点出发**，这是"套娃"能套得起来的关键。

**模块 B — 归并排序给游客身高排队（纯终端）**：直接复用本章 20.3 节写好的 `merge_sort` 即可。

```python
heights = [172, 155, 168, 180, 161, 159, 175]
sorted_heights = merge_sort(heights)   # 复用本章 20.3 的函数
print("游客按身高从矮到高：", sorted_heights)
```

> 💡 **记住这一句：** 现在游乐场多了 **递归套娃装饰**和**按身高归并排序的游客队列**——分治让"装饰"和"排队"都优雅又飞快。

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 递归忘了基线条件 | `def f(n): return f(n-1)` | 无限调用直到栈溢出 | 先写 `if 基线: return ...` |
| 2 | 归并 `merge` 漏接剩余元素 | 少写 `result.extend(left[i:])` | 某边先取完，数字丢失 | 合并完务必把两边剩的 `extend` 上 |
| 3 | 记忆化 `memo` 每次重建 | 递归里写 `memo = {}` | 缓存失效，又变慢 | 用默认参数 `memo=None` 在外层建 |
| 4 | 汉诺塔柱子角色搞混 | 把 `helper` 和 `target` 写反 | 步骤全错、搬不到目标柱 | 牢记：搬 n-1 时"目标"和"辅助"互换 |
| 5 | 以为 `merge_sort` 改原列表 | 只调不赋值 | 原列表还是乱的 | 写成 `data = merge_sort(data)` |

---

## 本章回顾

### 要点速查

| 概念 | 要点 | 为什么重要 |
|------|------|------------|
| 递归回顾 | 基线条件 + 递归条件，缺一不可 | 所有分治算法的骨架 |
| 分治三步 | 拆（Divide）→ 解（Conquer）→ 合（Combine） | 把难问题砍成能下手的小块 |
| 归并排序 | 拆到单项再合并，O(n log n) | 各层合并的总工作量都至多按 n 线性增长 |
| 汉诺塔 | 搬 n = 先搬 n-1，再搬最大，再搬 n-1 | 递归"归约"思想的招牌例 |
| 记忆化 | 缓存非基例的结果 | 求第 n 项时只需 O(n) 次加法 |

**Q1: 为什么先学冒泡排序，再学归并排序？**
> A: 冒泡只用看相邻的两个数，很容易跟踪每次交换。归并需要同时追踪递归层次和两边的下标。先学会数比较次数，再对照两种算法，就能看出它们的工作量为什么增长得不一样。
**Q1: 归并排序比冒泡快那么多，为什么书里还讲冒泡？**
> A: 冒泡好懂、好写，适合入门建立"排序在干嘛"的直觉；归并是进阶武器。竞赛和真实工程里几乎都用 O(n log n) 级别的算法，冒泡只是台阶。

**Q2: 记忆化一定要用字典吗？**
> A: 不一定，但字典最直观。Python 还提供 `@functools.lru_cache` 装饰器一行就能给函数加缓存——本质和我们手写的 `memo` 一样，只是帮你写好了。

**Q3: 递归会不会很慢、很费内存？**
> A: 每次递归调用都要占用一点"调用栈"内存，太深会 `RecursionError`；而且函数调用本身比循环稍慢。但该用递归的问题（如汉诺塔、树）用循环反而更难写。**选对场景**才是关键。

### 延伸阅读

- **[第21章 基础数据结构](basic-structures.md)** 会讲"栈"——而递归在实现上，正是靠系统用栈记录每一次调用的。理解了递归，再看栈会豁然开朗。
- **[第22章 贪心与模拟](greedy-simulation.md)** 里的"模拟"思路，和本章"把过程拆成一步步"一脉相承。
- **[项目三：算法挑战擂台](../projects/algorithm-arena.md)** 里归并排序和记忆化都会成为你解题的工具箱成员；为 [下一步去哪？](../projects/next-steps.md) 的竞赛路线打底。

---

## 随堂练习

1. **相等时先取谁**　在纸上合并 `[1, 4, 4]` 和 `[2, 4]`。给每个 4 标上来源，相等时先取左边。哪一个 4 会排到最后？
2. **汉诺塔的步数**　已知三层汉诺塔的最少步数，怎样推出四层的最少步数？为什么它的增长速度和归并排序不同？

[核对两道题的解法](../appendices/appendix-e.md#第20章递归与分治)

**快速自测**

<details>
<summary id="加练-20a--递归刹车-">递归函数最不能少的“刹车”是什么？</summary>

基线条件（base case）。没有它，函数会一直调用自己，直到 RecursionError。

</details>

<details>
<summary id="加练-20b--合并两个有序列表-">合并 <code>[1, 4, 7]</code> 与 <code>[2, 3, 8]</code>，一侧用完后还需要比较几次？</summary>

不需要再比较。依次选出 1、2、3、4、7 后左边已用完，直接接上右边剩余的 8。

</details>

<details>
<summary id="加练-20c--记忆化用途-">斐波那契递归为什么适合记忆化？</summary>

因为会重复计算同样的 `fib(k)`。把算过的结果存进字典，下次直接查，能省大量时间。

</details>

## 选做题 {#practice-problems}

### 选做 20.1 · 用归并排序排列成绩 {#problem-20-1}

用本章的 `merge_sort` 给下面这组分数从低到高排序，并比较它和普通冒泡排序在最坏情况下的时间复杂度。

**输入示例**
```python
scores = [88, 62, 95, 71, 54, 90, 77]
```
**输出示例** `[54, 62, 71, 77, 88, 90, 95]`

<details>
<summary>查看参考解答</summary>

**思路** 直接复用 `merge_sort`，它对任意可比较的元素（整数、浮点、甚至字符串）都能排。

```python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr[:]          # 返回副本，避免和输入共享同一个列表
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    result.extend(left[i:]); result.extend(right[j:])
    return result

scores = [88, 62, 95, 71, 54, 90, 77]
print(merge_sort(scores))
```

**要点** 输出 `[54, 62, 71, 77, 88, 90, 95]`。最坏时间复杂度分别为 O(n log n) 和 O(n²)。这七个分数主要用来核对顺序。

</details>

### 选做 20.2 · 用记忆化算第 20 个斐波那契数 {#problem-20-2}

对比"裸递归"和"记忆化"算 `fib(20)` 的速度差异（你可计时，或只说明为什么记忆化快）。

**输入示例** `fib(20)`
**输出示例** `6765`

<details>
<summary>查看参考解答</summary>

**思路** 按 20.5 节的写法把非基例存进同一份字典。分开数进入函数的次数和真正做加法的次数。

```python
def fib(n, memo=None):
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print(fib(20))   # 6765
```

结果是 `6765`。纯递归调用 2 × 10946 − 1 = 21891 次。记忆化版从 2 到 20 共 19 个状态各做一次加法，每次加法引出两次调用。加上最初的一次，共调用 39 次，其中包括直接返回基例和查到缓存的调用。

</details>

### 选做 20.3 · 汉诺塔步数规律 {#problem-20-3}

写出 `hanoi(4, "A", "C", "B")` 的**总步数**，并用公式解释为什么是这个数量。

**输入示例** `hanoi(4, "A", "C", "B")`
**输出示例** `15` 步

<details>
<summary>查看参考解答</summary>

**思路** 汉诺塔搬 n 个盘的最少步数满足 `T(n) = 2*T(n-1) + 1`，解为 `T(n) = 2ⁿ - 1`。

- `T(1) = 1 = 2¹ - 1`
- `T(2) = 3 = 2² - 1`
- `T(3) = 7 = 2³ - 1`
- `T(4) = 15 = 2⁴ - 1`

所以 4 个盘要 **15 步**。规律就是 `2ⁿ - 1`——指数增长，这就是电脑擅长、人脑会晕的原因。

</details>

### 选做 20.4 · 递归实现快速幂 {#problem-20-4}

实现 `power(base, exp)`，用分治法把乘法次数降到 O(log exp)。要求：`exp` 为非负整数；不要用 Python 内置的 `**` 在递归里"作弊"，但允许在基线用。给出思路与可运行代码。

**输入示例** `power(2, 10)`
**输出示例** `1024`

<details>
<summary>查看参考解答</summary>

**思路（分治）：** 计算 `base^exp`：
- 基线：`exp == 0` 返回 `1`。
- `exp` 偶数：先算一半 `half = power(base, exp // 2)`，返回 `half * half`（只乘 1 次）。
- `exp` 奇数：返回 `base * power(base, exp - 1)`。

追踪 `power(2, 10)`，指数依次为 10 → 5 → 4 → 2 → 1 → 0。奇数先减 1 就变成偶数，下一步可以减半。每连续两步至少减半一次，所以对正指数只需 O(log exp) 次乘法。

**参考解：**
```python
def power(base, exp):
    if exp == 0:
        return 1
    if exp % 2 == 0:
        half = power(base, exp // 2)
        return half * half
    else:
        return base * power(base, exp - 1)

print(power(2, 10))   # 1024
print(power(3, 5))    # 243
```

**核对调用链**　计算 `power(2, 10)` 时，指数依次为 10 → 5 → 4 → 2 → 1 → 0。遇到奇数先减 1，下一步就能减半。返回时依次得到 1、2、4、16、32、1024，一共做 5 次乘法。

</details>
