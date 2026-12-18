// Shared ink drawing. Local coordinates keep the feet on the same baseline for every pose.
export function Cat({ sleep = false }: { sleep?: boolean }) {
  return (
    <svg className={'cat' + (sleep ? ' curled' : '')} aria-hidden="true" viewBox="0 0 64 60">
      <g
        stroke="var(--rim,#171614)"
        fill="#211f20"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g className="upright">
          <path
            className="tail"
            d="M23 50Q4 54 7 27Q10 18 5 13C-1 5 6 1 11 7Q18 13 14 31Q12 44 24 42Z"
          />
          <path className="belly" d="M15 47Q14 34 31 23L45 25Q53 33 49 49C47 56 16 58 15 47Z" />
          <g className="feet">
            <path d="M23 45Q22 54 26 55H34Q38 51 31 50V46" />
            <path d="M40 43L39 52Q39 56 48 55Q54 54 47 50L48 44" />
          </g>
          <g className="face">
            <path d="M25 16Q24 1 28 4L36 11Q41 9 45 11L53 5Q56 3 55 17Q65 34 43 35Q18 36 25 16Z" />
            <path d="M28 15L28 9L33 13M48 13L53 9V15" stroke="none" fill="#926355" />
            <path d="M28 26l-9 -3M28 28l-10 2M54 25l8 -3M53 28l9 2" strokeWidth="1" />
            <g className="cat-eyes" stroke="none">
              <circle cx="37" cy="22" r="5.2" fill="#fff4de" />
              <circle cx="49" cy="21" r="4.9" fill="#fff4de" />
              <g className="pupils">
                <circle cx="38" cy="21.5" r="2.7" />
                <circle cx="50" cy="20.5" r="2.6" />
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
          <path d="M6 40Q3 56 33 51Q41 49 39 54C37 59 8 61 4 48" />
        </g>
      </g>
    </svg>
  )
}
