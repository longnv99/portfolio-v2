export function watchNavigation() {
  const header = document.querySelector('header')!
  const progress = header.querySelector<HTMLElement>('.progress')!
  const items = Array.from(header.querySelectorAll('nav a'))
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id],#skills,footer'))
  const root = document.documentElement
  let max = 1
  let compact = false
  let last = ''
  let active = ''
  let boundary = 0
  let positions: { id: string; y: number }[] = []
  const controller = new AbortController()
  const opts = { passive: true, signal: controller.signal }
  function highlight() {
    const bottom = scrollY >= max - 2 && max > 1
    const current = location.pathname.startsWith('/work')
      ? 'work'
      : bottom && document.getElementById('contact')
        ? 'contact'
        : positions.filter((p) => p.y <= scrollY + boundary).at(-1)?.id || ''
    if (current === active) return
    active = current
    root.dataset.section = current
    const nav = ['experience', 'skills', 'github'].includes(current) ? 'about' : current
    if (nav !== last) {
      last = nav
      for (const item of items) {
        if (item.getAttribute('href') === '/#' + nav) item.setAttribute('aria-current', 'location')
        else item.removeAttribute('aria-current')
      }
    }
  }
  function update() {
    const next = scrollY > 48 || (compact && scrollY > 32)
    if (next !== compact) {
      header.classList.toggle('scrolled', next)
      compact = next
    }
    progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, scrollY / max)) + ')'
    highlight()
  }
  function measure() {
    max = Math.max(1, root.scrollHeight - innerHeight)
    boundary = Math.max(
      parseFloat(getComputedStyle(document.querySelector('main')!).scrollMarginTop) + 6,
      innerHeight * 0.23,
    )
    positions = sections
      .filter((el) => el.id)
      .map((el) => ({ id: el.id, y: el.getBoundingClientRect().top + scrollY }))
    update()
  }
  const io = new IntersectionObserver(highlight, { rootMargin: '0px 0px -65% 0px' })
  sections.forEach((el) => io.observe(el))
  const ro = new ResizeObserver(measure)
  ro.observe(document.body)
  measure()
  // Native history may restore the sticky link's old focus position after a document reload.
  // Only correct explicit section history, never interfere with ordinary user scrolling.
  let restore = 0
  function restoreAnchor() {
    const anchor = document.getElementById(location.hash.slice(1))
    cancelAnimationFrame(restore)
    if (!anchor || !sections.includes(anchor)) return
    restore = requestAnimationFrame(() => anchor.scrollIntoView({ block: 'start', behavior: 'instant' }))
  }
  window.addEventListener('popstate', restoreAnchor, opts)
  const navigation = performance.getEntriesByType('navigation')[0] as
    PerformanceNavigationTiming | undefined
  if (navigation?.type === 'back_forward') restoreAnchor()
  window.addEventListener('scroll', update, opts)
  window.addEventListener('resize', measure, opts)
  window.addEventListener('pageshow', measure, opts)
  window.addEventListener('hashchange', highlight, opts)
  return () => {
    cancelAnimationFrame(restore)
    io.disconnect()
    ro.disconnect()
    controller.abort()
    delete root.dataset.section
  }
}
