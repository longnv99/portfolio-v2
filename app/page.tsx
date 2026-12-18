import { person, featuredProjects } from '@/lib/content'
import { Arrow, Github, Paw } from '@/components/Icons'
import { HeroArt } from '@/components/HeroArt'
import { ProjectCard } from '@/components/ProjectCard'
import { Below } from '@/components/Below'

export const metadata = { alternates: { canonical: '/' } }
export default function Home() {
  return (
    <>
      <section data-static-page="" className="hero" aria-labelledby="name">
        <div className="intro">
          <p className="id">
            {person.name} <span>/</span>{' '}
            <span className="role">
              {person.role}
              <i />
            </span>
          </p>
          <h1 id="name" aria-label="Hi, I’m Snoopy!">
            <span className="hi">Hi, I’m</span>
            <span className="name" aria-hidden="true">
              Sn
              <span className="eye">
                o<i />
              </span>
              <span className="eye">
                o<i />
              </span>
              py<span className="bang">!</span>
            </span>
          </h1>
          <p className="pitch">{person.intro}</p>
          <div className="actions">
            <a className="primary" href="#work">
              View projects <Arrow down />
            </a>
            <a className="plain" href={person.github}>
              <Github /> GitHub <Arrow />
            </a>
          </div>
        </div>
        <div data-island="hero">
          <HeroArt />
        </div>
      </section>
      <section id="work" aria-labelledby="selected">
        <div className="rule">
          <div>
            <Paw />
            <Paw />
            <Paw />
          </div>
        </div>
        <div className="section-head">
          <h2 id="selected">
            Selected{' '}
            <span>
              work
              <svg viewBox="0 0 138 16" fill="none" aria-hidden="true">
                <path
                  pathLength="1"
                  data-draw=""
                  d="M6 10C38 -2 45 17 74 10S109 17 132 8"
                  stroke="var(--accent)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          <a href="/work" className="plain">
            All projects <Arrow />
          </a>
        </div>
        <div className="cards">
          {featuredProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <Below />
    </>
  )
}
