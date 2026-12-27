// Run after the bilingual build with Node, playwright-core and Chrome.
// The checks open local chapters. No server or external resources are needed.
const assert = require('node:assert/strict')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const {chromium} = require('playwright-core')

async function check() {
  const browser = await chromium.launch({channel: 'chrome'})
  try {
    const page = await browser.newPage({offline: true, reducedMotion: 'reduce'})
    page.setDefaultTimeout(5000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    for (const lang of ['zh', 'en']) {
      const zh = lang === 'zh'
      const root = path.join(__dirname, '../book-bilingual', lang)
      const open = chapter => page.goto(pathToFileURL(path.join(root, chapter + '.html')).href)
      const figure = key => page.locator('figure.reading-figure').filter({
        has: page.locator('img[src$="/' + key + '.svg"]')
      })
      for (const width of [320, 1280]) {
        await page.setViewportSize({width, height: 800})
        await open('index')
        const home = figure('cabins')
        await home.locator('summary').click()
        const original = home.locator('img').first()
        assert.ok(await original.isVisible())
        assert.ok(await original.evaluate(img => img.naturalWidth > 0))
        await home.locator('summary').click()
        assert.ok(await original.isHidden())
        const options = home.locator('.fg-setting')
        for (const seats of [4,5]) {
          await options.last().getByRole('button', {name: String(seats), exact: true}).click()
          for (const riders of [0,1,17,20,21]) {
            await options.first().getByRole('button', {name: String(riders), exact: true}).click()
            assert.equal(await home.locator('.fg-cabin').count(), Math.ceil(riders / seats))
            assert.equal(await home.locator('.taken').count(), riders)
          }
        }
        await open('foundations/strings')
        if (zh) {
          const index = figure('f1-string-index')
          await index.locator('.fg-letters button').first().click()
          assert.match(await index.locator('.fg-output').innerText(), /s\[-6\].*"P"/)
        }
        const slice = figure('slice')
        const bounds = slice.locator('select')
        for (let start = 0; start <= 6; ++start) {
          await bounds.first().selectOption(String(start))
          for (let end = 0; end <= 6; ++end) {
            await bounds.last().selectOption(String(end))
            const got = await slice.locator('.included b').allTextContents()
            assert.equal(got.join(''), 'PYTHON'.slice(start, end))
          }
        }
        await open('algorithms/sorting')
        const sort = figure('alg-bubble-pass')
        const next = sort.locator('.fg-steps button').last()
        const originalOrder = await sort.locator('.fg-cards span').allTextContents()
        for (let i = 1; i < originalOrder.length; ++i) await next.click()
        assert.deepEqual(await sort.locator('.fg-cards span').allTextContents(),
          zh ? ['3','5','1','8','2','9'] : ['2','4','1','5'])
        await next.click()
        assert.deepEqual(await sort.locator('.fg-cards span').allTextContents(), originalOrder)

        await open('algorithms/basic-structures')
        const lines = figure('alg2-stack-queue')
        for (let i = 0; i < 3; ++i) await lines.locator('.fg-steps button').last().press('Enter')
        const order = await lines.locator('.fg-departures').allTextContents()
        assert.ok(order[0].endsWith(zh ? 'C → B → A' : 'Cam → Bo → Ava'))
        assert.ok(order[1].endsWith(zh ? '甲 → 乙 → 丙' : 'Ava → Bo → Cam'))
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        console.log(lang, width, 'figure checks passed')
      }
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}

check().catch(error => { console.error(error); process.exitCode = 1 })
