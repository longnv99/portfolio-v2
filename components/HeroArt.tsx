'use client'
import { useRef, useState, useEffect } from 'react'
import { useTheme } from './Controls'

const art = {
  day: {
    fish: 'M226 476Q211 473 218 446L216 445Q215 432 223 427Q216 415 238 413Q253 402 270 406Q279 416 257 434Q258 445 247 451L246 443Q232 450 230 458Q238 461 236 465L239 474L229 470L227 479Z',
    eyes: [
      [522.7, 188, 13.5],
      [562.8, 171, 12.2],
    ],
    screen:
      'M223 183Q223 170 238 166Q305 153 366 156Q380 156 381 173L387 268Q387 284 371 286L238 300Q226 300 226 285Z',
    screenCenter: [303, 218],
    key: 'M465 375L471 370L510 365L540 373L559 397L559 406L490 414Z',
    leg: 'M516 332L506 352Q490 378 521 380Q535 381 548 368L578 335L560 312Z',
    tail: 'M674 195Q669 103 696 64Q712 42 735 48Q758 60 740 93Q715 131 721 215L705 205Z',
    masks: ['M560 42H607V110H575L560 96Z', 'M605 80H644V132H605Z'],
  },
  night: {
    fish: 'M230 484Q221 466 224 452L221 452Q221 440 230 433L226 431Q234 419 244 419Q262 406 279 412Q291 421 266 441Q265 453 255 458L254 449L243 456L247 472L246 481L234 476L234 487Z',
    eyes: [
      [524.8, 198.5, 13.5],
      [565, 180.8, 12],
    ],
    screen:
      'M232 187Q232 173 247 171Q312 158 381 161Q395 161 396 179L403 272Q403 288 386 290L246 304Q236 304 236 290Z',
    screenCenter: [317, 224],
    key: 'M473 384L480 378L512 373L549 378L569 406L568 412L496 421Z',
    leg: 'M521 336L511 360Q498 382 523 386Q537 389 550 376L592 334L575 318Z',
    tail: 'M672 206Q665 99 705 70Q733 52 752 70Q765 91 743 111Q713 142 722 228L708 216Z',
    masks: ['M559 50H605V117H575L559 102Z', 'M607 88H644V143H607Z'],
  },
}
function Paint({ mode }: { mode: keyof typeof art }) {
  const a = art[mode]
  const [x, y] = a.screenCenter
  return (
    <div className={'paint ' + mode} aria-hidden="true">
      <svg viewBox="0 0 844 530">
        <defs>
          {[a.tail, ...a.masks, a.key, a.leg, a.fish].map((d, i) => (
            <clipPath id={mode + i} key={i} clipPathUnits="objectBoundingBox">
              <path transform="scale(.0011848341 .0018867925)" d={d} />
            </clipPath>
          ))}
        </defs>
        <g fill="var(--paper)">
          <path d={a.tail} transform="translate(0 -3)" />
          <path
            d={a.fish}
            fill={mode === 'night' ? '#007e85' : '#50b8a5'}
            stroke={mode === 'night' ? '#007e85' : '#50b8a5'}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {a.masks.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>
      {['sway', 'first', 'second', 'keycap', 'paw', 'koi'].map((name, i) => (
        <i className={name} key={name} style={{ clipPath: 'url(#' + mode + i + ')' }} />
      ))}
      <svg viewBox="0 0 844 530">
        <g className="fireflies" fill={mode === 'night' ? '#ffda84' : '#ffb93e'}>
          {[
            [123, 182],
            [751, 188],
            [636, 55],
            [132, 235],
            [437, 125],
            [399, 71],
            [782, 222],
          ].map(([cx, cy], i) => (
            <circle
              className="mote"
              key={cx}
              cx={cx}
              cy={cy}
              r={i % 2 ? 2 : 3}
              style={{ animationDelay: -i * 1.2 + 's' }}
            />
          ))}
        </g>
        {a.eyes.map(([cx, cy, r]) => (
          <g key={cx} transform={'translate(' + cx + ' ' + cy + ') rotate(-18)'}>
            <ellipse rx={r + 0.7} ry={r + 0.5} fill="#241e1b" />
            <g className="lid">
              <ellipse rx={r} ry={r - 0.8} fill={mode === 'night' ? '#fff0cd' : '#fff5df'} />
              <g className="glance">
                <ellipse cx="6" cy="-2.8" rx="5.4" ry="6.9" fill="#171412" />
                <circle cx="8.5" cy="-6.2" r="1.9" fill="#fffcf5" />
              </g>
            </g>
          </g>
        ))}
        <path className="crt-light" d={a.screen} fill="#fff5ae" opacity="0" />
        <g className="console">
          <path d={a.screen} fill="#0a2c2a" />
          <g
            transform={'translate(' + x + ' ' + y + ') rotate(-5)'}
            fill="#98f7c8"
            textAnchor="middle"
            fontFamily="Fredoka"
            fontWeight="600"
          >
            <path
              d="M-18 -10L-6 1L18 -24"
              fill="none"
              stroke="#98f7c8"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text y="26" fontSize="21">
              Build passed
            </text>
          </g>
        </g>
        <g
          transform={mode === 'night' ? 'translate(13 9)' : undefined}
          fill="none"
          stroke="#eaffff"
          strokeLinecap="round"
        >
          <g className="fall" strokeWidth="2">
            <path d="M293 296Q299 317 298 354M326 294Q331 316 330 345M286 369Q265 379 262 405M313 372Q301 384 300 413" />
          </g>
          <ellipse className="ripple" cx="230" cy="486" rx="48" ry="11" strokeWidth="2.5" />
          <path
            className="spark"
            strokeWidth="2.5"
            d="M334 351v14m-7 -7h14M286 448v9m-4 -5h8M175 466v9m-4 -4h8"
          />
        </g>
      </svg>
    </div>
  )
}

export function HeroArt() {
  const scene = useRef<HTMLDivElement>(null)
  const [pressed, press] = useState(false)
  const [ready, enableArt] = useState(false)
  const theme = useTheme()
  useEffect(() => {
    // The static artwork is complete by itself. Paint it before mounting the moving details.
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => enableArt(true))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [])
  useEffect(() => {
    if (!pressed) return
    const done = () => press(false)
    const id = setTimeout(done, 1780)
    document.addEventListener('visibilitychange', done)
    return () => {
      clearTimeout(id)
      document.removeEventListener('visibilitychange', done)
    }
  }, [pressed])
  useEffect(() => {
    const el = scene.current!
    const hero = el.closest<HTMLElement>('.hero')!
    const label = hero.querySelector<HTMLElement>('.name')!
    const fine = matchMedia('(hover:hover) and (pointer:fine)')

    let timer: ReturnType<typeof setTimeout>
    let active = false
    let box: DOMRect | undefined
    function leave() {
      label.style.removeProperty('--x')
      label.style.removeProperty('--y')
      box = undefined
    }
    function track(e: PointerEvent) {
      if (!active || !fine.matches || e.pointerType !== 'mouse') return
      box ??= label.getBoundingClientRect()
      const dx = e.clientX - box.left - box.width * 0.44
      const dy = e.clientY - box.top - box.height * 0.54
      const scale = Math.max(60, Math.hypot(dx, dy))
      label.style.setProperty('--x', -0.05 + (0.058 * dx) / scale + 'em')
      label.style.setProperty('--y', 0.015 + (0.055 * dy) / scale + 'em')
    }
    function blink() {
      el.classList.add('blink')
      timer = setTimeout(() => {
        el.classList.remove('blink')
        timer = setTimeout(blink, 3000 + Math.random() * 3700)
      }, 170)
    }
    function refresh() {
      clearTimeout(timer)
      el.classList.remove('blink')
      leave()
      active = !document.hidden && el.dataset.visible === 'true'
      if (active) timer = setTimeout(blink, 3300 + Math.random() * 2500)
    }
    const observer = new MutationObserver(refresh)
    observer.observe(el, { attributes: true, attributeFilter: ['data-visible'] })
    hero.addEventListener('pointermove', track)
    hero.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', leave, { passive: true })
    window.addEventListener('resize', leave)
    window.addEventListener('settings', refresh)
    document.addEventListener('visibilitychange', refresh)

    refresh()
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      hero.removeEventListener('pointermove', track)
      hero.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', leave)
      window.removeEventListener('resize', leave)
      window.removeEventListener('settings', refresh)

      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return (
    <div
      className={'scene' + (pressed ? ' pressed' : '')}
      ref={scene}
      role="group"
      aria-label="Bug, a black cat, pressing Enter beside a computer. A waterfall pours from the screen into a koi pond."
    >
      {(ready || pressed) && <Paint key={theme} mode={theme === 'dark' ? 'night' : 'day'} />}
      <button className="enter" aria-label="Press Enter with Bug" onClick={() => press(true)} />
      <span className="sr" role="status">
        {pressed ? 'Build passed' : ''}
      </span>
    </div>
  )
}
