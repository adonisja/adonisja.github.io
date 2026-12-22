// Public, product-level case study for AsheFlow. Facts come from resume.json.
import { SiteFooter, SiteHeader } from '../components/Chrome'
import { ArrowIcon, ExternalIcon } from '../components/Icons'
import { asheflow, asheflowMetrics, asheflowScale } from '../data/site'

const highlights = [
  {
    title: 'Multi-tenant backend',
    body: 'One FastAPI + PostgreSQL backend serves every tenant, with 190+ tables behind ~790 endpoints.',
  },
  {
    title: 'Driver app that works offline',
    body: 'A React Native app for drivers, with offline mode and push notifications.',
  },
  {
    title: 'Every deploy is gated',
    body: 'GitHub Actions runs 10,000+ tests plus Semgrep and OSV-Scanner security scans before anything reaches AWS EC2.',
  },
  {
    title: 'Locked-down servers',
    body: 'Secrets live in AWS SSM, and the servers have no SSH access.',
  },
  {
    title: 'Privacy built in',
    body: 'GDPR data erasure, redacted audit logs and multi-factor authentication.',
  },
  {
    title: 'Decisions on record',
    body: '1,000+ architecture decisions are documented as written records.',
  },
]

export default function AsheFlow() {
  return (
    <>
      <SiteHeader onHome={false} />
      <main id="main">
        <section className="cs-hero wrap" aria-labelledby="cs-title">
          <p className="breadcrumb">
            <a href="/#work">Projects</a> <span aria-hidden="true">/</span> Case study
          </p>
          <h1 id="cs-title" className="cs-hero__title">
            AsheFlow
          </h1>
          <p className="cs-hero__lead">
            A multi-tenant dispatch platform. Dispatchers plan the day in web dashboards; drivers get
            their assignments in a mobile app. It’s used every day at one delivery station.
          </p>
          <ul className="cs-facts">
            <li>
              <b>Timeline</b> {asheflow.right}
            </li>
            <li>
              <b>Status</b> In daily use
            </li>
            <li>
              <b>Stack</b> {asheflow.stack}
            </li>
          </ul>
          <a className="btn btn--primary" href={asheflow.link} rel="noopener">
            Visit asheflow.com <ExternalIcon />
          </a>
        </section>

        <section className="cs-section wrap" aria-labelledby="results">
          <div className="cs-grid">
            <h2 id="results">Results</h2>
            <dl className="metrics metrics--wide">
              {asheflowMetrics.map((m) => (
                <div key={m.label} className="metric">
                  <dt className="metric__value">{m.value}</dt>
                  <dd className="metric__label">{m.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="cs-section wrap" aria-labelledby="product">
          <div className="cs-grid">
            <h2 id="product">The product</h2>
            <div className="prose">
              <p>
                Dispatchers build each day’s crews on a web dashboard and publish them. Drivers see
                their assignment in the mobile app, which keeps working offline and receives push
                notifications.
              </p>
              <figure className="figure">
                <img
                  src="/asheflow/assignments-board.webp"
                  srcSet="/asheflow/assignments-board-840.webp 840w, /asheflow/assignments-board.webp 1680w"
                  sizes="(min-width: 1100px) 760px, 100vw"
                  width={1680}
                  height={990}
                  alt="AsheFlow's Assignments board. A header shows 8 trucks dispatched and all trucks published. Below, an Unassigned column lists drivers and captains, and three truck columns (Atlas, Eagle, Empire) each list a crew of leads, trainers and walkers with confirm, call, swap and remove controls."
                  decoding="async"
                />
                <figcaption>
                  The Assignments board in the dispatch dashboard. Shown on a staging test tenant
                  with made-up demo names, not real employee data.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="cs-section wrap" aria-labelledby="architecture">
          <div className="cs-grid">
            <h2 id="architecture">Architecture</h2>
            <div>
              <div
                className="arch"
                role="group"
                aria-label="AsheFlow architecture: two clients call one API on AWS; a CI pipeline gates every deploy"
              >
                <p className="arch__label">Clients</p>
                <div className="arch__row arch__row--2">
                  <div className="arch__box">
                    <h3>Web dashboards</h3>
                    <p>React · used by dispatchers</p>
                  </div>
                  <div className="arch__box">
                    <h3>Driver app</h3>
                    <p>React Native · offline mode, push notifications</p>
                  </div>
                </div>
                <div className="arch__arrow">HTTPS API calls</div>
                <div className="arch__cloud">
                  <p className="arch__label">AWS</p>
                  <div className="arch__row arch__row--2">
                    <div className="arch__box arch__box--strong">
                      <h3>FastAPI backend on EC2</h3>
                      <p>Multi-tenant · ~790 endpoints · MFA, redacted audit logs, GDPR erasure</p>
                    </div>
                    <div className="arch__box arch__box--strong">
                      <h3>PostgreSQL</h3>
                      <p>190+ tables</p>
                    </div>
                  </div>
                  <div className="arch__box">
                    <h3>Secrets in SSM, no SSH</h3>
                    <p>The servers read configuration from AWS SSM and accept no SSH logins.</p>
                  </div>
                </div>
                <div className="arch__arrow">Deploys only after every check passes</div>
                <div className="arch__box">
                  <h3>CI/CD in GitHub Actions</h3>
                  <ol className="arch__pipeline">
                    <li>Push to GitHub</li>
                    <li>Run 10,000+ tests</li>
                    <li>Scan with Semgrep and OSV-Scanner</li>
                    <li>Deploy to AWS EC2</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cs-section wrap" aria-labelledby="engineering">
          <div className="cs-grid">
            <h2 id="engineering">Engineering highlights</h2>
            <div className="cards">
              {highlights.map((h) => (
                <article key={h.title} className="card">
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cs-section wrap" aria-labelledby="scale">
          <div className="cs-grid">
            <h2 id="scale">Scale</h2>
            <div className="prose">
              <dl className="metrics metrics--wide metrics--3">
                {asheflowScale.map((m) => (
                  <div key={m.label} className="metric">
                    <dt className="metric__value">{m.value}</dt>
                    <dd className="metric__label">{m.label}</dd>
                  </div>
                ))}
              </dl>
              <p className="note">
                The repository is private. I’m glad to walk through the architecture in an interview.
              </p>
              <p>
                <a className="text-link" href="/#work">
                  See my other projects <ArrowIcon />
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
