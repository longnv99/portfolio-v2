import { Cat } from './Cat'
import { Paw } from './Icons'
export function Notebook() {
  return (
    <div className="notebook" aria-hidden="true">
      <svg viewBox="0 0 320 206" className="desk">
        <circle cx="174" cy="98" r="94" fill="var(--accent)" opacity=".24" />
        <ellipse cx="154" cy="180" rx="143" ry="13" fill="#9b693f" opacity=".2" />
        <g stroke="#342a21" strokeWidth="2" strokeLinejoin="round">
          <path
            d="M39 127Q18 90 35 84Q42 81 48 106Q49 67 64 67Q75 76 61 102Q93 83 81 105L59 131Z"
            fill="#90b96a"
          />
          <path d="M24 119L32 168Q52 175 69 168L76 119Z" fill="#ed8b62" />
          <rect x="21" y="115" width="58" height="13" rx="4" fill="#ffbc84" />
          <path d="M55 177L83 131L206 127L246 184L161 193Z" fill="#4e967b" />
          <path
            d="M58 170L84 124Q114 114 151 129Q168 115 209 118L240 176Q193 168 160 185Q119 168 58 170Z"
            fill="#fff3d5"
          />
          <path
            d="M151 129L160 185M90 134L135 134M85 145L137 145M80 156L117 156"
            stroke="#b8936f"
            fill="none"
          />
          <path d="M184 152L250 117L255 124L190 160L176 161Z" fill="#ffb555" />
          <path d="M250 117L259 113L264 120L255 124Z" fill="#ff7654" />
          <path
            d="M269 74Q275 65 271 54Q282 65 292 60Q282 68 289 80Q279 74 269 74Z"
            fill="#ffbd4c"
            stroke="#d38925"
          />
        </g>
      </svg>
      <Cat />
    </div>
  )
}
export function Letter() {
  return (
    <div className="letter" aria-hidden="true">
      <svg viewBox="0 0 160 120">
        <g stroke="#432e26" strokeWidth="2.2" strokeLinejoin="round">
          <rect x="12" y="24" width="134" height="85" rx="8" fill="#e69c71" />
          <path className="flap" d="M13 28L79 85L144 28Q143 24 139 24H20Q14 24 13 28" fill="#ffefd2" />
          <path d="M13 29L80 76L145 29V101Q145 109 137 109H20Q13 109 13 101Z" fill="#f6cf98" />
          <path d="M14 105L68 67Q79 59 90 67L143 106" fill="#ffe4b4" />
          <circle cx="79" cy="69" r="17" fill="#fc704a" />
        </g>
      </svg>
      <Paw />
    </div>
  )
}
export function Sleepy() {
  return (
    <div className="sleepy" aria-hidden="true">
      <Cat sleep />
      <span>Z</span>
      <svg viewBox="0 0 160 44" fill="#ef7349" stroke="#382421" strokeWidth="2">
        <path d="M6 34L26 9H135L154 33V39H5Z" />
        <path d="M5 33L25 4H133L154 33Z" fill="#ffcda2" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={'translate(' + (28 - i * 6) + ' ' + (6 + 9 * i) + ')'}>
            {Array.from({ length: 8 + i }, (_, j) => (
              <rect
                key={j}
                width="10"
                height="7"
                x={j * 12}
                rx="2"
                fill={j === 7 ? '#ff6949' : '#88d5ac'}
              />
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}
