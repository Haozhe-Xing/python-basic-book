<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(22,163,74,0.2);">📖 第18章</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">约 40 分钟</span>
  <span style="background:#fef9ec; color:#d97706; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(217,119,6,0.2);">进阶</span>
</div>

# Chapter 18: 搜索算法 —— 线性查找与二分查找

你要在一叠票里找 42 号。翻开正中间那张，号码是 60。你能直接放下右边半叠吗？

如果票已经按号码从小到大排好，右边每张至少是 60，可以放下。如果刚刚打乱过，42 就可能在右边。二分查找每次都得有理由排除一整段。

[第17章 算法与效率入门](../algorithms/big-o.md) · [第7章 循环：while](../control-flow/while-loops.md)

---

## 18.1 线性查找（Linear Search）：最朴素的"挨个问"
如果数据**没有顺序**，你没法偷懒，只能从头到尾一个个看——这就是线性查找，也叫顺序查找。

```python
def linear_search(arr, target):
    """在 arr 里找 target，找到返回下标，找不到返回 -1。"""
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

nums = [7, 2, 9, 4, 1, 8]
print(linear_search(nums, 4))   # 3（4 在下标 3）
print(linear_search(nums, 5))   # -1（没有 5）
```

### 🧠 Mental Model: 点名查人

想象老师拿着花名册，从第一个名字念到最后一个。念到"小明"就停。花名册**乱不乱序都无所谓**，反正挨个念就完了。

> 💡 **要点** 线性查找的精髓是"不挑数据"——**无论排没排序都能用**，代价是慢：最坏要看遍所有人，操作次数 = n，即 **O(n)**（[第17章](../algorithms/big-o.md) 学过）。

> 📝 **注意** 返回 `-1` 是个常见约定，表示"没找到"。因为合法下标都是 ≥ 0 的，`-1` 不会和有效位置撞车，调用方好判断。

---

## 18.2 二分查找（Binary Search）：每次砍半的"聪明猜"
如果数据**已经按从小到大排好**，我们就可以像猜数字一样，**每次都看中间那个，然后扔掉不可能的一半**。

每轮都从当前范围的中点开始。
1. 看区间 **[low, high]** 的**中点 mid**；
2. 如果 `arr[mid] == target` → 找到了！
3. 如果 `arr[mid] < target` → 目标在右半边，把 `low` 移到 `mid+1`；
4. 如果 `arr[mid] > target` → 目标在左半边，把 `high` 移到 `mid-1`；
5. 当 `low > high`，区间空了，说明**没有**这个目标。

### 为什么快？（接第17章）

每次循环都让"还要找的区间"**缩小一半**。10 个元素 → 5 → 2 → 1，约 4 步；100 万个 → 约 20 步。这正是 [第17章](../algorithms/big-o.md) 讲的 **O(log n)**：n 暴涨，步数只缓慢爬升。

![在有序列表中依次检查 17、34、23，第三次找到目标，下标为 5](../images/probes.svg)

在纸上写出十个数，拿两张纸盖住已经排除的部分。第一次查看下标 4，值 17 太小，盖住下标 0 到 4。第二次查看下标 7，值 34 太大，再盖住下标 7 到 9。只剩下 5、6 两个位置时，中点向下取整，正好在下标 5 找到 23。

### 前提："有序"比金子还重要

> 这里的二分写法要求列表按从小到大排列。只有这样，才能根据中点和目标的大小关系排除一侧。如果先排序再查找，得到的下标属于排好序的列表。

把 `[9, 1, 4]` 当成升序列表找 9，第一步读到 1，就会丢掉左边真正的答案。在升序列表中，中点左侧的数都**不大于**中点值，右侧都**不小于**中点值。允许出现相同的数，普通二分只能保证找到其中一个位置。

---

## 18.3 代码实现（while 版）：二分查找
我们用 `while` 循环把上面的逻辑写下来——这正好呼应 [第7章](../control-flow/while-loops.md) 的 `while`：**"只要区间还非空，就继续猜"**。

```python
def binary_search(arr, target):
    low = 0
    high = len(arr) - 1         # 闭区间 [low, high]
    while low <= high:           # 区间还有元素就继续
        mid = (low + high) // 2  # 中点（整除，向下取整）
        if arr[mid] == target:
            return mid           # 命中！
        elif arr[mid] < target:
            low = mid + 1        # 去右半边
        else:
            high = mid - 1       # 去左半边
    return -1                    # 区间空了 → 没有

sorted_nums = [2, 5, 8, 12, 17, 23, 28, 34, 41, 50]
print(binary_search(sorted_nums, 23))   # 5
print(binary_search(sorted_nums, 9))    # -1
```

