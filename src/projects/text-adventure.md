<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第23章</span>
  <span style="background:#fef9ec; color:#d97706; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(245,158,11,0.2);">约 45 分钟</span>
  <span style="background:#fef9ec; color:#d97706; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(245,158,11,0.2);">进阶</span>
</div>

# Chapter 23: 项目一 · 互动文字冒险《迷雾古堡探险》

你在古堡里捡到一把钥匙，离开房间，又沿原路回来。地上还应该有第二把钥匙吗？背包里呢？

先跑通一次移动，再补全两处逻辑。用一张表记录每步之后的位置、背包和房间里的物品。场景字典标出物品的原始位置。拿起钥匙后，背包里有了 `key`，大厅就不再提示可以拾取。最后再展开完整程序，核对自己的版本。

[第6章 条件判断 if](../control-flow/conditionals.md) · [第8章 循环 for](../control-flow/for-loops.md) · [第12章 字典 dict](../data-structures/dictionaries.md) · [第14章 函数入门](../functions/functions-intro.md)

---

## 23.1 先把"古堡"想清楚：数据长什么样
动手写代码前，先像计算机科学家一样**抽象**：这座古堡由若干个"场景"组成，每个场景有：

1. **一段描述**（玩家看到的话）；
2. **一些可走的方向**（比如"北 → 大厅"）；
3. （可选）**这里有没有能捡的东西**（比如一把钥匙）。

只要把每个场景都按"同一个模板"记下来，电脑就能统一管理它们。这正好是一张**字典**的活儿：用场景名当"键"，用"描述 + 方向 + 物品"当"值"。

> 🧠 **Mental Model: 古堡 = 一张地图**
> 想象古堡是一张地铁图：每个站是一个场景，站与站之间的连线是"方向"。玩家手里的"当前站在哪"是一个会移动的红点。代码要做的，就是**根据红点所在的站，告诉他能去哪，并按他的输入移动红点**。

![入口向北到大厅，拿钥匙后下地窖开门，花园和图书馆是两条支线](../images/castle.svg)

沿箭头读指令。先故意漏掉 `take`，从入口依次输入 `north`、`down`、`open`，你会留在地窖。沿 `up` 回大厅，输入 `take` 捡钥匙，再走 `down`、`open`。虚线把钥匙连到需要它的门上。同在地窖，为什么第二次开门才成功？程序还得记住背包里的物品。

---

## 23.2 用字典存"整个古堡"
我们给每个场景建一个**内层字典**，再用一个**外层字典**把它们按名字收在一起。看代码：

```python
# 外层字典：键是场景名，值是这个场景的信息（又是一个字典）
scenes = {
    "entrance": {                              # 古堡大门
        "desc": "你站在迷雾古堡锈迹斑斑的大门前。冷风灌进脖子里。",
        "choices": {"north": "hall", "east": "garden"},   # 北→大厅，东→花园
        "item": None,                          # 这里没有物品
    },
    "hall": {                                  # 大厅
        "desc": "大厅中央的吊灯在摇晃，灯光扫过石砖地面。",
        "choices": {"south": "entrance", "west": "library", "down": "cellar"},
        "item": "key",                         # 这里有一把钥匙
    },
    "garden": {
        "desc": "荒废的花园里杂草齐腰。一只乌鸦站在石台上盯着你。",
        "choices": {"west": "entrance"},
        "item": "amulet",                 # 可选收藏品，不影响开门
    },
    "library": {
        "desc": "满墙的书落满灰尘。一本摊开的日记写着：『钥匙能打开地窖的铁门。』",
        "choices": {"east": "hall"},
        "item": None,
    },
    "cellar": {                                # 地窖
        "desc": "阴冷的地窖尽头是一扇铁门。门上有一个钥匙孔。",
        "choices": {"up": "hall", "open": "treasure"},    # open 是"开门"这个特殊方向
        "item": None,
    },
    "treasure": {                              # 藏宝室（终点）
        "desc": "铁门后是一座小小的藏宝室！你找到了古堡的秘宝，成功逃出生天！",
        "choices": {},                         # 空字典：没有别的路了
        "item": None,
    },
}

# 最小可运行里程碑：只完成“一次观察 + 一次移动”
current = "entrance"
print(scenes[current]["desc"])
command = input("先走一步（north/east）> ").strip().lower()
if command in scenes[current]["choices"]:
    current = scenes[current]["choices"][command]
    print(scenes[current]["desc"])
else:
    print("那个方向走不通。")
```

