import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const b = await chromium.launch()
const data = []
for (const [width, height, dpr, system, choice] of [
  [1448, 1086, 1, 'light', null],
  [426, 923, 2, 'dark', null],
  [426, 923, 2, 'light', 'dark'],
  [1448, 1086, 1, 'dark', 'light'],
  [390, 844, 1, 'dark', null],
  [412, 823, 1.75, 'dark', null],
  [375, 812, 1.5, 'light', null],
]) {
  const page = await b.newPage({
    viewport: { width, height },
    colorScheme: system,
    deviceScaleFactor: dpr,
    isMobile: width < 500,
    hasTouch: width < 500,
  })
  await page.addInitScript(
    ([theme]) => {
      if (theme) localStorage.setItem('theme', theme)
      window.events = []
      window.tasks = []
      window.shifts = []
      new PerformanceObserver((list) =>
        window.events.push(
          ...list
            .getEntries()
            .filter((e) => e.interactionId)
            .map((e) => e.duration),
        ),
      ).observe({ type: 'event', durationThreshold: 16 })
      new PerformanceObserver((list) =>
        window.tasks.push(...list.getEntries().map((e) => e.duration)),
      ).observe({ type: 'longtask', buffered: true })
      new PerformanceObserver((list) =>
        window.shifts.push(
          ...list
            .getEntries()
            .filter((e) => !e.hadRecentInput)
            .map((e) => e.value),
        ),
      ).observe({ type: 'layout-shift', buffered: true })
    },
    [choice],
  )
  await page.goto(base)
  await page.waitForTimeout(1600)
  const entries = await page.evaluate(() =>
    [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')].map(
      (e) => ({ path: new URL(e.name).pathname, bytes: e.transferSize, body: e.encodedBodySize }),
    ),
  )
  const sum = (es) => es.reduce((n, e) => n + e.bytes, 0)
  const heroes = entries.filter((e) => e.path.includes('/art/hero-'))
  const theme = choice || system
  console.log('Heroes', heroes)
  assert.equal(heroes.length, 1)
  assert.ok(heroes[0].path.includes(theme))
  const expected = dpr === 1 && width === 390 ? '-sm' : dpr > 1 && dpr < 2 ? '-md' : ''
  assert.equal(heroes[0].path, '/art/hero-' + theme + expected + '.avif')
  assert.equal(entries.filter((e) => e.path.includes('/art/slow-life')).length, 1)
  const js = entries.filter((e) => e.path.endsWith('.js'))
  const stats = {
    width,
    dpr,
    theme,
    system,
    transfer: sum(entries),
    js: sum(js),
    images: sum(entries.filter((e) => e.path.startsWith('/art/'))),
    hero: sum(heroes),
    companion: sum(js.filter((e) => e.path.includes('/MiniBug-'))),
  }
  assert(stats.transfer <= 400 * 1024 && stats.js <= 100 * 1024)
  assert(stats.companion > 0 && stats.companion <= 30 * 1024)
  assert(stats.hero <= (width < 500 ? 250 : 450) * 1024)
  const delays = []
  for (const selector of ['.enter', '.theme']) {
    const button = page.locator(selector)
    await button.evaluate((el) =>
      el.addEventListener(
        'click',
        (e) => {
          const t = e.timeStamp
          requestAnimationFrame(() =>
            requestAnimationFrame(() => (window.delay = performance.now() - t)),
          )
        },
        { once: true },
      ),
    )
    await button.click()
    await page.waitForTimeout(430)
    delays.push(await page.evaluate(() => window.delay))
  }
  await page.evaluate(() => document.querySelector('#about').scrollIntoView({ behavior: 'instant' }))
  await page.waitForTimeout(600)
  const snapshot = await page.evaluate(() => ({
    events: window.events,
    longTasks: window.tasks,
    cls: window.shifts.reduce((a, b) => a + b, 0),
    heroVisible: document.querySelector('.scene').dataset.visible,
    activeHeroAnimations: document
      .querySelector('.hero')
      .getAnimations({ subtree: true })
      .filter((a) => a.playState === 'running').length,
  }))
  assert.equal(snapshot.activeHeroAnimations, 0)
  console.log({ ...stats, delays, ...snapshot })
  data.push({ ...stats, delays, ...snapshot, entries })
  await writeFile('artifacts/review/network.json', JSON.stringify(data, null, 2))
  await page.close()
}
await b.close()
