export const illustrations = {
  lake: {
    file: 'slow-life',
    alt: 'A cottage, a wooden pier and a mountain reflected in a lake',
    width: 437,
    height: 248,
  },
  server: {
    file: 'nestjs-boilerplate',
    alt: 'Coral servers with mint lights, climbing vines and a brass key',
    width: 418,
    height: 247,
  },
  terminal: {
    file: 'cyberpunk-terminal',
    alt: 'A mint terminal prompt over a moonlit city in violet',
    width: 439,
    height: 248,
  },
}
type ImageAsset = { src: string; width: number; height: number; alt: string }
export type Project = {
  slug: string
  title: string
  summary: string
  stack: string[]
  subtitle?: string
  category?: string
  featured?: boolean
  order?: number
  source?: string
  demo?: string
  demoLabel?: string
  additionalTools?: string[]
  artwork?: keyof typeof illustrations
  thumbnail?: ImageAsset
  description?: string
  role?: string
  features?: string[]
  challenge?: string
  decisions?: string[]
  results?: string[]
  gallery?: (ImageAsset & { caption?: string })[]
}
export function coverFor(project: Project) {
  if (project.artwork) {
    const { file, ...info } = illustrations[project.artwork]
    return { ...info, src: '/art/' + file + '.webp', avif: '/art/' + file + '.avif' }
  }
  return (
    project.thumbnail ?? {
      src: '/art/computer.webp',
      alt: 'A cream computer with a mint keyboard',
      width: 270,
      height: 180,
    }
  )
}

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}
function text(value: unknown): value is string {
  return typeof value === 'string' && !!value.trim()
}
function list(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(text) && new Set(value).size === value.length
}
function image(value: unknown): value is ImageAsset {
  return (
    record(value) &&
    text(value.src) &&
    /^\/art\/(?:[\w-]+\/)*[\w.-]+\.(avif|webp|png|jpe?g|svg)$/i.test(value.src) &&
    text(value.alt) &&
    [value.width, value.height].every(
      (d) => typeof d === 'number' && Number.isSafeInteger(d) && d > 0,
    ) &&
    (value.caption === undefined || text(value.caption))
  )
}
function validate(value: unknown, index: number): asserts value is Project {
  if (!record(value)) throw Error('Expected project at index ' + index)
  const invalid = (field: string) => {
    throw Error('Invalid ' + field + ' for project ' + (value.slug ?? index))
  }
  if (!text(value.slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug)) invalid('slug')
  for (const field of ['title', 'summary']) if (!text(value[field])) invalid(field)
  for (const field of ['category', 'description', 'challenge', 'subtitle', 'role', 'demoLabel']) {
    if (value[field] !== undefined && !text(value[field])) invalid(field)
  }
  if (!list(value.stack) || !value.stack.length) invalid('stack')
  for (const field of ['features', 'additionalTools', 'decisions', 'results']) {
    if (value[field] !== undefined && !list(value[field])) invalid(field)
  }
  for (const field of ['source', 'demo']) {
    const url = value[field]
    if (url !== undefined && (!text(url) || !URL.canParse(url) || new URL(url).protocol !== 'https:'))
      invalid(field)
  }
  if (value.featured !== undefined && typeof value.featured !== 'boolean') invalid('featured')
  if (value.order !== undefined && !Number.isFinite(value.order)) invalid('order')
  if (
    value.artwork !== undefined &&
    (!text(value.artwork) || !Object.hasOwn(illustrations, value.artwork))
  )
    invalid('artwork')
  if (value.thumbnail !== undefined && (!image(value.thumbnail) || value.artwork !== undefined))
    invalid('thumbnail')
  if (
    value.gallery !== undefined &&
    (!Array.isArray(value.gallery) ||
      !value.gallery.every(image) ||
      new Set(value.gallery.map((i) => i.src)).size !== value.gallery.length)
  )
    invalid('gallery')
}
export function readProjects(input: unknown): Project[] {
  if (!Array.isArray(input)) throw Error('Expected a list of projects')
  const seen = new Set<string>()
  return input
    .map((raw: unknown, i) => {
      validate(raw, i)
      if (seen.has(raw.slug)) throw Error('Duplicate slug ' + raw.slug)
      seen.add(raw.slug)
      return raw
    })
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
}
