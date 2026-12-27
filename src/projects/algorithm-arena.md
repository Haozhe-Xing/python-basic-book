<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第25章</span>
  <span style="background:#fef9ec; color:#d97706; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(245,158,11,0.2);">约 45 分钟</span>
  <span style="background:#fef2f2; color:#ef4444; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(239,68,68,0.2);">拓展</span>
</div>

# Chapter 25: 项目三 · 算法挑战擂台（USACO Bronze 风格）

拿到第一道题，先合上解答，写下最小的一组合法输入。你能不用程序就说出输出吗？再试一个有重复值的例子，检查规则有没有说清楚。

三道练习按 USACO Bronze 的题型设计。先说出一个能算对的朴素办法，估计它在最大数据下要做多少次运算。遇到困难就逐级展开提示，再用自己写的例子检查答案。

[第17章 大 O 与复杂度](../algorithms/big-o.md) · [第18章 查找算法](../algorithms/searching.md) · [第19章 排序算法](../algorithms/sorting.md) · [第20章 递归与分治](../algorithms/recursion-divide.md) · [第21章 基础数据结构](../algorithms/basic-structures.md) · [第22章 贪心与模拟](../algorithms/greedy-simulation.md)

---

## 25.1 ⚔️ 擂台规则
- **输入即给定**：题干会给数组/数字，我们直接用变量接住，专注"处理逻辑"。
- **先看输入规模**。假设 n = 100000，检查所有有序对需要 100 亿次判断。实际规模、时间和内存限制要读具体题面。
- **用测试验证**。先用小例子查结果，再看大输入。USACO 根据在时限内正确通过的测试用例计分，部分用例超时仍可能得到部分分数。

> 💡 **要点** 竞赛和平时项目一样——**先有正确版本，再优化**。很多人卡在"一上来就想最优解"，结果写错还调试不动。本题三的解法演进（递归→记忆化→DP）完美演示这条路。

![算法擂台流程：读题 → 想思路 → 写解 → 算复杂度](../images/proj-arena.svg)

上图是做每道题的固定流程：先读懂输入输出并补齐边界测试，再写出可运行解，最后用 [第17章 大 O](../algorithms/big-o.md) 估一下快慢。只有卡住时才展开提示。

---

## 25.2 Problem 1 · 有序数组里找目标（二分查找）

### 挑战

实现 `binary_search(arr, target)`：`arr` 已按升序排列，找到时返回目标下标，否则返回 `-1`。不要调用 `list.index()` 或 `bisect`。

**样例：**

| 输入 | 预期输出 |
|------|----------|
| `([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 23)` | `5` |
| `([2, 5, 8], 6)` | `-1` |

**边界测试：**

- `([], 1) → -1`：空数组不能访问中点。
- `([7], 7) → 0`：只剩一个元素时仍要比较。
- `([1, 3, 5], 1) → 0`、`([1, 3, 5], 5) → 2`：首尾都可能命中。

