// School books are also opened from disk. No fetch, shared origin or external fonts required.
;(() => {
  const main = document.querySelector('main')
  if (!main || location.pathname.endsWith('/print.html')) return
  const zh = document.documentElement.lang.startsWith('zh')
  const t = (cn, en) => zh ? cn : en

  function element(tag, cls, text) {
    const el = document.createElement(tag)
    if (cls) el.className = cls
    if (text != null) el.textContent = text
    return el
  }
  function button(text, handler) {
    const el = element('button', '', text)
    el.type = 'button'
    el.addEventListener('click', handler)
    return el
  }
  function group(label, items, onPick, cls = 'fg-options') {
    const list = element('div', cls)
    list.setAttribute('role', 'group')
    list.setAttribute('aria-label', label)
    items.forEach((name, i) => list.append(button(name, () => onPick(i))))
    return list
  }
  function select(list, index) {
    Array.from(list.children).forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)))
  }
  function feedback() {
    const out = element('div', 'fg-output')
    out.setAttribute('role', 'status')
    out.setAttribute('aria-atomic', 'true')
    return out
  }
  // Use the same component for a static reading diagram and a live experiment.
  function render(parent, name, draw, interactive = false) {
    const fig = element('figure', 'reading-figure')
    const caption = element('figcaption', '', name)
    // Keep the full drawing on the page. On narrow screens start with the
    // reflowed steps, where labels are large enough to read without zooming.
    const compact = interactive || parent.getBoundingClientRect().width < 600
    const content = element('div', 'fg-content')
    draw(content)
    const original = element('details', 'fg-source')
    const summary = element('summary', '', compact ? t('查看原图', 'View original diagram') : name)
    original.append(summary)
    parent.before(fig)
    if (compact) {
      original.append(parent)
      fig.append(caption, content, original)
    } else {
      fig.classList.add('fg-overview')
      original.append(content)
      fig.append(parent, original)
    }
  }

  function guide(fig, kind, stages) {
    const list = element(kind === 'path' ? 'ol' : 'ul', 'fg-' + kind)
    for (const stage of stages) {
      const [heading, detail] = stage.split('~')
      const item = element('li')
      item.append(element('strong', '', heading))
      if (detail) item.append(element('span', '', detail))
      list.append(item)
    }
    fig.append(list)
  }
  const experiments = new Map()
  experiments.set('cabins', [t('给每位乘客安排座位', 'Find a seat for every rider'), fig => {
    const sizes = [0, 1, 17, 20, 21]
    let people = 17, seats = 4
    const cars = element('div', 'fg-cable')
    cars.setAttribute('aria-hidden', 'true')
    const out = feedback()
    function options(label, values, choose) {
      const row = element('div', 'fg-setting')
      const choices = group(label, values, i => { choose(values[i]); update() })
      row.append(element('span', '', label), choices)
      fig.append(row)
      return choices
    }
    const riders = options(t('乘客人数', 'Riders'), sizes, n => people = n)
    const capacity = options(t('每舱座位', 'Seats per cabin'), [4, 5], n => seats = n)
    fig.append(cars, out)
    function update() {
      select(riders, sizes.indexOf(people))
      select(capacity, seats - 4)
      const full = Math.floor(people / seats)
      const waiting = people % seats
      const needed = full + Number(waiting > 0)
      cars.replaceChildren()
      for (let i = 0; i < needed; i++) {
        const count = i < full ? seats : waiting
        const cabin = element('div', 'fg-cabin' + (i < full ? '' : ' partial'))
        const dots = element('div', 'fg-seats')
        for (let j = 0; j < seats; j++) dots.append(element('i', j < count ? 'taken' : ''))
        cabin.append(dots, element('span', '', count + '/' + seats))
        cars.append(cabin)
      }
      const result = t('共需 ' + needed + ' 舱', needed + (needed === 1 ? ' cabin needed' : ' cabins needed'))
      let why
      if (!people) why = t('没有乘客，无需留座。', 'No riders, so there are no seats to reserve.')
      else if (!waiting) why = t(people + ' 人正好坐满 ' + full + ' 舱，不用再加一舱。',
        people + ' riders fill ' + full + ' cabins exactly. No extra cabin is needed.')
      else {
        const start = full ? t('坐满 ' + full + ' 舱后，余下 ', full + ' cabins are full. ') : ''
        why = start + t(waiting + ' 人还需要一舱。', waiting + (waiting === 1 ? ' rider needs' : ' riders need') + (full ? ' another cabin.' : ' a cabin.'))
      }
      out.replaceChildren(element('strong', '', result), element('div', '', why))
    }
    update()
  }])

  function letters(fig, slicing) {
    const word = slicing ? 'PYTHON' : 'Python'
    const n = word.length
    const out = feedback()
    const row = element('div', 'fg-letters')
    const inputs = element('div', 'fg-bounds')
    function bound(title, value) {
      const label = element('label', '', title)
      const control = element('select')
      for (let i = 0; i <= n; i++) control.append(element('option', '', i))
      control.value = value
      control.addEventListener('change', update)
      label.append(control)
      inputs.append(label)
      return control
    }
    let start, stop
    if (slicing) {
      start = bound(t('起点', 'Start'), 1)
      stop = bound(t('终点（不含）', 'Stop before'), 4)
      fig.append(inputs)
    } else {
      fig.append(element('div', 'fg-help', t('选一个字母。左起编号从 0 开始，右起编号从 −1 开始。',
        'Pick a letter. Count from 0 on the left or from −1 on the right.')))
      row.setAttribute('role', 'group')
      row.setAttribute('aria-label', t('选择字符', 'Choose a character'))
    }
    Array.from(word).forEach((ch, i) => {
      const cell = slicing ? element('div') : button('', () => update(i))
      cell.append(element('span', '', i), element('b', '', ch), element('span', '', i - n))
      if (!slicing) cell.setAttribute('aria-label', ch + ', s[' + i + '], s[' + (i - n) + ']')
      row.append(cell)
    })
    fig.append(row, out)
    function update(i) {
      if (!slicing) {
        select(row, i)
        out.textContent = 's[' + i + '] → "' + word[i] + '"   s[' + (i - n) + '] → "' + word[i] + '"'
        return
      }
      const a = Number(start.value), b = Number(stop.value)
      Array.from(row.children).forEach((cell, j) => {
        cell.classList.toggle('included', a <= j && j < b)
        cell.classList.toggle('cut-left', j === a || j === b)
        cell.classList.toggle('cut-right', j + 1 === n && (a === n || b === n))
      })
      const result = 'word[' + a + ':' + b + ']  →  "' + word.slice(a, b) + '"'
      const why = a >= b ? t('向右取时，起点大于或等于终点，结果是空字符串。', 'Going right, a start at or past the stop gives an empty string.')
        : b === n ? t('终点在最后一个字母之后，N 也在切片里。', 'The stop is past the last letter, so the slice includes N.')
        : t('从 ' + word[a] + ' 开始，到 ' + word[b] + ' 前停下。', 'Start at ' + word[a] + ' and stop before ' + word[b] + '.')
      out.replaceChildren(element('strong', '', result), element('div', '', why))
    }
    out.classList.add('fg-expression')
    update(n - 1)
  }
  experiments.set('f1-string-index', [t('同一个字母的两种索引', 'Two indices for one letter'), fig => letters(fig, false)])
  experiments.set('slice', [t('沿着两条线切开 PYTHON', 'Slice PYTHON at two boundaries'), fig => letters(fig, true)])

  function steps(fig, count, next, draw) {
    let index = 0
    const status = element('span')
    const controls = element('div', 'fg-options fg-steps')
    const back = button(t('上一步', 'Back'), () => move(index - 1))
    const forward = button(next, () => move(index === count ? 0 : index + 1))
    controls.append(back, status, forward)
    fig.append(controls)
    function move(i) {
      index = i
      back.disabled = !index
      forward.textContent = index === count ? t('重新开始', 'Restart') : next
      status.textContent = index + ' / ' + count
      draw(index)
    }
    move(0)
  }

  experiments.set('alg-bubble-pass', [t('冒泡排序的第一趟', 'One pass of bubble sort'), fig => {
    const initial = zh ? [5, 3, 8, 1, 9, 2] : [5, 2, 4, 1]
    const n = initial.length
    const cards = element('div', 'fg-cards')
    const out = feedback()
    fig.append(cards, out)
    steps(fig, n - 1, t('比较下一对', 'Compare pair'), step => {
      const values = initial.slice()
      let swaps = 0, note
      for (let j = 0; j < step; j++) {
        const a = values[j], b = values[j + 1]
        if (a > b) {
          values[j] = b
          values[j + 1] = a
          swaps++
          note = t(a + ' > ' + b + '，交换位置。', a + ' > ' + b + '. Swap the cards.')
        } else note = t(a + ' ≤ ' + b + '，保持原样。', a + ' ≤ ' + b + '. Keep this order.')
      }
      const done = step === n - 1
      cards.replaceChildren(...values.map((value, i) => {
        const left = Math.max(0, step - 1)
        const active = i === left || i === left + 1
        const card = element('span', active ? 'compared' : '', value)
        if (done && i === n - 1) card.classList.add('fixed')
        return card
      }))
      const heading = step ? t('第 ' + step + ' 次比较后', 'After comparison ' + step) : t('起始顺序', 'Starting order')
      const description = note || t('先比较左边的 5 和 3。左边的数更大，需要交换。', 'Compare 5 and 2 first. The larger number moves right.')
      out.replaceChildren(element('strong', '', heading), element('div', '', description))
      if (done) out.append(element('div', '', t('比较 ' + step + ' 次，交换 ' + swaps + ' 次。9 已归位，前面还要继续排。',
        'After ' + swaps + ' swaps, 5 is in place. The 4 and 1 are still out of order.')))
      out.append(element('span', 'fg-sr', values.join(', ')))
    })
  }])

  experiments.set('alg2-stack-queue', [t('栈从顶端取，队列从队首取', 'Removing items from a stack and a queue'), fig => {
    const panels = element('div', 'fg-lines')
    const out = feedback()
    fig.append(element('div', 'fg-help', t('两边都从右端加入。每按一次，栈和队列各取出一个元素。',
      'Both add riders on the right. Each step removes one rider from each line.')), panels, out)
    const stack = t('栈', 'Stack'), queue = t('队列', 'Queue')
    const names = ['Ava', 'Bo', 'Cam']
    const stacks = zh ? ['A', 'B', 'C'] : names
    const queues = zh ? ['甲', '乙', '丙'] : names
    steps(fig, 3, t('各取一个', 'Remove one'), i => {
      panels.replaceChildren()
      function line(label, items, right) {
        const panel = element('div', 'fg-line')
        const cards = element('div', 'fg-cards')
        const order = right ? items.slice().reverse() : items
        for (const item of items) {
          const pos = order.indexOf(item)
          cards.append(element('span', pos === i ? 'compared' : pos < i ? 'gone' : '', pos < i ? '·' : item))
        }
        const rule = right ? t('右端取出', 'Remove from right') : t('左端取出', 'Remove from left')
        panel.append(element('strong', '', label + (right ? ' · pop()' : ' · popleft()')), cards,
          element('div', 'fg-departures', i ? t('已取出 ', 'Out ') + order.slice(0, i).join(' → ') : rule))
        panels.append(panel)
        return order[i]
      }
      const a = line(stack, stacks, true), b = line(queue, queues, false)
      out.textContent = i === 3 ? t('栈和队列都空了。栈后进先出，队列先进先出。', 'Both are empty. The stack was last in, first out. The queue was first in, first out.') :
        t('下一步，从栈顶取出 ' + a + '，从队首取出' + b + '。', 'Next out of the stack is ' + a + '. First in the queue is ' + b + '.')
    })
  }])

  // Each stage pairs a short label with its explanation.
  const plates = {
    "alg2-greedy": ["pair", "每次选不超过余额的最大硬币|凑 50 分~从 67 分里扣掉两枚 25 分，还差 17 分|再凑 15 分~取一枚 10 分和一枚 5 分，还差 2 分|补齐零头~再取两枚 1 分，共用了 6 枚硬币", "Two ways to make 6 with coins of 1, 3 and 4|Start with 4~The remaining 2 takes two 1s, for three coins in all|Start with 3~Another 3 completes the sum with just two coins|Count the coins~Taking the largest coin first costs one extra coin here"],
    "alg-bigo-curve": ["pair", "同样是 n = 30，三条曲线相差多远？|平方~30 × 30 = 900，左图的纵轴要容下这个数|线性~右图把纵轴缩到 0 至 40，能看清直线到了 30|对数~虚线只到 log₂30 ≈ 4.91，约为直线高度的六分之一", "Six distinct pairs from four positions|On the diagonal~Both indices are the same, so skip these cells|Below the diagonal~The pair (1, 0) repeats (0, 1), and so on|Above the diagonal~Keep only j > i. The rows give 3 + 2 + 1 + 0 = 6 pairs"],
    "alias": ["pair", "把 desk[1] 改成 9，谁能看到？|scores 和 desk~两个名字指向同一份列表，中间的 5 都变成了 9|snapshot~修改前复制过一份，所以仍是 [8, 5, 7]", "What changes after desk[1] = 9?|scores and desk~Both names refer to one list. Both now show [8, 9, 7]|snapshot~The copy made before the edit still holds [8, 5, 7]"],
    "birthday-test": ["pair", "刚满 12 岁就越过了儿童票的年龄线|11 岁~11 < 12 成立，儿童票 15 元|12 岁~12 < 12 不成立，也未满 60 岁，票价 30 元", "The child ticket ends at the twelfth birthday|Age 11~11 < 12 is true, so the child price applies|Age 12~12 < 12 is false, so this visitor pays the standard price"],
    "castle": ["path", "从入口走到藏宝室|north~从入口向北到大厅|take~在大厅捡起钥匙，钥匙会留在背包里|down~下到地窖，门还锁着|open~有钥匙才能开门进入藏宝室", "The route from the entrance to the treasure|north~Walk from the entrance to the hall|take~Pick up the key in the hall. It stays in your bag|down~Descend to the cellar and its locked door|open~The key lets you enter the treasure room"],
    "f1-io-flow": ["path", "小龙买两张标准票|读入~两次 input() 分别得到“小龙”和字符串 \"2\"|计算~int(\"2\") 得到整数 2，每张 30 元，合计 60 元|显示~用 print() 显示张数和总价", "Two ways to double the same reply|Read~Typing 3 gives input() the text \"3\"|Repeat the text~reply * 2 joins two copies to make \"33\"|Double the number~int(reply) * 2 converts the reply first, giving 6"],
    "f1-truth-table": ["pair", "先算出真假，再组合条件|运算次序~图中的算术先于比较，逻辑运算按 not、and、or 的顺序处理|A and B~只有 A 和 B 都为真时，结果才为真|A or B~只要有一项为真，结果就为真", "Can 17 people fill every seat in each cabin?|First check~Test seats > 0 before testing the remainder|Zero seats~The first check fails. Python skips the remainder, avoiding division by zero|Four seats~The first check passes, but 17 % 4 is 1. One person would need another cabin"],
    "f2-conditional-path": ["path", "83 分为什么只得到一个等级？|先看 90 分~83 ≥ 90 不成立，继续检查下一条|再看 80 分~83 ≥ 80 成立，给 grade 赋值 \"B\"|离开分支~同一条判断链中，后面的条件都不再检查", "How a score of 83 earns a single grade|Check 90~83 is below 90, so Python continues to the next test|Check 80~83 is at least 80, so grade gets \"B\"|Leave the chain~Python skips the remaining branches of this if statement"],
    "f2-debug-flow": ["path", "找到程序第一次偏离预期的位置|复现~记下能触发问题的输入，对照预期和实际结果|定位~读报错，猜一个原因，用 print 或 assert 检查可疑的值|验证~修改后用原输入重试。若仍有偏差，就根据新结果继续查", "The missing 3 in a running total|Trace~The first two scores are 5 and 7. Both versions reach 12|Locate the gap~range(2) visits indices 0 and 1, leaving the 3 at index 2 unread|Check the fix~Include the last index and the final total rises from 12 to 15"],
    "f2-decision-tree": ["path", "从高分往低分检查，每次只走一条路|先看 90~达到 90 分就得 A，未达到才继续|再看 80~已经低于 90 分，达到 80 分就得 B|最后看 60~剩下的分数中，达到 60 分得 C，低于 60 分得 D", "Assign one grade by checking the highest threshold first|Start at 90~A score of 90 or more earns A. Only lower scores continue|Try 80~Of the scores below 90, those at or above 80 earn B|Finish at 60~Of the remaining scores, 60 or more earns C and anything lower earns D"],
    "f2-for-loop-trace": ["path", "一行 print，三次不同的输出|第一轮~fruit 是“苹果”，打印“我喜欢吃 苹果”|第二轮~fruit 换成“香蕉”，同一行代码打印“我喜欢吃 香蕉”|第三轮~打印“我喜欢吃 橙子”。列表中没有下一项，循环结束", "One print call in the loop, three lines of output|First pass~fruit holds the first item, apple|Second pass~fruit now holds banana, so the same line prints a different fruit|Third pass~The line prints orange. There is no next item, so the loop ends"],
    "f2-range-nested": ["path", "用 range 指定循环要访问的位置|起点和步长~range(0, 10, 2) 从 0 开始，每次加 2|停在终点前~依次得到 0、2、4、6、8，终点 10 不包含在内|逐行点灯~外层循环选一行，内层循环依次走完这一行的各列", "Twelve cells in three rows|Choose a row~The outer loop visits rows 0, 1 and 2|Visit its columns~For each row the inner loop starts again at 0 and ends at 3|Choose a symbol~An even sum gives # and an odd sum gives a dot. At row 1, column 3 the sum is 4, so print #"],
    "f2-while-flow": ["path", "一轮 while 如何结束？|先检查条件~条件为假时直接离开循环，为真时进入循环体|正常走完~回到开头，用更新后的值重新检查条件|遇到 break~立即离开当前循环，继续执行循环后的代码", "From four replies to a total of 11|Enter 4~The running total becomes 4|Leave a line blank~continue skips the addition. Entering 7 next raises the total to 11|Enter done~break ends the loop. The program prints Total 11"],
    "f3-dict-lookup": ["pair", "用姓名查成绩|查询的键~scores[\"小明\"] 按姓名找到对应记录|取出的值~小明对应 95，小红和小刚的分数分别是 88 和 76", "A stored zero and a missing player|B2~get(\"B2\", 0) gives the stored score 0. The key is present|C1~get(\"C1\", 0) also gives 0, this time as a fallback. The key is absent"],
    "f3-list-index": ["pair", "四人名单可以从两头数|从左数~小明、小红、小刚、小美的下标依次是 0、1、2、3|从右数~小美是 names[-1]，小明是 names[-4]，也就是 names[0]", "Two ways to index a list of four names|From the left~The four positions are numbered 0, 1, 2 and 3|From the right~names[-1] gives the last name. names[-4] and names[0] both give the first"],
    "f3-nested-data-path": ["path", "找到小刚玩的第二个项目|visitors[2]~下标从 0 开始，第三位游客是小刚|[\"played\"]~用这个键取出过山车、碰碰车、摩天轮组成的列表|[1]~在这份列表里重新从 0 数，第二项是碰碰车", "Find A7’s second ride|visitors[0]~Select the first visitor, A7|[\"rides\"]~Read the list of rides from A7’s record|[1]~Start counting from zero in this list. The second ride is boat"],
    "f3-nested-tree": ["pair", "游客资料里有三层容器|外层列表~visitors 按顺序存放每位游客的资料|游客字典~小明的 name 存姓名，played 存玩过的项目|内层列表~小明的两个项目依次是过山车和摩天轮", "How many rows change when you edit one cell?|The edit~Set the middle cell of row 0 to 7|One shared list~Both row positions refer to the same list. Both show [0, 7, 0]|Two separate lists~Only row 0 changes. Row 1 still holds [0, 0, 0]"],
    "f3-set-venn": ["pair", "读懂两个社团的名单|交集~阿强和小兰既在编程社，也在篮球队|差集~只有编程社有小明、小红，只有篮球队有小刚、小美|并集~两个圈合起来共 6 人，同时参加两个社团的人只算一次", "Compare Ava’s rides with Bo’s|Intersection~Both visitors tried the maze|Differences~Only Ava tried the wheel and boat. Only Bo tried the train|Union~Together they tried four distinct rides. Count the maze only once"],
    "f4-exception-retry-flow": ["path", "售票机从输入错误到购票成功|输入“三张”~int 无法转换，except 提示输入整数，finally 收尾后重新询问|输入“3”~转换成功，else 算出 3 张票共 60 元|返回之前~即使 else 中有 return，也要先执行这一轮的 finally", "Three retries before a sale|Enter two~The word cannot be converted to an integer. The range check is skipped|Enter 0, then 11~Both convert to integers, but each falls outside 1 to 10|Enter 10~The upper limit is allowed. Ten tickets at 30 credits each cost 300"],
    "f4-file-data-roundtrip": ["path", "把三人的分数存盘，再找出冠军|原始记录~小云 80 分、小雨 95 分、小树 88 分|写入文件~同一份列表分别写成 JSON 和 CSV，两份文件都用 UTF-8|读回 JSON~分数仍是整数。按 score 取最大值，冠军是小雨，95 分", "Follow Zoë’s zero through JSON and CSV|JSON~The score is a number. json.loads reads it as the integer 0|CSV~DictReader returns the score field as the string \"0\"|Compare the records~Convert \"0\" with int before checking that the restored record matches the original"],
    "f4-function-return-flow": ["path", "两张 30 元的票，结果如何交给 total？|调用~ticket_total(30, 2) 把 30 交给 price，把 2 交给 count|计算~函数内的 price * count 得到 60|返回~return 把 60 交回调用处，赋值后 total 就是 60", "How the ticket total gets back to the caller|Call~ticket_total(30, 2) assigns 30 to price and 2 to count|Calculate~Inside the function, price * count gives 60|Return~The function returns 60 and the caller stores it in total"],
    "f4-module-puzzle": ["pair", "main.py 可以直接导入哪些标准库模块？|random 和 math~随机抽取游客，或用圆周率计算面积|datetime 和 os~记录开园时间，或查看当前工作目录", "Two ways to use fares.py|Run the file~__name__ is \"__main__\". The demo calls cost(2) and prints 60|Import it from desk.py~__name__ is \"fares\". The demo is skipped, and fares.cost(4) gives 120"],
    "f4-testing-regression-loop": ["pair", "把金牌条件从 ≥ 90 改成 > 90 后|75 分~两种写法都返回银牌，测试通过|90 分~本应得到金牌，却变成了银牌。只有这项测试失败|101 分~仍触发 ValueError。将条件改回 ≥ 90 后，重跑全部测试", "What happens if a discount starts above 5 instead of at 5?|4 tickets~Both rules charge 120 credits|5 tickets~The faulty rule charges 150 instead of 135. This test catches the change|10 tickets~Both rules charge 270. Restore count >= 5 and run all three tests again"],
    "merge": ["path", "把 [5, 2, 4, 1] 拆开再排好|拆分~先分成 [5, 2] 和 [4, 1]，再拆到每组只有一个数|两两合并~比较各组的两个数，得到 [2, 5] 和 [1, 4]|最后合并~每次取两列开头较小的数，依次取 1、2、4，再接上 5", "Sorting [5, 2, 4, 1] by merging|Split~Divide into [5, 2] and [4, 1], then into four single items|Merge pairs~Put each pair in order to get [2, 5] and [1, 4]|Merge again~Take the smaller front item each time. Pick 1, 2 and 4, then append the remaining 5"],
    "price-change": ["pair", "下午调价，上午的收据会变吗？|上午~每张票 30 元。old_price 保存 30，receipt 保存两张票的总价 60|下午~price 改成 35，前面算好的两个值仍是 30 和 60", "Does a price change update an earlier receipt?|At the sale~The price is 30. old_price stores 30 and receipt stores the two-ticket total of 60|After the change~price now holds 35. The earlier values of old_price and receipt remain 30 and 60"],
    "print-v-return": ["pair", "执行 y = f()，屏幕和变量各得到什么？|最后一行是 print(8)~屏幕显示 8。函数没有写 return，y 得到 None|最后一行是 return 8~函数把 8 交给 y，这条赋值语句本身没有输出", "What happens when you run y = f()?|Last line is print(8)~The screen shows 8. With no explicit return, the function gives y the value None|Last line is return 8~The function gives y the value 8. The assignment prints nothing"],
    "probes": ["path", "在有序列表中用三次比较找到 23|下标 0 到 9~中间的 17 比 23 小，下一轮从下标 5 开始|下标 5 到 9~中间的 34 比 23 大，右端缩到下标 6|下标 5 到 6~中点向下取整是 5，这里的值正好是 23", "Three comparisons to find 23 in a sorted list|Indices 0 to 9~The middle value 17 is too small. Move the lower bound to index 5|Indices 5 to 9~The middle value 34 is too large. Move the upper bound to index 6|Indices 5 to 6~Rounding the midpoint down gives index 5, where the value is 23"],
    "proj-arena": ["pair", "三道题，三种减少计算的方法|有序查找~比较中间值，每轮排除约一半候选位置|去重排序~先用集合去重，原来 n 个数只需给 k 个不同的值排序|爬楼梯~保存已经算出的走法数，逐级相加，避免重复递归", "Count the ways to reach stair 3 by the last jump|Last jump of 1~Two routes reach stair 2. Add one step to each|Last jump of 2~There is one route to stair 1. Add a jump of two|Total~The two groups cannot overlap. Together they give 2 + 1 = 3 routes"],
    "proj-bar-chart": ["pair", "六人的平均分约为 83.83 分|超过平均分~小丽 96、小明 92、小芳 88、小刚 85，共 4 人|低于平均分~小红 78、小强 64，共 2 人", "The mean of six scores is about 83.83|Above the mean~Four scores cross the line. Li has 96, Ming 92, Fang 88 and Gang 85|Below the mean~Hong has 78 and Qiang 64. Both bars end before the line"],
    "proj-roadmap": ["pair", "用 Git 记录进度，再选一条学习路线|算法竞赛~从 USACO Bronze 练起，再尝试 Silver|人工智能~先用 NumPy 处理数组，再用 PyTorch 训练模型|网站开发~用 Flask 或 Django 实现一个网页功能|开源协作~在 GitHub 上用 Pull Request 提交一项改进", "Predict days 6 and 7 using only the first five days|Days 1–5~The visitor counts 18, 20, 22, 25 and 15 add up to 100|Forecast~The mean is 100 ÷ 5 = 20. The dashed line stays at 20 for both test days|Day 6~There were 19 visits, one fewer than predicted|Day 7~There were 23 visits, three more than predicted. The mean absolute error is 2"],
    "range-steps": ["pair", "步长决定方向，终点不包含在内|range(1, 8, 3)~从 1 开始每次加 3，取到 1、4、7。下一个数 10 已超过 8|range(5, 0, -2)~从 5 开始每次减 2，取到 5、3、1。下一个数 −1 已低于 0", "The step sets the direction and the stop is excluded|range(1, 8, 3)~Add 3 each time to get 1, 4, 7. The next value, 10, is above 8|range(5, 0, -2)~Subtract 2 each time to get 5, 3, 1. The next value, −1, is below 0"],
    "returns": ["path", "factorial(3) 怎样算出 6？|逐层调用~3 要等 2 的阶乘，2 要等 1 的阶乘，1 又要等 0 的阶乘|停止递归~factorial(0) 直接返回 1|逐层返回~依次算出 1 × 1 = 1、2 × 1 = 2、3 × 2 = 6", "How factorial(3) returns 6|Calls~Each call waits for the factorial of the next smaller number, from 3 down to 0|Base case~factorial(0) returns 1 without another call|Returns~The waiting calls compute 1 × 1 = 1, then 2 × 1 = 2, then 3 × 2 = 6"],
    "reverse-links": ["path", "反转链表时，先留住通向下一项的路|起点~prev 为空，cur 指向 1 → 2 → 3|第一轮~先保存节点 2，再把 1 的 next 改成 None|第二轮~把 2 接到 1 前面。已反转的是 2 → 1，待处理的是 3|第三轮~把 3 接到 2 前面。cur 为空，prev 指向 3 → 2 → 1", "Save the rest of the list before reversing a link|Start~previous is None and current points to 1 → 2 → 3|First pass~Save the link to 2 before pointing node 1 to None|Second pass~Point 2 to 1. The reversed part is 2 → 1 and node 3 still awaits its turn|Third pass~Point 3 to 2. current is None and previous leads to 3 → 2 → 1"],
    "schedule": ["path", "一间场地，能排下三场演出|先选 A~A 从 1 点到 3 点，结束得最早|略过 B~B 在 2 点就开始，与 A 重叠|接着选 C 和 D~C 从 4 点到 6 点，D 从 6 点到 8 点，首尾相接", "Three shows fit in one room|Choose A~A runs from 1 to 3 and finishes first|Skip B~B starts at 2, while A is still running|Choose C and D~C runs from 4 to 6. D starts exactly at 6 and ends at 8"],
    "turtle-square": ["path", "画完正方形，位置和朝向怎样变化？|前两条边~每边 100 步，先向右再向下，每走完一边右转 90°|后两条边~向左再向上，第四条边走完时已回到起点，朝向上方|最后一次右转~转过 90° 再次朝右，位置和朝向都恢复了", "Four sides and four left turns|First two sides~Move 80 steps right and 80 up, turning left after each side. At (80, 80) the turtle faces left|Last two sides~Move left, turn left and move down. The turtle reaches (0, 0) facing down|Final left turn~Turn 90° to face right again at the starting point"],
    "windows-vs-mac-install": ["path", "确认电脑上的 Python 版本|检查版本~Windows 试 py -3 --version 或 python --version，macOS 用 python3 --version|按需安装~已有 Python 3.10 或更高版本就可继续。安装后重开终端，再查一次版本|核对编辑器~在 VS Code 中选择刚检查过的解释器，再运行 hello.py", "Check that Python ran the file you just saved|Save~In park/hello.py, change the first line to print(\"Gate B\") and keep print(6 * 7)|Run from park~Use py -3 hello.py on Windows or python3 hello.py on macOS|Check the output~The first line changes to Gate B and the second stays 42"],
  }
  for (const img of main.querySelectorAll('p > .checkbox-label > img[src$=".svg"], p > img[src$=".svg"]')) {
    const parent = img.closest('p')
    if (parent.children.length !== 1 || parent.textContent.trim()) continue
    const key = img.getAttribute('src').split('/').pop().slice(0,-4)
    const custom = experiments.get(key)
    if (custom) {
      render(parent, custom[0], custom[1],true)
      continue
    }
    const spec = plates[key]
    if (!spec) continue
    const [kind, cn, en] = spec
    const [title,...stages] = t(cn,en).split('|')
    render(parent, title, fig => guide(fig,kind,stages))
  }
})()