### 关键细节拆解

- **`mid = (low + high) // 2`**：整除取中点。用 `//` 而不是 `/`，因为下标必须是整数。
- **循环条件 `low <= high`**：区间是"闭区间"，当 `low == high` 时那个元素还得查；一旦 `low > high`，区间空了才停。写成 `low < high` 会漏掉最后一个元素，是经典 bug。
- **`low = mid + 1` / `high = mid - 1`**：中点已经比较过了，下次从它**旁边**开始，避免死循环。

> 🐛 **常见错误** 如果写成 `low = mid`（漏了 `+1`），当 `target` 不在数组里时，`mid` 可能一直卡在同一个值，区间不缩小，`while` 永远不退出——**死循环**！永远让边界"跨过"已经检查过的 `mid`。

---

## 18.4 数一数：二分到底省了多少？
固定同一份有序数据，分别找开头、末尾和一个不存在的目标。先猜一猜，哪种方法会在第一组输入上占优势？

```python
def linear_search_count(arr, target):
    cmp = 0
    for x in arr:
        cmp += 1
        if x == target:
            break
    return cmp

def binary_search_count(arr, target):
    low, high = 0, len(arr) - 1
    cmp = 0
    while low <= high:
        mid = (low + high) // 2
        cmp += 1
        if arr[mid] == target:
            break
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return cmp

data = range(1_000_000)   # 已排好序的 0 到 999999
for target in (0, 999_999, 1_000_000):
    print(target, linear_search_count(data, target),
          binary_search_count(data, target))
```

| 查找目标 | 线性检查的位置数 | 二分检查的位置数 |
|---:|---:|---:|
| 0 | 1 | 19 |
| 999999 | 1000000 | 20 |
| 1000000（不存在） | 1000000 | 20 |

表里每访问一个候选位置就记一次。第一行里，线性查找一开始就命中。后两行里，线性查找都要走到末尾。二分每轮可能要做相等和大小两次判断，这里的次数只统计访问的位置，不能直接当成程序实际耗时的倍数。

---

## 18.5 线性 vs 二分：什么时候用哪个？
| 场景 | 用线性查找 | 用二分查找 |
|------|-----------|-----------|
| 数组是否有序 | 有序无序都行 | **必须有序** |
| 数据量小 | 写法简单 | 已经有序就可以用 |
| 大量重复查询同一张有序表 | 每次最多查看 n 项 | 每次最多查看约 log₂ n + 1 项 |
| 只查一次，原表无序 | 可直接找到原表中的下标 | 需先排序，位置也可能改变 |

> 只在无序名单里查一次时，通常直接扫描就行。若要查许多次，可以把排序的成本分摊到每次查找上。若还需要原来的座位号，就在排序前把座位号和姓名一起保存。

---

## 🧮 算法小课堂：二分是"分而治之"的雏形

**分而治之（Divide and Conquer）** 是算法里一座大山级别的思想，名字就两个字：**分**（把大问题拆成小问题）和 **治**（把小问题解决了，合起来就是大问题的解）。

二分为什么是它的雏形？因为二分做的正是：
- **分**：每次把查找区间**对半劈开**，只保留可能有答案的那一半；
- **治**：在更小的区间里继续同样的操作，直到区间缩小到"找到 / 找不到"。

二分查找每次只需继续搜索一半，最坏要检查 O(log n) 个位置。[第20章](recursion-divide.md) 的归并排序也会把列表分成两半，但它要处理左右两边，再合并结果。

> 🧠 **计算思维聚焦（模式识别 Pattern Recognition）：** 二分教会我们一件事——**当数据"有序"时，藏着可以大幅加速的模式**。模式识别，就是敏锐地发现"这个问题里有没有我可以利用的结构（比如有序、比如重复子问题）"。发现它，就能从 O(n) 跳到 O(log n)。

---

## ⚔️ 挑战擂台

**擂台题** 把一个严格升序、元素互不相同的数组切成两段，再交换两段的位置，例如 `[4,5,6,7,0,1,2]`。若要查找 1，普通二分会丢掉哪一段？怎样改才对？

<details>
<summary>💡 擂台思路（点击展开）</summary>

