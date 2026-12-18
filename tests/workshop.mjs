import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
const url = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const browser = await chromium.launch()
const dir = 'artifacts/polish/interactions/'
await mkdir(dir, { recursive: true })
try {
  for (const mobile of [false, true]) {
    const p = await browser.newPage({
      viewport: mobile ? { width: 390, height: 820 } : { width: 1440, height: 900 },
      hasTouch: mobile,
      colorScheme: mobile ? 'dark' : 'light',
      permissions: ['clipboard-write'],
      reducedMotion: mobile ? 'reduce' : 'no-preference',
    })
    p.setDefaultTimeout(7000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    await p.goto(url)
    const goto = async (sel) => {
      await p.locator(sel).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
      await p.waitForTimeout(1250)
    }
    const diff = async (sel) => {
      const frame = async (id) =>
        sharp(await p.locator(sel).screenshot({ path: dir + mobile + sel + id + '.png' }))
          .raw()
          .toBuffer()
      const a = await frame(1)
      await p.waitForTimeout(810)
      const b = await frame(2)
      assert.equal(a.length, b.length)
      const changed = a.reduce((n, x, i) => n + Number(Math.abs(x - b[i]) > 8), 0)
      assert(changed > 15, sel + ' has no motion')
      console.log(mobile, sel, changed)
    }
    await goto('.notebook')
    await diff('.notebook')
    await goto('#skills')
    const key = p.locator('[data-tool]').first()
    if (mobile) await key.tap()
    else {
      await key.focus()
      await p.keyboard.press('ArrowRight')
      await p.keyboard.press('Enter')
    }
    await p.locator('[aria-pressed=true]').waitFor()
    assert.match(await p.locator('.tool-note').textContent(), mobile ? /Static types/ : /Component/)
    await goto('.weeks')
    await diff('.trail')
    const range = p.locator('.weeks input')
    await range.focus()
    await p.keyboard.press('End')
    assert.match(await range.getAttribute('aria-valuetext'), /202[0-9]/)
    await p.screenshot({ path: dir + mobile + '-calendar.png' })
    await goto('#contact')
    await p.getByText('Copy email').click()
    await p.getByText('Email copied!').waitFor()
    await p.waitForTimeout(400)
    await p.screenshot({ path: dir + mobile + '-copied.png' })
    await p.locator('[data-success]').waitFor({ state: 'detached' })
    await diff('.sleepy')
    assert.deepEqual(errors, [])
    await p.close()
  }
} finally {
  await browser.close()
}
