// Shared ink drawing. Local coordinates keep the feet on the same baseline for every pose.
export function Cat({ sleep = false }: { sleep?: boolean }) {
  return (
    <svg className={'cat' + (sleep ? ' curled' : '')} aria-hidden="true" viewBox="0 0 64 60">
      <g
        stroke="var(--rim,#171614)"
        fill="#211f20"
        strokeWidth="1.35"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g className="upright">
          <path
            className="tail"
            d="M23 50Q4 54 7 27Q10 18 5 13C-1 5 6 1 11 7Q18 13 14 31Q12 44 24 42Z"
          />
          <path d="M7 8Q14 15 10 29" stroke="#625a50" fill="none" strokeWidth="1.2" />
          <path className="belly" d="M15 47Q14 34 31 23L45 25Q53 33 49 49C47 56 16 58 15 47Z" />
          <g className="feet">
            <path d="M23 45Q22 54 26 55H34Q38 51 31 50V46" />
            <path d="M40 43L39 52Q39 56 48 55Q54 54 47 50L48 44" />
          </g>
          <g className="face">
            <g className="ear">
              <path d="M25 18Q23 1 28 4L38 12" />
              <path d="M28 15L27 7L34 13" stroke="none" fill="#ad7664" />
            </g>
            <path d="M44 12L53 5Q56 3 55 18" />
            <path d="M47 14L53 8V16" stroke="none" fill="#ad7664" />
            <path d="M55 16Q66 35 42 36Q17 36 25 16Q40 7 55 16" />
            <path
              d="M27 19Q31 11 43 12M30 20l1-2m3-2 1-1"
              stroke="#615954"
              fill="none"
              strokeWidth=".85"
            />
            <path d="M28 26l-9 -3M28 28l-10 2M54 25l8 -3M53 28l9 2" strokeWidth="1" />
            <g className="cat-eyes" stroke="none">
              <circle cx="37" cy="22" r="5.2" fill="#fff4de" />
              <circle cx="49" cy="21" r="4.9" fill="#fff4de" />
              <g className="pupils">
                <circle cx="38" cy="21.5" r="2.7" />
                <circle cx="50" cy="20.5" r="2.6" />
                <path d="M39 20h.1m12-1h.1" stroke="white" strokeWidth="1.4" />
              </g>
            </g>
            <path className="smile" stroke="#fff4de" fill="none" d="M33 23q3 -5 7 -1m6 -1q4 -5 7 0" />
            {sleep && (
              <ellipse className="yawn" cx="44" cy="30" rx="3" ry="3.8" fill="#fa9a75" stroke="none" />
            )}
            <path stroke="none" fill="#dc9674" d="M41 27q2 -2 5 0l-2 2Z" />
          </g>
        </g>
        <g className="nap">
          <path d="M4 46C3 14 40 16 49 36L58 47Q57 57 27 55Q5 57 4 46Z" />
          <path d="M28 38L28 26L38 33Q44 32 48 33L57 26L56 39Q64 55 43 55Q22 55 28 38Z" />
          <path d="M34 43q4 4 7 0M48 43q4 4 7 -1" stroke="#fff4de" />
          <path className="sleep-ear" d="M48 34L57 26L56 39" />
          <path d="M8 36Q11 26 24 25M32 36l-1-5 4 3" stroke="#79675e" fill="none" />
          <path d="M6 40Q3 56 33 51Q41 49 39 54C37 59 8 61 4 48" />
        </g>
      </g>
    </svg>
  )
}
