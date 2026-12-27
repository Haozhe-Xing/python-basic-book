<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第13章</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(22,163,74,0.2);">约 35 分钟</span>
  <span style="background:#fef9ec; color:#d97706; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(217,119,6,0.2);">进阶</span>
</div>

# Chapter 13: 嵌套与结构化数据 —— 把混乱的现实，装进"容器里的容器"

要找第一位游客玩过的第二个项目，先挑游客，还是先挑项目？

把 `visitors[0]["played"][1]` 拆成三次查找。每一步打印一下拿到的东西。先是一位游客的记录，接着是一张项目清单，最后才是项目名称。

[列表](lists.md) · [元组与集合](tuples-sets.md) · [字典](dictionaries.md)

---

## 13.1 列表套字典：一群"有结构的对象"
最经典的嵌套：一个列表，里面每一项是一个字典（代表一个对象）。比如一群游客：

```python
visitors = [
    {"name": "小明", "score": 80, "played": ["过山车", "摩天轮"]},
    {"name": "小红", "score": 95, "played": ["碰碰车"]},
    {"name": "小刚", "score": 60, "played": ["过山车", "碰碰车", "摩天轮"]},
]
```

怎么用？先按列表索引取"第几个游客"，再按字典 key 取他的某个属性：

```python
print(visitors[0]["name"])              # 小明（第1个游客的 name）
print(visitors[1]["played"])            # ['碰碰车']（小红玩过的项目）
print(visitors[2]["score"])             # 60（小刚的分数）
```

> 🧠 **Mental Model: 外层列表是"排队的人"，内层字典是"每个人的档案卡"。** 先找到哪个人（列表索引或遍历），再翻他的档案卡（字典 key）。两步定位，干净利落。

![嵌套游客数据的定位路径：从 visitors[2] 走到 played 列表的第 2 个项目](../images/f3-nested-data-path.svg)

*图：`visitors[2]["played"][1]` 先选中小刚，再取项目列表，最后定位到第 2 个项目“碰碰车”。*

![嵌套结构树：列表里装着字典，字典里装着列表](../images/f3-nested-tree.svg)

上图把"游客列表 → 每个游客字典 → 字典里的 played 列表"一层层画了出来。**容器套容器，就是这么直观。**

---

## 13.2 遍历嵌套结构
想"打印所有人的名字和分数"？外层 `for` 遍历列表，内层直接用字典：

```python
for v in visitors:
    print(f"{v['name']}：{v['score']} 分，玩过 {len(v['played'])} 个项目")
```

**输出：**
```
小明：80 分，玩过 2 个项目
小红：95 分，玩过 1 个项目
小刚：60 分，玩过 3 个项目
```

> 💡 **小技巧** 访问嵌套值可以连写 `v["played"][0]` —— 先取字典的 `played`（是个列表），再取列表第 0 个。要"小刚玩的第一个项目"就写 `visitors[2]["played"][0]`，结果是 `"过山车"`。

---

## 13.3 字典套列表：按"类别"分组
反过来，也可以用字典当"外壳"，每个 value 是个列表，表示"这一类下有哪些成员"。比如班级花名册按小组分：

```python
roster = {
    "一组": ["小明", "小红"],
    "二组": ["小刚", "小美", "阿强"],
    "三组": ["小兰"],
}
print(roster["二组"])          # ['小刚', '小美', '阿强']
print(len(roster["三组"]))     # 1
```

遍历它，要两层 `for`：外层取组名和成员列表，内层取每个成员。

```python
for group, members in roster.items():
    print(f"【{group}】共 {len(members)} 人：")
    for m in members:
        print("  -", m)
```

> 📝 **注意** 这种"字典套列表"适合**按某个 key 归类**的场景，比如"按城市分组用户""按科目分组成绩"。分类汇总、分组统计都靠它。

---

## 13.4 字典套字典：多级查表
再套一层：字典的 value 本身还是字典，形成"二级映射"。比如每个学生的多科成绩：

```python
grades = {
    "小明": {"语文": 95, "数学": 90},
    "小红": {"语文": 88, "数学": 100},
}
print(grades["小明"]["数学"])    # 90（先找小明，再找他的数学）
```