> 💡 **要点** 注意 `choices` 本身也是一个字典——`"north": "hall"` 表示"往北走会到 hall"。于是"去哪"这件事，变成了一个**查字典**操作：`scenes["entrance"]["choices"]["north"]` 直接得到 `"hall"`。不用写一堆 `if direction == "north": ...`，这就是字典的威力。

> 🤔 **Why 用字典而不是很多个变量？** 如果用 `scene1`、`scene2`……几十个变量，玩家移动时你就得写几十个 `if` 判断"现在在哪"。用字典后，无论古堡有 6 个还是 600 个场景，"移动"的代码**一行都不用改**——数据多了，逻辑不变。这就是"用数据结构组织复杂性"。

---

## 23.3 用函数驱动冒险
光有数据不会动。我们需要几个**函数**把"重复的活"封装起来：显示场景、捡物品、移动。

先不要翻到完整成品。23.3.1 示范“读取场景并显示”，23.3.2 轮到你照着同一模式补完“改变背包”和“改变位置”两个分支。

### 23.3.1 显示当前场景

```python
def show_scene(scene_id):
    """打印一个场景的描述和可走方向。"""
    scene = scenes[scene_id]
    print("\n" + "=" * 40)
    print(scene["desc"])
    # 如果这里有物品、且背包里还没有，提示可以捡
    if scene["item"] and scene["item"] not in inventory:
        print(f"你可以捡起这里的物品：{scene['item']}（输入 'take' 捡起）")
    if scene["choices"]:
        print("可走的方向：")
        for direction, target in scene["choices"].items():   # 遍历所有方向
            print(f"  - {direction}（去 {target}）")
    else:
        print("这里没有别的路了——探险结束！")
```

这里的 `for direction, target in scene["choices"].items():` 正是 [第8章 循环 for](../control-flow/for-loops.md) 的用武之地：不管一个场景有 1 个还是 5 个方向，这段代码都能把它们**逐个**列出来。

### 23.3.2 捡物品 & 移动

```python
def take_item(scene_id):
    """捡起当前场景的物品，放进背包。"""
    scene = scenes[scene_id]

    # TODO 1：同时满足“场景有物品”和“背包里还没有”时，
    # 用 inventory.append(...) 收进背包；否则打印“这里没有可以捡的东西。”
    pass


def go(direction):
    """根据方向移动到下一个场景；走不通就留在原地。"""
    global current
    scene = scenes[current]
    if direction == "take":
        take_item(current)
        return
    if direction == "open":
        # TODO 2：先判断当前场景能否 open，再判断背包里是否有 key。
        # 有钥匙才更新 current；两种失败情况都要给玩家提示。
        pass
        return
    if direction in scene["choices"]:
        current = scene["choices"][direction]
    else:
        print("那个方向走不通，换一个试试。")
```

`go` 先用 `scenes[current]` 查房间，随后又给 `current` 赋值。删掉 `global current` 后，Python 会把整个函数里的 `current` 当成局部变量，查房间时它还没有值。可以把下面三个函数单独存到一个文件里，试试[第 15 章的作用域规则](../functions/scope-recursion.md)。

```python
current = "entrance"

def look():
    print(current)       # 只读，能看到外面的 entrance

def stay_local():
    current = "hall"     # 只给局部变量赋值
    print(current)

def move():
    print(current)       # 先读后写，调用时在这里出错
    current = "hall"

look()
stay_local()
look()                   # 外面仍是 entrance
try:
    move()
except UnboundLocalError:
    print("局部变量 current 还没有值")
```

在 `move` 的第一行加上 `global current`，再在调用后用 `look()` 查看位置。游戏里的 `go` 也要更新外面的房间名。`open` 和普通方向都在 `choices` 里，但开门还要先检查钥匙。

---

## 23.4 主循环：让游戏一直跑下去
基础版每轮先显示场景。如果已到藏宝室，就宣布通关并结束。否则读一条指令，遇到 `quit` 退出，其他指令交给 `go`。

```python
inventory = []        # 背包：用列表存捡到的东西
current = "entrance"  # 当前所在场景，游戏从大门开始

def play():
    print("欢迎来到《迷雾古堡探险》！")
    print("指令：north/south/east/west/down/up 移动，take 捡物品，open 开门，quit 退出。")
    while True:
        show_scene(current)
        if current == "treasure":               # 到达终点
            print("\n通关！你用一把钥匙解开了古堡的秘密。")
            break
        command = input("\n你要怎么做？> ").strip().lower()   # 读玩家输入
        if command == "quit":
            print("下次再来探险吧！")
            break
        go(command)
```

