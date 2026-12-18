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
    throw new Error('Unexpected Next HTML for static page. Check the static page optimizer.')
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
