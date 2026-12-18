import { readFile, writeFile } from 'node:fs/promises'
// Manual refresh only. Never put a GitHub request on the rendering or build path.
const html = process.argv[2]
  ? await readFile(process.argv[2], 'utf8')
  : await (
      await fetch('https://github.com/users/longnv99/contributions', {
        signal: AbortSignal.timeout(12000),
      })
    ).text()
const cells = [...html.matchAll(/<td [^>]*data-date="(\d{4}-\d\d-\d\d)"[^>]*data-level="([0-4])"/g)]
  .map(([, date, level]) => ({ date, level: +level }))
  .sort((a, b) => a.date.localeCompare(b.date))
if (cells.length < 350 || new Set(cells.map((c) => c.date)).size !== cells.length)
  throw Error('Incomplete GitHub calendar. Keeping saved version.')
const last = cells.at(-1).date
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
await writeFile('public/art/contributions.svg', svg)
await writeFile(
  'lib/calendar.json',
  JSON.stringify({ first: cells[0].date, last, days: cells.length }) + '\n',
)
console.log(cells.length, last, cells.filter((c) => c.level > 0).length)
