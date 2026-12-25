// Copies the resume's facts into the site. Run `npm run sync` after editing
// content.json. The public site shows less than the resume does, so this writes
// a public version of the data AND builds a matching public PDF from it.
// The resume folder is only read, never changed.
//
// The build does NOT run this: GitHub can't see files outside the repo, so the
// synced files are committed.
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const resumeDir = resolve(process.env.RESUME_DIR ?? resolve(root, '../Job_Tool/resume'))
const python = process.env.RESUME_PYTHON ?? resolve(resumeDir, '../jobbot/.venv/bin/python')

const fail = (msg) => {
  console.error(`Refusing to sync: ${msg}`)
  process.exit(1)
}

const data = JSON.parse(readFileSync(resolve(resumeDir, 'content.json'), 'utf8'))
const items = (title) => data.sections.find((s) => s.title === title)?.items ?? []

// ---- Public wording -------------------------------------------------------
// Entries are matched by role, not by name, so nothing private is written here.
// The resume may keep the role in `sub` or `stack`, and may list this job as one
// entry or several. Whatever it has is replaced by the public entries below.
const isDelivery = (i) => /delivery|captain/i.test(`${i.sub ?? ''} ${i.stack ?? ''}`)
const publicJobs = [
  {
    head: 'Delivery company',
    stack: 'Delivery Associate Captain',
    right: 'Aug 2026 – Present',
    bullets: [
      'Created a team captain role and a new workflow to fix a recurring delivery problem, which greatly reduced returned packages',
      'Became one of the first captains',
    ],
  },
  {
    head: 'Delivery company',
    stack: 'Delivery Associate Trainer',
    right: 'Oct 2023 – Aug 2026',
    bullets: ['Trained 17+ new drivers, each with a week of training and follow-up guidance'],
  },
]

const experience = items('Experience')
const jobs = experience.filter(isDelivery)
const app = items('Projects').filter((i) => i.head === 'AsheFlow')
if (jobs.length === 0 || app.length !== 1) fail('could not find the entries to reword.')

const removed = [...jobs.flatMap((i) => [i.head, ...i.bullets]), app[0].bullets[0]]
const at = experience.indexOf(jobs[0])
const others = experience.filter((i) => !isDelivery(i))
experience.splice(0, experience.length, ...others.slice(0, at), ...publicJobs, ...others.slice(at))
app[0].bullets[0] =
  'Built a dispatch platform for delivery crews: web dashboards for dispatchers and a mobile app for drivers'

// ---- Guards: stop rather than publish something private -------------------
const out = JSON.stringify(data, null, 2) + '\n'
if (/\(?\b\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b/.test(out)) fail('found what looks like a phone number.')
if (removed.some((t) => out.includes(t))) fail('reworded text still appears somewhere else.')
if (/\d\s*(min|hrs?|hours?)\b|\d\+?\s*(drivers|associates|stops?)\b|\bstations?\b/i.test(JSON.stringify([publicJobs, app])))
  fail('found a workplace figure. Reword it in this script.')

// ---- Public PDF: same renderer as the resume, run on the public data ------
const tmp = mkdtempSync(join(tmpdir(), 'public-resume-'))
try {
  copyFileSync(resolve(resumeDir, 'render.py'), join(tmp, 'render.py'))
  writeFileSync(join(tmp, 'content.json'), out)
  execFileSync(python, [join(tmp, 'render.py')], { stdio: 'inherit' })
  execFileSync(python, [resolve(root, 'scripts/fit-pdf.py'), tmp], { stdio: 'inherit' })
  copyFileSync(join(tmp, 'resume.pdf'), resolve(root, 'public/Akkeem_Tyrell_Resume.pdf'))
  writeFileSync(resolve(root, 'src/data/resume.json'), out)
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
console.log('Synced public facts and PDF from', resumeDir)
