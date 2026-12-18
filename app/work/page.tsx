import { projects, archiveCandidates } from '@/lib/content'
import { Cover } from '@/components/ProjectCard'
import { Arrow } from '@/components/Icons'
export const metadata = { title: 'All projects', alternates: { canonical: '/work' } }
export default function Work() {
  return (
    <div data-static-page="" className="library">
      <a href="/#work" className="plain">
        ← Home
      </a>
      <h1>All projects</h1>
      {projects.map((p) => (
        <article key={p.slug}>
          <a className="project-link" href={'/work/' + p.slug}>
            <Cover project={p} />
            <h2>
              {p.title} <Arrow />
            </h2>
          </a>
          <div>
            <p className="stack">{p.stack.join(' · ')}</p>
            <p>{p.summary}</p>
            <div className="resources">
              <a className="plain" href={p.source}>
                Source <Arrow />
              </a>
              {p.demo && (
                <a className="plain" href={p.demo}>
                  {p.demoLabel} <Arrow />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
      <h2>Archive</h2>
      {archiveCandidates.map((p) => (
        <a key={p.title} href={p.source} className="plain">
          {p.title} <Arrow />
        </a>
      ))}
    </div>
  )
}