> 📝 **注意** `input("...")` 会**暂停**程序、等你在终端打字，回车后把内容作为字符串返回。`.strip()` 去掉首尾空格，`.lower()` 把大写转小写，这样玩家打 `NORTH` 或 ` north ` 都能正常识别——这是做交互程序的好习惯。

---

## 23.5 完整参考答案（尝试后再看）

展开答案前，先检查你的补全版：在大厅连续输入两次 `take`，背包中只能有一个 `key`；没有钥匙时 `open` 不能进入藏宝室；走不存在的方向时 `current` 保持不变。三项中至少通过两项再对照答案。

把下面的完整程序单独保存为 `adventure.py`。自己组装时只保留 23.2 的场景字典，不要把试走一步的输入代码和作用域实验也放进游戏。按第 0 章验证过的命令运行，Windows 用 `py -3 adventure.py` 或 `python adventure.py`，macOS 用 `python3 adventure.py`。

<details>
<summary>📦 点击展开：adventure.py 完整代码</summary>

```python
"""
迷雾古堡探险 —— 一个用字典 + 函数驱动的互动文字冒险
运行：python adventure.py  （macOS 用 python3 adventure.py）
"""

# ---------- 1. 用字典描述整个古堡 ----------
scenes = {
    "entrance": {
        "desc": "你站在迷雾古堡锈迹斑斑的大门前。冷风灌进脖子里。",
        "choices": {"north": "hall", "east": "garden"},
        "item": None,
    },
    "hall": {
        "desc": "大厅中央的吊灯在摇晃，灯光扫过石砖地面。",
        "choices": {"south": "entrance", "west": "library", "down": "cellar"},
        "item": "key",
    },
    "garden": {
        "desc": "荒废的花园里杂草齐腰。一只乌鸦站在石台上盯着你。",
        "choices": {"west": "entrance"},
        "item": "amulet",                 # 可选收藏品，不影响开门
    },
    "library": {
        "desc": "满墙的书落满灰尘。一本摊开的日记写着：『钥匙能打开地窖的铁门。』",
        "choices": {"east": "hall"},
        "item": None,
    },
    "cellar": {
        "desc": "阴冷的地窖尽头是一扇铁门。门上有一个钥匙孔。",
        "choices": {"up": "hall", "open": "treasure"},
        "item": None,
    },
    "treasure": {
        "desc": "铁门后是一座小小的藏宝室！你找到了古堡的秘宝，成功逃出生天！",
        "choices": {},
        "item": None,
    },
}

# ---------- 2. 玩家状态 ----------
inventory = []
current = "entrance"


# ---------- 3. 函数：显示 / 捡物品 / 移动 ----------
def show_scene(scene_id):
    scene = scenes[scene_id]
    print("\n" + "=" * 40)
    print(scene["desc"])
    if scene["item"] and scene["item"] not in inventory:
        print(f"你可以捡起这里的物品：{scene['item']}（输入 'take' 捡起）")
    if scene["choices"]:
        print("可走的方向：")
        for direction, target in scene["choices"].items():
            print(f"  - {direction}（去 {target}）")
    else:
        print("这里没有别的路了——探险结束！")


def take_item(scene_id):
    scene = scenes[scene_id]
    if scene["item"] and scene["item"] not in inventory:
        inventory.append(scene["item"])
        print(f"你捡起了 {scene['item']}，已放进背包。")
    else:
        print("这里没有可以捡的东西。")


def go(direction):
    global current
    scene = scenes[current]
    if direction == "take":
        take_item(current)
        return
    if direction == "open":
        if "open" in scene["choices"]:
            if "key" in inventory:
                current = scene["choices"]["open"]
            else:
                print("铁门锁着，你需要一把钥匙。")
        else:
            print("这里没有门可以开。")
        return
    if direction in scene["choices"]:
        current = scene["choices"][direction]
    else:
        print("那个方向走不通，换一个试试。")


# ---------- 4. 主循环 ----------
def play():
    print("欢迎来到《迷雾古堡探险》！")
    print("指令：north/south/east/west/down/up 移动，take 捡物品，open 开门，quit 退出。")
    while True:
        show_scene(current)
        if current == "treasure":
            print("\n通关！你用一把钥匙解开了古堡的秘密。")
            break
        command = input("\n你要怎么做？> ").strip().lower()
        if command == "quit":
            print("下次再来探险吧！")
            break
        go(command)


if __name__ == "__main__":
    play()
```

