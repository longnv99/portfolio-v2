import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const url = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const stage = process.argv[2] ?? 'after'
const dir = 'artifacts/polish/' + stage
await mkdir(dir, { recursive: true })
const browser = await chromium.launch()
try {
  for (const [width, height] of [
    [1440, 960],
    [1366, 768],
    [768, 1024],
    [390, 844],
    [320, 568],
  ]) {
    await Promise.all(
      ['light', 'dark'].map(async (colorScheme) => {
        const page = await browser.newPage({
          viewport: { width, height },
          colorScheme,
          hasTouch: width < 800,
        })
        page.on('pageerror', console.error)
        const file = dir + '/' + width + '-' + colorScheme
        await page.goto(url)
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(1250)
        await page.screenshot({ path: file + '-top.png' })
        for (const id of ['work', 'about', 'experience', 'skills', 'github', 'contact', 'top']) {
          await page.locator('#' + id).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
          await page.waitForTimeout(id === 'top' ? 1050 : id === 'contact' ? 3500 : 390)
        }
        await page.screenshot({ path: file + '.png', fullPage: true })
        if (['before', 'content', 'after'].includes(stage)) {
          await page.goto(url + 'work/slow-life')
          await page.evaluate(() => document.fonts.ready)
          await page.locator('footer').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
          await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())))
          await page.waitForTimeout(1200)
          await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
          await page.waitForTimeout(950)
          await page.screenshot({ path: file + '-project.png', fullPage: true })
        }
        await page.close()
      }),
    )
    console.log(stage, width)
  }
} finally {
  await browser.close()
}
