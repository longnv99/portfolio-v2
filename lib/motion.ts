export type Quality = 'high' | 'balanced' | 'low'

export function frameQuality(elapsed: number, frames: number): Quality {
  const fps = (frames * 1000) / elapsed
  return fps < 36 ? 'low' : fps < 53 ? 'balanced' : 'high'
}

// Short measurement windows on entry, return or renewed activity.
// Sleeping on a page never keeps an rAF or sampling interval alive.
export function monitorFrames() {
  const root = document.documentElement
  let id = 0,
    frames = 0,
    first = 0,
    last = -Infinity
  const sample = (now: number) => {
    if (document.hidden) {
      stop()
      return
    }
    if (!first) first = now
    else frames++
    const elapsed = now - first
    if ((elapsed >= 900 && frames >= 4) || elapsed > 1800) {
      root.dataset.quality = frameQuality(elapsed, frames)
      last = now
      id = 0
    } else id = requestAnimationFrame(sample)
  }
  function start() {
    if (id || document.hidden || performance.now() - last < 12000) return
    first = frames = 0
    id = requestAnimationFrame(sample)
  }
  function stop() {
    cancelAnimationFrame(id)
    id = 0
  }
  function visibility() {
    if (document.hidden) stop()
    else {
      last = -Infinity
      start()
    }
  }
  const control = new AbortController()
  const options = { signal: control.signal, passive: true }
  window.addEventListener('pageshow', start, options)
  document.addEventListener('visibilitychange', visibility, options)
  for (const type of ['scrollend', 'resize', 'pointerdown', 'keydown'])
    window.addEventListener(type, start, options)
  start()
  return () => {
    stop()
    control.abort()
  }
}
