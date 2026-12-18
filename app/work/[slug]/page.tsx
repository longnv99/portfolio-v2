import { notFound } from 'next/navigation'
import { projects } from '@/lib/content'
import { coverFor } from '@/lib/projects'
import { Cover } from '@/components/ProjectCard'
import { ProjectLinks } from '@/components/ProjectLinks'
import { Paw } from '@/components/Icons'
type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}
export const dynamicParams = false

async function getProject({ params }: Props) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()
  return project
}
export async function generateMetadata(props: Props) {
  const p = await getProject(props)
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: '/work/' + p.slug },
    openGraph: {
      title: p.title,
      description: p.summary,
      images: [p.gallery?.[0]?.src ?? coverFor(p).src],
    },
  }
}
function Notes({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null
  return (
    <section>
      <h2>{title}</h2>
      <ul>
        {items.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  )
}
export default async function Detail(props: Props) {
  const p = await getProject(props)
  const index = projects.indexOf(p)
  const adjacent = (step: number) => projects[(index + step + projects.length) % projects.length]
  return (
    <article data-static-page="" className="detail">
      <a href="/work" className="plain">
        ← All projects
      </a>
      <div className="feature">
        <div>
          {p.category && <div className="eyebrow">{p.category}</div>}
          <h1>{p.title}</h1>
          {p.subtitle && <strong>{p.subtitle}</strong>}
          <p>{p.summary}</p>
          <p className="stack">
            {[...p.stack, ...(p.additionalTools ?? [])]
              .map((t) => t.replaceAll(' ', '\u00a0'))
              .join(' · ')}
          </p>
          <ProjectLinks project={p} primary />
        </div>
        <figure>
          <Cover project={p} />
          <figcaption>{p.thumbnail ? p.thumbnail.alt : 'Concept illustration'}</figcaption>
        </figure>
      </div>
      <div className="case-notes">
        {p.description && (
          <section>
            <h2>Overview</h2>
            <p>{p.description}</p>
          </section>
        )}
        {p.role && (
          <section>
            <h2>My role</h2>
            <p>{p.role}</p>
          </section>
        )}
        <Notes title="What you can do" items={p.features} />
        {p.challenge && (
          <section>
            <h2>The challenge</h2>
            <p>{p.challenge}</p>
          </section>
        )}
        <Notes title="Engineering decisions" items={p.decisions} />
        <Notes title="Results" items={p.results} />
      </div>
      {!!p.gallery?.length && (
        <section className="gallery">
          <h2>In the browser</h2>
          <div>
            {p.gallery.map((image) => (
              <figure key={image.src}>
                <a href={image.src}>
                  <img
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}
      {projects.length > 1 && (
        <div role="navigation" aria-label="Explore projects" className="adjacent">
          <a rel="prev" href={'/work/' + adjacent(-1).slug}>
            <span>← Previous project</span>
            {adjacent(-1).title}
          </a>
          <Paw />
          <a rel="next" href={'/work/' + adjacent(1).slug}>
            <span>Next project →</span>
            {adjacent(1).title}
          </a>
        </div>
      )}
    </article>
  )
}
