import { notFound } from 'next/navigation'
import { projects, details } from '@/lib/content'
import { Arrow, Github } from '@/components/Icons'
import { Cover } from '@/components/ProjectCard'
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
    openGraph: { title: p.title, description: p.summary, images: ['/art/' + p.slug + '.webp'] },
  }
}
export default async function Detail(props: Props) {
  const p = await getProject(props)
  const detail = details[p.slug]
  return (
    <article data-static-page="" className="detail">
      <a href="/work" className="plain">
        ← All projects
      </a>
      <div className="feature">
        <div>
          <h1>{p.title}</h1>
          <p className="stack">{[...p.stack, ...(p.additionalTools || [])].join(' · ')}</p>
          <p>{p.summary}</p>
          <div className="resources">
            {p.demo && (
              <a className="primary" href={p.demo}>
                {p.demoLabel} <Arrow />
              </a>
            )}
            <a className="plain" href={p.source}>
              <Github /> Source <Arrow />
            </a>
          </div>
        </div>
        <figure>
          <Cover project={p} />
          <figcaption>Concept illustration</figcaption>
        </figure>
      </div>
      <div className="split">
        <section>
          <h2>How it works</h2>
          <p>{detail.features}</p>
        </section>
        <section>
          <h2>Under the hood</h2>
          <p>{detail.design}</p>
        </section>
      </div>
    </article>
  )
}