中点是 7。普通二分看到 1 小于 7，就会丢掉右边的 `[0,1,2]`，恰好丢掉答案。改用首项和中项判断。若 `a[low] <= a[mid]`，左半段有序，否则右半段有序。先检查中点是否命中，再看目标是否落在有序那一段的值域内。此例左段从 4 到 7，不可能有 1，应该去右边找。

允许重复时，`[1,1,1,0,1]` 和 `[1,0,1,1,1]` 的首、中、尾都是 1，下降的位置却分居两侧。仅凭这三个值就无法确定哪一半有序。

</details>

---

## 🛠️ 项目工坊：给游乐场加"排行榜快速找人"

[算法游乐场](../projects/algorithm-arena.md) 按身高从矮到高排队。先假设每个人的身高都不同。给出一个身高，能否查到它在队伍里的位置？

因为排行榜**已经有序**，这正是二分查找的主场。我们给游乐场加上这个功能：

```python
def find_rank(height_board, h):
    """在已按身高升序排好的排行榜里找身高 h，返回名次（从 1 开始），找不到返回 -1。"""
    low, high = 0, len(height_board) - 1
    while low <= high:
        mid = (low + high) // 2
        if height_board[mid] == h:
            return mid + 1          # 名次从 1 计
        elif height_board[mid] < h:
            low = mid + 1
        else:
            high = mid - 1
    return -1

# 排行榜（已升序）：单位 cm
board = [110, 118, 125, 130, 137, 142, 150, 158]
print("身高 130 的游客名次：", find_rank(board, 130))   # 4
print("身高 145 的游客名次：", find_rank(board, 145))   # -1（没有）
```

如果有人同高，`find_rank` 返回任意一个匹配位置，从 1 数起。例如 `[118, 130, 130, 142]` 中的 130 可以在第 2 或第 3 位，这段代码先碰到第 2 位。单凭身高无法区分两位游客。如果要求同高者都报最靠前的位置，可用章末的首次出现算法，找到后把下标加 1。

**预览第 19 章的衔接练习**　先运行上面的有序列表例子。学完[第19章](sorting.md) 后，把 `sort_by_height` 和本章的 `find_rank` 都放在下段代码之前。前者返回姓名和身高组成的元组列表，后者只接收身高，所以中间要取出每一项的身高。

```python
today = [("小红", 130), ("小刚", 118), ("小明", 142), ("阿强", 125)]

ranked = sort_by_height(today)      # 第19章的排序函数 → [('小刚',118), ('阿强',125), ('小红',130), ('小明',142)]

height_only = []                    # 二分要的是"一串纯身高"
for name, height in ranked:
    height_only.append(height)

print(height_only)                  # [118, 125, 130, 142]
print(find_rank(height_only, 130))  # 3
```

> ⚠️ **接口要对齐：** 上一个函数"交出来什么"，下一个函数"要什么"，必须看清楚。这里的三条路都能走通——① 中间加一步抽出身高（本示例）；② 把 `sort_by_height` 改成直接返回纯身高；③ 让 `find_rank` 接收元组列表、内部比较 `item[1]`。**选一条并写清楚**，不要默认"两个模块应该能自动接上"。

> 💡 **项目笔记：** 现在游乐场多了 **"在排行榜里快速找人"** 模块——只要排行榜保持有序（这就是第19章排序要帮我们做的事），哪怕有 100 万游客，找一个人也只要约 20 步。从 O(n) 线性查找升级到了 O(log n)。

> ⚠️ **提醒** 这段代码**假设 `height_board` 已经升序**。如果哪天有人往排行榜里乱插数据破坏了顺序，二分就会查错——所以"保持有序"是这个功能的前置契约。

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 对乱序数组用二分 | `binary_search([3,1,2], 2)` 返回怪值 | 二分要求有序，乱序砍错方向 | 先排序，或保证数据有序 |
| 2 | 循环条件写成 `low < high` | 漏查最后一个元素 | 闭区间 `low==high` 时那个还得查 | 用 `low <= high` |
| 3 | `low = mid` 漏了 `+1` | `target` 不在时死循环 | 区间不缩小，永远退不出 | 越过已查的 mid：`mid±1` |
| 4 | 中点用 `/` 而非 `//` | `mid` 变浮点数当下标报错 | 下标必须整数 | 用整除 `//` |
| 5 | 二分前忘确认有序 | 查出来下标对不上 | 有序是二分前提 | 调用前确保已排序 |
| 6 | 小数据硬上二分 | 10 个数先排序再二分 | 排序开销比直接扫还大 | 小数据/只查一次用线性 |

---

## 本章回顾

### 要点速查

