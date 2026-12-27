// Preserve mdBook's native checkbox viewer as a fallback when JavaScript is off.
;(() => {
  const main = document.querySelector('main')
  if (!main || !window.HTMLDialogElement || !main.querySelector('.checkbox-label > img[src$=".svg"]')) return
  const zh = document.documentElement.lang.startsWith('zh')
  const text = (cn, en) => zh ? cn : en
  const dialog = document.createElement('dialog')
  dialog.className = 'diagram-reader'
  dialog.setAttribute('aria-label', text('查看图解', 'Diagram viewer'))
  dialog.innerHTML = `<div class="diagram-controls">
    <button type="button" aria-label="${text('缩小', 'Zoom out')}">−</button>
    <button type="button">${text('全图', 'Fit')}</button>
    <button type="button" aria-label="${text('放大', 'Zoom in')}">+</button>
    <button type="button">${text('关闭', 'Close')}</button>
  </div><div class="diagram-scroll" tabindex="0" autofocus><img alt=""></div>`
  document.body.append(dialog)
  const pane = dialog.querySelector('.diagram-scroll')
  const pic = pane.firstElementChild
  const [minus, fit, plus, close] = dialog.querySelectorAll('button')
  let zoom = 1
  function resize(value, reset = false) {
    const previous = zoom
    zoom = Math.max(1, Math.min(6, value))
    const centerX = pane.scrollLeft + pane.clientWidth / 2
    const centerY = pane.scrollTop + pane.clientHeight / 2
    pic.style.width = zoom * 100 + '%'
    pane.scrollTo(reset ? 0 : centerX * zoom / previous - pane.clientWidth / 2,
                  reset ? 0 : centerY * zoom / previous - pane.clientHeight / 2)
    minus.disabled = zoom === 1
    plus.disabled = zoom === 6
  }
  minus.onclick = () => resize(zoom - 0.5)
  plus.onclick = () => resize(zoom + 0.5)
  fit.onclick = () => resize(1, true)
  close.onclick = () => dialog.close()
  dialog.addEventListener('keydown', event => event.stopPropagation())
  dialog.onclick = event => {
    if (event.target === dialog || event.target === pic) dialog.close()
  }
  main.addEventListener('change', event => {
    const box = event.target
    if (!box.matches('.checkbox-img:checked')) return
    const source = box.nextElementSibling
    if (!source?.matches('img[src$=".svg"]')) return
    box.checked = false
    pic.alt = source.alt
    pic.src = source.currentSrc || source.src
    dialog.showModal()
    // Leave the labels readable even on a narrow screen. Fit restores the overview.
    resize(Math.max(1, 1040 / pane.clientWidth), true)
  })
})()


// The two editions often group topics differently. Use the paired heading
// supplied by the bilingual build, never the source heading's position.
;(() => {
  const link = document.querySelector('.language-switch, .book-language')
  const headings = [...document.querySelectorAll('main > h2[id]')]
  if (!link || !headings.length) return
  function prepare() {
    let current
    if (scrollY > 0) {
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > 110) break
        current = heading
      }
    }
    link.hash = current?.dataset.alternate || ''
  }
  for (const type of ['pointerdown', 'click', 'contextmenu', 'focus']) link.addEventListener(type, prepare)
})()

// Keep the reading controls usable in standalone editions as well as the library.
;(() => {
  const zh = document.documentElement.lang.startsWith('zh')
  const tr = (cn, en) => zh ? cn : en
  const sidebar = document.querySelector('.sidebar')
  const tree = sidebar?.querySelector('ol.chapter')
  const title = document.querySelector('.menu-bar .menu-title')
  if (!tree || !title) return
  const clean = text => text.trim().replace(/^(?:📖|🏠|🎯|⏱️|📘|📚)\s*/u, '')
  const entries = [...tree.querySelectorAll('.chapter-item > .chapter-link-wrapper > a[href], .chapter-item > a[href]')]
  const caption = document.createElement('div')
  caption.className = 'contents-title'
  caption.innerHTML = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4Q17 3 12 6v15"/></svg>'
  caption.append(tr('全书目录', 'Book contents'))
  tree.before(caption)
  sidebar.setAttribute('aria-label', caption.textContent)
  const active = entries.find(link => link.classList.contains('active'))
  active?.setAttribute('aria-current', 'page')

  for (const link of entries) {
    const label = clean(link.textContent)
    const match = label.match(/^(第\s*\d+[A-Z]?\s*章|\d+[A-Z]?(?:\.\d+)*)\.?\s+(.+)$/)
    if (!match) {
      if (label !== link.textContent.trim() && !link.children.length) link.textContent = label
      continue
    }
    const number = document.createElement('span')
    number.className = 'chapter-number'
    number.textContent = match[1] + ' '
    link.classList.add('chapter-entry')
    link.replaceChildren(number, match[2])
  }

  // The chapter name supplements the previous/next arrows, including on phones.
  for (const link of document.querySelectorAll('.mobile-nav-chapters')) {
    const destination = entries.find(item => item.href === link.href)
    if (!destination) continue
    const label = document.createElement('span')
    label.textContent = link.classList.contains('previous') ? tr('上一节', 'Previous') : tr('下一节', 'Next')
    link.replaceChildren(label, destination.textContent)
    link.title = label.textContent + ' · ' + destination.textContent
    link.setAttribute('aria-label', link.title)
    link.classList.add('lesson-turn')
  }

  // Older chapters use different inline styles for the same reading metadata.
  for (const row of document.querySelectorAll('main > .badge-row, main > div[style*="display:flex"]:has(> span:first-child)')) {
    if (!row.nextElementSibling?.matches('h1')) continue
    row.removeAttribute('style')
    row.classList.add('chapter-meta')
    for (const item of row.querySelectorAll(':scope > span')) {
      item.removeAttribute('style')
      item.textContent = clean(item.textContent)
    }
  }
  const box = sidebar.querySelector('.sidebar-scrollbox')
  if (active && box) requestAnimationFrame(() => {
    const pos = active.getBoundingClientRect()
    if (pos.top < caption.offsetHeight || pos.bottom > box.clientHeight) {
      box.scrollTop += pos.top - Math.max(caption.offsetHeight, box.clientHeight * .28)
    }
  })
})()