> 🤔 **Why 用嵌套字典而不是扁平？** 扁平写 `"小明_数学": 90` 也能存，但嵌套让"先选人、再选科"更自然，也方便"遍历某人的所有科目"。结构清晰，代码才好维护。

---

## 13.5 改嵌套数据：定位到"最里层"再赋值
嵌套数据的"改"，就是一路精确定位到最里层，再做赋值。比如给小明加 5 分：

```python
visitors[0]["score"] = visitors[0]["score"] + 5
print(visitors[0]["score"])     # 85
```

给小红"加玩一个项目"（列表用 `append`）：

```python
visitors[1]["played"].append("摩天轮")
print(visitors[1]["played"])    # ['碰碰车', '摩天轮']
```

> ⚠️ **提醒** 嵌套越深，越容易"定位错层"。写 `visitors[0]["played"][0] = "新项目"` 之前，先确认 `played` 确实是个列表、且至少有 1 个元素，否则会 `IndexError` 或 `KeyError`。改之前用 `print` 看一眼结构，能省很多调试时间。

---

## 13.6 JSON 直觉：嵌套数据的常见网络表示

你可能在网页、游戏、App 里听过 **JSON**。好消息：**JSON 几乎就是 Python 嵌套字典/列表的"文本版"**。

```python
import json

data = {
    "park": "算法游乐场",
    "visitors": [
        {"name": "小明", "score": 80},
        {"name": "小红", "score": 95},
    ],
}

text = json.dumps(data, ensure_ascii=False, indent=2)   # 转成 JSON 文本
print(text)

back = json.loads(text)        # 从 JSON 文本读回 Python 对象
print(back["visitors"][0]["name"])     # 小明
```

> 💡 **要点** 为什么这很重要？因为网络服务**经常用 JSON 表示和传输这类嵌套结构**，例如许多前端 ↔ 后端接口和 AI 模型的返回结果；网页本身也可能是 HTML，网络上还有其他数据格式。你今天写的 `dict` 套 `list`，和工程师经常处理的 JSON 数据结构非常接近。`json.dumps` / `json.loads` 就是 Python 和 JSON 互转的桥。

> `json.dumps("小雨")` 默认生成的文本中有 `\u5c0f\u96e8`，这是合法的 Unicode 转义。加上 `ensure_ascii=False` 就能直接读到汉字。两种文本用 `json.loads` 读回都是“小雨”。`indent=2` 控制缩进。写文件时还要另外指定 `encoding="utf-8"`。

---

## 13.7 综合案例：班级花名册 + 商品库存

**案例 A — 班级花名册（字典套列表）**：记录每组学员，并统计总人数。

```python
roster = {
    "一组": ["小明", "小红"],
    "二组": ["小刚", "小美", "阿强"],
}
total = 0
for group, members in roster.items():
    total += len(members)
print("全班共", total, "人")     # 全班共 5 人
```

**案例 B — 商品库存（列表套字典）**：管理商品名、价格、余量，并找出"缺货商品"。

```python
products = [
    {"name": "可乐", "price": 3, "stock": 10},
    {"name": "薯片", "price": 5, "stock": 0},
    {"name": "巧克力", "price": 8, "stock": 4},
]

for p in products:
    tag = "（缺货！）" if p["stock"] == 0 else ""
    print(f"{p['name']}：￥{p['price']}，余 {p['stock']}{tag}")

out_of_stock = [p["name"] for p in products if p["stock"] == 0]
print("缺货商品：", out_of_stock)     # ['薯片']
```

> 💡 **小技巧** 最后那行 `[p["name"] for p in products if p["stock"] == 0]` 是**列表推导式**——一行生成新列表。它等价于"遍历 products，挑出 stock==0 的，收集它们的 name"。这是 Python 很常用的简洁写法，初见可能晕，多看几遍就顺。

### 🔍 计算思维聚焦：结构化建模（把混乱现实拆成"容器里的容器"）

