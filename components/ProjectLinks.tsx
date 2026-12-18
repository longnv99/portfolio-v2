import type { Project } from '@/lib/projects'
import { Arrow, Github } from './Icons'

export function ProjectLinks({ project: p, primary = false }: { project: Project; primary?: boolean }) {
  if (!p.demo && !p.source) return null
  return (
    <div className="resources">
      {p.demo && (
        <a className={primary ? 'primary' : 'plain'} href={p.demo}>
          {p.demoLabel || 'Live demo'} <Arrow />
        </a>
      )}
      {p.source && (
        <a className="plain" href={p.source}>
          <Github /> Source <Arrow />
        </a>
      )}
    </div>
  )
}
