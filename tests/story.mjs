import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const dir = 'artifacts/review/story/'
await mkdir(dir, { recursive: true })
const b = await chromium.launch()
const viewport = { width: 1366, height: 768 }
const page = await b.newPage({
  viewport,
  colorScheme: 'light',
  reducedMotion: 'reduce',
  recordVideo: { dir: 'artifacts/raw', size: viewport },
})
await page.goto(base)
const shot = (label) => page.screenshot({ path: dir + label + '.png' })
await page.waitForTimeout(250)
await shot('intro')
await page.waitForTimeout(1000)
const move = async (selector) =>
  page.locator(selector).evaluate((e) => e.scrollIntoView({ behavior: 'smooth' }))
await move('#work')
await page.waitForTimeout(1230)
await shot('work')
for (const [index, name] of ['lake', 'led', 'terminal'].entries()) {
  await page.locator('.card').nth(index).hover()
  await page.waitForTimeout(330)
  await shot(name)
}
await page.mouse.move(20, 40)
for (const [selector, name] of [
  ['#about', 'about'],
  ['#experience', 'journey'],
  ['#github', 'github'],
  ['#contact', 'contact'],
]) {
  await move(selector)
  await page.waitForTimeout(640)
  await shot(name + '-enter')
  await page.waitForTimeout(780)
  await shot(name)
}
await page.waitForTimeout(2300)
await shot('sleeping')
for (const s of [
  '.section-head',
  '.card',
  '.about figure',
  '.timeline-item',
  '#skills dl>div',
  '.calendar',
  '.letter',
  '.sleepy',
]) {
  const all = await page
    .locator(s)
    .evaluateAll((els) => els.length && els.every((el) => el.classList.contains('entered')))
  assert(all, 'missing entrance ' + s)
}
await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
await page.waitForTimeout(730)
await page.locator('#about').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }))
await page.waitForTimeout(120)
assert.equal(
  await page
    .locator('#about')
    .evaluate(
      (el) =>
        el.getAnimations({ subtree: true }).filter((a) => a.constructor.name === 'Animation').length,
    ),
  0,
)
assert.equal(await page.locator('.notebook .cat').evaluate((el) => getComputedStyle(el).opacity), '1')
await page.close()
await page.video().saveAs(dir + 'scroll.webm')
// Headless Chromium can keep background pages "visible". Exercise both events deterministically.
const tab = await b.newPage({ viewport })
await tab.goto(base)
await tab.waitForSelector('.sway')
const visibility = (hidden) =>
  tab.evaluate((value) => {
    Object.defineProperty(document, 'hidden', { value, configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
  }, hidden)
for (const hidden of [true, false]) {
  await visibility(hidden)
  assert.equal(
    await tab.locator('.sway').evaluate((el) => getComputedStyle(el).animationPlayState),
    hidden ? 'paused' : 'running',
  )
}
await tab.locator('#work').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
await tab.locator('.mini').waitFor()
await visibility(true)
await tab.locator('.mini').waitFor({ state: 'hidden' })
await visibility(false)
await tab.locator('.mini').waitFor()
assert.equal(await tab.locator('.mini').count(), 1)
await tab.locator('.mini').click()
await tab.locator('.mini[data-pose=pet]').waitFor()
// Read the delays as soon as the entrance starts, even on a busy browser.
const journey = await tab.locator('#experience ol').evaluate(
  async (list) => {
    list.parentElement.scrollIntoView({ behavior: 'instant' })
    await new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        if (list.classList.contains('entered')) {
          observer.disconnect()
          resolve()
        }
      })
      observer.observe(list, { attributes: true, attributeFilter: ['class'] })
    })
    return Array.from(list.children, (item) => ({
      company: item.querySelector('h3 span:last-child').textContent,
      delay: item.getAnimations()[0]?.effect.getTiming().delay,
    }))
  },
  undefined,
  { timeout: 5000 },
)
assert.deepEqual(
  journey.map((item) => item.company),
  ['at Ekotek', 'at React Plus Group', 'at Ekoios', 'at TTC Solution'],
)
assert.deepEqual(
  journey.map((item) => item.delay),
  [285, 190, 95, 0],
)
console.log('OK latest job first, reveal from TTC Solution to Ekotek')
assert.deepEqual(
  await tab
    .locator('#skills dl > div')
    .evaluateAll((groups) =>
      Object.fromEntries(
        groups.map((group) => [
          group.querySelector('dt').textContent,
          Array.from(group.querySelectorAll('dd span'), (key) => key.textContent),
        ]),
      ),
    ),
  {
    Web: ['TypeScript', 'React', 'Next.js', 'Vue'],
    Backend: ['Node.js', 'NestJS', 'Express'],
    Database: ['MongoDB', 'MySQL'],
    'Desktop App': ['C#', 'Avalonia'],
    '3D': ['Three.js', 'React Three Fiber'],
    Tools: ['Git', 'Vite', 'Docker'],
    'AI Agents': ['Claude', 'Codex', 'GLM (Z.ai)', 'MiniMax'],
  },
)
console.log('OK all seven toolbox groups')
await tab.close()
console.log('OK simulated Page Visibility hide and return')
await b.close()
console.log('OK first entrance, hover, scroll, return')
