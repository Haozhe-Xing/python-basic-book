# Python 入门：像计算机科学家一样思考

> 为零基础中学生 / 高中生打造的 Python 第一本书。双引擎：**计算思维 + 算法启蒙**，为算法竞赛（USACO Bronze → Silver）与 AI/ML 路线打底。

本仓库是这本书的 [mdBook](https://rust-lang.github.io/mdBook/) 源码工程。

## 目录结构

```
.
├── book.toml                # mdBook 配置
├── src/                       # 书稿正文（Markdown + 内嵌 SVG 图示）
│   ├── SUMMARY.md             # 目录（章节顺序的唯一来源）
│   ├── getting-started/       # 准备出发：环境安装、Hello Python
│   ├── foundations/           # 第一篇：变量、字符串、运算符、输入输出
│   ├── control-flow/          # 第二篇：if / while / for / 调试思维
│   ├── data-structures/       # 第三篇：list / tuple / set / dict / 嵌套数据
│   ├── functions/             # 第四篇：函数、作用域、模块、16A 异常、16B 文件、16C 类型与测试
│   ├── algorithms/            # 第五篇：Big-O、搜索、排序、贪心主线；递归分治与链表实现可选读
│   ├── projects/              # 第六篇：文字冒险、数据分析、算法擂台
│   ├── appendices/            # 附录：错误速查、Python 之禅、习题答案
│   └── GLOSSARY.md            # 术语表
├── src-en/                    # 独立英文书稿，与中文目录同序、同路径
├── styles/                    # 阅读器与代码练习样式
├── scripts/                   # 前端增强与书稿质量检查脚本
├── Python入门书-理想大纲.md    # 写作大纲与设计意图
└── book/                      # 构建产物（已 gitignore）
```

## 本地构建

```bash
# 安装 mdBook（任选其一）
cargo install mdbook
# 或 brew install mdbook

# 构建静态站点到 book/
mdbook build

# 本地预览（带热更新）
mdbook serve --open
```

## 离线双语版

构建脚本可使用 Python 3.9 或更高版本。运行教材全部示例和配套测试需要 **Python 3.10 或更高版本**。使用 mdBook 0.5（本地验证版本为 0.5.4），在仓库根目录运行以下命令。

```bash
python3 scripts/build_bilingual.py
python3 scripts/check_bilingual.py
```

从 `book-bilingual/zh/index.html` 或 `book-bilingual/en/index.html` 开始阅读。需要复制到其他设备时请保留两个子目录的相对位置。语言链接指向同一章，目录、搜索、图示和脚本均随书构建。中英文共享章节路径、学习目标和每章两道随堂练习，60 道题的答案都在相应语言的附录 E。中文另有 121 道带编号的选做题和 80 个可展开的简短自测。

构建脚本先核对两份 `SUMMARY.md`，在临时目录分别构建两种语言，完成后更新忽略提交的静态产物。检查脚本会核对章节、目录、语言链接、页内锚点及配图，在临时文件夹执行英文非图形示例与三项项目测试。两段可选的海龟绘图程序只做语法检查。原有 `mdbook build`、`mdbook serve` 和 Pages 的中文发布路径不变。

在线阅读可从[中文版](https://haozhe-xing.github.io/python-basic-book/zh/)或[英文版](https://haozhe-xing.github.io/python-basic-book/en/)开始。在章节顶部切换语言，可以接着读同一章。

## 在书页运行 Python

先构建双语版，再从网页打开。下面的服务只在本机提供书页。

```bash
PYTHON_BOOK_RUNTIME=required python3 scripts/build_bilingual.py
python3 -m http.server 8080 --directory book-bilingual --bind 127.0.0.1
```

访问[中文首页](http://127.0.0.1:8080/zh/)或[英文首页](http://127.0.0.1:8080/en/)。点击**运行**，再点**编辑**，把余票示例里的两个 `17` 改成 `18`，再运行一次。输出会从 `3` 变成 `2`。在输入框里为每次 `input()` 准备一行，空行也要按回车。编辑时按 Ctrl 或 ⌘ 加 Enter 可以运行。**停止**会结束正在运行的程序，**重置**会恢复书里的例子。刷新页面或切换语言会清除编辑内容。

- 在构建时筛选含有 `print()` 的独立示例。调试题可能按题意报错，先看行号和提示。依赖图形窗口、项目文件或第三方库的程序请复制到电脑运行。
- 现代浏览器首次运行时会从书页所在站点加载约 12 MB 的压缩解释器。每次在 Web Worker 中创建独立的 WebAssembly 实例，只传入内存中的标准输入、标准输出和错误输出。代码和输入留在浏览器内。程序有 5 秒运行时间、128 MiB 线性内存和 32 KiB 输出上限。运行时依赖模块 Worker、WebAssembly 和 DecompressionStream。
- 首次构建会按 `scripts/python_runtime.py` 的固定版本和 SHA-512 下载并校验依赖，后续可用本地缓存离线重建，默认路径为 `~/.cache/python-basic-book`，可用 `PYTHON_BOOK_CACHE` 指定目录。默认模式遇到无法联网且无缓存会提示并构建静态版。取值为 `required` 时必须成功，`off` 跳过运行环境。校验失败会中止构建。
- 单独执行 `mdbook build` 会生成静态中文书。Pages 发布时在该命令后运行 `PYTHON_BOOK_RUNTIME=required python3 scripts/build_bilingual.py --pages`，同时给原有中文路径打包运行环境。双击 HTML 可离线阅读，执行代码需要通过 HTTP 或 HTTPS 打开。
- 使用 [VMware Labs 的 CPython WASI 3.12.0 发行包](https://github.com/nalgeon/python-wasi) 和 [browser_wasi_shim 0.4.2](https://github.com/bjorn3/browser_wasi_shim)。构建结果的 `python-runtime/` 目录随附 Apache、PSF、MIT 许可与修改说明。

## 图解与练习

中英文共用 `scripts/figure-guide.js` 和 `styles/figure-guide.css`。图解按 SVG 文件名匹配。宽屏显示原图，可展开文字说明。窄屏优先显示步骤或对照，原图仍能展开。分舱、索引与切片、冒泡排序、栈和队列可以直接操作。新增或替换插图时，请检查两个版本的示例数字与图解是否吻合。

## 书稿质量检查

```bash
# 1. 检查全部 fenced Python 示例的语法；严格模式会同时拦截无法可靠分类的代码块
python3 scripts/check_python_examples.py --strict

# 2. 运行已登记的核心示例语义回归测试（验证运行结果，而不只验证能编译）
python3 scripts/check_python_semantics.py

# 3. 用模拟输入、临时文件和两版习题检查输出与边界条件
python3 scripts/test_book_examples.py

# 4. 在安装 Chrome 和 playwright-core 的环境中验证书页运行、输入和停止
PYTHON_BOOK_RUNTIME=required python3 scripts/build_bilingual.py
node scripts/test_python_lab.cjs
node scripts/test_figure_guide.cjs
```

严格示例检查会扫描全书 Markdown 中的 fenced Python 代码，新增的 Chapter 16A（异常）、16B（文件与结构化数据）、16C（类型提示与测试）也在检查范围内；`mdbook build` 负责验证它们已进入目录并能完整构建。

语义测试当前覆盖异常输入校验、JSON/CSV 文件往返、类型边界测试、文字冒险与游客档案项目，以及搜索、排序、递归、栈和贪心/模拟等核心示例。`test_book_examples.py` 另用固定输入验证售票、猜数和古堡升级，用临时目录验证 CSV 版本，并比较中英文查找、排序和活动选择的结果。测试不访问网络或打开图形窗口。

## 写作约定

- 新增章节：先创建 `src/<篇目>/<章节>.md`，再在 `src/SUMMARY.md` 中登记，否则不会出现在书里。
- 图示优先使用手写 SVG，与章节同目录，便于随正文一起版本管理。
- 面向读者是零基础中学生：术语首次出现要解释，代码示例尽量可直接运行。

## 许可

私有仓库，版权保留。