**结构化建模（Structured Modeling）** 是这章的灵魂：面对一团乱麻的真实信息，先问"它由哪些**对象**组成？每个对象有哪些**属性**？属性之间如何**归类**？"——然后把答案翻译成"列表 / 字典 / 元组"的嵌套组合。

- 一群游客 → 列表；每个游客 → 字典（name/score/played）；played → 列表。
- 这种"自顶向下拆解、再自底向上组装"的过程，正是**抽象**与**分解**两大计算思维的综合运用。

掌握它，你就具备了"把现实问题变成程序能处理的数据"的核心能力——这是写任何真实项目（游戏、网站、数据分析、AI 应用）的必备地基。

### 🧮 算法小课堂（前置彩蛋）

> 🥚 嵌套数据常用"**两层循环 / 递归**"来遍历：外层走列表、内层走每个对象的字段。当嵌套层级不固定（比如文件夹套文件夹），就需要**递归**——这正是 [算法篇：递归与分治](../algorithms/recursion-divide.md) 的主角。先体会"一层层进去"的手感，后面递归会水到渠成。

---

## ⚔️ 挑战擂台

**擂台题：找出"玩得最多项目"的游客。**
用 13.1 的 `visitors` 列表，遍历找出 `played` 列表最长的人，并打印他玩了几个项目（呼应"边走边记最优"套路）。

```python
visitors = [
    {"name": "小明", "score": 80, "played": ["过山车", "摩天轮"]},
    {"name": "小红", "score": 95, "played": ["碰碰车"]},
    {"name": "小刚", "score": 60, "played": ["过山车", "碰碰车", "摩天轮"]},
]
best, best_n = None, -1
for v in visitors:
    n = len(v["played"])
    if n > best_n:
        best, best_n = v["name"], n
print(f"玩得最多：{best}，{best_n} 个项目")   # 玩得最多：小刚，3 个项目
```

这种"在结构体列表里找极值"的模式，在数据处理、算法模拟题里几乎天天见。

---

## 🛠️ 项目工坊：算法游乐场 · 完整游客档案

把第 10 章的"游客名单"、第 11 章的"已玩项目"、第 12 章的"积分"**全部合并**——每位游客是一份完整档案（字典），所有游客收进一个列表。游乐场的数据化，到此成型！

下面**自包含**代码（纯终端）实现：入园建档案、玩项目计分去重、查某人档案、查冠军。

> 🔎 **第三次见到 `def` 了：** 这里每个 `def` 对应一个动作（入园、玩项目、查档案、查冠军），把它们拆开写才看得清（第一次解释在 [第11章项目工坊](tuples-sets.md)）。下一章就正式讲函数，现在照抄运行即可。

```python
# 算法游乐场 · 完整游客档案（嵌套数据版）
visitors = []                        # 列表：每个元素是一个游客 dict

def check_in(name):
    visitors.append({
        "name": name,
        "score": 0,
        "played": [],               # 已玩项目（保持不重复）
    })
    print(f"✅ {name} 入园，已建档案")

def ride(name, project, points):
    for v in visitors:
        if v["name"] == name:
            if project not in v["played"]:
                v["played"].append(project)   # `not in` 先去重，再计分
                v["score"] += points
                print(f"🎢 {name} 玩了 {project}，+{points} 分，共 {v['score']} 分")
            else:
                print(f"🎢 {name} 已玩过 {project}，不重复记录，也不加分，共 {v['score']} 分")
            return
    print(f"❓ 查无 {name}，请先入园")

def profile(name):
    for v in visitors:
        if v["name"] == name:
            print(f"📋 {name}：{v['score']} 分，玩过 {v['played']}")
            return

def champion():
    if not visitors:
        print("暂无游客")
        return
    best = max(visitors, key=lambda v: v["score"])   # 按 score 找最大
    print(f"👑 冠军：{best['name']}，{best['score']} 分")

# 试一试
check_in("小明")
check_in("小红")
ride("小明", "过山车", 50)
ride("小明", "过山车", 50)        # 重复项目：不重复记录，也不加分
ride("小明", "摩天轮", 30)
ride("小红", "碰碰车", 40)
profile("小明")
champion()
```

