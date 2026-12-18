import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
const dir = 'artifacts/polish/theme/'
await mkdir(dir, { recursive: true })
const browser = await chromium.launch()
try {
  for (const width of [1440, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: 830 },
      colorScheme: 'light',
      reducedMotion: 'reduce',
    })
    await p.goto(process.env.BASE_URL || 'http://127.0.0.1:3000/')
    await p.waitForTimeout(1300)
    const name = p.locator('.name')
    const box = await name.boundingBox()
    const frame = async (i) => p.screenshot({ path: dir + width + '-' + i + '.png' })
    await frame(0)
    const colors = await p.evaluate(async () => {
      const root = document.documentElement
      const list = new Set()
      document.querySelector('.theme').click()
      for (let i = 0; i < 40; i++) {
        await new Promise(requestAnimationFrame)
        list.add(getComputedStyle(root).backgroundColor)
      }
      return [...list]
    })
    console.log(width, colors.length, 'background frames')
    assert(colors.length > 2)
    assert.equal(await p.locator('html').getAttribute('data-theme'), 'dark')
    assert.deepEqual(await name.boundingBox(), box)
    await frame(1)
    await p.close()
  }
} finally {
  await browser.close()
}
