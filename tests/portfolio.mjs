import assert from 'node:assert/strict'
import { chromium, webkit } from 'playwright'

const url = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const problems = []
function watch(p) {
  p.setDefaultTimeout(5500)
  p.on('pageerror', (e) => problems.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error' && !/404|Not Found/i.test(m.text())) problems.push(m.text().slice(0, 250))
  })
  p.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('unknown')) problems.push([r.url(), r.status()])
  })
}
async function jump(page, selector) {
  await page.locator(selector).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
  await page.waitForTimeout(100)
}
async function safe(p) {
  const boxes = await p.evaluate(() => {
    const el = document.querySelector('.mini:not([hidden])')
    if (!el) return []
    const b = el.getBoundingClientRect()
    return Array.from(
      document.querySelectorAll('a,button:not(.mini),h1,h2,h3,summary,p,dd,input,figcaption'),
    )
      .filter((e) => {
        if (getComputedStyle(e).visibility === 'hidden') return false
        const r = e.getBoundingClientRect()
        return (
          r.width && r.height && r.x < b.right && r.right > b.x && r.top < b.bottom && r.bottom > b.y
        )
      })
      .map((el) => el.textContent.slice(0, 18))
  })
  assert.deepEqual(boxes, [])
}
async function responsive(browser, width, theme) {
  const touch = width < 750
  const p = await browser.newPage({
    viewport: { width, height: width === 768 ? 540 : 923 },
    deviceScaleFactor: width === 426 ? 2 : 1,
    colorScheme: theme,
    isMobile: touch,
    hasTouch: touch,
  })
  watch(p)
  await p.goto(url)
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(160)
  assert.equal(await p.locator('html').getAttribute('data-theme'), theme)
  assert.equal(await p.locator('.mini').isVisible(), false)
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  assert.equal(overflow, 0, 'overflow at ' + width)
  const key = p.locator('.enter')
  const r = await key.boundingBox()
  assert(r.width >= 44 && r.height >= 44)
  if (touch) await key.tap()
  else {
    await key.focus()
    await p.keyboard.press('Enter')
  }
  await p.locator('.scene.pressed').waitFor()
  if (touch) {
    await p.locator('.menu').tap()
    await p.locator('nav').waitFor()
    await p.keyboard.press('Escape')
    assert(await p.locator('.menu:focus').count())
    await p.locator('.menu').tap()
    await p.locator('nav a').first().tap()
    await p.locator('nav').waitFor({ state: 'hidden' })
  } else await p.locator('.actions .primary').click()
  await p.locator('.mini').waitFor()
  assert.equal(await p.locator('.mini').count(), 1)
  await safe(p)
  if (touch) {
    await p.locator('.mini').tap()
    assert.equal(await p.locator('.mini').getAttribute('data-pose'), 'pet')
  }
  await jump(p, '.history')
  await safe(p)
  await jump(p, '#contact')
  await safe(p)
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await p.locator('.mini').waitFor({ state: 'hidden' })
  await p.locator('.theme').click()
  const next = theme === 'dark' ? 'light' : 'dark'
  await p.locator('html[data-theme=' + next + ']').waitFor()
  await p.reload()
  assert.equal(await p.locator('html').getAttribute('data-theme'), next)
  await p.close()
  console.log('OK viewport', width, theme)
}
async function companion(browser) {
  const p = await browser.newPage({ viewport: { width: 1448, height: 915 } })
  watch(p)
  await p.clock.install()
  await p.goto(url + '#work')
  const mini = p.locator('.mini')
  await mini.waitFor()
  await p.waitForTimeout(920)
  await safe(p)
  await mini.focus()
  await p.keyboard.press('Space')
  assert.equal(await mini.getAttribute('data-pose'), 'pet')
  await p.keyboard.press('Enter')
  await p.keyboard.press('Enter')
  assert.equal(await mini.getAttribute('data-pose'), 'puzzled')
  await p.clock.fastForward(27000)
  assert.equal(await mini.getAttribute('data-pose'), 'sleep')
  await mini.click()
  assert.equal(await mini.getAttribute('data-pose'), 'pet')
  await p.clock.fastForward(1200)
  await p.mouse.move(10, 2)
  await mini.evaluate((el) => el.blur())
  for (const slug of ['slow-life', 'nestjs-boilerplate', 'cyberpunk-terminal']) {
    await p.locator('[data-project=' + slug + ']').focus()
    assert.equal(await mini.getAttribute('data-react'), slug)
  }
  await p.clock.fastForward(2000)
  await p.clock.fastForward(6900)
  await p.waitForTimeout(350)
  await safe(p)
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.waitForTimeout(100)
  assert(
    await mini.evaluate((el) =>
      el.getAnimations({ subtree: true }).some((a) => a.playState === 'running'),
    ),
  )
  await mini.focus()
  await p.keyboard.press('Space')
  assert.equal(await mini.getAttribute('data-pose'), 'pet')
  await p.emulateMedia({ reducedMotion: 'no-preference' })
  for (let i = 0; i < 4; i++) {
    await jump(p, '#about')
    await jump(p, '#top')
    assert(!(await mini.isVisible()))
    await jump(p, '#work')
    assert(await mini.isVisible())
  }
  await p.setViewportSize({ width: 390, height: 860 })
  await jump(p, '#work')
  await safe(p)
  await p.setViewportSize({ width: 1280, height: 830 })
  await jump(p, '#work')
  await p.reload()
  await jump(p, '#work')
  await mini.waitFor()
  assert(await mini.evaluate((el) => el.getAnimations({ subtree: true }).length > 0))
  await p.locator('#work .plain').click()
  await p.waitForURL(url + 'work')
  assert.equal(await mini.count(), 0)
  await p.close()
  console.log('OK companion, rapid scroll, sleep, keyboard, reload')
}
async function routes(browser) {
  const p = await browser.newPage()
  watch(p)
  await p.goto(url)
  await p.keyboard.press('Tab')
  // Playwright WebKit on Windows tabs to form controls by default.
  if (browser.browserType() === webkit) {
    assert(await p.locator('.theme:focus,.skip:focus').count())
    await p.locator('.skip').focus()
  }
  assert(await p.locator('.skip:focus').count())
  await p.keyboard.press('Enter')
  await p.waitForURL(url + '#main')
  await p.locator('.enter').focus()
  await p.keyboard.press('Space')
  await p.locator('.pressed').waitFor()
  await p.locator('.pressed').waitFor({ state: 'detached' })
  await p.locator('details summary').click()
  await p.locator('details[open]').waitFor()
  for (const slug of ['slow-life', 'nestjs-boilerplate', 'cyberpunk-terminal']) {
    const card = p.locator('[data-project=' + slug + ']')
    const title = await card.locator('h3').innerText()
    await card.click()
    await p.waitForURL(url + 'work/' + slug)
    await p.reload()
    assert.equal(await p.locator('h1').innerText(), title)
    assert.match(
      await p.locator('.resources a').last().getAttribute('href'),
      /^https:\/\/github.com\/longnv99\//,
    )
    await p.goBack()
    await p.locator('#work').waitFor()
  }
  const r = await p.goto(url + 'unknown')
  assert.equal(r.status(), 404)
  await p.locator('.library a').click()
  await p.waitForURL(url)
  await p.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async () => {
          throw Error('denied')
        },
      },
    }),
  )
  await p.getByText('Copy email').click()
  await p.getByText(/Copy unavailable/).waitFor()
  assert.equal(await p.evaluate(() => getSelection().toString()), 'litlong99@gmail.com')
  await p.close()
  const nojs = await browser.newPage({
    javaScriptEnabled: false,
    colorScheme: 'dark',
    viewport: { width: 320, height: 700 },
  })
  await nojs.goto(url)
  assert(await nojs.locator('nav a').first().isVisible())
  await nojs.locator('nav a').first().click()
  await nojs.waitForTimeout(900)
  const bar = await nojs.locator('header').boundingBox()
  assert.equal(bar.y, 0)
  assert((await nojs.locator('#work h2').first().boundingBox()).y >= bar.height)
  await nojs.locator('.card').first().click()
  await nojs.waitForURL(url + 'work/slow-life')
  await nojs.close()
  console.log('OK routes, Back, reset, copy fallback, 404, JS off')
}
for (const engine of process.argv.includes('--webkit') ? [webkit] : [chromium, webkit]) {
  const b = await engine.launch()
  console.log(engine.name(), b.version())
  try {
    for (const width of engine === chromium
      ? [320, 390, 426, 768, 1024, 1366, 1448, 1920]
      : [390, 1448]) {
      for (const theme of ['light', 'dark']) await responsive(b, width, theme)
    }
    await routes(b)
    if (engine === chromium) {
      await companion(b)
      const p = await b.newPage({ permissions: ['clipboard-read', 'clipboard-write'] })
      await p.goto(url)
      await p.getByText('Copy email').click()
      await p.getByText('Email copied!').waitFor()
      assert.equal(await p.evaluate(() => navigator.clipboard.readText()), 'litlong99@gmail.com')
      await p.close()
    }
  } finally {
    await b.close()
  }
}
assert.deepEqual(problems, [])
console.log('OK no console or network errors')