先独立写代码并跑完四类测试。算法定义与区间写法可回看[第18章 18.3 节](../algorithms/searching.md#183-代码实现while-版二分查找)。

<details>
<summary>一级提示：抓住循环中的“不变量”</summary>

答案如果存在，它始终位于闭区间 `[left, right]`。循环每轮只比较中点，并排除不可能的一半。

</details>

<details>
<summary>二级提示：确定循环条件</summary>

当 `left == right` 时还有一个候选元素，因此循环条件应允许等号。

</details>

<details>
<summary>三级提示：确定区间如何收缩</summary>

中点已经比较过。目标更大时令 `left = mid + 1`；目标更小时令 `right = mid - 1`，否则区间可能不收缩。

</details>

<details>
<summary>完整解答（通过边界测试后再看）</summary>

```python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1     # 当前搜索区间 [left, right]
    while left <= right:
        mid = (left + right) // 2     # 中点（整除）
        if arr[mid] == target:
            return mid                 # 找到了，返回下标
        elif arr[mid] < target:
            left = mid + 1             # 目标在右半边
        else:
            right = mid - 1            # 目标在左半边
    return -1                          # 区间空了还没找到

arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(binary_search(arr, 23))   # 5
print(binary_search(arr, 100))  # -1
print(binary_search(arr, 2))    # 0
```

</details>

### 复杂度验收

- **时间：O(log n)**，每轮排除一半候选区间。
- **空间：O(1)**，只维护边界和中点。

如果写成从头扫描，结果仍可能正确，但复杂度是 O(n)，不算通过本题的算法验收。

---

## 25.3 Problem 2 · 乱序去重后排序

### 挑战

实现 `dedupe_and_sort(nums)`：删除重复整数，返回从小到大排列的**新列表**，不要修改输入列表。

**样例：**

| 输入 | 预期输出 |
|------|----------|
| `[5, 3, 9, 3, 5, 1, 9, 7, 1]` | `[1, 3, 5, 7, 9]` |
| `[4, 4, 4]` | `[4]` |

**边界测试：**

- `[] → []`：空输入仍返回列表。
- `[-1, 2, -1, 0] → [-1, 0, 2]`：负数参与正常排序。
- 调用后原列表保持不变：函数返回结果，不在原列表上删除元素。

<details>
<summary>一级提示：把任务拆成两个动词</summary>

题目只有两步：先“去重”，再“排序”。先为每一步选择最直接的数据结构或内置函数。

</details>

<details>
<summary>二级提示：选择去重结构</summary>

`set` 天生不保存重复值。将所有元素加入集合后，不必自己写嵌套循环比较。

</details>

<details>
<summary>三级提示：补回题目要求的顺序</summary>

集合不保证升序。把集合交给 `sorted()`，就能得到新的有序列表。需要时复习[第 11 章集合](../data-structures/tuples-sets.md)与[第 19 章排序](../algorithms/sorting.md)。

</details>

<details>
<summary>完整解答（通过边界测试后再看）</summary>

```python
def dedupe_and_sort(nums):
    seen = set()            # 集合：自动去重
    for x in nums:
        seen.add(x)
    return sorted(seen)     # sorted 返回排好序的新列表

nums = [5, 3, 9, 3, 5, 1, 9, 7, 1]
print(dedupe_and_sort(nums))        # [1, 3, 5, 7, 9]
print(sorted(set(nums)))            # 一行版，结果相同
```

</details>

### 复杂度验收

设输入有 n 个整数，其中有 k 个不同的值。按常见的整数哈希和比较成本估算，遍历并加入集合预计用 O(n) 时间，排序至多用 O(k log k) 时间，合计预计 **O(n + k log k)**，额外空间 **O(k)**。

如果 1000 个数都是 7，仍要读完 1000 个数，却只需对一个元素排序。若全都不同，才有 k = n。

只写 `list(set(nums))` 可能碰巧得到样例里的升序结果，但集合不保证顺序。再试试 `[-1, 2, -1, 0]`，题目要求返回 `[-1, 0, 2]`。用 `sorted(set(nums))` 就能保证结果按升序排列。

---

## 25.4 Problem 3 · 爬楼梯方法数（递归 + 优化）

### 挑战

每次可以跨 1 级或 2 级台阶，输入 `n` 是**非负整数**。分别实现 `climb_rec(n)`、`climb_memo(n)` 和 `climb_dp(n)`，让三种写法返回相同的方法数；其中 DP 版额外空间必须是 O(1)。

**样例：**

| 输入 | 预期输出 | 一种核对方式 |
|------|----------|--------------|
| `n = 3` | `3` | `1+1+1`、`1+2`、`2+1` |
| `n = 4` | `5` | 在 `n=3` 的方案后跨 1，或在 `n=2` 的方案后跨 2 |

**边界测试：**

- `n = 0 → 1`：站在地面算一种“不移动”的方案。
- `n = 1 → 1`，`n = 2 → 2`：最小规模决定后续递推是否正确。
- `n = 10 → 89`：三种函数应完全一致。
- `n = 40 → 165580141`：只用记忆化或 DP 验证，不要用纯递归硬跑。
- `n = 1000` 时用 `climb_dp(1000)` 验证。递归版即使缓存了结果，第一次求解时也可能超过解释器的递归深度限制。限制取决于运行环境和已经缓存的参数，没有统一的临界值。

递归树、边界条件和记忆化已经在[第20章 20.5 节](../algorithms/recursion-divide.md#205-记忆化别让电脑做重复功)讲过；这里直接把它们用于验收。

<details>
<summary>一级提示：只观察“最后一步”</summary>

到第 `n` 级的最后一步，只可能来自 `n-1` 或 `n-2`。把两类互不重叠的方案数相加。

</details>

<details>
<summary>二级提示：先写递推与边界</summary>

递推式是 `f(n) = f(n - 1) + f(n - 2)`；先确定 `f(0)` 与 `f(1)`，再写递归。

</details>

<details>
<summary>三级提示：删除重复计算</summary>

记忆化缓存每个 `f(k)`。DP 则从 `f(0)`、`f(1)` 向上推；若只保留最近两项，就能把额外空间降为 O(1)。

</details>

<details>
<summary>完整解答（通过小规模测试后再看）</summary>

```python
# ① 纯递归：好懂，但慢
def climb_rec(n):
    if n == 0 or n == 1:
        return 1
    return climb_rec(n - 1) + climb_rec(n - 2)

# ② 记忆化：用 lru_cache 缓存算过的值，避免重复算
from functools import lru_cache
@lru_cache(maxsize=None)
def climb_memo(n):
    if n == 0 or n == 1:
        return 1
    return climb_memo(n - 1) + climb_memo(n - 2)

# ③ 动态规划（DP）：从底向上推，只保留相邻两项
def climb_dp(n):
    if n == 0 or n == 1:
        return 1
    a, b = 1, 1            # 分别代表 dp[0], dp[1]
    for _ in range(2, n + 1):
        a, b = b, a + b    # 滚动更新：新 b = 前两项之和
    return b

for n in [1, 2, 3, 4, 5, 10]:
    print(n, climb_rec(n), climb_memo(n), climb_dp(n))   # 三档结果一致
print("n=40:", climb_dp(40))   # 165580141，瞬间出
```

</details>

### 复杂度验收

| 版本 | 时间 | 空间 | 能扛多大的 n |
|------|------|------|--------------|
| 纯递归 | 指数增长，O(2ⁿ) 是宽松上界 | O(n) 调用栈 | n=40 时有 331,160,281 次调用 |
| 记忆化 | O(n) | O(n) | 缓存解决重复计算，调用栈仍会随 n 增长 |
| DP 滚动变量 | O(n) | O(1) | 只需保留相邻两项，不依赖递归深度 |

这里按“加法次数”和“保留多少个整数”来计数。Python 的整数可以随数值增大而占用更多位，所以当 n 非常大时，每次加法的成本和单个整数所需的内存也会增加。

三种解法的返回值必须一致；性能不同不等于答案可以不同。

---

## 25.5 总结：Bronze 到底考什么
把三题放一起看，Bronze 的套路很清楚：

1. **利用数据的"序"或"结构"**（题一的有序 → 二分；题二的集合去重）。
2. **把大问题拆成相同的子问题**（题三的递归 / DP）。
3. **永远关心复杂度**：能跑对只是及格，O(n²) 常在大数据下超时，要想 O(n log n) 或 O(n)。

> 🔍 **计算思维聚焦：模式识别 + 抽象** 做题时你在做两件事：① **模式识别**——"这题是不是二分？是不是 DP？"把新题套进见过的套路；② **抽象**——忽略具体数字，抓住"输入→输出→约束"的骨架。这两件事，比背代码值钱得多。

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 二分写 `while left < right` | 单元素区间被跳过，漏解 | 应允许 `left == right` 再比一次 | 改成 `while left <= right` |
| 2 | 二分更新用 `mid` 不 ±1 | 可能死循环（区间不收缩） | 已比过 `mid` 必须排除 | `left = mid + 1` / `right = mid - 1` |
| 3 | 去重后忘了排序 | `list(set(nums))` 不保证升序 | 题干要求"从小到大" | 套一层 `sorted(...)` |
| 4 | 纯递归计算大 n | n=40 要调用三亿多次 | 重复计算相同的子问题 | 用 `@lru_cache` 或滚动 DP |
| 5 | 递归边界漏 `n==0` | `climb(2)` 调到 `climb(0)` 报错 | 没把地面当合法起点 | 边界写 `if n==0 or n==1: return 1` |

---

## 本章回顾

### 要点速查

| 题 | 套路 | 复杂度 | 关键提醒 |
|----|------|--------|---------|
| ① 二分查找 | 利用"有序"，每次砍半 | 时间 O(log n)，空间 O(1) | `left<=right` 且 `mid±1` |
| ② 去重排序 | `set` 去重 + `sorted` | 预期时间 O(n + k log k)，空间 O(k) | k 是不同值的个数 |
| ③ 爬楼梯 | 递归/记忆化/DP（斐波那契） | 纯递归 O(2ⁿ) → DP O(n) | 大 n 禁用纯递归 |

### 常见问题

**Q1: 二分查找必须数组有序吗？**
> A: 必须。无序时"中间比目标大"不能推出"目标在左半边"，二分的前提直接崩塌。若无序，先 `sorted`（O(n log n)）再二分，或干脆线性查找。

**Q2: `set` 去重后顺序乱了，怎么保持"原顺序去重"？**
> A: 用 `dict.fromkeys(nums)`（Python 3.7+ 字典保插入序）或列表推导：`seen=set(); [seen.add(x) or x for x in nums if x not in seen]`。但本题只要"排序后"，所以 `sorted(set(nums))` 最简。

**Q3: 爬楼梯的 DP 为什么 `a, b = b, a+b` 是对的不是错乱的？**
> A: 这是"同时赋值"：右边先用旧 `a,b` 算出新值，再一次性赋给左边。等价于 `new_b = a+b; new_a = b`，正确滚动斐波那契。若分开写 `a=b; b=a+b` 就错（第二行用了刚改的 a）。

### 延伸阅读

- **[第22章 贪心与模拟](../algorithms/greedy-simulation.md)** 是 Bronze 另一大常客——"按局部最优一步步推"，和本题"拆子问题"互补。
- **[第 26 章 下一步去哪？](next-steps.md)** 提供竞赛练习建议，可以继续学前缀和与二分答案。
- **AI/ML 路线**里，递归与 DP 的思想也会以"动态规划/序列模型"的形式再次出现。

---

## 随堂练习

1. **第一次命中**　本章第一题改为返回目标第一次出现的下标。在 `[2, 2, 2, 7]` 里找 2。为什么二分查找第一次命中时不能立刻返回？
2. **改变步长**　每步只准跨 1 级或 3 级。先写出从第 0 级到第 5 级各有几种走法，再改写循环验证。到第 0 级有一种走法，就是原地不动。

[核对两道题的解法](../appendices/appendix-e.md#第25章项目三算法挑战擂台)

**快速自测**

<details>
<summary id="加练-25a--读题三问-">看到一道竞赛题，动手写代码前先问哪三个问题？</summary>

输入是什么？输出是什么？数据范围多大？这三问决定代码结构和复杂度要求。

</details>

<details>
<summary id="加练-25b--样例自测-">题目要求返回首次出现的位置，为什么只测 <code>[1, 2, 3]</code> 找 2 不够？</summary>

唯一一次出现也是第一次出现。再试 `[2, 2, 2]` 找 2、空列表找 2，结果应分别为 0 和 −1。

</details>

<details>
<summary id="加练-25c--从慢到快-">如果 O(n²) 会超时，下一步应该怎么想？</summary>

先找是否能排序、用集合/字典、二分、前缀和或减少重复计算。目标是把重复工作删掉。

</details>

## 选做题 {#practice-problems}

先在纸上写出一个普通样例和一个边界样例的答案，再用它们检查自己的程序。

### 选做 25.1 · 验证第一次出现的位置 {#problem-25-1}

数组可能含重复元素且已排序，如 `[1,2,2,2,3,4]`，目标 `2`。请返回目标**第一次出现**的下标（这里是 `1`），不存在返回 `-1`。再测试空数组、目标比所有元素都小、所有元素都相等三种情况。记录每次中点的位置，确认搜索区间始终在缩小。

<details>
<summary>查看参考解答</summary>

**思路** 标准二分，但命中时不立即返回，而是记录答案并继续向左（`right = mid - 1`）。

```python
def first_pos(arr, target):
    left, right = 0, len(arr) - 1
    ans = -1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            ans = mid
            right = mid - 1      # 可能左边还有更早的
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return ans

print(first_pos([1, 2, 2, 2, 3, 4], 2))   # 1
assert first_pos([], 2) == -1
assert first_pos([3, 4, 5], 2) == -1
assert first_pos([2, 2, 2], 2) == 0
```

**要点**
- 查找 `[2, 2, 2]` 中的 2，先命中下标 1，再命中下标 0。每次都用 `ans` 暂存目前最左的匹配位置。
- 复杂度仍是 O(log n)。

</details>

### 选做 25.2 · 统计出现次数 {#problem-25-2}

保留上题的 `first_pos` 函数，把新代码写在它后面。返回目标在有序数组里的**出现次数**（如 `[1,2,2,2,3,4]` 中 `2` 出现 `3` 次）。要求比"线性数一遍"更快。

<details>
<summary>查看参考解答</summary>

**思路** 用上题的"首次出现"和对称的"末次出现"下标相减 +1。

```python
def last_pos(arr, target):
    left, right = 0, len(arr) - 1
    ans = -1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            ans = mid
            left = mid + 1       # 继续向右找更晚的
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return ans

def count(arr, target):
    a, b = first_pos(arr, target), last_pos(arr, target)
    return b - a + 1 if a != -1 else 0

print(count([1,2,2,2,3,4], 2))   # 3
```

**要点**
- 两次二分合起来仍是 O(log n)。若首次查找返回 −1，最终的条件表达式会给出次数 0。
- 这是二分"变形题"的通用套路：把"找值"改成"找边界"。

</details>

### 选做 25.3 · 爬楼梯升级：一次可跨 1/2/3 级 {#problem-25-3}

若每次可跨 1、2 或 3 级，爬到第 `n` 级有多少种方法？写出 DP 解法，并说清状态转移。

<details>
<summary>查看参考解答</summary>

**思路** 到第 n 级，最后一步来自 n-1 / n-2 / n-3，故 `dp[n] = dp[n-1]+dp[n-2]+dp[n-3]`。

```python
def climb3(n):
    if n == 0: return 1
    if n == 1: return 1
    if n == 2: return 2          # 1+1, 2
    dp = [0] * (n + 1)
    dp[0], dp[1], dp[2] = 1, 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i-1] + dp[i-2] + dp[i-3]
    return dp[n]

for n in range(1, 8):
    print(n, climb3(n))          # 1,2,4,7,13,24,44
```

**要点**
- 状态转移从"两项和"变成"三项和"，思想完全一样。
- 用数组 `dp` 自底向上，O(n) 时间、O(n) 空间；也可滚动三个变量压到 O(1)。

</details>

### 选做 25.4 · 自己命题并解出 {#problem-25-4}

模仿题二，设计一个"给定字符串列表，返回**去重后按长度排序**的单词列表"的函数（长度相同按字典序）。写出代码并用 `["banana","apple","pear","apple","kiwi","pear"]` 验证。

<details>
<summary>查看参考解答</summary>

**思路** `set` 去重后，`sorted` 用 `key` 指定"先按长度、再按字典序"。

```python
def unique_by_len(words):
    uniq = list(set(words))
    return sorted(uniq, key=lambda w: (len(w), w))

words = ["banana","apple","pear","apple","kiwi","pear"]
print(unique_by_len(words))
# ['kiwi', 'pear', 'apple', 'banana']  (长度 4,4,5,6；长度相同的 kiwi 排在 pear 前)
```

**要点**
- `key=lambda w: (len(w), w)` 是"多关键字排序"：先比长度，相等再比字符串本身。
- 这把题二的"去重+排序"套到了字符串上，证明套路可迁移。

</details>

---

> 💡 **记住这一句：** 竞赛不是比谁代码长，而是比谁先把"对的解"想清楚、再把"慢的解"换成"快的解"——二分、集合、DP，就是你武器库里的前三件。
