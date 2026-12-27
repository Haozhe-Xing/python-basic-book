<div style="display:flex; gap:12px; margin-bottom:24px; flex-wrap:wrap; align-items:center;">
  <span style="background:#f0f4ff; color:#4A6CF7; padding:4px 12px; border-radius:20px; font-size:0.85em; font-weight:600; border:1px solid rgba(74,108,247,0.2);">📖 第0章</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">约 25 分钟</span>
  <span style="background:#f0fdf4; color:#16a34a; padding:4px 12px; border-radius:20px; font-size:0.85em; border:1px solid rgba(22,163,74,0.2);">入门</span>
</div>

# Chapter 0: 安装开发环境：Python + VS Code（Windows / Mac 分讲）

想接着改摩天轮的票数，可以直接打开[第 1 章](hello-python.md)，在代码旁点**编辑**和**运行**。

如果你想把程序保存在自己的电脑上，请安装 **Python 3.10 或更高版本**。这一章的目标是把同一个文件运行两次，第二次能看到自己改过的结果。

---

## 0.0 两条路怎么选

<div style="text-align:center; margin:20px 0;">
<svg width="600" height="200" viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
  <defs>
    <marker id="ar" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#4A6CF7"/></marker>
  </defs>
  <rect x="20" y="20" width="250" height="70" rx="8" fill="#e8ecff" stroke="#4A6CF7" stroke-width="2"/>
  <text x="145" y="50" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">路 A：在书中运行</text>
  <text x="145" y="72" text-anchor="middle" font-size="13" fill="#64748b">试着改一行，再看输出</text>
  <rect x="330" y="20" width="250" height="70" rx="8" fill="#dcfce7" stroke="#10b981" stroke-width="2"/>
  <text x="455" y="50" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">路 B：本地环境</text>
  <text x="455" y="72" text-anchor="middle" font-size="13" fill="#64748b">装好长期写代码 / 参赛</text>
  <line x1="270" y1="55" x2="328" y2="55" stroke="#4A6CF7" stroke-width="2" marker-end="url(#ar)"/>
  <text x="300" y="190" text-anchor="middle" font-size="13" fill="#64748b">建议：先用路 A 尝鲜，再回头走路 B</text>
</svg>
<p>先试几行代码，等需要保存文件或画图时再安装。</p>
</div>

- **在书中运行**。网页版带有**运行**按钮的例子，可以在本页编辑、运行和重置。直接双击打开离线书页时，请用本地 Python 运行，或改用网页版。
- **在电脑上运行**。要保存多个文件或用 `turtle` 画图，先看 0.1 的 VS Code 设置，再按系统选择 0.2（Windows）或 0.3（macOS）。

> 做完本章，在电脑里找到刚才改过的文件，再次打开它。程序关掉之后，还能找回上次的修改，这就是保存文件的好处。

---

## 0.1 先安装 VS Code（Windows / macOS 都要做）

先记住一个非常重要的分工：**VS Code 不是 Python 本身。**

| 角色 | 它像什么 | 你要做什么 |
|------|---------|------------|
| VS Code | 写作本 | 用它创建、保存、阅读代码 |
| Python | 翻译官 | 真正把代码变成电脑能执行的命令 |
| Python 扩展 | 连接线 | 让 VS Code 找到 Python、提示代码并一键运行 |

所以安装顺序是：**先装 VS Code → 再装 Python → 回到 VS Code 装 Python 扩展 → 写 `hello.py`。** 不要漏掉中间的“扩展”。

### 步骤 1：只从官网下载 VS Code

打开浏览器，输入 **`code.visualstudio.com/download`**。页面会自动展示 Windows、Mac 和 Linux 三个大按钮；你只点自己电脑对应的那个。

![VS Code 官方下载页面：Windows 和 Mac 下载按钮](../images/vscode-setup/01-vscode-download-page.png)

> 图源：Visual Studio Code 官方下载页（访问日期：2026-09）。**不要**在搜索广告、软件管家或不认识的下载站里下载。

- **Windows**：点蓝色的 **Windows** 按钮，下载完成后双击 `.exe` 安装包；初学者选 **User Installer** 即可。
- **Mac**：点蓝色的 **Mac** 按钮，下载完成后会得到 `.dmg` 文件；打开它，把 **Visual Studio Code** 图标拖进 **Applications（应用程序）** 文件夹。

