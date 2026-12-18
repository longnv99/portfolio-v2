import lighthouse, { desktopConfig } from 'lighthouse'
import { launch } from 'chrome-launcher'
import { mkdir, writeFile } from 'node:fs/promises'
const url = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const count = Number(process.argv[2] || 3)
const real = process.argv.includes('--devtools')
const dir = 'artifacts/review/' + (real ? 'devtools/' : '')
await mkdir(dir, { recursive: true })
const results = []
for (let i = 1; i <= count; i++) {
  for (const device of real ? ['mobile'] : ['mobile', 'desktop']) {
    // Separate temporary profiles avoid warming the next run's cache.
    const chrome = await launch({
      chromeFlags: [
        '--headless=new',
        '--disable-extensions',
        '--no-first-run',
        '--disable-background-networking',
      ],
    })
    try {
      const { lhr } = await lighthouse(
        url,
        {
          port: chrome.port,
          logLevel: 'error',
          throttlingMethod: real ? 'devtools' : 'simulate',
          onlyCategories: ['performance', 'accessibility', 'seo', 'best-practices'],
          output: 'json',
          maxWaitForLoad: 45000,
        },
        device === 'desktop' ? desktopConfig : undefined,
      )
      if (lhr.runtimeError) throw Error(lhr.runtimeError.message)
      const stats = {
        device,
        i,
        ...Object.fromEntries(
          Object.entries(lhr.categories).map(([key, c]) => [key, Math.round(c.score * 100)]),
        ),
      }
      for (const [name, id] of Object.entries({
        lcp: 'largest-contentful-paint',
        cls: 'cumulative-layout-shift',
        tbt: 'total-blocking-time',
        fcp: 'first-contentful-paint',
        bytes: 'total-byte-weight',
      }))
        stats[name] = lhr.audits[id].numericValue
      console.log(stats)
      results.push({
        ...stats,
        throttling: lhr.configSettings.throttling,
        screen: lhr.configSettings.screenEmulation,
        ua: lhr.userAgent,
        version: lhr.lighthouseVersion,
      })
      await writeFile(dir + device + '-lh-' + i + '.json', JSON.stringify(lhr))
      await writeFile(dir + 'lighthouse.json', JSON.stringify(results, null, 2))
    } finally {
      await chrome.kill()
    }
  }
}
