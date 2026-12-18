import { readFile, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { build, transform } from 'esbuild'
import { parse } from 'parse5'
import { enhance } from './static-pages.mjs'

async function bundleClient() {
  const result = await build({
    absWorkingDir: process.cwd(),
    entryPoints: ['scripts/client.tsx'],
    bundle: true,
    splitting: true,
    format: 'esm',
    minify: true,
    target: 'es2020',
    jsx: 'automatic',
    metafile: true,
    define: { 'process.env.NODE_ENV': '"production"' },
    outdir: join('.next', 'static', 'portfolio'),
    entryNames: '[name]-[hash]',
    chunkNames: '[name]-[hash]',
    plugins: [
      {
        name: 'lazy-companion-style',
        setup(builder) {
          builder.onLoad({ filter: /mini\.css$/ }, async ({ path }) => {
            const { code } = await transform(await readFile(path, 'utf8'), {
              loader: 'css',
              minify: true,
            })
            return {
              loader: 'js',
              contents:
                'const style=document.createElement("style");style.textContent=' +
                JSON.stringify(code) +
                ';document.head.append(style)',
            }
          })
        },
      },
    ],
  })
  const files = result.metafile.outputs
  const entry = Object.keys(files).find((name) => files[name].entryPoint === 'scripts/client.tsx')
  if (!entry) throw Error('Missing static page entry')
  const url = (path) => '/_next/static/portfolio/' + basename(path)
  // Fetch the shared React chunk with its importer. The companion remains a dynamic import.
  const preload = files[entry].imports
    .filter((i) => i.kind === 'import-statement' && !i.external)
    .map((i) => '<link rel="modulepreload" href="' + url(i.path) + '">')
    .join('')
  const bootstrap =
    preload + '<script type="module" fetchpriority="low" src="' + url(entry) + '"></script>'

  return bootstrap
}

// Let Next finish its standard build first. Vercel needs the original .rsc,
// .meta and segment files in .next/server/app, including the error routes.
const { routes } = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'))
const appDir = join('.next', 'server', 'app')
const bootstrap = await bundleClient()
const optimized = []
for (const [pathname, route] of Object.entries(routes)) {
  if (
    route.routeType !== 'page' ||
    route.compute !== 'static' ||
    route.response !== 'complete' ||
    !route.dataRoute?.endsWith('.rsc')
  )
    continue

  const file = join(appDir, route.dataRoute.slice(0, -4) + '.html')
  const original = await readFile(file, 'utf8')
  const html = enhance(original, bootstrap, parse)
  if (original === html) continue
  await writeFile(file, html)
  optimized.push(pathname)
}
if (!optimized.includes('/')) throw Error('No static homepage produced')
console.log('Static React pages:', optimized.join(', '))
