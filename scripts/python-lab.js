// Enhance only examples marked as standalone by the bilingual build.
;(() => {
  const tr = (cn, en) => document.documentElement.lang.startsWith('zh') ? cn : en
  const workerURL = new URL('../python-runtime/worker.js', document.currentScript.src)
  const messages = {
    loading: tr('正在加载本书的 Python 解释器…', 'Loading the Python interpreter…'),
    running: tr('正在运行…', 'Running…'),
    done: tr('运行结果', 'Output'),
    transcript: tr('运行记录（包含 input() 读到的输入）', 'Console (includes values read by input())'),
    empty: tr('程序已结束，没有输出。可以用 print() 查看结果。', 'Finished without output. Use print() to display a value.'),
    stopped: tr('已停止。', 'Stopped.'),
    timeout: tr('运行超过 5 秒，已停止。检查循环是否会结束。', 'Stopped after 5 seconds. Check that your loops can finish.'),
    limit: tr('输出超过 32 KB，已停止。请减少打印次数。', 'Stopped after 32 KB of output. Try printing fewer lines.'),
    error: tr('运行出错', 'Python error'),
    missing: tr('输入行数不够。每次 input() 需要一行，补齐后重新运行。', 'Add one line per input() call, then run again.'),
    invalid: tr('请把程序和输入分别控制在 32,768 个字符以内，去掉空字符。', 'Limit code and input to 32,768 characters each and remove null characters.'),
    failed: tr('程序未能执行。请检查内存用量，或在电脑上运行。', 'Could not finish. Check memory use or run on your computer.'),
    unavailable: tr('无法加载 Python。请检查连接并重试，或复制代码到本地 Python。', 'Could not load Python. Check your connection or copy the code to a local interpreter.'),
    local: tr('请通过知识库或本地网页服务打开这本书，再运行代码。也可以复制到电脑上的 Python。', 'Open the book on a web server or copy this example to a local Python editor.')
  }
  const hints = {
    SyntaxError: tr('检查引号、括号和冒号是否完整。', 'Check quotes, brackets and colons.'),
    IndentationError: tr('检查这一行和前后语句的缩进。', 'Check the indentation around this line.'),
    NameError: tr('核对名字的拼写和大小写，先给变量赋值。', 'Check spelling and case. Assign the name before using it.'),
    UnboundLocalError: tr('检查函数里的局部变量是否已经赋值。', 'Assign the local variable before reading it in the function.'),
    TypeError: tr('用 type() 查看参与运算的值，检查类型是否匹配。', 'Check the types of the values with type().'),
    ValueError: tr('检查输入的值和程序要求的格式。', 'Check that the value has the expected format.'),
    IndexError: tr('检查下标，最后一个元素的下标是长度减一。', 'Check the index. The last index is the length minus one.'),
    ZeroDivisionError: tr('检查除数为什么是零。', 'Check why the divisor is zero.'),
    MemoryError: tr('缩小数据规模后再试。', 'Try a smaller data set.'),
    ModuleNotFoundError: tr('核对模块名。图形库和第三方模块请在本地运行。', 'Check the module name. Run graphics and third-party modules locally.')
  }
  function errorMessage(trace) {
    const line = [...trace.matchAll(/File "main\.py", line (\d+)/g)].pop()?.[1]
    const name = trace.trimEnd().split('\n').pop().split(':')[0]
    const where = line ? tr('第 ' + line + ' 行', 'Line ' + line) : messages.error
    return where + ' · ' + (Object.hasOwn(hints, name) ? hints[name] : messages.error)
  }
  let worker, active, timer

  function stop(status) {
    clearTimeout(timer)
    worker?.terminate()
    worker = null
    active?.finish(status)
    active = null
  }

  function run(lab, source, stdin) {
    if (active) stop('stopped')
    if (location.protocol === 'file:') return lab.finish('local')
    if ([source, stdin].some(value => value.length > 32768 || value.includes('\0'))) return lab.finish('invalid')
    active = lab
    lab.show('loading')
    try {
      worker ??= new Worker(workerURL, {type: 'module'})
      timer = setTimeout(() => stop('unavailable'), 30000)
      worker.onerror = () => stop('unavailable')
      worker.onmessage = ({data: {status, text}}) => {
        clearTimeout(timer)
        if (status === 'running') {
          lab.show(status)
          timer = setTimeout(() => stop('timeout'), 5000)
        } else {
          active = null
          lab.finish(status, text)
        }
      }
      worker.postMessage({source, stdin})
    } catch {
      stop('unavailable')
    }
  }

  function attach(pre) {
    const code = pre.querySelector('code')
    const original = code.textContent.replace(/\n$/, '')
    const highlighted = code.cloneNode(true)
    const lab = document.createElement('div')
    lab.className = 'python-lab'
    pre.before(lab)
    lab.innerHTML = `<div class="lab-bar">
      <button type="button" class="lab-edit">${tr('编辑', 'Edit')}</button>
      <button type="button" class="lab-reset" hidden>${tr('重置', 'Reset')}</button>
      <button type="button" class="lab-run"></button>
    </div>
    <label class="lab-data">${tr('程序输入 · 每次 input() 占一行', 'Input · one line per input() call')}
      <textarea rows="2" spellcheck="false" maxlength="32768" autocomplete="off"></textarea>
    </label>
    <div class="lab-result" role="status" aria-live="polite" aria-atomic="true" hidden>
      <strong></strong><samp></samp>
    </div>`
    lab.prepend(pre)
    lab.querySelector('.lab-bar').before(lab.querySelector('.lab-data'))
    const button = lab.querySelector('.lab-run')
    const edit = lab.querySelector('.lab-edit')
    const reset = lab.querySelector('.lab-reset')
    const data = lab.querySelector('.lab-data')
    const stdin = data.querySelector('textarea')
    const result = lab.querySelector('.lab-result')
    const output = result.querySelector('samp')
    const editor = document.createElement('textarea')
    editor.className = 'lab-editor'
    editor.setAttribute('aria-label', tr('编辑 Python 代码', 'Edit Python code'))
    editor.setAttribute('autocapitalize', 'off')
    editor.setAttribute('autocomplete', 'off')
    editor.spellcheck = false
    editor.maxLength = 32768
    editor.rows = Math.min(18, Math.max(3, original.split('\n').length))
    editor.value = original
    editor.hidden = true
    pre.after(editor)

    lab.show = (status, text = '') => {
      result.hidden = false
      result.dataset.status = status
      const echo = status === 'done' && !data.hidden && stdin.value && /\binput\s*\(/.test(editor.value)
      result.querySelector('strong').textContent = status === 'error' && text
        ? errorMessage(text) : messages[echo ? 'transcript' : status]
      output.textContent = text.trimEnd()
      output.hidden = !text
      reset.hidden = false
    }
    function busy(value) {
      button.textContent = value ? tr('停止', 'Stop') : tr('运行', 'Run')
      button.dataset.state = value ? 'stop' : 'run'
      edit.disabled = editor.readOnly = stdin.readOnly = value
    }
    lab.finish = (status, text = '') => {
      busy(false)
      if (status === 'error' && /EOFError: EOF when reading a line/.test(text)) {
        data.hidden = false
        status = 'missing'
      }
      lab.show(status === 'done' && !text ? 'empty' : status, text)
    }
    function refresh() {
      result.hidden = true
      data.hidden = !/\binput\s*\(|\bstdin\b/.test(editor.value)
    }
    function toggleEdit(open) {
      // Keep the existing copy button in sync with the draft.
      code.hidden = open
      editor.hidden = !open
      edit.textContent = open ? tr('完成编辑', 'Done') : tr('编辑', 'Edit')
      if (open) {
        reset.hidden = false
        editor.focus()
      }
    }
    button.onclick = () => {
      if (active === lab) return stop('stopped')
      busy(true)
      run(lab, editor.value, data.hidden ? '' : stdin.value)
    }
    edit.onclick = () => toggleEdit(editor.hidden)
    editor.oninput = () => {
      code.textContent = editor.value
      refresh()
    }
    stdin.oninput = () => { result.hidden = true }
    editor.onkeydown = event => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault()
        if (!editor.readOnly) button.click()
      }
    }
    reset.onclick = () => {
      if (active === lab) stop('stopped')
      editor.value = original
      code.replaceChildren(...highlighted.cloneNode(true).childNodes)
      stdin.value = ''
      toggleEdit(false)
      refresh()
      reset.hidden = true
      edit.focus()
    }
    busy(false)
    refresh()
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('main pre[data-python-lab]').forEach(attach)
  })
  window.addEventListener('pagehide', () => stop('stopped'))
})()