</details>

🛠️ **项目工坊：** 用参考答案核对你补的两个 TODO，只改错误处，不要整段覆盖自己的版本。确认通关后，再继续改出你自己的游戏。

### 从零运行清单

1. 在 VS Code 中打开你的练习文件夹，新建文件并命名为 `adventure.py`；把上面的**完整代码**粘进去，按 <kbd>Ctrl</kbd>+<kbd>S</kbd>（macOS 是 <kbd>Command</kbd>+<kbd>S</kbd>）保存。
2. 选择 VS Code 菜单 **终端 → 新建终端**，确认终端就在 `adventure.py` 所在文件夹。用 23.5 开头适合自己电脑的那一条命令运行。

3. 看到“欢迎来到《迷雾古堡探险》！”就说明游戏启动了。按下面顺序每次输入一条、再按回车，可以稳定通关：

   ```text
   north
   take
   down
   open
   ```

   最后看到“你找到了古堡的秘宝”和“通关！你用一把钥匙解开了古堡的秘密。”就是结束判据；想主动结束可输入 `quit`。

| 常见失败 | 怎么修复 |
|---|---|
| 提示找不到 `adventure.py` | 在 VS Code 终端先确认文件已保存，并让终端进入这个文件所在文件夹后再运行。 |
| 提示 `python` 或 `python3` 找不到 | 在 VS Code 右下角选择本书使用的 Python 解释器，再按当前系统对应命令重试。 |
| 输入后总说“走不通” | 只输入 `north`、`take` 这类单词，不要输入 `go north`；方向和命令要用英文。 |

---

## 23.6 🔍 计算思维聚焦：状态 + 转移

这个游戏藏着计算思维里一个超重要的模式——**状态机（State Machine）**：

- **状态（State）**：你现在在哪个场景（`current`）、背包里有什么（`inventory`）。
- **转移（Transition）**：玩家输入一个方向，`go` 函数按规则把"当前状态"变成"下一状态"。

你会发现，游戏再复杂，本质也就是"状态 + 转移"的不断重复。这种"把世界拆成『现在在哪 + 怎么动』"的思维方式，后面做**算法、AI、游戏、甚至 App** 都会反复用到。你已经不知不觉用上了。

> 💡 **要点** 好的程序不是"写一长串指令"，而是"设计好数据结构（古堡怎么存）+ 几个能复用的函数（怎么动）+ 一个主循环（一直跑）"。本章就是这套套路的迷你样板。

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | 移动函数漏写 `global current` | 先查 `scenes[current]`，后给 `current` 赋值 | 读取尚未赋值的局部变量会触发 `UnboundLocalError` | 在 `go` 开头声明 `global current` |
| 2 | 输入多个单词 | `go north` | `.strip().lower()` 能把 ` NORTH ` 变成 `north`，不会删除 `go ` | 每次只输入一个指令，如 `north`。走不通时留在原地 |
| 3 | 把 `choices` 当成列表用 | `scene["choices"][0]` 想取第一个方向 | `choices` 是字典不是列表 | 用 `for d, t in scene["choices"].items():` 遍历 |
| 4 | 到达终点却没看到结局 | `go(command)` 后立即 `break` | 跳过了下一轮显示 | 基础版每轮先显示场景，若已在藏宝室就结束，不再询问 |
| 5 | 钥匙判定永远失败 | 写了 `if "key" in inventory`但从不 `append` | 玩家没真正把钥匙装进背包 | 在 `hall` 场景走 `take` 触发 `inventory.append("key")` |

---

## 本章回顾

### 要点速查

| 概念 | 要点 | 为什么重要 |
|------|------|------------|
| 字典存场景 | 外层字典键=场景名，内层含 `desc`/`choices`/`item` | 数据集中管理，加场景不改逻辑 |
| `choices` 也是字典 | `"north": "hall"` 让"去哪"变成查字典 | 免写一堆 `if`，扩展性好 |
| 函数封装 | `show_scene`/`take_item`/`go` 各管一件事 | 逻辑清晰、可复用、好调试 |
| `global` 状态 | 改函数外的 `current` 要声明 `global` | 否则报 `UnboundLocalError` |
| 状态机思维 | 状态(`current`+`inventory`) + 转移(`go`) | 复杂交互程序的通用骨架 |

