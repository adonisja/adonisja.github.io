import { ContactLinks, SiteFooter, SiteHeader } from '../components/Chrome'
import { ArrowIcon, ExternalIcon } from '../components/Icons'
import {
  asheflow,
  asheflowMetrics,
  education,
  experience,
  person,
  projects,
  skills,
  type Project,
} from '../data/site'

const pad = (n: number) => String(n).padStart(2, '0')

function Stack({ stack }: { stack?: string }) {
  if (!stack) return null
  return (
    <ul className="stack" aria-label="Tech stack">
      {stack.split(', ').map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  )
}

function Featured() {
  const p = asheflow
  return (
    <article className="feature" aria-labelledby="p-asheflow">
      <div className="feature__body">
        <p className="entry-meta">
          <span className="entry-num">01</span> Featured · {p.right}
        </p>
        <h3 id="p-asheflow" className="feature__title">
          {p.head}
        </h3>
        <p className="feature__lead">
          A multi-tenant dispatch platform: web dashboards for dispatch, a mobile app for drivers,
          and a FastAPI + PostgreSQL backend on AWS.
        </p>
        <dl className="metrics">
          {asheflowMetrics.map((m) => (
            <div key={m.label} className="metric">
              <dt className="metric__value">{m.value}</dt>
              <dd className="metric__label">{m.label}</dd>
            </div>
          ))}
        </dl>
        <Stack stack={p.stack} />
        <div className="feature__actions">
          <a className="btn btn--primary" href="/asheflow/">
            Read the case study <ArrowIcon />
          </a>
          <a className="btn" href={p.link} rel="noopener">
            Visit {p.linkLabel} <ExternalIcon />
          </a>
        </div>
      </div>
      <a className="feature__shot" href="/asheflow/" tabIndex={-1} aria-hidden="true">
        <img
          src="/asheflow/assignments-board-840.webp"
          srcSet="/asheflow/assignments-board-840.webp 840w, /asheflow/assignments-board.webp 1680w"
          sizes="(min-width: 960px) 520px, 100vw"
          width={840}
          height={495}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </a>
    </article>
  )
}

function ProjectEntry({ p, n }: { p: Project; n: number }) {
  const id = `p-${p.slug}`
  return (
    <article className="entry" aria-labelledby={id}>
      <p className="entry-meta">
        <span className="entry-num">{pad(n)}</span> {p.right}
        {p.note ? ` · ${p.note}` : ''}
      </p>
      <h3 id={id} className="entry__title">
        {p.head}
      </h3>
      <Stack stack={p.stack} />
      <ul className="bullets">
        {p.bullets?.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {p.link && (
        <a className="text-link" href={p.link} rel="noopener">
          {p.linkLabel}
          <span className="visually-hidden"> for {p.head}</span> <ExternalIcon />
        </a>
      )}
    </article>
  )
}

export default function Home() {
  return (
    <>
      <SiteHeader onHome />
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <p className="eyebrow">
            {person.role} · {person.location}
          </p>
          <h1 id="hero-title" className="hero__title">
            {person.name}
          </h1>
          <p className="hero__lead">
            I build backend systems and AI tools. My dispatch platform,{' '}
            <a href="/asheflow/">AsheFlow</a>, is used every day by 6–7 drivers at a delivery
            station.
          </p>
          <p className="hero__meta">
            {education.sub}, {education.head.replace(', City University of New York (CUNY)', ' (CUNY)')} ·{' '}
            {education.right}
          </p>
          <ContactLinks />
        </section>

        <section className="section wrap" id="work" aria-labelledby="work-title">
          <header className="section__head">
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="section__title">
              Projects
            </h2>
          </header>
          <Featured />
          <div className="entries">
            {projects.slice(1).map((p, i) => (
              <ProjectEntry key={p.slug} p={p} n={i + 2} />
            ))}
          </div>
        </section>

        <section className="section wrap" id="experience" aria-labelledby="exp-title">
          <header className="section__head">
            <p className="eyebrow">Background</p>
            <h2 id="exp-title" className="section__title">
              Experience
            </h2>
          </header>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.head} className="timeline__item">
                <div className="timeline__when">{e.right}</div>
                <div>
                  <h3 className="timeline__role">
                    {e.sub} <span className="timeline__org">· {e.head}</span>
                  </h3>
                  <ul className="bullets">
                    {e.bullets?.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="section wrap split">
          <section aria-labelledby="skills-title">
            <h2 id="skills-title" className="section__title section__title--sm">
              Technical skills
            </h2>
            <dl className="skills">
              {skills.map(([k, v]) => (
                <div key={k} className="skills__row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="edu-title">
            <h2 id="edu-title" className="section__title section__title--sm">
              Education
            </h2>
            <h3 className="edu__school">{education.head}</h3>
            <p className="edu__degree">
              {education.sub} · {education.right}
            </p>
            <ul className="bullets bullets--plain">
              {education.bullets?.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
