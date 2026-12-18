import { clamp, destination, readMap, size, type Lane } from './paths'

// All travel stays on one measured, empty horizontal segment. A change of
// section places Bug at a new stop, without interpolating through the page.
export function watchBug(button: HTMLButtonElement) {
  const root = document.documentElement
  const menu = document.querySelector('.menu')!
  const rule = document.querySelector('.rule')!

  const fine = matchMedia('(hover:hover) and (pointer:fine)')
  const controller = new AbortController()
  const opts = { signal: controller.signal }
  const timers = new Map<string, ReturnType<typeof setTimeout>>()
  function cancel(...keys: string[]) {
    for (const key of keys) {
      clearTimeout(timers.get(key))
      timers.delete(key)
    }
  }
  function after(key: string, ms: number, run: () => void) {
    cancel(key)
    timers.set(
      key,
      setTimeout(() => {
        timers.delete(key)
        run()
      }, ms),
    )
  }

  let map = readMap(),
    lane: Lane | undefined
  let passed = false,
    entered = false,
    held = false,
    near = false,
    scrolling = false
  let x = 0,
    sign = 1,
    lastDistance = Infinity,
    lastFollow = 0
  let moving: Animation | undefined
  let taps: number[] = []
  let settledSection = ''
  let parking = false
  let atFooter = false
  const desktop = () => fine.matches && !map.narrow
  const pose = () => button.dataset.pose
  const asleep = () => pose() === 'sleep'
  const busy = () =>
    held || near || button.matches(':focus-visible') || pose() === 'pet' || pose() === 'puzzled'
  const transform = (left: number) => 'translate3d(' + left + 'px,' + (lane?.y ?? 0) + 'px,0)'
  function face(direction: number) {
    sign = direction < 0 ? -1 : 1
    button.style.setProperty('--turn', String(sign))
  }
  function stop() {
    cancel('turn')
    if (moving) {
      const left = button.getBoundingClientRect().left
      moving.cancel()
      moving = undefined
      x = left
      button.style.transform = transform(x)
    }
    if (pose() === 'walk') button.dataset.pose = 'idle'
  }
  function relax() {
    stop()
    cancel('nap', 'stroll', 'reaction', 'pet')
    delete button.dataset.react
    button.dataset.pose = 'sleep'
  }
  function stroll() {
    if (!lane || !desktop() || asleep() || document.hidden || lane.id === 'letter') return
    if (!busy() && !scrolling && !moving) walk(destination(lane, x, sign, 70 + Math.random() * 118))
    after('stroll', 8000 + Math.random() * 7000, stroll)
  }
  function awake() {
    if (!lane || document.hidden) return
    if (asleep()) button.dataset.pose = 'idle'
    after('nap', 24500, relax)
    if (!timers.has('stroll') && desktop() && lane.id !== 'letter')
      after('stroll', 8000 + Math.random() * 7000, stroll)
  }
  function walk(to: number) {
    if (
      !lane ||
      (!desktop() && lane.id !== 'letter') ||
      document.hidden ||
      busy() ||
      asleep() ||
      moving ||
      Math.abs(to - x) < 22
    )
      return
    const target = clamp(to, lane.left, lane.right)
    const turn = (target - x) * sign < 0
    face(target - x)
    after('turn', turn ? 175 : 45, () => {
      if (!lane || busy() || asleep() || document.hidden) return
      button.dataset.pose = 'walk'
      const duration = Math.max(460, Math.abs(target - x) * 6.5)
      moving = button.animate([{ transform: transform(x) }, { transform: transform(target) }], {
        duration,
        easing:
          root.dataset.quality === 'low'
            ? 'steps(' + Math.round(duration * 0.03) + ',end)'
            : 'cubic-bezier(.3,.13,.65,.96)',
      })
      moving.onfinish = () => {
        button.dataset.pose = 'idle'
        moving = undefined
        x = target
        button.style.transform = transform(x)
      }
    })
  }
  function hide() {
    if (!lane) return
    stop()
    cancel(...timers.keys())
    scrolling = false
    root.removeAttribute('data-docked')
    root.removeAttribute('data-companion')
    held = near = false
    lane = undefined
    delete button.dataset.react
    button.hidden = true
    taps = []
    lastDistance = Infinity
  }
  function sync() {
    const y = scrollY
    passed = y >= map.threshold - (passed ? 10 : 0)
    const bottom = y + (window.visualViewport?.height ?? innerHeight)
    if (
      !passed ||
      document.hidden ||
      menu.getAttribute('aria-expanded') === 'true' ||
      (window.visualViewport && window.visualViewport.scale > 1.05)
    ) {
      hide()
      return
    }
    const onScreen = (l: Lane) => l.y >= y + map.inset - 8 && l.y + size <= bottom - 5
    const letter = map.lanes.find(
      (l) =>
        l.id === 'letter' &&
        onScreen(l) &&
        (map.chase < y + innerHeight * 0.15 ||
          map.chase >= bottom ||
          bottom >= document.documentElement.scrollHeight - 8),
    )
    const onTrail = map.chase < bottom && map.chase + 60 > y + map.inset - 10
    const footerVisible = map.footer < bottom
    const options = map.lanes.filter(onScreen)
    const section = root.dataset.section || ''
    const readingAbout = section === 'about' && !letter
    if (!footerVisible) atFooter = false
    const preferred =
      section === 'skills' || section === 'experience' ? ['tools', 'cross2', 'cross1'] : ['work']
    const next =
      atFooter || readingAbout
        ? undefined
        : (letter ??
          (onTrail || footerVisible
            ? undefined
            : (options.find((l) => l.id === lane?.id) ??
              options.find((l) => preferred.includes(l.id)) ??
              options[0])))
    if (!next) {
      hide()
      return
    }
    if (next === lane) return
    const same = next.id === lane?.id
    const oldX = x
    hide()
    lane = next
    root.toggleAttribute('data-docked', !!letter)
    root.dataset.companion = next.id
    parking = true
    const width = lane.right - lane.left
    x = same
      ? clamp(oldX, lane.left, lane.right)
      : lane.left + width * (letter ? 1 : desktop() ? 0.76 : 0.42)
    face(-1)
    button.style.transform = transform(x)
    button.dataset.pose = 'idle'
    button.hidden = false
    awake()
    if (!scrolling) after('settle', 120, settle)
  }
  function settle() {
    scrolling = false
    if (!lane) return
    const section = root.dataset.section || ''
    const changed = settledSection !== section
    settledSection = section
    if (!entered) {
      entered = true
      rule.classList.add('tracks')
    }
    if (parking || changed) {
      const width = lane.right - lane.left
      if (lane.id === 'letter') {
        walk(lane.left)
      } else if (!busy() && desktop()) {
        walk(destination(lane, x, -1, Math.min(118, width * 0.5)))
      }
    }
    parking = false
    if (map.footer + 40 < scrollY + innerHeight && lane.id === 'letter') {
      after('bed', 1650, () => {
        if (busy() || scrolling) return
        atFooter = true
        hide()
      })
    }
  }
  function refresh() {
    const updated = readMap()
    if (JSON.stringify(map) === JSON.stringify(updated)) return
    map = updated
    sync()
  }
  function scroll() {
    if (moving || timers.has('turn')) stop()
    cancel('bed')
    scrolling = true
    sync()
    if (lane) {
      awake()
      after('settle', 155, settle)
    } else scrolling = false
  }
  function release() {
    held = false
    awake()
  }
  function approach() {
    held = true
    stop()
  }
  function move(event: PointerEvent) {
    if (
      !lane ||
      !desktop() ||
      event.pointerType !== 'mouse' ||
      document.hidden ||
      scrolling ||
      event.buttons
    )
      return
    const px = event.clientX,
      py = event.clientY + scrollY
    const dx = px - x - size / 2,
      dy = py - lane.y - size / 2
    const distance = Math.hypot(dx, dy)
    near = distance < 84 || (distance < 175 && distance < lastDistance)
    lastDistance = distance
    if (near) stop()
    if (asleep() && distance > 140) return
    awake()
    if (
      !moving &&
      !held &&
      !timers.has('turn') &&
      !button.matches(':focus-visible') &&
      Math.abs(dx) > 70
    )
      face(dx)
    const norm = Math.max(distance, 40)
    button.style.setProperty('--look', String((1.55 * dx * sign) / norm) + 'px')
    button.style.setProperty('--rise', String((1.6 * dy) / norm) + 'px')
    button.style.setProperty('--tilt', String((12 * dy) / norm) + 'deg')
    if (
      !busy() &&
      Math.abs(dy) < 28 &&
      distance > 145 &&
      px > lane.left &&
      px < lane.right + size &&
      performance.now() - lastFollow > 4600
    ) {
      lastFollow = performance.now()
      walk(px - size / 2 - Math.sign(dx) * 74)
    }
  }
  function pet() {
    stop()
    cancel('reaction')
    delete button.dataset.react
    awake()
    const now = performance.now()
    taps = [...taps.filter((t) => now - t < 1500), now]
    const puzzled = taps.length >= 3
    if (puzzled) taps = []
    button.dataset.pose = puzzled ? 'puzzled' : 'pet'
    after('pet', puzzled ? 1250 : 820, () => {
      button.dataset.pose = 'idle'
    })
  }
  function react(e: Event) {
    if (!lane || asleep() || busy() || document.hidden || !(e.target instanceof Element)) return
    const card = e.target.closest<HTMLElement>('[data-project]')
    if (!card || button.dataset.react === card.dataset.project) return
    stop()
    const r = card.getBoundingClientRect()
    face(r.left + r.width / 2 - x)
    button.dataset.react = card.dataset.project
    after('reaction', 1750, () => delete button.dataset.react)
  }
  const observer = new ResizeObserver(refresh)
  observer.observe(document.querySelector('main')!)
  observer.observe(document.querySelector('#work')!)
  const menuObserver = new MutationObserver(sync)
  menuObserver.observe(menu, { attributes: true, attributeFilter: ['aria-expanded'] })
  window.addEventListener('scroll', scroll, { ...opts, passive: true })
  window.addEventListener('resize', refresh, opts)
  window.visualViewport?.addEventListener('resize', refresh, opts)
  document.addEventListener('visibilitychange', sync, opts)

  document.addEventListener('pointermove', move, { ...opts, passive: true })
  document.addEventListener('pointerover', react, opts)
  document.addEventListener('focusin', react, opts)
  document.addEventListener(
    'selectionchange',
    () => {
      if (lane && !getSelection()?.isCollapsed) relax()
    },
    opts,
  )
  document.addEventListener(
    'keydown',
    (e) => {
      if ((e.target as HTMLElement)?.matches('input,textarea,[contenteditable=true]')) relax()
      else awake()
    },
    opts,
  )
  button.addEventListener('pointerenter', approach, opts)
  button.addEventListener('pointerdown', approach, opts)
  button.addEventListener('pointerleave', release, opts)
  button.addEventListener('pointercancel', release, opts)
  button.addEventListener('focus', approach, opts)
  button.addEventListener('blur', release, opts)
  button.addEventListener('click', pet, opts)
  sync()
  return () => {
    controller.abort()
    observer.disconnect()
    menuObserver.disconnect()
    hide()
    cancel(...timers.keys())
  }
}
