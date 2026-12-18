import assert from 'node:assert/strict'
import { parse } from 'parse5'
import { enhance } from '../scripts/static-pages.mjs'
import { readFile, readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const script = '<script type="module" src="/portfolio.js"></script>'
const input = `<!DOCTYPE html><html><head><title>Static</title><script>window.theme="dark"</script><link rel="preload" href="/fonts/test.woff2" as="font"><script src="/_next/static/chunks/framework.js"></script><link rel="preload" href="/_next/static/chunks/runtime.js" as="script"></head><body><div data-island="navigation"></div><main data-static-page=""><p>Read me</p></main><div data-island="activity"></div><script type="application/ld+json">{"message":"hello"}</script><script>(self.__next_f=self.__next_f||[]).push([0])</script><script>self.__next_f.push([1,"payload"])</script></body></html>`
const html = enhance(input, script, parse)
assert(!html.includes('__next_f') && !html.includes('/_next/static/'))
for (const part of [
  script,
  'window.theme="dark"',
  '/fonts/test.woff2',
  '<p>Read me</p>',
  'application/ld+json',
]) {
  assert(html.includes(part), part)
}
const standard = input.replace('data-static-page=""', '')
assert.equal(enhance(standard, script, parse), standard)
assert.throws(() => enhance(input.replace('navigation', 'menu'), script, parse))
assert.throws(() => enhance(input.replace('<p>', '<p data-island="new">'), script, parse))
assert.throws(() => enhance(input.replaceAll('__next_f', 'changed'), script, parse))

const base = process.env.BASE_URL || 'http://127.0.0.1:3000/'
const { projects } = JSON.parse(await readFile('design/content.seed.json', 'utf8'))
// Verify whichever layout the builder actually produced, including the error pages.
const paths = ['', 'work', ...projects.map((p) => 'work/' + p.slug)]
const packaged = existsSync('.next/output/config.json')
const appDir = packaged ? '.next/output/functions' : '.next/server/app'
const publicDir = packaged ? '.next/output/static' : '.'
const { routes } = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'))
const assets = packaged ? join(publicDir, '_next/static/portfolio') : '.next/static/portfolio'
const bundles = await readdir(assets)
assert(
  bundles.some((file) => file.startsWith('MiniBug-')),
  'Missing Mini Bug bundle',
)

for (const path of ['_global-error', '_not-found', ...paths]) {
  const stem = path || 'index'
  assert.equal(routes['/' + path]?.dataRoute, '/' + stem + '.rsc')
  if (packaged && path === '_not-found') {
    // The adapter serves these directly from the static output.
    for (const file of ['404.html', '500.html'])
      assert((await readFile(join(publicDir, file))).length > 0, 'Empty error page ' + file)
    continue
  }
  const extensions = packaged
    ? ['.prerender-fallback.html', '.rsc.prerender-fallback.rsc', '.prerender-config.json']
    : ['.html', '.rsc', '.meta']
  for (const ext of extensions) {
    const file = join(appDir, stem + ext)
    const body = await readFile(file, 'utf8')
    assert(body.length > 0, 'Empty prerender file ' + file)
    if (ext.endsWith('.html') && paths.includes(path)) {
      const scripts = Array.from(body.matchAll(/\/_next\/static\/portfolio\/([^"]+\.js)"/g), (m) => m[1])
      assert(
        scripts.some((name) => name.startsWith('client-')),
        'Missing entry in ' + file,
      )
      for (const name of scripts) assert(bundles.includes(name), 'Missing bundle ' + name)
    }
  }
  console.log('OK', packaged ? 'Vercel' : 'Next.js', 'output', '/' + path)
}
for (const path of paths) {
  const page = await fetch(new URL(path, base))
  assert.equal(page.status, 200)
  const body = await page.text()
  assert.equal((body.match(/<h1[ >]/g) || []).length, 1)
  assert(body.includes('property="og:image"') && body.includes('name="description"'))
  assert(body.includes('rel="canonical"'))
  assert.equal((body.match(/data-island=/g) || []).length, path ? 2 : 4)
  assert(!body.includes('__next_f') && !body.includes('TURBOPACK'))
  const bundles = Array.from(
    body.matchAll(/(?:href|src)="(\/_next\/static\/portfolio\/[^"]+\.js)"/g),
    (m) => m[1],
  )
  assert.equal(bundles.filter((b) => b.includes('/client-')).length, 1)
  assert(!bundles.some((b) => b.includes('MiniBug-')))
  for (const file of bundles) {
    const res = await fetch(new URL(file, base), { method: 'HEAD' })
    assert.equal(res.status, 200)
    assert.match(res.headers.get('content-type'), /javascript/)
  }
  console.log('OK prerender, metadata and entry', path || '/')
}
