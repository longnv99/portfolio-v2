import { readFile, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'

// Keep the theme bootstrap, metadata and markup byte-for-byte. Only the Next router
// and its Flight data are redundant for these complete, native-navigation pages.
export function enhance(html, bootstrap, parse) {
  const doc = parse(html, { sourceCodeLocationInfo: true })
  const cuts = []
  const islands = new Set()
  let optedIn = false,
    headEnd,
    hasFlight = false
  function visit(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map((a) => [a.name, a.value]))
    const pos = node.sourceCodeLocation
    if (node.tagName === 'head') headEnd = pos?.endTag?.startOffset
    if ('data-static-page' in attrs) optedIn = true
    if (attrs['data-island']) islands.add(attrs['data-island'])
    if (node.tagName === 'link' && attrs.as === 'script' && attrs.href?.startsWith('/_next/static/'))
      cuts.push(pos)
    if (node.tagName === 'script') {
      const body = node.childNodes[0]?.value ?? ''
      const flight = /^\(?self\.__next_f[.=]/.test(body)
      hasFlight ||= flight
      if (
        flight ||
        attrs.src?.startsWith('/_next/static/') ||
        (attrs.id === '_R_' && body.includes('TURBOPACK'))
      )
        cuts.push(pos)
    }
    for (const child of node.childNodes ?? []) visit(child)
  }
  visit(doc)
  if (!optedIn) return html
  if (!islands.has('activity') || !islands.has('navigation') || !headEnd || !hasFlight)
    throw new Error('Unexpected Next HTML for static page. Check the production adapter.')
  if ([...islands].some((id) => !['activity', 'navigation', 'hero', 'email'].includes(id)))
    throw new Error('Missing interactive component in scripts/client.tsx')
  cuts.push({
    startOffset: headEnd,
    endOffset: headEnd,
    insert: bootstrap,
  })
  for (const { startOffset, endOffset, insert = '' } of cuts.sort(
    (a, b) => b.startOffset - a.startOffset,
  )) {
    html = html.slice(0, startOffset) + insert + html.slice(endOffset)
  }
  return html
}

/** @type {import('next').NextAdapter} */
const adapter = {
  name: 'portfolio-static-pages',
  async onBuildComplete({ outputs, distDir, projectDir }) {
    const pages = outputs.prerenders.filter(
      (p) =>
        p.fallback?.filePath?.endsWith('.html') && p.compute === 'static' && p.response === 'complete',
    )
    if (!pages.length) throw Error('No complete prerendered HTML found')
    const [{ build, transform }, { parse }] = await Promise.all([import('esbuild'), import('parse5')])
    const result = await build({
      absWorkingDir: projectDir,
      entryPoints: ['scripts/client.tsx'],
      bundle: true,
      splitting: true,
      format: 'esm',
      minify: true,
      target: 'es2020',
      jsx: 'automatic',
      metafile: true,
      define: { 'process.env.NODE_ENV': '"production"' },
      outdir: join(distDir, 'static', 'portfolio'),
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
    const optimized = []
    for (const page of pages) {
      const file = page.fallback.filePath
      const original = await readFile(file, 'utf8')
      const html = enhance(original, bootstrap, parse)
      if (original !== html) {
        await writeFile(file, html)
        optimized.push(page.pathname)
      }
    }
    if (!optimized.includes('/')) throw Error('No static homepage produced')
    console.log('Static React pages:', optimized.join(', '))
  },
}

export default adapter