**运行输出：**
```
✅ 小明 入园，已建档案
✅ 小红 入园，已建档案
🎢 小明 玩了 过山车，+50 分，共 50 分
🎢 小明 已玩过 过山车，不重复记录，也不加分，共 50 分
🎢 小明 玩了 摩天轮，+30 分，共 80 分
🎢 小红 玩了 碰碰车，+40 分，共 40 分
📋 小明：80 分，玩过 ['过山车', '摩天轮']
👑 冠军：小明，80 分
```

> 📝 **Note：** 这里把两条规则绑在一起：新项目才会写入 `played`，也只有新项目才会加分。重复游玩仍会得到明确提示，但不会让“已玩项目数”和积分对不上。`if project not in v["played"]` 就是这层去重保护。

> 💡 **记住这一句（项目）：** 现在游乐场升级出**"完整游客档案"**——每位游客是一个 dict（name/score/played），全部收进列表 `visitors`。名单、去重、积分、排行榜，一个嵌套结构全搞定！第 14 章我们会把这些操作重构成干净的函数。

### 从零运行清单：完整游客档案

1. 在 VS Code 新建 `visitor_profiles.py`，复制“项目工坊”里的**完整游客档案**代码，保存文件。
2. 选择 **终端 → 新建终端**，在该文件所在文件夹运行：

   ```bash
   python visitor_profiles.py     # Windows
   python3 visitor_profiles.py    # macOS
   ```

3. 终端会依次显示小明、小红入园，小明第一次玩过山车得 50 分、第二次不重复加分，最后显示 `📋 小明：80 分` 和 `👑 冠军：小明，80 分`。这表示档案、去重和排行榜都运行成功；这个项目只打印结果，不会生成额外文件。

| 常见失败 | 怎么修复 |
|---|---|
| `NameError: name 'visitors' is not defined` | 不要只复制某个函数；从 `visitors = []` 开始，把项目工坊的完整代码一起保存。 |
| `IndentationError` | 检查 `for`、`if`、`def` 下一行是否都向右缩进 4 个空格。 |
| 提示找不到 Python | 在 VS Code 右下角选择 Python 解释器后，使用上面与系统对应的命令重新运行。 |

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 套错层就取值 | `visitors["name"]` | visitors 是列表，要先取元素 | 写 `visitors[0]["name"]` |
| 2 | 忘了内层是可变对象 | `v["played"].append(x)` 报 AttributeError | 可能 `played` 没初始化成列表 | 建档案时 `played: []` 先备好 |
| 3 | 嵌套里直接改报错 | `visitors[0]["played"][5] = x` | 列表没那么长 | 先确认长度，或改用 `append` |
| 4 | 把 JSON 转义当成乱码 | `\u5c0f` | 它表示“小”，数据仍在 | 用 `json.loads` 读回。想直接看到汉字就用 `ensure_ascii=False` |
| 5 | 两层循环变量名混 | 内外都用 `i` | 覆盖、逻辑错 | 内层换名，如 `for p in v["played"]` |
| 6 | 误以为嵌套自动去重 | 列表里出现重复项 | 列表不自动去重 | 去重用第11章集合或 `not in` 判断 |

---

## 本章回顾

### 要点速查

| 结构 | 写法 | 适用 |
|------|------|------|
| 列表套字典 | `[{...}, {...}]` | 一群对象（游客/商品/学生） |
| 字典套列表 | `{"组":[...]}` | 按类别分组（花名册/分类汇总） |
| 字典套字典 | `{"人":{"科":分}}` | 二级查表（多科成绩） |
| 访问嵌套 | `a[i]["k"][j]` 连写 | 一层层精确定位 |
| 修改嵌套 | 定位到最里层再赋值 | 改分、加项目用 `append` |
| JSON | `json.dumps/loads` | 嵌套数据 ⇄ 网络文本 |
| 列表推导 | `[x for ... if ...]` | 一行生成/筛选列表 |
| 结构化建模 | 对象→属性→归类 | 把现实装进容器 |

### 常见问题

