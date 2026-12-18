export function Logo() {
  return (
    <svg viewBox="0 0 48 42" aria-hidden="true">
      <path
        fill="currentColor"
        d="M5 16Q5 -6 12 3L18 10Q24 8 30 10L36 3Q44 -5 43 16C55 38 33 41 24 41S-7 38 5 16Z"
      />
      <g fill="var(--paper)">
        <circle cx="17" cy="25" r="6" />
        <circle cx="32" cy="25" r="6" />
      </g>
      <circle fill="currentColor" cx="18" cy="25" r="3" />
      <circle fill="currentColor" cx="33" cy="25" r="3" />
    </svg>
  )
}
export function Arrow({ down = false }) {
  return (
    <svg
      className="arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.15"
      aria-hidden="true"
    >
      <path d={down ? 'M4 4L20 20M5 20H20V5' : 'M4 20L20 4M5 4H20V19'} />
    </svg>
  )
}
export function Github() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 0a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.25c-3.34.73-4.04-1.41-4.04-1.41-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.66-.3-5.46-1.34-5.46-5.94 0-1.31.47-2.39 1.24-3.23-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.61-2.81 5.63-5.48 5.93.43.37.82 1.1.82 2.22v3.31c0 .32.21.7.82.58A12 12 0 0 0 12 0Z" />
    </svg>
  )
}
export function Paw() {
  return (
    <svg viewBox="0 0 26 25" fill="currentColor" aria-hidden="true">
      <ellipse cx="4" cy="10" rx="2.6" ry="3.3" transform="rotate(-23 4 10)" />
      <ellipse cx="10" cy="5" rx="2.7" ry="3.6" />
      <ellipse cx="17" cy="5" rx="2.7" ry="3.5" />
      <ellipse cx="23" cy="10" rx="2.5" ry="3.3" transform="rotate(23 23 10)" />
      <path d="M6 16Q13 5 20 16C25 23 19 25 15 23Q13 22 11 23C5 25 2 20 6 16Z" />
    </svg>
  )
}
