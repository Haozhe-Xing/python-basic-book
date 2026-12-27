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
