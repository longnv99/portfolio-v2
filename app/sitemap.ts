import { site, projects } from '@/lib/content'
export default function sitemap() {
  return ['/', '/work', ...projects.map((p) => '/work/' + p.slug)].map((path) => ({
    url: new URL(path, site).href,
  }))
}
