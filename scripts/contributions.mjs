import { readFile, writeFile } from 'node:fs/promises'
// Offline builds always use the last complete snapshot. No browser token or API call.
async function download() {
  const response = await fetch('https://github.com/users/longnv99/contributions', {
    signal: AbortSignal.timeout(12000),
  })
  if (!response.ok) throw Error('GitHub calendar unavailable (' + response.status + ')')
  return response.text()
}
const html = process.argv[2] ? await readFile(process.argv[2], 'utf8') : await download()
const cells = [...html.matchAll(/<td [^>]*data-date="(\d{4}-\d\d-\d\d)"[^>]*data-level="([0-4])"/g)]
  .map(([, date, level]) => ({ date, level: +level }))
  .sort((a, b) => a.date.localeCompare(b.date))
if (cells.length < 350 || new Set(cells.map((c) => c.date)).size !== cells.length)
  throw Error('Incomplete GitHub calendar. Keeping saved version.')
const previous = JSON.parse(await readFile('lib/calendar.json', 'utf8'))
const last = cells.at(-1).date
if (
  last < previous.last ||
  cells.length > 371 ||
  cells.some(({ date }, i) => {
    const day = Date.parse(date)
    return (
      !Number.isFinite(day) ||
      new Date(day).toISOString().slice(0, 10) !== date ||
      day - Date.parse(cells[0].date) !== i * 86400000
    )
  })
)
  throw Error('Stale or discontinuous calendar. Keeping saved version.')
const first = Date.parse(cells[0].date)
const offset = new Date(first).getUTCDay()
const width = (Math.floor((cells.length + offset - 1) / 7) + 1) * 18
const tiles = ['#9fae9f55', '#89d6ae', '#57b487', '#238363', '#0a5e51']
  .map((fill, i) => {
    const path = cells
      .filter((c) => c.level === i)
      .map(({ date }) => {
        const day = offset + (Date.parse(date) - first) / 86400000
        return (
          'M' +
          (Math.floor(day / 7) * 18 + 4) +
          ' ' +
          ((day % 7) * 18 + 4 - i) +
          'h7q4 0 4 4v' +
          (3 + i) +
          'q0 4-4 4h-7q-4 0-4-4v-' +
          (3 + i) +
          'q0-4 4-4'
        )
      })
      .join('')
    return '<path fill="' + fill + '" d="' + path + '"/>'
  })
  .join('')
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
  width +
  ' 126"><title>GitHub contribution levels through ' +
  last +
  '</title>' +
  tiles +
  '</svg>'
if ((await readFile('public/art/contributions.svg', 'utf8')) !== svg) {
  await writeFile('public/art/contributions.svg', svg)
  await writeFile(
    'lib/calendar.json',
    JSON.stringify({ first: cells[0].date, last, days: cells.length }) + '\n',
  )
}
console.log(cells.length, last, cells.filter((c) => c.level > 0).length)
