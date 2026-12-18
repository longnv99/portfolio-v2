import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const dir = 'artifacts/polish/projects/'
const { projects } = JSON.parse(await readFile('design/content.seed.json', 'utf8'))
projects.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
const featured = projects.filter((p) => p.featured).slice(0, 3)
await mkdir(dir, { recursive: true })
const b = await chromium.launch()
try {
  for (const width of [320, 768, 1440]) {
    const page = await b.newPage({
      viewport: { width, height: 870 },
      colorScheme: width === 768 ? 'light' : 'dark',
    })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    await page.goto(base)
    assert.deepEqual(
      await page.locator('[data-project]').evaluateAll((els) => els.map((el) => el.dataset.project)),
      featured.map((p) => p.slug),
    )
    await page.goto(base + 'work')
    assert.equal(await page.locator('.library article').count(), projects.length)
    for (const [i, project] of projects.entries()) {
      await page.goto(base + 'work/' + project.slug)
      await page.evaluate(() => document.fonts.ready)
      assert.equal(await page.locator('h1').innerText(), project.title)
      assert.equal(await page.locator('.gallery img').count(), project.gallery?.length ?? 0)
      assert.equal(
        await page.locator('.resources a').count(),
        Number(!!project.demo) + Number(!!project.source),
      )
      assert.equal(
        await page.locator('.cover.fallback').count(),
        Number(!project.thumbnail && !project.artwork),
      )
      await page.evaluate(() =>
        Promise.all(
          Array.from(document.images, (img) => {
            img.loading = 'eager'
            return img.decode()
          }),
        ),
      )
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      await page.locator('footer').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
      await page.waitForTimeout(850)
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
      await page.waitForTimeout(750)
      await page.screenshot({ path: dir + width + '-' + project.slug + '.png', fullPage: true })
      if (projects.length > 1) {
        assert.equal(
          await page.locator('a[rel=prev]').getAttribute('href'),
          '/work/' + projects.at(i - 1).slug,
        )
        await page.locator('a[rel=next]').focus()
        await page.keyboard.press('Enter')
        await page.waitForURL(base + 'work/' + projects[(i + 1) % projects.length].slug)
      }
    }
    assert.deepEqual(errors, [])
    console.log(width, projects.length, 'projects OK')
    await page.close()
  }
} finally {
  await b.close()
}
