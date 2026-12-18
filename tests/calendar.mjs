import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// Exercise the updater with deterministic HTML, away from the shipped snapshot.
const cwd = resolve('artifacts/polish/calendar')
const script = resolve('scripts/contributions.mjs')
const svg = cwd + '/public/art/contributions.svg'
const metadata = cwd + '/lib/calendar.json'
const source = cwd + '/calendar.html'
await mkdir(cwd + '/public/art', { recursive: true })
await mkdir(cwd + '/lib', { recursive: true })
await writeFile(svg, '')
await writeFile(metadata, JSON.stringify({ last: '2025-01-01' }))
const run = () => execFileSync(process.execPath, [script, source], { cwd, stdio: 'pipe' })
const cells = Array.from({ length: 365 }, (_, index) => {
  const date = new Date(Date.UTC(2025, 0, 1 + index)).toISOString().slice(0, 10)
  return '<td data-date="' + date + '" data-level="' + (index % 5) + '"></td>'
})
await writeFile(source, cells.join(''))
run()
const before = await readFile(svg, 'utf8')
assert.equal(JSON.parse(await readFile(metadata, 'utf8')).days, 365)
assert.equal(before.match(/M\d/g)?.length, 365)
const times = () => Promise.all([metadata, svg].map(async (path) => (await stat(path)).mtimeMs))
const saved = await times()
run()
assert.deepEqual(await times(), saved)
for (const input of [[], cells.slice(0, -1), [...cells, cells[0]], cells.filter((_, i) => i !== 123)]) {
  await writeFile(source, input.join(''))
  assert.throws(run, /Keeping saved version/)
  assert.deepEqual(await times(), saved)
}
console.log('Unchanged snapshots, stale, duplicate and incomplete calendars handled')
