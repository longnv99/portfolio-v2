// Progressive enhancement of the static skills list and contribution snapshot.
export function exploreWorkshop() {
  const figure = document.querySelector<HTMLElement>('#github figure')
  if (!figure) return
  const control = new AbortController()
  const options = { signal: control.signal }
  const keys = Array.from(document.querySelectorAll<HTMLButtonElement>('button[data-tool]'))
  const note = document.querySelector<HTMLElement>('.tool-note')!
  const prompt = note.textContent
  const select = (key?: HTMLButtonElement) => {
    for (const other of keys) other.setAttribute('aria-pressed', String(key === other))
    note.textContent = key?.dataset.note || prompt
  }
  keys.forEach((key, i) => {
    key.disabled = false
    key.tabIndex = i === 0 ? 0 : -1
    key.addEventListener('focus', () => keys.forEach((k) => (k.tabIndex = k === key ? 0 : -1)), options)
    key.addEventListener(
      'click',
      () => select(key.getAttribute('aria-pressed') === 'true' ? undefined : key),
      options,
    )
    key.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape') select()
        const delta: Record<string, number> = {
          ArrowLeft: -1,
          ArrowUp: -1,
          ArrowDown: 1,
          ArrowRight: 1,
          Home: -i,
          End: keys.length - i - 1,
        }
        if (!Object.hasOwn(delta, e.key)) return
        e.preventDefault()
        keys[(i + delta[e.key] + keys.length) % keys.length].focus()
      },
      options,
    )
  })
  const weeks = figure.querySelector<HTMLElement>('.weeks')!
  const slider = weeks.querySelector('input')!
  const label = figure.querySelector('.week-label')!
  const initial = label.textContent
  const first = Date.parse(weeks.dataset.first!)
  const last = Date.parse(weeks.dataset.last!)
  const sunday = first - new Date(first).getUTCDay() * 86400000
  const count = Number(slider.max) + 1
  const fmt = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
  let displayed = -1
  const show = (week: number) => {
    if (displayed === week) return
    displayed = week
    const start = sunday + week * 7 * 86400000
    const dates = fmt.formatRange(Math.max(first, start), Math.min(last, start + 6 * 86400000))
    slider.value = String(week)
    slider.setAttribute('aria-valuetext', dates)
    label.textContent = dates
    figure.style.setProperty('--column', week * 100 + '%')
    figure.style.setProperty('--spot', ((week + 0.5) * 100) / count + 'cqw')
    figure.classList.add('guided')
  }
  const reset = () => {
    displayed = -1
    figure.classList.remove('guided')
    label.textContent = initial
  }
  figure.style.setProperty('--weeks', String(count))
  slider.disabled = false
  slider.addEventListener('input', () => show(slider.valueAsNumber), options)
  slider.addEventListener('focus', () => show(slider.valueAsNumber), options)
  slider.addEventListener('blur', reset, options)
  slider.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse' && !e.buttons && !slider.matches(':focus-visible'))
        show(Math.min(count - 1, Math.max(0, Math.floor((count * e.offsetX) / slider.clientWidth))))
    },
    options,
  )
  slider.addEventListener(
    'pointerleave',
    () => {
      if (!slider.matches(':focus-visible')) reset()
    },
    options,
  )
  return () => control.abort()
}
