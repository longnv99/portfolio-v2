import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
const dir = 'artifacts/polish/bug/'
await mkdir(dir, { recursive: true })
const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const browser = await chromium.launch()
try {
  for (const width of [1440, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: 840 },
      hasTouch: width < 500,
      isMobile: width < 500,
      colorScheme: width === 390 ? 'dark' : 'light',
    })
    p.setDefaultTimeout(5500)
    await p.clock.install()
    await p.goto(base + '#work')
    const bug = p.locator('.mini')
    await bug.waitFor()
    await p.waitForTimeout(1800)
    const shot = (label) => p.screenshot({ path: dir + width + '-' + label + '.png' })
    await shot('idle')
    await p.clock.fastForward(15200)
    const gesture = await bug.getAttribute('data-gesture')
    assert(['groom', 'look', 'stretch'].includes(gesture), gesture)
    await p.waitForTimeout(690)
    await shot(gesture)
    const r = await bug.boundingBox()
    if (width === 390) {
      const cd = await p.context().newCDPSession(p)
      const touch = (type, dx) =>
        cd.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: type === 'touchEnd' ? [] : [{ x: r.x + 9 + dx, y: r.y + 24 }],
        })
      await touch('touchStart', 0)
      await touch('touchMove', 22)
      await touch('touchEnd', 0)
    } else {
      await bug.hover()
      await p.waitForTimeout(980)
      assert.equal(await bug.getAttribute('data-gesture'), 'curious')
      await p.mouse.down()
      await p.mouse.move(r.x + 44, r.y + 25)
      await p.mouse.up()
    }
    assert.equal(await bug.getAttribute('data-pose'), 'pet')
    await shot('stroke')
    await p.clock.fastForward(26900)
    assert.equal(await bug.getAttribute('data-pose'), 'sleep')
    await shot('asleep')
    await p.keyboard.press('Shift')
    assert.equal(await bug.getAttribute('data-gesture'), 'wake')
    await p.waitForTimeout(300)
    await shot('wake')
    await p.setViewportSize({ width: 840, height: 390 })
    await p.waitForTimeout(200)
    const vp = await p.context().newCDPSession(p)
    await vp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
    await bug.waitFor({ state: 'hidden' })
    await vp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
    await p.setViewportSize({ width, height: 840 })
    await p.locator('#work').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
    await bug.waitFor()
    console.log(width, gesture, 'stroke sleep wake zoom and return')
    await p.close()
  }
} finally {
  await browser.close()
}