### 常见问题

**Q1: 我想加更多场景，难吗？**
> A: 不难。只要在 `scenes` 里再加一个键值对，并在相邻场景的 `choices` 里补上"怎么走到它"。`go`、`show_scene` 一行都不用改——这就是字典方案的可扩展性。

**Q2: 玩家输入大小写或带空格怎么办？**
> A: 用 `input(...).strip().lower()` 归一化（去空格、转小写），再交给 `go`。这样 ` NORTH `、`North`、`north` 都等效。

**Q3: 能不能做成"打怪/血量"那种更硬核的游戏？**
> A: 可以。给玩家状态加一个 `hp` 变量（也是字典或整数），在 `go` 或专门的函数里根据场景扣血；关键是要让**主循环**也检查 `hp <= 0` 并 `break`——只让扣血函数 `return` 只能停下这一步，游戏不会真正结束。骨架不变，只是状态更丰富。

### 延伸阅读

- **[第24章 数据小分析](data-analysis.md)** 继续用字典和列表，但把"场景"换成"真实数据"，练统计与可视化。
- **[第25章 算法挑战擂台](algorithm-arena.md)** 会在"能跑的小项目"之外，正式上算法题——搜索/排序/递归，正是竞赛底子。
- **[第26章 下一步去哪？](next-steps.md)** 给你几条把本书能力继续放大的路线（竞赛 / AI / Web / 开源）。

---

## 随堂练习

1. **加一座塔**　在古堡的图书馆上方加一座塔，要求能原路返回。需要改哪两处？检查每个出口的目的地都存在，并实际走一趟。
2. **两种结局**　让带着护身符的玩家通关时看到不同的文字。没有护身符也能获胜。分别写出能触发这两个结局的指令序列。

