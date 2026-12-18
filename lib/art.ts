// Match the breakpoints in home.css for the preload, CSS background and theme transition.
export const smallArt = '(max-width: 520px) and (max-resolution: 1.25dppx)'
export const mediumArt = '(max-width: 480px) and (resolution < 2dppx)'

export function heroSource(theme: string) {
  const suffix = matchMedia(smallArt).matches ? '-sm' : matchMedia(mediumArt).matches ? '-md' : ''
  return '/art/hero-' + theme + suffix + '.webp'
}
