import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
const dir = 'artifacts/review/'
await mkdir(dir, { recursive: true })
const browser = await chromium.launch()
const quick = process.argv.includes('--dev')
const url = process.env.BASE_URL || (quick ? 'http://127.0.0.1:3030/' : 'http://127.0.0.1:3000/')
for (const [name, width, height, dpr] of [
  ['desktop', 1448, 1086, 1],
  ['mobile', 426, 923, 2],
]) {
  for (const theme of ['light', 'dark']) {
    const label = name + '-' + theme
    const match = ['desktop-light', 'mobile-dark'].includes(label)
    if (quick && !match) continue
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: dpr,
      colorScheme: theme,
      isMobile: dpr === 2,
      hasTouch: dpr === 2,
    })
    page.on('pageerror', console.error)
    page.on('console', (m) => {
      if (m.type() === 'error') console.error(m.text().slice(0, 350))
    })
    await page.goto(url)
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1490)
    console.log(
      label,
      await page.evaluate(() =>
        Object.fromEntries(
          ['.id', '.name', '.actions', '.scene', '.rule', '.cover', '.stack'].map((s) => {
            const { x, y, width, height } = document.querySelector(s).getBoundingClientRect()
            return [s, [x, y, width, height].map(Math.round)]
          }),
        ),
      ),
    )
    const path = dir + label + '.png'
    await page.screenshot({ path })
    if (match) {
      const input = await sharp(path)
        .resize(width * dpr)
        .png()
        .toBuffer()
      const composite = sharp({
        create: { width: width * dpr * 2, height: height * dpr, channels: 3, background: 'white' },
      }).composite([
        { input: 'design/references/' + label + '.png', left: 0, top: 0 },
        { input, left: width * dpr, top: 0 },
      ])
      await composite.png().toFile(dir + label + '-compare.png')
      await sharp(dir + label + '-compare.png')
        .resize(width)
        .png()
        .toFile(dir + label + '-preview.png')
    }
    if (!quick) {
      await page.evaluate(() =>
        Promise.all(
          Array.from(document.images, (i) => {
            i.loading = 'eager'
            return i.decode()
          }),
        ),
      )
      for (const target of [
        '#work',
        '#about',
        '#experience',
        '#skills',
        '#github',
        '#contact',
        '#top',
      ]) {
        await page.locator(target).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
        await page.waitForTimeout(target === '#contact' ? 3400 : target === '#about' ? 1050 : 420)
      }
      await page.waitForTimeout(720)
      await page.screenshot({ path: dir + label + '-full.png', fullPage: true })
    }
    await page.close()
  }
}
await browser.close()
