// One typed view over resume.json (synced from Job_Tool/resume/content.json).
// Every fact on the site comes from that file. The few extra strings here are
// labels and layout choices, not new claims.
import resume from './resume.json'

type Item = {
  head: string
  link?: string
  stack?: string
  right?: string
  sub?: string
  subright?: string
  bullets?: string[]
}
type Section = { title: string; items?: Item[]; skills?: [string, string][] }

const sections = resume.sections as Section[]
const section = (title: string) => {
  const s = sections.find((x) => x.title === title)
  if (!s) throw new Error(`resume.json has no "${title}" section`)
  return s
}

export const person = {
  name: resume.name,
  location: resume.contact[0],
  email: 'tyrellakkeem@gmail.com',
  github: 'https://github.com/adonisja',
  linkedin: 'https://www.linkedin.com/in/akkeem-tyrell/',
  resumePdf: '/Akkeem_Tyrell_Resume.pdf',
  role: 'Backend & AI Engineer',
}

export const education = section('Education').items![0]
export const experience = section('Experience').items!
export const skills = section('Technical Skills').skills!

export type Project = Item & {
  slug: string
  linkLabel: string
  note?: string
}

const projectExtras: Record<string, Omit<Project, keyof Item>> = {
  AsheFlow: { slug: 'asheflow', linkLabel: 'asheflow.com' },
  'Angel Filter': { slug: 'angel-filter', linkLabel: 'Code on GitHub' },
  'Project DJA': {
    slug: 'project-dja',
    linkLabel: 'Team repo on GitHub',
    note: 'Team hackathon',
  },
  Lumina: { slug: 'lumina', linkLabel: 'Code on GitHub' },
}

// Order is the order requested for the site, which matches resume.json.
export const projects: Project[] = section('Projects').items!.map((p) => {
  const extra = projectExtras[p.head]
  if (!extra) throw new Error(`No site metadata for project "${p.head}"`)
  return { ...p, ...extra }
})

export const asheflow = projects[0]

// Headline numbers for AsheFlow, restated from the resume.json bullets.
export const asheflowMetrics = [
  { value: '6–7', label: 'drivers use it daily at one delivery station' },
  { value: '60–75 min', label: 'of dispatch work saved per day' },
  { value: '1–2 hrs', label: 'of sorting work saved per day' },
  { value: '10,000+', label: 'tests gate every deploy' },
]

export const asheflowScale = [
  { value: '190+', label: 'PostgreSQL tables' },
  { value: '~790', label: 'API endpoints' },
  { value: '1,000+', label: 'architecture decisions documented' },
]
