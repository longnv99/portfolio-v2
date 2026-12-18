'use client'
import { useEffect, useRef } from 'react'
import { Cat } from './Cat'
import { watchBug } from '@/lib/behaviour'
import './mini.css'

export function MiniBug() {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => watchBug(ref.current!), [])
  return (
    <div className="companion">
      <button ref={ref} className="mini" aria-label="Pet Bug" hidden>
        <span className="direction">
          <Cat />
        </span>
        <svg className="heart" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="var(--coral)"
            stroke="var(--ink)"
            d="M12 22C9 19 1 14 1 8C1 1 9 0 12 6C16 0 23 1 23 8C23 14 15 20 12 22Z"
          />
        </svg>
        <span aria-hidden="true" className="huh">
          ? ?
        </span>
        <span aria-hidden="true" className="zzz">
          Z
        </span>
      </button>
    </div>
  )
}
