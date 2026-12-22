// Shared page chrome: skip link, header, contact footer.
import { person } from '../data/site'
import { ThemeToggle } from './ThemeToggle'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

type HeaderProps = { onHome: boolean }

export function SiteHeader({ onHome }: HeaderProps) {
  // On the case study page the section links point back to the home page.
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`)
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap site-header__inner">
          <a className="wordmark" href="/">
            <span className="wordmark__mark" aria-hidden="true">
              AT
            </span>
            <span className="wordmark__name">{person.name}</span>
          </a>
          <nav aria-label="Primary">
            <ul className="nav">
              <li>
                <a href={href('work')}>Work</a>
              </li>
              <li className="nav__wide">
                <a href={href('experience')}>Experience</a>
              </li>
              <li>
                <a href={href('contact')}>Contact</a>
              </li>
              <li>
                <ThemeToggle />
              </li>
              <li>
                <a className="nav__cta" href={person.resumePdf} download>
                  Résumé
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}

export function ContactLinks({ large = false }: { large?: boolean }) {
  return (
    <ul className={`contact-links${large ? ' contact-links--large' : ''}`}>
      <li>
        <a className="btn btn--primary" href={person.resumePdf} download>
          <DownloadIcon /> Download résumé (PDF)
        </a>
      </li>
      <li>
        <a className="btn" href={`mailto:${person.email}`}>
          <MailIcon /> {large ? person.email : 'Email'}
        </a>
      </li>
      <li>
        <a className="btn" href={person.linkedin} rel="noopener">
          <LinkedInIcon /> LinkedIn
        </a>
      </li>
      <li>
        <a className="btn" href={person.github} rel="noopener">
          <GitHubIcon /> GitHub
        </a>
      </li>
    </ul>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2 className="site-footer__title">Let’s talk.</h2>
        <p className="site-footer__lead">
          I’m looking for junior software engineer, backend and AI engineer roles.
        </p>
        <ContactLinks large />
        <p className="site-footer__meta">
          {person.name} · {person.location} · Built with React, TypeScript and Vite
        </p>
      </div>
    </footer>
  )
}
