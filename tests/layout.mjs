import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1366, height: 768 } })
await p.goto(base)
await p.evaluate(() => document.fonts.ready)
const widths = [
  320,
  360,
  375,
  390,
  414,
  426,
  480,
  524,
  525,
  600,
  711,
  ...Array.from({ length: 15 }, (_, i) => 755 + i),
  820,
  912,
  1024,
  1080,
  1280,
  1366,
  1440,
  1536,
  1920,
  2560,
]
for (const colorScheme of ['dark', 'light']) {
  await p.emulateMedia({ colorScheme })
  let previous = 1
  for (const width of widths) {
    await p.setViewportSize({ width, height: 880 })
    const { cols, shell, title, tech, overflow, identity, artwork } = await p.evaluate(() => {
      const el = (s) => document.querySelector(s)
      const font = (s) => parseFloat(getComputedStyle(el(s)).fontSize)
      return {
        shell: el('main').getBoundingClientRect().width,
        cols: getComputedStyle(el('.cards')).gridTemplateColumns.split(' ').length,
        title: font('.card h3'),
        tech: font('.card .stack'),
        identity: el('.id').scrollWidth - el('.id').clientWidth,
        artwork: el('.tool-art').getBoundingClientRect().top - el('#skills').getBoundingClientRect().top,
        overflow: document.documentElement.scrollWidth - innerWidth,
      }
    })
    const label = colorScheme + ' ' + width + 'px (' + shell + ')'
    assert.equal(overflow, 0, label)
    assert(identity <= 1, label + ' name and role exceed the intro column')
    assert(artwork >= -12, label + ' toolbox under the sticky header')
    assert.equal(cols, shell <= 710 ? 1 : shell <= 1000 ? 2 : 3, label)
    assert(cols >= previous, label + ' regressed to fewer columns')
    previous = cols
    assert(title >= 21 && title <= 32 && tech >= (width >= 480 ? 14 : 12), label + ' typography')
  }
}
for (const factor of [1.25, 1.5, 2]) {
  await p.setViewportSize({ width: Math.floor(1366 / factor), height: Math.floor(768 / factor) })
  assert(await p.evaluate(() => document.documentElement.scrollWidth === innerWidth))
}
await p.setViewportSize({ width: 1366, height: 768 })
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
  ...JSON.parse(await readFile('design/content.seed.json', 'utf8')).projects.map(
    (p) => 'work/' + p.slug,
  ),
  'unknown',
]) {
  await p.goto(base + path)
  for (const width of widths) {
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
