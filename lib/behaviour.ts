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

  const random = (min: number, max: number) => min + Math.random() * (max - min)
  // Only short gestures share this channel. Locomotion, sleep and direct input
  // own the body and can always interrupt a lower-priority gesture.
  const gestures = {
    look: [1650, 3800, 1],
    groom: [2350, 13000, 1],
    stretch: [1880, 15000, 1],
    curious: [1450, 4300, 2],
    play: [1150, 3600, 3],
    wake: [840, 1100, 4],
  } as const
  type Gesture = keyof typeof gestures
  const ready = new Map<Gesture, number>()
  let gesture: Gesture | undefined
  let stroke: { x: number; y: number; id: number } | undefined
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
  function rest() {
    gesture = undefined
    delete button.dataset.gesture
    cancel('gesture')
  }
  function act(next: Gesture) {
    if (!lane || scrolling || document.hidden || pose() !== 'idle' || moving || timers.has('turn'))
      return
    const now = performance.now()
    const [duration, cooldown, priority] = gestures[next]
    if ((gesture && gestures[gesture][2] >= priority) || (ready.get(next) ?? 0) > now) return
    gesture = next
    ready.set(next, now + cooldown)
    button.dataset.gesture = next
    after('gesture', duration, rest)
  }
  function personality() {
    if (!lane || document.hidden || asleep()) return
    if (!busy() && !button.dataset.react) {
      const section = root.dataset.section
      act(
        section === 'skills' || lane.id === 'tools'
          ? 'curious'
          : Math.random() < 0.5
            ? 'groom'
            : Math.random() < 0.6
              ? 'stretch'
              : 'look',
      )
    }
    after('personality', random(10500, 19000), personality)
  }
  function twitch(part: 'blink' | 'ear') {
    if (!lane || document.hidden) return
    const blink = part === 'blink'
    if (!blink || (!asleep() && pose() !== 'pet')) {
      button.dataset[part] = ''
      after(part + 'End', blink ? 190 : 470, () => delete button.dataset[part])
    }
    after(part, blink ? random(3100, 7600) : random(5100, 13700), () => twitch(part))
  }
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
  function clearReaction() {
    delete button.dataset.react
    delete button.dataset.artwork
  }
  function relax() {
    stop()
    rest()
    cancel('nap', 'stroll', 'reaction', 'pet', 'personality', 'hover')
    clearReaction()
    button.dataset.pose = 'sleep'
  }
  function stroll() {
    if (!lane || asleep() || document.hidden || lane.id === 'letter') return
    if (!busy() && !scrolling && !moving && !gesture)
      walk(destination(lane, x, sign, desktop() ? random(70, 168) : random(36, 68)))
    after('stroll', random(19500, 35500), stroll)
  }
  function awake() {
    if (!lane || document.hidden) return
    if (asleep()) {
      button.dataset.pose = 'idle'
      act('wake')
    }
    if (!timers.has('personality')) after('personality', random(10000, 15000), personality)
    after('nap', 24500, relax)
    if (!timers.has('stroll') && lane.id !== 'letter') after('stroll', random(19500, 35500), stroll)
  }
  function walk(to: number) {
    if (!lane || document.hidden || busy() || asleep() || moving || Math.abs(to - x) < 22) return
    rest()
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
    rest()
    stroke = undefined
    delete button.dataset.blink
    delete button.dataset.ear
    cancel(...timers.keys())
    scrolling = false
    root.removeAttribute('data-docked')
    root.removeAttribute('data-companion')
    held = near = false
    lane = undefined
    clearReaction()
    button.hidden = true
    taps = []
    lastDistance = Infinity
  }
  function sync() {
    const y = scrollY
    passed = y >= map.threshold - (passed ? 10 : 0)
    const bottom = y + (window.visualViewport?.height ?? innerHeight) - map.safeBottom
    if (
      !passed ||
      document.hidden ||
      menu.getAttribute('aria-expanded') === 'true' ||
      (window.visualViewport && window.visualViewport.scale > 1.05)
    ) {
      hide()
      return
    }
    const onScreen = (l: Lane) => l.y >= y + map.inset && l.y + size <= bottom - 5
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
    if (!same)
      button.querySelector('.direction')?.animate(
        [
          { opacity: 0, translate: '0 5px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 240 },
      )
    after('blink', random(3000, 6600), () => twitch('blink'))
    after('ear', random(5100, 12000), () => twitch('ear'))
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
    if (JSON.stringify(map) === JSON.stringify(updated)) {
      sync()
      return
    }
    map = updated
    sync()
  }
  function scroll() {
    if (moving || timers.has('turn')) stop()
    if (gesture) rest()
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
    cancel('hover')
    awake()
  }
  function approach() {
    held = true
    stop()
    after('hover', 930, () => act('curious'))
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
    if (near) {
      stop()
      if (gesture === 'groom' || gesture === 'stretch') rest()
    }
    if ((asleep() && distance > 140) || distance > 410) return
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
    cancel('reaction', 'hover')
    clearReaction()
    awake()
    rest()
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
    if (e.target.closest('[data-tool]')) act('curious')
    const card = e.target.closest<HTMLElement>('[data-project]')
    if (!card || button.dataset.react === card.dataset.project) return
    stop()
    rest()
    const r = card.getBoundingClientRect()
    face(r.left + r.width / 2 - x)
    button.dataset.react = card.dataset.project
    button.dataset.artwork = card.dataset.artwork || 'custom'
    after('reaction', 1750, clearReaction)
  }
  // Native scrolling is never cancelled. Only a completed horizontal stroke counts.
  function startStroke(e: PointerEvent) {
    if (e.isPrimary) stroke = { x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  let ignoreClick = 0
  function finishStroke(e: PointerEvent) {
    const start = stroke
    stroke = undefined
    if (!start || !lane || start.id !== e.pointerId) return
    const dx = Math.abs(e.clientX - start.x)
    if (dx >= 14 && dx <= 145 && Math.abs(e.clientY - start.y) < Math.min(dx, 32)) {
      taps = []
      ignoreClick = performance.now() + 430
      pet()
    }
  }
  button.addEventListener('pointerdown', startStroke, opts)
  window.addEventListener('pointerup', finishStroke, opts)
  button.addEventListener(
    'pointercancel',
    () => {
      stroke = undefined
    },
    opts,
  )
  document.addEventListener(
    'emailcopied',
    () => {
      if (lane?.id === 'letter') {
        cancel('bed')
        taps = []
        pet()
        if (map.footer + 40 < scrollY + innerHeight) after('settle', 1000, settle)
      }
    },
    opts,
  )
  document.addEventListener(
    'click',
    (e) => {
      if (e.target instanceof Element && e.target.closest('.theme')) act('look')
      if (e.target instanceof Element && e.target.closest('[data-tool]')) act('play')
    },
    opts,
  )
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
  button.addEventListener(
    'click',
    (e) => {
      if (!e.detail || performance.now() > ignoreClick) pet()
    },
    opts,
  )
  sync()
  return () => {
    controller.abort()
    observer.disconnect()
    menuObserver.disconnect()
    hide()
    cancel(...timers.keys())
  }
}