| 概念 | 要点 | 为什么重要 |
|------|------|------------|
| 线性查找 | 挨个问，有序无序都行 | 最稳的兜底方案，O(n) |
| 二分查找 | 每次砍半，必须有序 | O(log n)，大数据神器 |
| 三指针 low/high/mid | 维护查找区间 | 二分的核心状态 |
| `while low <= high` | 闭区间循环条件 | 写错会漏查或死循环 |
| 有序是前提 | 二分靠"有序"保证 | 乱序二分会出错 |

### 常见问题

**Q1: 二分一定要用 `while` 吗？可以用递归吗？**
> A: 可以。递归版把"在 [low,high] 里找"写成函数，每次调用自己处理一半。但 `while` 版没有递归的函数调用开销，更常用，也正好练 [第7章](../control-flow/while-loops.md) 的循环。

**Q2: 为什么 `(low + high) // 2` 不直接 `(low+high)/2`？**
> A: 下标必须是整数，`/` 在 Python 里得到浮点数（如 4.5），不能当下标，会报错；`//` 整除得到整数。

**Q3: 如果数组里有重复元素，二分找到的是哪一个？**
> A: 不保证是第一个或最后一个，找到"等于 target 的某一个"就返回。若要找最左/最右那个，需要微调边界逻辑（竞赛进阶技巧）。

**Q4: 二分比线性快这么多，为什么不全用二分？**
> A: 因为二分要求有序。维护有序本身有成本：如果数据一直在变（频繁插入删除），保持有序很贵。只有"排好一次、反复查找"时才最划算。

### 延伸阅读

- **[第19章 排序算法](../algorithms/sorting.md)** 教你把"乱序"变成"有序"——这是二分能用的前提，也给游乐场排行榜做好排序准备。
- **[第20章 递归与分治](recursion-divide.md)** 讲解归并排序怎样拆分列表并合并有序的两半。
- **[贯穿项目 算法游乐场](../projects/algorithm-arena.md)** 下一章会让游乐场"按身高排序"，和本章的"排行榜快速找人"正好衔接成完整功能。

---

## 随堂练习

1. **追踪区间**　在 `[2, 5, 8, 12, 17, 23, 28, 34, 41, 50]` 中二分查找 9。两端都包含在搜索范围内，中点向下取整。列出每轮的左右下标，直到区间变空。
2. **构造反例**　写出一个只有三个元素的无序列表，让二分查找漏掉明明存在的目标。哪一步把目标丢掉了？

