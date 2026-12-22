import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const THEME_COLOR: Record<Theme, string> = { light: '#faf8f4', dark: '#14161a' }
const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)')

// The inline script in each HTML <head> has already set data-theme before the
// first paint, so there is no flash. This component only reads and changes it.
const current = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
}

function savedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null // storage can be blocked; the switch still works for this page
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(current)

  // Until the visitor picks a theme, keep following their system setting.
  useEffect(() => {
    const mq = systemDark()
    const onChange = () => {
      if (savedTheme()) return
      const next = mq.matches ? 'dark' : 'light'
      apply(next)
      setTheme(next)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const label = `Switch to ${next} theme`

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => {
        apply(next)
        setTheme(next)
        try {
          localStorage.setItem('theme', next)
        } catch {
          /* not saved; fine */
        }
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {next === 'light' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
        )}
      </svg>
    </button>
  )
}
