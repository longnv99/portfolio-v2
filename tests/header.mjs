import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
const dir = 'artifacts/review/header/'
await mkdir(dir, { recursive: true })
const b = await chromium.launch()
const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const records = []
for (const width of [1440, 768, 390, 320])
  for (const theme of ['light', 'dark']) {
    const mobile = width <= 390
    const opts = {
      viewport: { width, height: width === 320 ? 650 : 900 },
      colorScheme: theme,
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
    }
    const page = await b.newPage(opts)
    page.setDefaultTimeout(5500)
    const name = width + '-' + theme
    const shot = (state) => page.screenshot({ path: dir + name + '-' + state + '.png' })
    const read = () =>
      page.evaluate(() => {
        const header = document.querySelector('header'),
          b = header.getBoundingClientRect()
        const nav = document.querySelector('nav a[aria-current=location]')
        const progress = document.querySelector('.progress').getBoundingClientRect()
        return {
          y: scrollY,
          top: b.top,
          h: b.height,
          w: b.width,
          nav: nav?.textContent,
          bar: progress.width / b.width,
          end: progress.bottom,
          overflow: document.documentElement.scrollWidth - innerWidth,
          work: document.querySelector('#work')?.getBoundingClientRect().y + scrollY,
        }
      })
    const scroll = async (y, delay = 80) => {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y)
      await page.waitForTimeout(delay)
      const state = await read()
      assert.equal(state.top, 0)
      assert.equal(state.w, width)
      assert.equal(state.overflow, 0)
      return state
    }
    await page.goto(base)
    await page.waitForTimeout(1350)
    const initial = await read()
    assert.equal(initial.h, mobile ? 64 : 80)
    await shot('top')
    for (const [y, shrunk] of [
      [12, false],
      [32, false],
      [45, false],
      [49, true],
      [42, true],
      [33, true],
      [32, false],
    ]) {
      const state = await scroll(y)
      assert.equal(state.h, initial.h - (shrunk ? (mobile ? 8 : 16) : 0))
      assert(Math.abs(state.work - initial.work) < 0.1, 'layout moved')
    }
    const nav = async (id) => {
      if (mobile) await page.touchscreen.tap(width - 36, 29)
      await page.locator('nav a[href="/#' + id + '"]').click()
      await page.waitForURL(base + '#' + id)
      await page.waitForTimeout(1050)
      const state = await read()
      const y = (
        await page
          .locator('#' + id + ' h2')
          .first()
          .boundingBox()
      ).y
      assert(y >= state.h, id + ' covered at ' + y)
      assert.equal(state.nav?.toLowerCase(), id)
      assert(Math.abs(state.end - state.h) < 1)
      assert(state.bar > 0 && state.bar <= 1)
      if (mobile) assert.equal(await page.locator('.menu').getAttribute('aria-expanded'), 'false')
      return state
    }
    const after = await nav('work')
    await shot('work')
    if (mobile) {
      await page.touchscreen.tap(width - 36, 29)
      await page.waitForTimeout(340)
      await shot('menu')
      assert(Math.abs((await read()).y - after.y) <= 1, 'opening the menu changed scrollY')
      assert(!(await page.locator('.mini').isVisible()))
      await page.mouse.click(6, 270)
      await page.locator('nav').waitFor({ state: 'hidden' })
    }
    await nav('about')
    await shot('about')
    await page.reload()
    await page.waitForTimeout(650)
    assert.equal((await read()).nav, 'About')
    await page.goBack()
    await page.waitForTimeout(780)
    assert.equal((await read()).nav, 'Work')
    await page.goForward()
    await page.waitForTimeout(780)
    assert.equal((await read()).nav, 'About')
    await nav('contact')
    await shot('contact')
    await page.locator('.brand').click()
    await page.waitForTimeout(1250)
    assert.equal((await read()).y, 0)
    await page.goto(base + '#work')
    await page.waitForTimeout(950)
    assert.equal((await read()).nav, 'Work')
    await page.locator('.card').first().click()
    await page.waitForURL(base + 'work/slow-life')
    await scroll(430, 480)
    assert.equal((await read()).nav, 'Work')
    await shot('detail')
    await page.goBack()
    await page.waitForTimeout(700)
    await scroll(2300)
    await scroll(0)
    for (const y of [300, 500, 630, 800, 905, 1040, 1200, 1340]) await scroll(y, 110)
    await page.close()
    console.log('OK', name, initial.h, after.h, after.nav, after.bar)
    records.push({ name, initial, after })
    await writeFile(dir + 'checks.json', JSON.stringify(records, null, 2))
  }
await b.close()