> 💡 **小朋友检查点：** 安装完成后，能在“开始菜单”（Windows）或“应用程序”（Mac）里找到蓝色的 VS Code 图标，就说明这一关过了。

### 步骤 2：第一次打开，先打开一个专用文件夹

不要把练习散落在桌面。先建一个英文名字的文件夹，例如 `python_practice`，再在 VS Code 顶部菜单点击：**File（文件）→ Open Folder...（打开文件夹）**，选中它。

如果弹出“是否信任这个文件夹”，只有当它是**你自己刚建的文件夹**时才点信任；陌生人发来的代码先不要信任。

### 步骤 3：安装 Python 扩展（最容易漏的一步）

打开左侧的 **Extensions（扩展）** 图标，在搜索框输入 `Python`。点开名字叫 **Python**、发布者是 **Microsoft** 的结果，点击绿色 **Install（安装）**。装好后按钮会变成“已安装”或 “Disable”。

![真实 VS Code 截图：扩展商店中由 Microsoft 发布的 Python 扩展](../images/vscode-setup/02-python-extension.png)

> 图源：Visual Studio Code 官方文档《Extension Marketplace》（真实界面截图，访问日期：2026-09）。截图中的按钮显示为 `Disable`，是因为该扩展已经安装；你的电脑第一次安装时这里显示 `Install`。

你只需核对两件事：**扩展名是 Python，发布者是 Microsoft**。不要随便安装名字很像、来源不明的扩展。

### 步骤 4：新建 `hello.py`（真实截图跟着做）

等后面的 Python 安装完成，再回到 VS Code。

**4.1 点击新建文件按钮**

打开 `python_practice` 文件夹后，左侧“资源管理器”最上方有一排小图标。点击像“一张纸加号”的 **New File（新建文件）** 按钮。红框圈出的就是真实 VS Code 里的位置。

![真实 VS Code 截图：资源管理器中的 New File 新建文件按钮](../images/vscode-setup/03-new-python-file.png)

> 图源：Visual Studio Code 官方 Python 教程（真实界面截图，访问日期：2026-09）。你的 VS Code 若是中文界面，图标位置相同。

**4.2 输入文件名 `hello.py` 并按回车**

注意最后的 **`.py`** 不能少：它是在告诉 VS Code“这是 Python 文件”。创建后，文件会出现在左侧，右边会打开可以写代码的页面。

![真实 VS Code 截图：hello.py 已创建并在编辑器中打开](../images/vscode-setup/04-hello-file-created.png)

> 图源：Visual Studio Code 官方 Python 教程（真实界面截图，访问日期：2026-09）。

**4.3 输入代码并保存**

在右边大编辑区输入下面一行，再按 `⌘S`（Mac）或 `Ctrl+S`（Windows）：

```python
print("你好，Python！")
```

**4.4 选择 Python 解释器**

点击 VS Code 窗口右下角的 Python 版本号，选择你刚验证过的 Python 3.10 或更高版本。列表里若有多个解释器，核对版本号和路径。

![真实 VS Code 截图：选择 Python 解释器](../images/vscode-setup/05-select-interpreter.png)

> 图源：Visual Studio Code 官方 Python 教程。图中选中了 Python 3.10.5。你电脑上的路径和版本号可能不同。

**4.5 点击右上角的 ▶ 运行**

保存后，看编辑区右上角的三角形 **▶ Run Python File** 按钮，点它一次。不要点左侧边栏的三角形，那是“调试”入口；我们现在只运行。

![真实 VS Code 截图：右上角的 Run Python File 按钮](../images/vscode-setup/06-run-python-file.png)

> 图源：Visual Studio Code 官方 Python 教程（真实界面截图，访问日期：2026-09）。截图里的示例文字不同，但运行按钮位置完全相同。

**4.6 在下方终端检查结果**

VS Code 会自动在下方打开“终端”。看到 `你好，Python！` 就通关了；官方截图中的输出是 `Roll a dice!`，因为它运行的是另一个示例文件。

![真实 VS Code 截图：运行结果显示在终端中](../images/vscode-setup/07-terminal-output.png)

> 图源：Visual Studio Code 官方 Python 教程（真实界面截图，访问日期：2026-09）。

