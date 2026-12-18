import seed from '@/design/content.seed.json'
export const { person, mascot, milestones, skills, contact, projects, archiveCandidates } = seed
export type Project = (typeof projects)[number]
export const details: Record<string, { art: string; features: string; design: string }> = {
  'slow-life': {
    art: 'A cottage, a wooden pier and a mountain reflected in a lake',
    features:
      'Step out onto the porch and follow the path to the greenhouse, chicken yard or fishing pier. Aim at a plot to tend it, or put your tools away and take a walk around the lake.',
    design:
      'The farm runs locally in the browser. React Three Fiber connects the Three.js scene to React, with a WebGL 2 renderer. Mouse and keyboard controls share the same world as the touch joystick and on-screen tools.',
  },
  'nestjs-boilerplate': {
    art: 'Coral servers with mint lights, climbing vines and a brass key',
    features:
      'Start an API with sign-in, access and refresh tokens, and role checks. Passport handles local and JWT strategies. Route guards decide which requests can continue.',
    design:
      'A shared repository layer keeps Mongoose queries separate from service logic. The same pattern can be reused for new MongoDB collections. Argon2 hashes passwords and refresh tokens.',
  },
  'cyberpunk-terminal': {
    art: 'A mint terminal prompt over a moonlit city in violet',
    features:
      'Switch between Home, Systems, Data and Matrix in a terminal inspired by old CRT displays. Each view keeps the same glowing controls and dark skyline palette.',
    design:
      'HTML holds the panels, CSS layers scanlines and neon shadows over a responsive grid, and a small JavaScript file handles navigation between sections.',
  },
}
export const site = new URL(process.env.SITE_URL || 'https://' + person.domain)
export const preview = process.env.VERCEL_ENV === 'preview' || process.env.NO_INDEX === '1'
