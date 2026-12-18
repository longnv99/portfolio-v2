import { Cat } from './Cat'
import { Paw } from './Icons'

type Spot = 'notebook' | 'toolbox' | 'mail' | 'computer'
function Painting({ name, layer }: { name: Spot; layer?: string }) {
  return (
    <picture className={layer}>
      <source type="image/avif" srcSet={'/art/' + name + '.avif'} />
      <img
        loading="lazy"
        fetchPriority="low"
        width={name === 'mail' ? 576 : 768}
        height={512}
        alt=""
        src={'/art/' + name + '.webp'}
      />
    </picture>
  )
}
export function Notebook() {
  return (
    <div className="notebook vignette" aria-hidden="true">
      <Cat />
      <div className="desk">
        <Painting name="notebook" layer="pages" />
        <Painting name="notebook" layer="leaves" />
        <Painting name="notebook" layer="corner" />
        <svg
          className="pencil"
          viewBox="0 0 184 32"
          fill="none"
          stroke="#633a22"
          strokeWidth="2.3"
          strokeLinejoin="round"
        >
          <path d="M3 17 27 6H164V26H27Z" fill="#fbd9a4" />
          <path d="m3 17 10-5v9Z" fill="#32251f" />
          <path d="M27 6H157V26H27q-6-5 0-10t0-10Z" fill="#f5ab42" />
          <path d="M28 11H149" stroke="#ffdb80" strokeWidth="5" />
          <path d="M27 21H146" stroke="#d88a37" />
          <path d="M154 6H174Q183 6 181 20Q179 26 173 26H154Z" fill="#f67e5a" />
          <path d="M145 5H161V27H145ZM150 6V26M156 6V26" fill="#b6d8c5" />
        </svg>
      </div>
      <i className="glint" />
    </div>
  )
}
export function Toolbox() {
  return (
    <div className="tool-art vignette" aria-hidden="true">
      <Painting name="toolbox" />
      <svg viewBox="0 0 64 64" className="gear" stroke="#6e4424" strokeLinejoin="round" strokeWidth="2">
        <path
          d="M28 3h9l1 8 5 2 7-4 6 7-4 6 2 5 7 1v9l-7 1-3 5 5 7-6 6-7-4-5 2-1 7h-9l-1-7-6-2-6 4-6-6 4-7-2-5-8-1v-9l8-1 2-5-4-6 6-7 6 4 6-2Z"
          fill="#eba95a"
        />
        <circle cx="32" cy="32" r="16" fill="#ffda84" />
        <circle cx="32" cy="32" r="9" fill="#775037" />
        <path d="M19 27Q22 17 34 18" stroke="#fffae3" strokeWidth="3" fill="none" />
      </svg>
    </div>
  )
}
export function Letter() {
  return (
    <div className="letter vignette" aria-hidden="true">
      <Painting name="mail" />
      <div className="flap">
        <Paw />
      </div>
      <Painting name="mail" layer="envelope" />
      <Cat />
      <svg className="delivered" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="18" fill="#86e6b2" stroke="#275437" strokeWidth="2" />
        <path d="m11 20 6 7 13-14" fill="none" stroke="#20352d" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  )
}
export function Sleepy() {
  return (
    <div className="sleepy vignette" aria-hidden="true">
      <Painting name="computer" />
      <i />
      <Cat sleep />
      <span>Zzz</span>
    </div>
  )
}
