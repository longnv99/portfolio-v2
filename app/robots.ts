import { site, preview } from '@/lib/content'
export default function robots() {
  return {
    rules: preview ? { userAgent: '*', disallow: '/' } : { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', site).href,
  }
}