[核对两道题的解法](../appendices/appendix-e.md#第18章搜索算法线性--二分)

**快速自测**

<details>
<summary id="加练-18a--线性查找位置-">在 <code>[4, 8, 1, 9]</code> 里找 1，线性查找会返回哪个下标？</summary>

返回 2。线性查找从左到右挨个看，找到就返回当前位置。

</details>

<details>
<summary id="加练-18b--二分第一刀-">在 <code>[2,4,6,8,10,12,14]</code> 找 12，第一次中点是多少？接下来去哪边？</summary>

中点下标 3，值 8。12 > 8，所以去右半边。

</details>

<details>
<summary id="加练-18c--二分前提检查-">在未排序的名单中只找一个名字，先排序再二分一定更省时吗？</summary>

只找一次时直接扫描最多比较 n 次。若要先做一次比较排序，最坏要花 O(n log n) 时间。反复查找时才值得考虑预先排序。

</details>

## 选做题 {#practice-problems}

### 选做 18.1 · 线性查找改造：返回所有下标 {#problem-18-1}

修改线性查找，让它返回数组里**所有**等于 target 的下标（可能有多个）。例如 `[1,2,2,3,2]` 找 `2` 应返回 `[1,2,4]`。

```python
def linear_search_all(arr, target):
    # 返回所有匹配的下标列表
    pass
```

<details>
<summary>查看参考解答</summary>

**思路** 遍历时把每个匹配的下标追加到结果列表。

```python
def linear_search_all(arr, target):
    result = []
    for i in range(len(arr)):
        if arr[i] == target:
            result.append(i)
    return result

print(linear_search_all([1, 2, 2, 3, 2], 2))   # [1, 2, 4]
```

**要点** 线性查找对"多个匹配"天然友好——无需有序，一路扫到底全收集。这正是它比二分灵活的地方。

</details>

### 选做 18.2 · 用二分查找判断目标是否存在 {#problem-18-2}

只要求判断 target 是否在**有序**数组里（存在返回 `True`，否则 `False`），用 `while` 写二分。并用一个长度 8 的数组手动走一遍，写出每步的 `low/high/mid`。

```python
def exists(arr, target):
    # 返回 True / False
    pass

print(exists([1, 3, 5, 7, 9, 11, 13, 15], 7))   # True
print(exists([1, 3, 5, 7, 9, 11, 13, 15], 8))   # False
```

<details>
<summary>查看参考解答</summary>

```python
def exists(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return True
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return False

print(exists([1, 3, 5, 7, 9, 11, 13, 15], 7))   # True
print(exists([1, 3, 5, 7, 9, 11, 13, 15], 8))   # False
```

**手动走一遍（找 7）：**
- 初值 low=0, high=7, mid=3 → arr[3]=7 == 7 → 直接 `True`。

**手动走一遍（找 8）：**
- low=0, high=7, mid=3 → arr[3]=7 < 8 → low=4
- low=4, high=7, mid=5 → arr[5]=11 > 8 → high=4
- low=4, high=4, mid=4 → arr[4]=9 > 8 → high=3
- 此时 low=4 > high=3，循环结束 → `False`。

**要点** 把每步的 `low/high/mid` 写下来，是调试二分最管用的办法。务必确认循环结束时区间确实空了。

</details>

### 选做 18.3 · 比较二分查找和线性查找的次数 {#problem-18-3}

构造一个长度 100 万的**有序**数组，分别用线性查找和二分查找去查一个"不存在"的大数（比如 `10**9`），打印两者比较次数，验证二分约 20 次而线性约 100 万次。

<details>
<summary>查看参考解答</summary>

```python
import random

def linear_count(arr, target):
    c = 0
    for x in arr:
        c += 1
        if x == target:
            break
    return c

def binary_count(arr, target):
    low, high = 0, len(arr) - 1
    c = 0
    while low <= high:
        mid = (low + high) // 2
        c += 1
        if arr[mid] == target:
            break
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return c

data = list(range(1_000_000))     # 有序 0..999999
print("线性比较次数：", linear_count(data, 10**9))   # 1,000,000
print("二分比较次数：", binary_count(data, 10**9))   # 约 20
```

**要点** 这里比较的是已排序列表中检查的位置数。若只在一个无序列表中找一次，直接扫描通常更合适。若有大量查询，可以把排序成本分摊到多次查找上。实际耗时还取决于实现和数据。

</details>

### 选做 18.4 · 查找有序数组中重复值的最左位置 {#problem-18-4}

给定**升序且可能含重复**的数组，比如 `[1,2,2,2,3,4,4,5]`，要求用二分返回 target **第一次出现**的下标（找 `2` 应返回 `1`，而不是任意一个 `2`）。如果不存在返回 `-1`。

提示：当 `arr[mid] == target` 时，**不要立刻返回**，而是把 `high` 往左挪（`high = mid - 1`），继续往左探，并记录"最近一次命中的位置"。

```python
def first_occurrence(arr, target):
    # 返回 target 第一次出现的下标，不存在返回 -1
    pass

print(first_occurrence([1,2,2,2,3,4,4,5], 2))   # 1
print(first_occurrence([1,2,2,2,3,4,4,5], 4))   # 5
print(first_occurrence([1,2,2,2,3,4,4,5], 6))   # -1
```

<details>
<summary>查看参考解答</summary>

**思路** 标准二分基础上，命中时不急着返回，而是收缩右边界继续往左找，同时用一个变量 `ans` 记住"最近一次等于 target 的位置"。循环结束时，`ans` 就是最左的那个。

```python
def first_occurrence(arr, target):
    low, high = 0, len(arr) - 1
    ans = -1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            ans = mid            # 记下来，但继续往左找更靠前的
            high = mid - 1
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return ans

print(first_occurrence([1,2,2,2,3,4,4,5], 2))   # 1
print(first_occurrence([1,2,2,2,3,4,4,5], 4))   # 5
print(first_occurrence([1,2,2,2,3,4,4,5], 6))   # -1
```

**复杂度：** 仍是 **O(log n)**——二分骨架不变，只是命中时多往左探一步，总步数还是对数级。

**讲解** 命中后先记下这个位置，再向左找，就能得到第一次出现的位置。把这个想法推广到从假变真的一串条件上，可以用二分找出第一个满足条件的值，这种做法叫二分答案。

</details>

---

> 💡 **记住这一句：** 二分查找不是"更难的循环"，而是"利用有序、每次砍半"的智慧——同样 100 万数据，别人查 100 万次，你只查 20 次。
