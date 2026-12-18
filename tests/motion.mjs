import { chromium, webkit } from 'playwright'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const dir = 'artifacts/review/motion/'
await mkdir(dir, { recursive: true })
const results = []
async function changes(page, selector, label, wait = 490) {
  const frames = []
  const element = page.locator(selector)
  for (const id of ['a', 'b']) {
    const img = await element.screenshot({ path: dir + label + '-' + id + '.png' })
    frames.push(await sharp(img).removeAlpha().raw().toBuffer())
    if (id === 'a') await page.waitForTimeout(wait)
  }
  assert.equal(frames[0].length, frames[1].length)
  let changed = 0
  for (let i = 0; i < frames[0].length; i += 3) {
    const difference =
      Math.abs(frames[0][i] - frames[1][i]) +
      Math.abs(frames[0][i + 1] - frames[1][i + 1]) +
      Math.abs(frames[0][i + 2] - frames[1][i + 2])
    if (difference > 27) changed++
  }
  assert(changed > 4, label + ' produced only ' + changed + ' changed pixels')
  return changed
}
async function check(b, width, theme, preference, stress = false) {
  const mobile = width < 760
  const name = [b.browserType().name(), width, theme, preference, stress ? 'load' : 'normal'].join('-')
  const p = await b.newPage({
    viewport: { width, height: mobile ? 923 : 860 },
    deviceScaleFactor: mobile ? 2 : 1,
    colorScheme: theme,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: preference,
  })
  p.setDefaultTimeout(9000)
  const stats = { name }
  if (stress) {
    const cdp = await p.context().newCDPSession(p)
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 })
    // Exercise the real frame monitor under sustained main-thread contention.
    await p.addInitScript(() => {
      const start = performance.now()
      function heavy() {
        const t = performance.now()
        while (performance.now() - t < 41) {
          Math.sqrt(t)
        }
        if (t - start < 4000) requestAnimationFrame(heavy)
      }
      requestAnimationFrame(heavy)
    })
  }
  await p.goto(base)
  await p.waitForSelector('html[data-quality]')
  await p.waitForSelector('.paint .koi', { state: 'attached' })
  stats.quality = await p.locator('html').getAttribute('data-quality')
  if (stress) assert.equal(stats.quality, 'low')
  assert.equal(
    await p.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches),
    preference === 'reduce',
  )
  assert.equal(
    await p
      .locator('button')
      .filter({ hasText: /pause|resume|hide bug|show bug/i })
      .count(),
    0,
  )
  assert.deepEqual(await p.evaluate(() => Object.keys(localStorage).filter((k) => k !== 'theme')), [])
  const sample = () =>
    p.evaluate(() =>
      Object.fromEntries(
        ['.sway', '.koi', '.fall', '.ripple', '.first', '.mote'].map((sel) => {
          const css = getComputedStyle(document.querySelector(sel))
          return [sel, [css.animationPlayState, css.transform, css.opacity].join(' ')]
        }),
      ),
    )
  const a = await sample()
  stats.heroPixels = await changes(p, '.scene', name)
  const z = await sample()
  for (const selector of Object.keys(a)) {
    assert(a[selector].startsWith('running'), selector + ' not running')
    // Under CPU pressure a screenshot can span an exact loop. Sample again before declaring a stall.
    if (z[selector] === a[selector]) {
      await p.waitForFunction(
        ([sel, prev]) => {
          const css = getComputedStyle(document.querySelector(sel))
          return (
            css.animationPlayState === 'running' &&
            [css.animationPlayState, css.transform, css.opacity].join(' ') !== prev
          )
        },
        [selector, a[selector]],
        { timeout: 4600 },
      )
    }
  }
  await p.locator('.enter').click()
  await p.waitForFunction(
    () => Number(getComputedStyle(document.querySelector('.console')).opacity) > 0.85,
  )
  await p.locator('#work').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
  const mini = p.locator('.mini')
  await p.waitForTimeout(380)

  await mini.waitFor()
  await p.waitForTimeout(950)
  const visible = await p
    .locator('.scene')
    .evaluate((el) => [el.dataset.visible, el.getBoundingClientRect().bottom, scrollY])
  assert.equal(visible[0], 'false', name + ' scene visible ' + visible)
  assert.equal(
    await p
      .locator('.scene')
      .evaluate(
        (el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length,
      ),
    0,
  )
  assert.equal(await mini.count(), 1)
  await mini.click()
  await p.locator('.mini[data-pose=pet]').waitFor()
  await p.waitForTimeout(950)
  assert(
    await mini.evaluate((el) =>
      el.getAnimations({ subtree: true }).some((a) => a.playState === 'running'),
    ),
  )
  await p.locator('#top').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
  await p.waitForFunction(
    () => getComputedStyle(document.querySelector('.sway')).animationPlayState === 'running',
  )
  await p.close()
  console.log(stats)
  results.push(stats)
  await writeFile(dir + 'results.json', JSON.stringify(results, null, 2))
}
for (const engine of [chromium, webkit]) {
  const b = await engine.launch()
  try {
    if (engine === chromium) await check(b, 390, 'dark', 'reduce', true)
    for (const pref of ['reduce', 'no-preference']) {
      for (const width of [1448, 426]) {
        for (const theme of engine === chromium ? ['light', 'dark'] : [width === 426 ? 'dark' : 'light'])
          await check(b, width, theme, pref)
      }
    }
  } finally {
    await b.close()
  }
}
