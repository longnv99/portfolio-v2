// Page content starts visible. Entrance effects are enhancements, never a gate.
const easing = 'cubic-bezier(.22,1,.36,1)'
const effects = {
  FadeIn: [{ opacity: 0.32 }, { opacity: 1 }],
  FadeUp: [
    { opacity: 0.28, translate: '0 20px' },
    { opacity: 1, translate: '0 0' },
  ],
  SlideLeft: [
    { opacity: 0.32, translate: '22px 0' },
    { opacity: 1, translate: '0 0' },
  ],
  SlideRight: [
    { opacity: 0.32, translate: '-22px 0' },
    { opacity: 1, translate: '0 0' },
  ],
  ScaleIn: [
    { opacity: 0.35, translate: '0 20px', scale: '.97' },
    { opacity: 1, translate: '0 0', scale: '1' },
  ],
  PopIn: [
    { opacity: 0.35, translate: '0 16px', scale: '.92' },
    { opacity: 1, translate: '0 -2px', scale: '1.025', offset: 0.65 },
    { opacity: 1, translate: '0 0', scale: '1' },
  ],
  TextReveal: [
    { opacity: 0.25, translate: '0 16px', clipPath: 'inset(0 0 18% 0)' },
    { opacity: 1, translate: '0 0', clipPath: 'inset(0 0 0% 0)' },
  ],
  DrawPath: [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
}
type Entrance = keyof typeof effects
export function observeEntrances() {
  const control = new AbortController()
  const active = new Set<Animation>()
  const onScreen = new WeakSet<Element>()
  const played = new WeakSet<Element>()
  function play(target: Element, effect: Entrance, delay = 0, duration = 570) {
    if (!target.animate) return
    const animation = target.animate(effects[effect], { duration, delay, easing, fill: 'backwards' })
    active.add(animation)
    animation.onfinish = animation.oncancel = () => active.delete(animation)
  }
  function staggerChildren(parent: Element, selector: string, effect: Entrance, interval = 80) {
    parent.querySelectorAll(selector).forEach((child, i) => play(child, effect, i * interval))
  }
  function revealJourney(list: Element) {
    // Keep the newest role first for readers, but trace the paws from the first job upward.
    const roles = Array.from(list.querySelectorAll('.timeline-item')).reverse()
    roles.forEach((role, i) => {
      const delay = i * 95
      role.classList.add('entered')
      play(role, 'FadeUp', delay)
      const paw = role.querySelector('svg:not(.time-line)')
      if (paw) play(paw, 'PopIn', delay, 460)
      const line = role.querySelector('.time-line path')
      if (line && i > 0) play(line, 'DrawPath', delay - 95, 480)
    })
  }
  const presets: [string, Entrance][] = [
    [
      '#work .section-head, #github .section-head, .history h2,.library h2, .case-notes section,.gallery h2,.adjacent',
      'FadeUp',
    ],
    ['.about>div', 'SlideRight'],
    ['.about figure', 'SlideLeft'],
    ['#contact>div:first-child,.feature>div:first-child,.library h1', 'TextReveal'],
    ['.tool-art,.letter,.feature figure,.gallery figure,.library article', 'ScaleIn'],
    ['.about figcaption,.resources,footer>div:last-child', 'FadeIn'],
  ]
  const watched = new Map<Element, Entrance | null>()
  for (const [selector, kind] of presets)
    document.querySelectorAll(selector).forEach((el) => watched.set(el, kind))
  document
    .querySelectorAll('.card,#experience ol,#skills dl>div,.calendar,.trail,.sleepy')
    .forEach((el) => watched.set(el, null))
  const observer = new IntersectionObserver(
    (entries) => {
      let cardIndex = 0,
        rowIndex = 0
      for (const entry of entries) {
        const el = entry.target
        if (!entry.isIntersecting) {
          onScreen.delete(el)
          for (const animation of active) {
            const target = (animation.effect as KeyframeEffect)?.target
            if (target && el.contains(target)) animation.finish()
          }
          continue
        }
        onScreen.add(el)
        if (played.has(el)) continue
        played.add(el)
        el.classList.add('entered')
        const kind = watched.get(el)
        if (el.matches('#experience ol')) {
          revealJourney(el)
          continue
        }
        if (kind) play(el, kind)
        if (el.matches('.card')) play(el.querySelector('.card-body')!, 'ScaleIn', 80 * cardIndex++, 610)
        if (el.matches('.about>div,#contact>div:first-child'))
          staggerChildren(el, 'p, details, .contact-links', 'FadeUp')
        if (el.matches('#skills dl>div')) {
          const delay = rowIndex++ * 95
          el.querySelectorAll('dd button').forEach((key, i) => play(key, 'PopIn', delay + i * 70, 490))
        }
        if (el.matches('.calendar')) staggerChildren(el, ':scope > span', 'ScaleIn', 64)
        el.querySelectorAll('path[data-draw]').forEach((path) => play(path, 'DrawPath', 120, 700))
      }
    },
    { threshold: 0 },
  )
  for (const el of watched.keys()) observer.observe(el)
  const visibility = () => {
    for (const anim of active) {
      if (document.hidden) anim.pause()
      else anim.play()
    }
  }
  document.addEventListener('visibilitychange', visibility, { signal: control.signal })
  // Only modify the illustrated surface. The link and its hit area stay put.
  const fine = matchMedia('(hover:hover) and (pointer:fine)')
  const clearTilt = new Set<() => void>()
  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    let rect: DOMRect | undefined
    const clear = () => {
      clearTilt.delete(clear)
      rect = undefined
      card.style.removeProperty('--rx')
      card.style.removeProperty('--ry')
    }
    card.addEventListener(
      'pointermove',
      (e) => {
        if (
          !onScreen.has(card) ||
          !fine.matches ||
          e.pointerType !== 'mouse' ||
          document.documentElement.dataset.quality === 'low'
        )
          return
        clearTilt.add(clear)
        rect ??= card.getBoundingClientRect()
        const tilt = (v: number) => Math.min(1.8, Math.max(-1.8, v * 3.6)) + 'deg'
        card.style.setProperty('--ry', tilt((e.clientX - rect.x) / rect.width - 0.5))
        card.style.setProperty('--rx', tilt(0.5 - (e.clientY - rect.y) / rect.height))
      },
      { signal: control.signal },
    )
    card.addEventListener('pointerleave', clear, { signal: control.signal })
  })
  window.addEventListener('scroll', () => clearTilt.forEach((clear) => clear()), {
    passive: true,
    signal: control.signal,
  })
  return () => {
    observer.disconnect()
    control.abort()
    for (const anim of active) anim.cancel()
  }
}
