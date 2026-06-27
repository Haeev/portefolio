export const COORDS = '49.2050° N · 6.9340° E'

export const SECTION_IDS = {
  projects: 'projects',
  stack: 'stack',
  activity: 'activity',
  playground: 'playground',
  arcade: 'arcade',
  about: 'about',
  contact: 'contact',
} as const

export const GITHUB_USERNAME = 'Haeev'

export const TRAJECTORY_PATH = 'M80 850c120-300 570-550 813-445'

export const CONTACT_TRAJECTORY_PATH = 'M1300 20c-100 160-900 230-1200 445'

export const CONTRIBUTION_LEVELS = [
  '#16161E',
  '#2A1640',
  '#4A1F80',
  '#7B15C0',
  '#AB19F5',
] as const

export const STACK_COLUMNS = {
  languages: [
    'TYPESCRIPT', 'PYTHON', 'JAVASCRIPT', 'RUST', 'GO', 'SQL', 'HTML / CSS', 'BASH',
  ],
  frameworks: [
    'REACT', 'NEXT.JS', 'NODE.JS', 'FASTAPI', 'TAILWINDCSS', 'PRISMA', 'TRPC', 'VITE',
  ],
  ai: [
    'CLAUDE CODE', 'LANGCHAIN', 'CREWAI', 'MCP', 'CURSOR', 'VERCEL AI SDK', 'RAG', 'OPENAI API',
  ],
  infra: [
    'DOCKER', 'VERCEL', 'SUPABASE', 'GITHUB ACTIONS', 'POSTGRESQL', 'REDIS', 'FIGMA', 'LINEAR',
  ],
} as const

export const SOCIAL_LINKS = {
  github: 'https://github.com/Haeev',
} as const

export const getHomeSectionHref = (locale: string, sectionId: string) =>
  `/${locale}#${sectionId}`

export const EMAIL = 'loic.nowakowski@gmail.com'
