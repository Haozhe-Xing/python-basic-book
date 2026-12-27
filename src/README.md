# Python 能做什么？ {#开篇导言python-能做什么为什么学它}

你会写一款**文字冒险游戏**，让朋友在古堡里找钥匙、开铁门。你也能做一个**成绩分析工具**，每次换一张成绩单，程序就能算出平均分，画出柱状图。

摩天轮有 20 个座位，已经卖了 17 张票。下面两行代码只差一对引号。先猜哪一行会显示余票数，再点**运行**核对。

```python
print("20 - 17")
print(20 - 17)
```

<details>
<summary>看看两行代码各显示了什么</summary>

```text
20 - 17
3
```

第二行算出了余票数。`print` 会把括号里的结果显示出来。第一行多了一对引号，Python 就把里面的 `20 - 17` 当作一段文字，连同减号一起显示。

</details>

又卖出一张票。点**编辑**，把两处 `17` 改成 `18`，再运行一次。点**重置**可以找回原来的例子。

<div class="first-lesson">

[去第 1 章写售票屏 →](getting-started/hello-python.md)

</div>

网页版中，带有**运行**按钮的示例可以直接试。想保存程序，或用 `turtle` 打开画图窗口，请看[第 0 章的安装指南](getting-started/install.md)。

## 在游乐场里学 Python

每卖出一张票，都要找人改一次代码吗？到[第 2 章](foundations/variables.md)，你会给“已售票数”起个名字，让同一条算式反复使用。到了[第 6 章](control-flow/conditionals.md)，你还能让售票屏在余票为零时显示“已售完”。

## 写一条能反复用的规则

**学完第 6 章再回来试。** 现在有 17 名乘客，每个座舱坐 4 人。工作人员要预留几个座舱？

![17 名乘客坐满四舱，第五舱只有一人](images/cabins.svg)

如果你打算把人数除以 4，取整数部分再加 1，试试正好来了 20 人的情况。多留的那一舱里会有人吗？

<details>
<summary>对照分舱过程，看看程序怎样处理最后一个人</summary>

17 人坐满 4 舱后，还剩 1 人。20 人正好坐满 5 舱。两组都需要 5 舱，只有第一组需要给余下的人加一舱。

```python
people = 17
seats = 4
full = people // seats      # 坐满了几舱
waiting = people % seats    # 还剩几人
cabins = full
if waiting > 0:
    cabins = full + 1
print(cabins)
```

| 人数 | 坐满的舱数 | 剩下的人数 | 需要的舱数 |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 17 | 4 | 1 | 5 |
| 20 | 5 | 0 | 5 |

把人数改成 21，程序会输出 `6`。保持 21 人，再把每舱座位数改成 5，这次只需要 5 舱。忘了怎样算余数，可以回到[第 4 章](foundations/operators.md)看一看。

</details>

## 选一条适合你的路线

第一次学编程，按[第 1 章](getting-started/hello-python.md)到第 9 章的顺序读。先写一句欢迎语，再做一台能反复售票的机器。学到[列表](data-structures/lists.md)和[函数](functions/functions-intro.md)后，可以开始准备自己的作品。

- 喜欢编故事？在[迷雾古堡](projects/text-adventure.md)里，让游戏记住玩家捡到的钥匙。
- 对数据好奇？用[班级成绩体检](projects/data-analysis.md)把一份成绩单变成柱状图。
- 想试试竞赛题？先从[第 17 章](algorithms/big-o.md)学会比较算法快慢，再去[算法挑战擂台](projects/algorithm-arena.md)。

## 猜错了怎么办？ {#读代码时给自己留一次预测的机会}

每次只改一个地方，先写下你猜的结果，再运行。如果和你想的不同，找出第一处差异。就像开头那两行代码，差别只有一对引号。

每章有两道中英文相同的随堂练习，答案都在[附录 E](appendices/appendix-e.md)。中文版还保留了选做题。遇到报错时，可以按屏幕上的提示查[常见错误速查表](appendices/appendix-b.md)。
