import { strict as assert } from 'node:assert'
import { access, readFile } from 'node:fs/promises'
import { readProjects, coverFor } from '../lib/projects.ts'
const projects = readProjects(JSON.parse(await readFile('design/content.seed.json', 'utf8')).projects)
for (const p of projects) {
  const cover = coverFor(p)
  await access('public' + cover.src)
  if (cover.avif) await access('public' + cover.avif)
  for (const shot of p.gallery ?? []) await access('public' + shot.src)
}
const minimal = { slug: 'example', title: 'Example', summary: 'A small project.', stack: ['HTML'] }
assert.equal(coverFor(readProjects([minimal])[0]).src, '/art/computer.webp')
assert.equal(readProjects([minimal, { ...minimal, slug: 'first', order: 1 }])[0].slug, 'first')
assert.throws(() => readProjects([minimal, minimal]), /Duplicate/)
for (const invalid of [
  { slug: '../foo' },
  { slug: 'no spaces' },
  { stack: [] },
  { stack: [false] },
  { demo: 'javascript:void(0)' },
  { thumbnail: {} },
  { featured: 'true' },
  { artwork: 'toString' },
  { features: 'a' },
  { gallery: [{ src: '/art/../x.webp', alt: 'x', width: 10, height: 12 }] },
]) {
  assert.throws(() => readProjects([{ ...minimal, ...invalid }]), /Invalid/)
}
console.log('Validated data, local assets, sorting, fallback, duplicate and invalid fields')