> 📝 **关于本章的图：** 全部来自 VS Code 与 Python 官方文档的**真实界面**，语言以英文（macOS）为主。Windows 上的按钮位置和文字会略有差别，**但步骤顺序完全一样**。本书凡是没配实拍图的地方（例如 Windows 安装向导、uv 的终端输出），一律用"你应该看到什么"的文字核对点代替——**不会用手绘示意图冒充真实截图**。

> 🐛 **如果右上角没有 ▶：** 先确认文件名是 `hello.py`，再确认 Python 扩展已经装好；不行就按 `⌘⇧P`（Mac）或 `Ctrl+Shift+P`（Windows），搜索并运行 `Python: Select Interpreter`，选择 Python 3.10 或更高版本。

---

## 0.2 Windows 专享：安装 Python

**步骤 1　检查电脑上已有的解释器**

新开 PowerShell，分别运行下面两条命令。只要有一条显示 Python 3.10 或更高版本，就记住它，跳到步骤 3。

```text
py -3 --version
```

```text
python --version
```

**步骤 2　根据结果选择安装方式**

- 如果打开了商店，Windows 可能只是把 `python` 这个名字转给了商店。搜索系统设置中的“管理应用执行别名”，查看它指向哪个应用，再确认是否安装了 Python 运行时。
- 如果没有合适的解释器，可从 [python.org](https://www.python.org/downloads/windows/) 或 Microsoft Store 获取同一个 Python Install Manager。安装管理器后，在新终端中用 `py list` 查看可用版本。缺少运行时时，按管理器提示安装，例如用 `py install 3.13` 安装 Python 3.13。
- 如果你使用传统安装程序，界面上有 `Add python.exe to PATH` 时可勾选，再点 `Install Now`。PATH 是终端查找命令的目录列表。没有这个选项时，按所用安装方式的提示操作。

**步骤 3　验证你将使用的命令**

安装后新开 PowerShell，重试步骤 1。假如只有 `py -3 --version` 显示合适的版本，后面就用 `py -3` 进入交互解释器，用 `py -3 hello.py` 运行文件。若两条命令都失败，对照 [Windows 安装说明](https://docs.python.org/3/using/windows.html) 检查运行时、应用执行别名和 PATH。

**下一步 — 回到 VS Code**
Python 验证成功后，回到上面的 [0.1 步骤 3](#01-先安装-vs-codewindows--macos-都要做)：安装 **Python（Microsoft）** 扩展；再按步骤 4 创建并运行 `hello.py`。

> 📝 **注意** 路径里有空格时，终端命令要用英文引号包住，例如 `cd "C:\我的代码\python practice"`。中文路径通常可以使用；为了让初学练习更容易找到，建议统一放在短路径（例如 `C:\python_practice` 或 `~/python_practice`），不要层层嵌套在桌面深处。

---

## 0.3 macOS 专享：安装 Python
先打开“终端”，输入 `python3 --version`。已有 Python 3.10 或更高版本就可以直接验证。

**步骤 1　需要安装时**

从 [Python 的 macOS 下载页](https://www.python.org/downloads/macos/) 选择适合自己系统的 `.pkg` 安装包，按提示安装。保留系统提供的工具。
（进阶可选：用 Homebrew 在终端执行 `brew install python`，适合以后想玩更硬核工具的同学。）

**步骤 2 — 验证（注意 python3！）**
打开 **终端**（Launchpad 搜"终端"），输入：

```bash
python3 --version
```

> 🤔 **Why `python3` not `python`?** macOS 上 `python` 可能不存在，也可能指向你自己配置的其他环境，不能用它判断是否装好了 Python 3。**记住：Mac 上检测版本一律用 `python3 --version`。**

看到 Python 3.10 或更高版本即可。若版本仍然太低，用 `which python3` 核对终端找到的路径，并检查 VS Code 选中的解释器。

**下一步 — 回到 VS Code**
Python 验证成功后，回到上面的 [0.1 步骤 3](#01-先安装-vs-codewindows--macos-都要做)，安装 **Python（Microsoft）** 扩展；接着按步骤 4 写下 `hello.py` 并点击右上角的 ▶。

> 💡 **小技巧** 装完若 `python3` 仍找不到，重开终端或重启 VS Code 再试——新开的终端才会读取刚更新的系统配置。

---

## 0.4 验证安装是否成功（两系统通用）
不管 Windows 还是 Mac，装完都做这 3 步确认：

| 检查 | Windows | macOS |
|------|---------|--------|
| 看版本 | `py -3 --version` 或 `python --version` | `python3 --version` |
| 进交互 | 用上一步符合要求的 `py -3` 或 `python` | `python3` |
| 算一下 | 在 `>>>` 后输入 `17 // 4`，应得 `4`。输入 `exit()` 退出 | 同左 |

再把 `print(17 // 4)` 保存到 `check.py`，运行后也应看到 `4`。如果屏幕上一片空白，看看文件里是不是只写了 `17 // 4`。

把 `17` 改成 `20`，保存后再运行。看到 `5`，就可以去[第 1 章](hello-python.md)了。后面的工具等到需要安装第三方库时再学。

![Windows 与 macOS 安装要点对比](../images/windows-vs-mac-install.svg)

先用图中对应的命令检查版本，再核对 VS Code 选中的解释器。两处都要满足 Python 3.10 的最低要求。

---

## 0.5 （推荐）用 uv 管理项目、环境与第三方包

前面你已经能写并运行一个 `hello.py`。但当一个项目开始用到 `rich`、`pandas`、`pygame` 这类第三方库时，会出现一个新问题：**这个项目装的库，会不会和另一个项目打架？**

`uv` 就是 Python 项目的“装备管理员”。这里用它做四件事：

| 它负责什么 | 它帮你做的动作 | 你得到什么 |
|---|---|---|
| 创建项目 | `uv init` | 一套整齐的项目骨架 |
| 隔离环境 | 自动创建 `.venv` | 每个项目有自己的 Python 和库，不互相干扰 |
| 管理依赖 | `uv add 包名` | 记录项目需要什么库，换电脑也能复现 |
| 运行程序 | `uv run 文件名.py` | 自动使用正确环境运行，不必手动激活环境 |

> 💡 **先说结论：** 你现在不用死记全部命令，但建议在完成第 1 章后把 uv 装好。从此以后，做每个稍微正式一点的小项目都用它；依赖统一用 `uv add` 加入项目环境。

### 0.5.1 安装 uv：只选自己系统的一条命令

先打开 VS Code 的终端：顶部菜单 **Terminal（终端）→ New Terminal（新建终端）**。然后按自己的电脑复制一条命令并按回车。

| 系统 | 安装工具 | 使用条件 |
|---|---|---|
| macOS | Homebrew | 已经安装 Homebrew |
| macOS | 官方 shell 脚本 | 没有 Homebrew |
| Windows | WinGet | PowerShell 能找到 `winget` |
| Windows | 官方 PowerShell 脚本 | 没有 WinGet |

下面四种方式只选一种。脚本命令会下载并执行安装程序，运行前请核对 [uv 官方安装说明](https://docs.astral.sh/uv/getting-started/installation/) 和网址。

**macOS，使用 Homebrew**

```bash
brew install uv
```

**macOS，使用官方脚本**

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

**Windows，在 PowerShell 使用 WinGet**

```text
winget install --id=astral-sh.uv -e
```

**Windows，在 PowerShell 使用官方脚本**

```text
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

安装后**关掉当前终端，再新建一个终端**，输入：

```bash
uv --version
```

看到 `uv` 和版本号就成功了。若找不到命令，先重开 VS Code，再检查安装输出中有没有报错或更新 PATH 的提示。

> ⚠️ **安全习惯：** 上面的链接都指向 uv 官方域名 `astral.sh`。不要复制博客、群聊或短视频评论区里来源不明的安装命令。

### 0.5.2 第一个 uv 项目：只做一次完整流程

下面我们创建一个叫 `my_first_uv_project` 的小项目。所有命令都在 VS Code 的终端中输入；每敲一行、按一次回车，再输入下一行。

普通应用项目和打包项目的目录看起来可能不同。无论哪种布局，都先找 `pyproject.toml`，它所在的文件夹就是这次练习的项目根目录。

**第 1 步：创建项目文件夹**

```bash
uv init my_first_uv_project
```

这一步只是**在磁盘上新建了一个文件夹**，里面出现这些文件：

| 文件 / 文件夹 | 先这样理解 |
|---|---|
| `pyproject.toml` | 项目的“配方单”：项目名字、Python 要求、需要哪些第三方库都写在这里 |
| `.python-version` | 告诉 uv 这个项目优先使用哪一个 Python 版本 |
| `main.py` 或 `src/` | 普通应用通常有 `main.py`。打包项目的源码通常在 `src/` 里 |
| `README.md`、`.gitignore` | 说明文件和版本控制忽略清单，暂时不用管 |

> 只做初始化时，通常还看不到 `.venv` 和 `uv.lock`。第一次同步项目环境时，`uv add` 或 `uv run` 都可能创建它们。

**第 2 步：让 VS Code 打开这个新文件夹**

终端里的 `cd my_first_uv_project` 只改变**终端**所在的位置，**不会**让 VS Code 左侧的文件区跟着切过去。必须显式打开：

菜单 **文件 → 打开文件夹…**，选中 `my_first_uv_project` 再确定。

打开后核对两件事：

- 左侧文件区能看到第 1 步列出的那几个文件；
- 在这个文件夹里新建终端，输入 `dir`（Windows）或 `ls`（macOS），确认列出的文件中也有 `pyproject.toml`。

> ⚠️ **别跳过这一步。** 如果 VS Code 还停在上一层文件夹就新建 `main.py`，文件会落在错误的位置，后面 `uv run main.py` 会提示找不到文件。

**第 3 步：给项目添加一个真实的第三方库**

我们用 `rich` 做演示：它能让终端输出更漂亮。输入：

```bash
uv add rich
```

`uv add rich` 把依赖写进 `pyproject.toml`，更新锁文件 `uv.lock`，并把库安装到项目环境。如果之前还没同步，这时通常能看到新建的 `.venv`。运行 `uv run python --version`，确认项目用的是 Python 3.10 或更高版本。

> 📝 **关键理解：** `.venv` 不是多余文件夹。它就是“这个项目专用的 Python 小房间”。项目 A 装 `rich`，不会让项目 B 突然多出 `rich`。

**第 4 步　编辑项目根目录里的 `main.py`**

先看 `pyproject.toml` 旁边有没有 `main.py`。有就打开它，替换初始化生成的示例内容。没有才在根目录新建 `main.py`，保留原来的 `src/`。把下面的代码保存进去。

```python
from rich import print

print("[bold green]你好，uv！[/bold green]")
```

第一行的意思是“使用刚才安装的 `rich` 工具”；第二行会打印一句绿色加粗的话。

**第 5 步：让 uv 运行代码**

回到 VS Code 终端，输入：

```bash
uv run main.py
```

`uv run` 会先确认“项目依赖和环境是否仍然匹配”（需要时自动补齐），然后再执行代码。你应该看到绿色的：

```text
你好，uv！
```

> 💡 **为什么用 `uv run main.py` 而不是 `python main.py`？** 因为 `uv run` 保证用的是**这个项目 `.venv` 里的解释器和库**；直接敲 `python` 有可能用到电脑上另一个 Python，于是莫名其妙地报 `No module named 'rich'`。

### 0.5.3 让 VS Code 用上项目自己的解释器

此时 VS Code 已经打开了 `my_first_uv_project`。点击右下角的 Python 版本号；在列表里选择路径中含有 **`.venv`** 的那一项——例如 macOS 常见路径形如 `.venv/bin/python`，Windows 常见路径形如 `.venv\Scripts\python.exe`。

这样做以后，编辑器的补全、报错提示和右上角 ▶ 运行按钮，都会使用这个项目自己的库。若 `from rich import print` 下面出现红色波浪线，先核对编辑器选中的解释器路径，再检查项目中是否已添加 `rich`。

> **找不到 `.venv` 时**，先确认终端和编辑器都打开了含 `pyproject.toml` 的目录。运行 `uv run python -c "import sys; print(sys.executable)"`，查看解释器路径。若命令成功，在 `Python: Select Interpreter` 中选这条路径。若失败，先处理终端给出的错误。

### 0.5.4 最常见的 4 个问题

| 现象 | 最可能原因 | 直接修复 |
|---|---|---|
| `uv: command not found` / “不是内部或外部命令” | 安装后旧终端没有刷新 PATH | 关掉终端并新建；还不行就重启 VS Code |
| `No module named 'rich'` | 当前解释器的环境里没有这个包 | 确认终端中能列出项目的 `pyproject.toml`，执行 `uv add rich` 后用 `uv run main.py` 测试 |
| VS Code 把 `rich` 标红 | 解释器选错了 | 右下角选择 `.venv` 里的 Python |
| 想把项目发给同学 | 只把 `.py` 文件发过去了 | 连同 `pyproject.toml` 和 `uv.lock` 一起发；同学执行 `uv sync` 即可装出同样环境 |

> 📝 **兼容说明：** 本书新项目统一使用 `uv add` + `uv run`。只有维护未使用 uv 的旧项目时，才使用 `python -m pip install 包名`；这种写法能明确调用当前 Python 对应的 pip，不使用容易指错环境的裸 `pip` / `pip3`。

---

## 常见错误与修正

| # | 误区 | 示例 | 为什么错 | 修正 |
|---|------|------|---------|------|
| 1 | Windows 找不到 `python` | 终端无法识别命令 | 命令名可能没有指向解释器 | 在新终端试 `py -3 --version`，再检查运行时和 PATH |
| 2 | 把商店窗口当成安装成功 | 输入 `python` 后商店打开了 | 应用执行别名可能只负责引导安装 | 核对别名和运行时，重开终端检查版本 |
| 3 | macOS 用 `python` 检测版本 | `python` 可能不存在或指向其他用户环境 | 不能确认 Python 3 是否可用 | 检测版本一律用 `python3 --version` |
| 4 | macOS 选错解释器 | VS Code 与终端版本不同 | 两处可能使用不同的路径 | 用 `which python3` 查路径，在编辑器里选合适的版本 |
| 5 | 路径带空格却没加引号 | `cd C:\我的代码\python practice` | 空格会把命令拆成多段 | 用引号包住路径，如 `cd "C:\我的代码\python practice"`；练习也可放短路径 |

---

## 本章回顾

### 要点速查

| 概念 | 要点 | 为什么重要 |
|------|------|------------|
| 两条路 | 在书中试运行，或在本地保存文件 | 需要画图窗口时用本地 Python |
| Windows 关键 | 试 `py -3` 和 `python` 的版本命令 | 选择能启动 Python 3.10 或更高版本的命令 |
| macOS 关键 | 用 `python3 --version` 检测 Python 3 | `python` 可能不存在或指向其他用户环境 |
| 验证三连 | 版本 / 交互 `>>>` / 打印测试 | 装没装好，三步走一遍就知道 |
| 包管理 | `uv add` 添加依赖，`uv run` 运行程序 | 隔离项目环境并记录依赖 |

### 常见问题

**哪些练习需要先安装？**
> 看到**运行**按钮就可以直接在书页里试。练习保存文件、读写项目目录或打开海龟画图窗口时，请使用自己的电脑。

**Q2: 从 Microsoft Store 装的可以用吗？**
> A: 可以。先确认启动的是解释器。能用合适的版本运行 `hello.py` 就可以继续。如果只打开了商店，按 0.2 检查别名和运行时。

**Q3: Mac 上 `python3` 还是找不到？**
> A: 先确认步骤 1 真的装完了；然后**重开终端**（或重启 VS Code）。还不行就搜 "Mac python3 command not found" 按官方指引排查。

**Q4: 版本号是 3.10 / 3.11 也行吗？**
> A: 可以。第 16C 章会写 `int | None`，这种类型提示需要 Python 3.10 或更高版本。

### 延伸阅读

- [第 1 章](hello-python.md)先在书中练习 `print`，再用本地 Python 画出一个正方形。
- **第四篇 · 模块与标准库** 正式讲用 `uv` 管理第三方库，并带你用别人写好的"积木"；`python -m pip` 只作为旧项目兼容方式说明。
- **第六篇 · 下一步去哪？** 会给出竞赛、AI、Web 等多条路线，那时本地环境就是你的主战场。

---

## 随堂练习

1. **验证一次修改**　把两行代码存为 `sign.py`，让第一行输出 `Open`，第二行输出 `9`。怎样只改一个数字，就能确认自己运行的是刚保存的文件？
2. **找到运行的文件**　编辑器里写的是 `Gate B`，终端却还在显示 `Gate A`。先怀疑文件没保存，再怀疑运行了别的同名文件。你会分别怎么查？

[核对两道题的解法](../appendices/appendix-e.md#第0章安装开发环境python--vs-codewindows--mac-分讲)

**快速自测**

<details>
<summary id="加练-0a--帮同学选路线-">同学想先试一行 <code>print</code>，随后要把作品保存成 <code>.py</code> 文件。两步各用哪种环境？</summary>

先在书中点**运行**检查输出。再把代码复制到本地编辑器，保存为 `.py` 文件，在终端运行。

</details>

<details>
<summary id="加练-0b--path-迷路修复-">Windows 上输入 <code>python</code> 提示“不是内部或外部命令”。你会再试哪条命令？根据结果决定下一步。</summary>

在新终端试 `py -3 --version`。版本满足要求就用 `py -3`。若也找不到，检查是否安装了运行时、别名是否可用。使用传统安装器时再核对 PATH 选项。

</details>

## 选做题 {#practice-problems}

前两题在本地完成。还没安装 Python，可以先读第三题，看看命令、解释器和文件夹分别会影响什么。

### 选做 0.1 · 查看你的 Python 版本 {#problem-0-1}

在终端（Windows 用 `cmd`，Mac 用"终端"）输入版本命令，把看到的版本号写下来。

Windows 可试下面的命令。若你选用的是 `python`，则输入 `python --version`。

```text
py -3 --version
```

在 macOS 终端输入

```bash
python3 --version
```

**输出示例** `Python 3.12.1`（具体数字看你装的版本）

<details>
<summary>查看参考解答</summary>

写下命令和它显示的版本。Python 3.10 或更高版本符合本书要求。较低版本也会显示版本号，但不能直接运行后面的全部类型提示示例。

</details>

### 选做 0.2 · 打印一句问候 {#problem-0-2}

在 VS Code（或在线环境）新建 `hello.py`，写入下面代码并运行，把输出抄下来。

**输入示例**
```python
print("你好，Python！")
```
**输出示例** `你好，Python！`

<details>
<summary>查看参考解答</summary>

**思路** 验证"写文件 → 运行 → 看到输出"这条完整链路通不通。

```python
print("你好，Python！")   # 运行时，引号里的内容会被原样打印
```

**要点**
- `print(...)` 是让电脑"说一句话"的命令。
- 若运行没反应或报错，检查文件后缀是不是 `.py`、引号是不是英文引号。

</details>

### 选做 0.3 · 排查命令、解释器与工作区设置 {#problem-0-3}

下面三位同学都卡住了。请分别说出**最可能的原因**和你建议的**下一步动作**（不用真的重做一遍，先在纸上写出判断）。

1. Windows 同学敲 `python --version`，终端回一句"不是内部或外部命令"。
2. 同学在 `my_first_uv_project` 里运行 `python main.py`，报 `No module named 'rich'`。
3. 同学说自己"完全按教程走了 `uv run main.py`"，但 VS Code 左侧从头到尾都**没有出现过 `.venv` 文件夹**。

<details>
<summary>查看参考解答</summary>

**思路** 这三题对应的正是本章最容易踩的三个坑——PATH、解释器、项目工作区。

**① 检查能启动哪个解释器**

重开终端试 `py -3 --version`。有合适的版本就用 `py -3`。都失败时，按 0.2 检查运行时、应用执行别名和 PATH。

**② 查清哪一个环境装了库**

先在项目根目录运行 `uv run main.py`。若它能运行，原来的 `python` 很可能选了其他环境。若仍缺包，检查 `pyproject.toml` 中是否列出 `rich`，必要时执行 `uv add rich`。

**③ 对照终端和左侧文件区**

先看 `uv run main.py` 是打印了问候语，还是报告找不到文件或依赖。用 `dir` 或 `ls` 确认终端当前目录有 `pyproject.toml` 和 `main.py`。再用“打开文件夹”让 VS Code 打开同一目录。`uv run` 也能创建环境，不能只凭文件区没显示 `.venv` 判断少跑了哪条命令。用 0.5.3 节的 `uv run python -c "import sys; print(sys.executable)"` 查出解释器实际路径。

**要点**
- 排障的顺序是：**先看报错在说什么 → 再判断是哪一层出了问题（系统 / 终端位置 / 解释器 / 依赖）**，而不是急着重装。
- 这三条都指向同一个习惯：**每一步都核对"屏幕上现在有什么"**，而不是凭印象继续往下敲。

</details>
