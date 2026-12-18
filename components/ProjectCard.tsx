import { coverFor, type Project } from '@/lib/projects'
import { Arrow } from './Icons'

export function Cover({ project: p }: { project: Project }) {
  const picture = coverFor(p)
  const { alt, width, height, src } = picture
  return (
    <div
      className={
        'cover ' +
        (p.artwork === 'lake' ? 'lake-art' : p.artwork || (p.thumbnail ? 'custom' : 'fallback'))
      }
    >
      <div className="illustration">
        {p.artwork === 'lake' ? (
          <div className="lake" role="img" aria-label={alt}>
            <span className="trees" />
            <svg className="lake-jump" viewBox="0 0 44 40" aria-hidden="true">
              <g className="jumper" stroke="#522d1a" strokeWidth="1.4" fill="#ff9661">
                <path d="M4 19Q4 7 17 6Q27 6 31 14Q23 20 12 14L5 23Z" />
                <path d="M15 8L13 3L21 6" />
                <circle cx="24" cy="11" r="1" />
              </g>
              <path
                className="drops"
                d="M4 28Q6 31 6 33M13 28L10 31M34 33L37 29"
                stroke="#fff6dc"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ) : (
          <picture>
            {'avif' in picture && <source type="image/avif" srcSet={picture.avif} />}
            <img loading="lazy" fetchPriority="low" width={width} height={height} src={src} alt={alt} />
          </picture>
        )}
        {p.artwork === 'server' && (
          <>
            <svg className="lights" aria-hidden="true" viewBox="0 0 418 247" preserveAspectRatio="none">
              {[0, 1, 2].map((row) => (
                <g key={row} style={{ animationDelay: row * 0.28 + 's' }}>
                  {[0, 1, 2].map((col) => (
                    <circle
                      key={col}
                      cx={253 + col * 14}
                      cy={75 + row * 53 - col * 4}
                      r="3.8"
                      fill="#baffdc"
                    />
                  ))}
                </g>
              ))}
            </svg>
            <span className="key-swing" aria-hidden="true" />
          </>
        )}
        {p.artwork === 'terminal' && <span className="boot" aria-hidden="true" />}
        <i aria-hidden="true" />
      </div>
    </div>
  )
}
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <a data-project={p.slug} data-artwork={p.artwork} className="card" href={'/work/' + p.slug}>
      <div className="card-body">
        <Cover project={p} />
        <h3>
          {p.title}
          <Arrow />
        </h3>
        <p className="stack">{p.stack.join(' · ')}</p>
      </div>
    </a>
  )
}
