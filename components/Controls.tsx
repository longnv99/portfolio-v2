'use client'
import { heroSource } from '@/lib/art'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

function subscribe(update: () => void) {
  window.addEventListener('settings', update)
  return () => window.removeEventListener('settings', update)
}
export function useTheme() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme,
    () => undefined,
  )
}
function applyTheme(theme: string, save: boolean) {
  const root = document.documentElement
  if (save) {
    try {
      localStorage.setItem('theme', theme)
    } catch {}
  }
  root.dataset.theme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#090f1e' : '#fdf7ed')
  window.dispatchEvent(new Event('settings'))
}
let changing = false
async function toggleTheme(next: string, save = true) {
  if (changing) return
  changing = true
  const scene = document.querySelector<HTMLElement>('.scene')
  if (scene) {
    const image = new Image()
    const webp = heroSource(next)
    if (CSS.supports('background-image', 'image-set(url("x") type("image/avif"))')) {
      const source = document.createElement('source')
      source.type = 'image/avif'
      source.srcset = webp.replace('.webp', '.avif')
      document.createElement('picture').append(source, image)
    }
    image.src = webp
    await image.decode().catch(() => {})
    scene.dataset.from = document.documentElement.dataset.theme
    setTimeout(() => delete scene.dataset.from, 330)
  }
  applyTheme(next, save)
  changing = false
}

export function Navigation() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const dark = useTheme() === 'dark'
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)')
    const sync = () => {
      try {
        if (localStorage.getItem('theme')) return
      } catch {}
      void toggleTheme(system.matches ? 'dark' : 'light', false)
    }
    const resize = () => setOpen(false)
    system.addEventListener('change', sync)
    const wide = matchMedia('(min-width: 761px)')
    wide.addEventListener('change', resize)
    return () => {
      system.removeEventListener('change', sync)
      wide.removeEventListener('change', resize)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus({ preventScroll: true })
      }
    }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
    }
  }, [open])
  return (
    <div ref={bar} className="nav-wrap">
      <button
        className="theme"
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        onClick={() => toggleTheme(dark ? 'light' : 'dark')}
      >
        <svg viewBox="0 0 36 36" aria-hidden="true">
          <g className="sun" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="18" cy="18" r="8" />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} transform={'rotate(' + i * 45 + ' 18 18)'} d="M18 2v4" />
            ))}
          </g>
          <path className="moon" fill="currentColor" d="M18 2A16 16 0 1 0 33 24Q21 30 15 19Q10 9 18 2" />
        </svg>
      </button>
      <button
        ref={toggle}
        className="menu"
        aria-controls="links"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg
          viewBox="0 0 32 32"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 10H28" />
          <path d="M4 21H28" />
        </svg>
      </button>
      <nav id="links" aria-label="Main" className={open ? 'open' : ''}>
        {['Work', 'About', 'Contact'].map((label) => (
          <a key={label} href={'/#' + label.toLowerCase()} onClick={() => setOpen(false)}>
            {label}
            <svg aria-hidden="true" viewBox="0 0 80 9" preserveAspectRatio="none">
              <path
                d="M3 6Q19 1 37 5T77 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength="1"
              />
            </svg>
          </a>
        ))}
      </nav>
    </div>
  )
}