[核对两道题的解法](../appendices/appendix-e.md#第23章项目一互动文字冒险)

**快速自测**

<details>
<summary id="加练-23a--新增房间-">只加入 <code>library → tower</code> 的出口，却忘了添加 <code>tower</code> 这个场景，怎样在游戏开始前查出来？</summary>

逐个检查 `scene["choices"].values()` 中的目的地是否都在 `scenes` 里。这样玩家第一次走到塔前就不必碰到 `KeyError`。

</details>

<details>
<summary id="加练-23b--背包检查-">玩家是否有钥匙，应该查哪个数据？</summary>

查背包列表/集合，比如 `"key" in inventory`。不要只看当前场景。

</details>

<details>
<summary id="加练-23c--命令解析-">玩家输入 <code>take key</code>，你会怎样拆出动作和物品？</summary>

用 `parts = command.split()`，动作是 `parts[0]`，物品可能是 `parts[1]`。还要处理输入不完整的情况。

</details>

## 选做题 {#practice-problems}

先保存一个能通关的版本。每改一次地图或道具规则，就从入口重走一遍，确认原来的路仍然走得通。

### 选做 23.1 · 加一个"暗道"场景 {#problem-23-1}

在 `scenes` 里新增一个场景 `secret`（比如"墙上的暗格，里面藏着一张藏宝图"），并让 `library` 可以通过 `north` 走到它。要求：不改 `go` / `show_scene` 任何一行。

<details>
<summary>查看参考解答</summary>

在完整程序的 `scenes` 字典定义之后、调用 `play()` 之前加入下面两条赋值。

```python
# 1) 在现有 scenes 字典里新增一个场景
scenes["secret"] = {
    "desc": "墙上的暗格轻轻弹开，里面散发着旧纸的气味。",
    "choices": {"south": "library"},
    "item": "map",
}

# 2) 给已有 library 场景新增一条路
scenes["library"]["choices"]["north"] = "secret"
```

**要点**
- `go` 靠 `direction in scene["choices"]` 工作，新方向自动生效。
- 这就是"数据驱动"：加内容不必改代码。

</details>

### 选做 23.2 · 给游戏加"血量" {#problem-23-2}

给玩家加一个 `hp = 3`。设定：在 `garden`（花园）里若不先 `take` 护身符 `amulet` 就向 `west` 离开，会被乌鸦啄一下，`hp` 减 1；`hp` 到 0 就游戏结束。提示：在 `go` 里对 `garden` 的离开做特殊判断。

<details>
<summary>查看参考解答</summary>

把完整程序中从 `def go(direction):` 到 `play` 函数末尾的部分换成下面这段。保留文件最后启动游戏的两行。先处理拾取和开门，再判断普通移动会不会扣血。

```python
hp = 3

def go(direction):
    global current, hp
    scene = scenes[current]
    if direction == "take":
        take_item(current)
        return
    if direction == "open":
        if "open" in scene["choices"]:
            if "key" in inventory:
                current = scene["choices"]["open"]
            else:
                print("铁门锁着，你需要一把钥匙。")
        else:
            print("这里没有门可以开。")
        return
    if direction not in scene["choices"]:
        print("那个方向走不通，换一个试试。")
        return
    if current == "garden" and direction == "west" and "amulet" not in inventory:
        hp -= 1
        print(f"乌鸦啄了你一下！hp 剩 {hp}")
        if hp <= 0:
            print("你被啄晕了，探险失败……")
            return
    current = scene["choices"][direction]


def play():
    print("欢迎来到《迷雾古堡探险》！")
    print("指令：north/south/east/west/down/up 移动，take 捡物品，open 开门，quit 退出。")
    while True:
        if hp <= 0:
            break
        show_scene(current)
        if current == "treasure":
            print("\n通关！你用一把钥匙解开了古堡的秘密。")
            break
        command = input("\n你要怎么做？> ").strip().lower()
        if command == "quit":
            print("下次再来探险吧！")
            break
        go(command)
```

`go` 会给 `hp` 和 `current` 赋值，所以声明这两个全局变量。`play` 只读它们。`go` 里的 `return` 只会结束这次移动，下一轮开头的 `break` 才结束游戏。

每行从入口重新开局，每次输入一个单词。检查生命值的同时，也试试原来能走的路。

| 指令顺序 | 最后所在房间 | 背包 | hp | 结果 |
|---|---|---|---|---|
| `east take west` | 入口 | 护身符 | 3 | 免伤 |
| `north down open` | 地窖 | 空 | 3 | 门仍锁着 |
| `north take take down open` | 藏宝室 | 一把钥匙 | 3 | 通关 |
| `east west east west east west` | 花园 | 空 | 0 | 失败，不再询问 |

</details>

### 选做 23.3 · 让胜利条件更讲究 {#problem-23-3}

沿用 23.1 的暗道和藏宝图。玩家必须同时拥有 `key` 和 `map` 才能通关。若只拿钥匙进藏宝室，提示“还差藏宝图”，并把玩家送回 `cellar`。

<details>
<summary>查看参考解答</summary>

替换 `play` 函数。藏宝室的描述已经说出了结局，所以先检查背包，再决定显示哪个房间。如果还做了 23.2，保留 `while True:` 下第一项 `if hp <= 0: break` 检查。

```python
def play():
    global current
    print("欢迎来到《迷雾古堡探险》！")
    print("指令：north/south/east/west/down/up 移动，take 捡物品，open 开门，quit 退出。")
    while True:
        if current == "treasure":
            if not {"key", "map"}.issubset(inventory):
                print("还差藏宝图，你被弹回地窖。")
                current = "cellar"
                continue
            show_scene(current)
            break
        show_scene(current)
        command = input("\n你要怎么做？> ").strip().lower()
        if command == "quit":
            print("下次再来探险吧！")
            break
        go(command)
```

先输入 `north take down open`，应回到地窖，屏幕上还没有结局。接着输入 `up west north take south east down open`，这次才会显示一次藏宝室的描述。`continue` 让缺图的玩家从地窖继续，`break` 让通关的玩家不必再输入命令。

</details>

### 选做 23.4 · 把古堡画成"可玩地图文件" {#problem-23-4}

把 `scenes` 字典单独存成 `castle.json`（用 `json` 模块），让 `adventure.py` 启动时 `open` 读进来。这样"改地图"连代码文件都不用碰。写出读写两处关键代码。

<details>
<summary>查看参考解答</summary>

**思路** 字典和 JSON 天然对应，`json.dump` / `json.load` 互转。

```python
import json

# 保存地图（只需做一次）
with open("castle.json", "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

# 启动时读取
with open("castle.json", encoding="utf-8") as f:
    scenes = json.load(f)
```

**要点**
- `ensure_ascii=False` 保证中文不被转成 `\uXXXX`。
- 数据外置后，策划（设计关卡的人）和程序（跑游戏的人）可以分工——这是真实游戏开发的做法。

</details>

---

> 💡 **记住这一句：** 一个游戏不是"一长串指令"，而是"状态 + 转移"的不断重复——把世界装进字典，你就握住了造物主的笔。
