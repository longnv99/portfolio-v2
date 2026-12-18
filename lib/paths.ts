export type Lane = { id: string; left: number; right: number; y: number }
export const size = 48
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))
export function destination(lane: Lane, x: number, sign: number, distance: number) {
  const end = clamp(x + sign * distance, lane.left, lane.right)
  return Math.abs(end - x) < 24 ? clamp(x - sign * distance, lane.left, lane.right) : end
}
export function readMap() {
  const element = (s: string) => document.querySelector<HTMLElement>(s)!
  const rect = (s: string) => element(s).getBoundingClientRect()
  const lanes: Lane[] = []
  const work = rect('#work .section-head')
  const narrow = work.width <= 710
  const bounds = getComputedStyle(element('.companion'))
  const pad = Math.max(8, parseFloat(bounds.paddingLeft), parseFloat(bounds.paddingRight))
  const inset = parseFloat(getComputedStyle(element('main')).scrollMarginTop)
  function add(id: string, left: number, right: number, center: number) {
    left = Math.max(pad, left)
    right = Math.min(document.documentElement.clientWidth - pad, right) - size
    if (right >= left) lanes.push({ id, left, right, y: scrollY + center - size / 2 })
  }
  add(
    'work',
    rect('#selected').right + 5,
    rect('#work .plain').left - 5,
    rect('#work').top + work.height / 2,
  )
  const cards = document.querySelectorAll<HTMLElement>('.card')
  for (let i = 1; i < cards.length; i++) {
    const prev = cards[i - 1].getBoundingClientRect(),
      next = cards[i].getBoundingClientRect()
    if (next.top - prev.bottom >= size + 10)
      add('gap' + i, work.left, work.right, (prev.bottom + next.top) / 2)
  }
  document.querySelectorAll<HTMLElement>('.crossing').forEach((el, i) => {
    const r = el.getBoundingClientRect()
    add('cross' + i, r.left + pad, r.right - pad, r.top + r.height / 2)
  })
  const skills = rect('#skills'),
    history = rect('#experience')
  if (skills.top - history.bottom > size + 8)
    add('tools', work.left, work.right, (history.bottom + skills.top) / 2 + 8)
  const post = rect('.mail-stop')
  add(
    'letter',
    post.left,
    Math.max(post.right, Math.min(post.left + 138, work.right)),
    post.top + post.height / 2,
  )
  return {
    narrow,
    safeBottom: parseFloat(bounds.paddingBottom),
    lanes,
    inset,
    threshold: rect('#work').top + scrollY - inset - 1,
    chase: rect('.trail').top + scrollY,
    footer: rect('footer').top + scrollY,
  }
}
