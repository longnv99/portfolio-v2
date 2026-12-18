import seed from '@/design/content.seed.json'
import { readProjects } from './projects'
export const { person, mascot, milestones, skills, toolNotes, contact, archiveCandidates } = seed
export const projects = readProjects(seed.projects)
export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3)
export const site = new URL(process.env.SITE_URL || 'https://' + person.domain)
export const preview = process.env.VERCEL_ENV === 'preview' || process.env.NO_INDEX === '1'