**Q1: 嵌套最多能套几层？**
> A: 语法上几乎不限，但**层数越深越难读难维护**。实际项目里 2~3 层最常见，超过就考虑拆成更小结构或建类（class）。本书后面函数/项目篇会讲如何整理得清爽。

**Q2: 遍历嵌套一定要两层 for 吗？**
> A: 列表套字典这类"固定两层"用两层 `for` 最清楚。"层数不固定"（如文件夹套文件夹）才需要递归，那是算法篇的内容。先把手写两层练熟。

**Q3: JSON 和 Python 字典完全一样吗？**
> A: 几乎一样，但有小差别：JSON 的 key 必须是双引号字符串，布尔写 `true/false`、空写 `null`；Python 是 `True/False/None`。`json` 模块会自动转换，所以你只管写 Python，互转交给 `dumps/loads`。

**Q4: 列表推导式看不懂怎么办？**
> A: 完全正常！把它当成"压缩版的 for 循环"：先写普通 `for` 循环生成列表，熟练后再用推导式简写。两者结果一样，推导式只是更 Pythonic。

### 延伸阅读

- **[函数篇：函数入门](../functions/functions-intro.md)** 和 **[作用域与递归](../functions/scope-recursion.md)** 会把本章"游乐场操作"重构成参数化函数，并用递归遍历不定层嵌套。
- **[算法篇：递归与分治](../algorithms/recursion-divide.md)** 正式讲"层层进入"的递归，正好处理深度不定的嵌套。
- **[项目篇：数据分析](../projects/data-analysis.md)** 与 **[算法竞技场](../projects/algorithm-arena.md)** 会直接操作真实嵌套数据（JSON），本章就是它们的地基。

---

## 随堂练习

1. **游玩次数**　A7 的游玩记录是 `["maze", "boat"]`，B2 的记录是 `[]`。给 B2 追加 `"wheel"`。更新前后两人的总游玩次数各是多少？同一个项目玩两次要算两次。
2. **按商品分组**　把 `[("pen", 2), ("map", 1), ("pen", 3)]` 整理成字典，每种商品对应一个数量列表。再分别打印每种商品的总数。

