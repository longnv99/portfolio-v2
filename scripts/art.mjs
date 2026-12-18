import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

await mkdir('public/art', { recursive: true })
const sources = ['desktop-light', 'mobile-dark']
function crop(source, left, top, width, height) {
  return sharp('design/references/' + sources[source] + '.png').extract({ left, top, width, height })
}
const width = 844,
  height = 530
for (const [index, theme, x, y] of [
  [0, 'light', 558, 57],
  [1, 'dark', 4, 633],
]) {
  // Trim the type and the prints outside the illustration. Leave all painted edges intact.
  const mask =
    index === 0 ? 'M58 0H844V493H534L435 514L398 530H0V299H58Z' : 'M0 0H844V520H410L346 530H0Z'
  const svg = Buffer.from(
    '<svg width="844" height="530" xmlns="http://www.w3.org/2000/svg"><path fill="white" d="' +
      mask +
      '"/></svg>',
  )
  const data = await crop(index, x, y, width, height)
    .ensureAlpha()
    .composite([{ input: svg, blend: 'dest-in' }])
    .raw()
    .toBuffer()
  const bg = index === 0 ? [253, 246, 235] : [8, 15, 32]
  // Soft matte at the paper edge. Only visit the background connected to the exterior.
  const queue = [0],
    seen = new Set(queue)
  for (const n of queue) {
    const off = n * 4
    const difference = Math.max(...bg.map((v, c) => Math.abs(data[off + c] - v)))
    if (data[off + 3]) {
      if (difference > 12) continue
      data[off + 3] = Math.max(0, (difference - 4) * 31)
    }
    for (const i of [n + 1, n - 1, n + width, n - width]) {
      if (i >= 0 && i < width * height && !seen.has(i)) {
        seen.add(i)
        queue.push(i)
      }
    }
  }
  for (const [w, suffix] of [
    [width, ''],
    [720, '-md'],
    [500, '-sm'],
  ]) {
    const path = 'public/art/hero-' + theme + suffix + '.webp'
    const layer = sharp(data, { raw: { width, height, channels: 4 } }).resize(w)
    await layer
      .clone()
      .avif({ quality: w === 720 ? 54 : 57, effort: 6, chromaSubsampling: '4:2:0' })
      .toFile(path.replace('.webp', '.avif'))
    const info = await layer
      .webp({
        quality: w === 720 ? 82 : 85,
        alphaQuality: w === 720 ? 72 : 100,
        effort: 6,
        smartSubsample: true,
      })
      .toFile(path)
    console.log(path, info.size)
  }
}
for (const [name, source, left, top, w, h] of [
  ['slow-life', 0, 54, 721, 437, 248],
  ['slow-life-night', 1, 33, 1343, 785, 343],
  ['slow-life-night-md', 1, 33, 1343, 785, 343],
  ['nestjs-boilerplate', 0, 515, 721, 418, 247],
  ['cyberpunk-terminal', 0, 957, 721, 439, 248],
]) {
  const cover = crop(source, left, top, w, h)
  if (name.endsWith('-md')) cover.resize(640)
  await cover
    .clone()
    .avif({ quality: name.endsWith('-md') ? 52 : 56, effort: 6, chromaSubsampling: '4:2:0' })
    .toFile('public/art/' + name + '.avif')
  await cover
    .webp({ quality: name.startsWith('slow-life-night') ? 81 : 88, smartSubsample: true, effort: 6 })
    .toFile('public/art/' + name + '.webp')
}
await import('./workshop.mjs')
