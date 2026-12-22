// Copies the resume's source of truth into the site, so the site and the
// resume never disagree. Run with `npm run sync` after editing content.json.
// The build does NOT run this: CI (GitHub Pages) can't see files outside the repo,
// so the copied files are committed.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const resumeDir = resolve(process.env.RESUME_DIR ?? resolve(root, '../Job_Tool/resume'))

const raw = readFileSync(resolve(resumeDir, 'content.json'), 'utf8')

// Guard: the phone number must never reach a public page.
if (/\(?\b\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b/.test(raw)) {
  console.error('content.json contains something that looks like a phone number. Refusing to sync.')
  process.exit(1)
}

writeFileSync(resolve(root, 'src/data/resume.json'), JSON.stringify(JSON.parse(raw), null, 2) + '\n')
copyFileSync(resolve(resumeDir, 'resume.pdf'), resolve(root, 'public/Akkeem_Tyrell_Resume.pdf'))
console.log('Synced content.json and resume.pdf from', resumeDir)
