import assert from 'node:assert/strict'
import { chromium } from 'playwright'
const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1366, height: 768 } })
await p.goto(base)
await p.evaluate(() => document.fonts.ready)
const cd = await p.context().newCDPSession(p)
await cd.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
assert.equal(await p.evaluate(() => visualViewport.scale), 2)
await p.screenshot({ path: 'artifacts/review/zoom-200.png' })
await cd.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
for (const [width, height] of [
  [683, 384],
  [844, 390],
  [320, 568],
  [390, 840],
  [768, 1024],
  [1024, 768],
  [1448, 1086],
  [1920, 1080],
]) {
  await p.setViewportSize({ width, height })
  await p.waitForTimeout(170)
  const count = await p.evaluate(() => Math.ceil(document.documentElement.scrollHeight / 65))
  let stops = 0
  for (let i = 0; i <= count; i++) {
    const result = await p.evaluate(async (i) => {
      window.scrollTo({ top: i * 65, behavior: 'instant' })
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      if (document.documentElement.scrollWidth > innerWidth) return 'overflow'
      const cat = document.querySelector('.mini:not([hidden])')
      if (!cat) return false
      const a = cat.getBoundingClientRect()
      const collides = [
        ...document.querySelectorAll('button:not(.mini),a,h1,h2,h3,p,summary,dt,dd,figcaption'),
      ].find((el) => {
        if (getComputedStyle(el).visibility === 'hidden') return false
        const r = el.getBoundingClientRect()
        return (
          r.width &&
          r.height &&
          a.left < r.right &&
          a.right > r.left &&
          a.top < r.bottom &&
          a.bottom > r.top
        )
      })
      if (collides) return collides.outerHTML.slice(0, 140)
      return true
    }, i)
    if (typeof result === 'string') throw Error([width, i, result].join(' '))
    if (result) stops++
  }
  console.log(width, height, 'clear at', stops, 'positions')
  assert(stops > 0)
}
for (const path of [
  'work',
  'work/slow-life',
  'work/nestjs-boilerplate',
  'work/cyberpunk-terminal',
  'unknown',
]) {
  await p.goto(base + path)
  for (const width of [320, 390, 768, 1024, 1448]) {
    await p.setViewportSize({ width, height: 780 })
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
      path + ' at ' + width,
    )
  }
}
for (const path of ['sitemap.xml', 'robots.txt', 'icon.svg']) {
  assert.equal((await p.request.get(base + path)).status(), 200)
}
await b.close()
