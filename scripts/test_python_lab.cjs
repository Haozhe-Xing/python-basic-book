// NODE_PATH=... node scripts/test_python_lab.cjs [path-to-book-bilingual]
// Use Chrome's actual module workers without running a server or sending any code.
const {chromium} = require('playwright-core')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const root = path.resolve(process.argv[2] || path.join(__dirname, '../book-bilingual'))
const base = 'http://127.0.0.1:4260/_read/python/'

async function check() {
  const browser = await chromium.launch({channel: 'chrome'})
  try {
    const context = await browser.newContext({serviceWorkers: 'block'})
    const errors = []
    let requests = 0
    await context.route('**/*', route => {
      const req = route.request()
      if (!req.url().startsWith(base) || req.method() !== 'GET') {
        errors.push(req.method() + ' ' + req.url())
        return route.abort()
      }
      const asset = path.resolve(root, decodeURIComponent(req.url().slice(base.length).split(/[?#]/)[0]))
      if (!asset.startsWith(root + path.sep) || !fs.existsSync(asset)) {
        errors.push(asset)
        return route.abort()
      }
      if (asset.endsWith('.wasm.gz')) requests++
      return route.fulfill({path: asset})
    })
    const page = await context.newPage()
    page.setDefaultTimeout(12000)
    page.on('pageerror', error => errors.push(error.message))
    const lab = page.locator('.python-lab').first()
    const run = lab.locator('.lab-run')
    const edit = lab.locator('.lab-edit')
    const editor = lab.locator('.lab-editor')
    const input = lab.locator('.lab-data textarea')
    const output = lab.locator('samp')
    const status = key => lab.locator('.lab-result[data-status="' + key + '"]:visible').waitFor()
    async function exercise(source, expected, result = 'done') {
      if (await editor.isHidden()) await edit.click()
      await editor.fill(source)
      await run.click()
      await status(result)
      assert.match(await output.textContent(), expected)
    }
    for (const lang of ['zh', 'en']) {
      for (const [chapter, width] of [['index.html', 375], ['getting-started/hello-python.html', 1280]]) {
        await page.setViewportSize({width, height: 800})
        const last = requests
        await page.goto(base + lang + '/' + chapter)
        assert.equal(requests, last)
        await run.click()
        await status('done')
        assert.equal(await output.textContent(), '20 - 17\n3')
        await exercise('print("20 - 18")\nprint(20 - 18)', /^20 - 18\n2$/)
        assert.equal(requests, last + 1)
        assert.equal(await page.locator('main pre[data-python-lab] code').filter({hasText: 'import turtle'}).count(), 0)
        await lab.locator('.lab-reset').click()
        assert.ok(await output.isHidden())
        assert.equal(await editor.inputValue(), 'print("20 - 17")\nprint(20 - 17)')
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0)
      }
      await page.goto(base + lang + '/foundations/input-output.html')
      await edit.click()
      await editor.fill('name=input("Name? ")\nprint(name, int(input())+5)')
      await input.fill('小王\n8')
      await run.click()
      await status('done')
      assert.equal(await output.textContent(), 'Name? 小王\n8\n小王 13')
      assert.match(await lab.locator('.lab-result strong').textContent(), /input\(\)/)
      await input.fill('Ava')
      await run.click()
      await status('missing')
      console.log(lang, 'home, first lesson, edit, reset, input and missing input passed')
    }
    await exercise('import math\nx = [3, 4]\nprint(math.sqrt(sum(i*i for i in x)))', /^5\.0$/)
    await exercise('余票 = 17  # 摩天轮的剩余座位，每组四人乘坐一个座舱。\nprint("今天还剩", 余票, "张票 🎡")', /^今天还剩 17 张票 🎡$/)
    await exercise('print(x)', /NameError/, 'error')
    await exercise('a = 20\nprint(a / 0)', /ZeroDivisionError/, 'error')
    assert.match(await lab.locator('.lab-result strong').textContent(), /Line 2.*divisor/)
    await exercise('print("oops)', /SyntaxError/, 'error')
    await exercise('print("<b>html<\/b>")', /<b>html<\/b>/)
    assert.equal(await output.locator('b').count(), 0)
    await exercise('import js\nprint(js)', /ModuleNotFoundError/, 'error')
    await exercise('print(open("index.html").read())', /Error/, 'error')
    await exercise('print("x"*40000)', /^$/, 'limit')
    await exercise('print(len(bytearray(160 * 1024 * 1024)))', /MemoryError/, 'error')
    await editor.fill('while True: pass')
    await run.click()
    await status('running')
    await run.click()
    await status('stopped')
    await run.click()
    await status('timeout')
    await exercise('print(6*7)', /^42$/)
    assert.deepEqual(errors, [])
    // On disk the book remains readable. Browsers block loading worker modules.
    const local = await browser.newPage()
    await local.goto(pathToFileURL(path.join(root, 'zh/index.html')).href)
    await local.locator('.lab-run').first().click()
    await local.locator('.lab-result[data-status="local"]').waitFor()
    console.log('Errors, state isolation, output cap, manual stop, timeout, recovery and file fallback passed')
  } finally {
    await browser.close()
  }
}
check().catch(error => { console.error(error); process.exitCode = 1 })