[核对两道题的解法](../appendices/appendix-e.md#第13章嵌套与结构化数据)

**快速自测**

<details>
<summary id="加练-13a--游客档案-">用列表套字典表示两名游客：姓名、积分、玩过项目列表。</summary>

形如 `[{"name":"小明","score":80,"played":["过山车"]}, ...]`。列表管多人，字典管一人属性。

</details>

<details>
<summary id="加练-13b--取深层数据-"><code>visitors[0]["played"]</code> 是空列表时，怎样显示“还没玩过”，避免直接取第一项？</summary>

先把列表存成 `rides`。用 `if rides:` 判断非空后再取 `rides[0]`，否则显示“还没玩过”。

</details>

<details>
<summary id="加练-13c--平均积分-">每位游客都有积分。当天没有游客时，平均分应该怎样显示？</summary>

先检查名单是否为空。为空就显示“暂无数据”，有游客时才用总分除以人数。平均分为零和没有数据是两回事。

</details>

## 选做题 {#practice-problems}

### 选做 13.1 · 读取嵌套里的字段 {#problem-13-1}

给定 `students = [{"name":"小明","score":80}, {"name":"小红","score":95}]`。请打印第 2 个学生的名字，以及第 1 个学生的分数。

**输出示例**
```
第二个学生：小红
小明的分数：80
```

<details>
<summary>查看参考解答</summary>

**思路** 先按列表索引取字典，再按 key 取字段。注意索引从 0 起。

```python
students = [{"name": "小明", "score": 80}, {"name": "小红", "score": 95}]
print(f"第二个学生：{students[1]['name']}")
print(f"小明的分数：{students[0]['score']}")
```

**要点**
- 列表 `[1]` 取第 2 个学生（索引从 0）；字典 `["name"]` 取名字。
- 连写 `students[1]["name"]` 就是"先定位人、再翻档案"。

</details>

### 选做 13.2 · 字典套列表：统计每组人数 {#problem-13-2}

`roster = {"一组":["小明","小红"], "二组":["小刚","小美","阿强"], "三组":["小兰"]}`。请遍历打印每组人数，并算出全班总人数。

**输出示例**
```
一组：2 人
二组：3 人
三组：1 人
全班共 6 人
```

<details>
<summary>查看参考解答</summary>

**思路** 外层 `items()` 拿组名和成员列表，内层 `len` 得人数，累加得总数。

```python
roster = {"一组": ["小明", "小红"], "二组": ["小刚", "小美", "阿强"], "三组": ["小兰"]}
total = 0
for group, members in roster.items():
    print(f"{group}：{len(members)} 人")
    total += len(members)
print("全班共", total, "人")
```

**要点**
- `roster.items()` 同时拿到 key（组名）和 value（列表）。
- 人数 = 列表长度 `len(members)`。

</details>

### 选做 13.3 · 分别找出最高分游客和游玩项目最多的游客 {#problem-13-3}

沿用第 13.1 节开头的 `visitors`：`[{"name":"小明","score":80,"played":["过山车","摩天轮"]}, {"name":"小红","score":95,"played":["碰碰车"]}, {"name":"小刚","score":60,"played":["过山车","碰碰车","摩天轮"]}]`。请分别找出"分数最高"和"玩项目最多"的游客名字。

**输出示例**
```
分数最高：小红
玩得最多：小刚
```

<details>
<summary>查看参考解答</summary>

**思路**　遍历一次。每看一个人，都分别更新最高分和最多项目数。两个 `if` 独立判断，同一个人也可能同时领先。

```python
visitors = [
    {"name": "小明", "score": 80, "played": ["过山车", "摩天轮"]},
    {"name": "小红", "score": 95, "played": ["碰碰车"]},
    {"name": "小刚", "score": 60, "played": ["过山车", "碰碰车", "摩天轮"]},
]

best_score, best_s = None, -1
best_play, best_n = None, -1
for v in visitors:
    if v["score"] > best_s:
        best_s, best_score = v["score"], v["name"]
    n = len(v["played"])
    if n > best_n:
        best_n, best_play = n, v["name"]

print(f"分数最高：{best_score}")
print(f"玩得最多：{best_play}")
```

**要点**
- 同一遍遍历可以同时统计多个指标，效率更高（这里为清晰分开写也行）。
- `len(v["played"])` 拿到"玩了几个项目"，正是嵌套访问的典型用法。

</details>

### 选做 13.4 · 把游乐场档案导出成 JSON {#problem-13-4}

用本章"项目工坊"的 `visitors` 结构（或自建一个小例子），用 `json.dumps` 把它转成带中文、带缩进的 JSON 文本并打印；再用 `json.loads` 读回，验证能正确取回某个游客的分数。体会"程序里的嵌套数据 ⇄ 网络上的 JSON"这条桥。

**Sample Output（节选）:**
```
{
  "visitors": [
    {
      "name": "小明",
      "score": 80,
      "played": ["过山车", "摩天轮"]
    }
  ]
}
读回验证：小明 = 80 分
```

<details>
<summary>查看参考解答</summary>

**思路** 把数据装进一个顶层字典，用 `json.dumps(..., ensure_ascii=False, indent=2)` 转文本；`json.loads` 读回后按嵌套路径取值。

```python
import json

visitors = [
    {"name": "小明", "score": 80, "played": ["过山车", "摩天轮"]},
    {"name": "小红", "score": 40, "played": ["碰碰车"]},
]
data = {"visitors": visitors}

text = json.dumps(data, ensure_ascii=False, indent=2)
print(text)

back = json.loads(text)
print("读回验证：", back["visitors"][0]["name"], "=", back["visitors"][0]["score"], "分")
```

**要点**
- `ensure_ascii=False` 让中文正常显示；`indent=2` 让结构可读。
- `json.loads` 后得到的 `back` 就是普通的 Python 嵌套字典/列表，访问方式完全一样——这条"桥"就是真实前后端数据交换的缩影。

</details>

---

> 💡 **记住这一句：** 嵌套数据就是"容器里的容器"——**列表装对象、字典存属性、层层定位**，再借 JSON 通往整个互联网世界。
