import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

await mkdir('public/art', { recursive: true })
// Leave all four alpha gutters intact. CSS uses the original coordinates of each tile.
for (const [name, left, top, width, height, out] of [
  ['notebook', 0, 0, 768, 512, 680],
  ['toolbox', 768, 0, 768, 512, 340],
  ['mail', 96, 512, 576, 512, 460],
  ['computer', 768, 512, 768, 512, 270],
]) {
  const tile = sharp('design/workshop.png').extract({ left, top, width, height }).resize(out)
  await tile
    .clone()
    .avif({ quality: 51, effort: 6 })
    .toFile('public/art/' + name + '.avif')
  await tile.webp({ quality: 80, effort: 6 }).toFile('public/art/' + name + '.webp')
}
