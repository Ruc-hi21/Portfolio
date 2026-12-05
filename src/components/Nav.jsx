import { useEffect, useState } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const night = theme === 'night'
  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="nav-logo" href="#home" aria-label="staaarohi, back to top">
        staaarohi <span aria-hidden="true">✦</span>
      </a>
      <nav aria-label="Main">
        <button className="nav-menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id="nav-links" className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
        </ul>
      </nav>
      <button
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-pressed={night}
        aria-label={night ? 'Switch to daytime sky' : 'Switch to night sky'}
        title={night ? 'Daytime sky' : 'Night sky'}
      >
        <span className="theme-toggle-knob" aria-hidden="true">{night ? '☾' : '☀'}</span>
      </button>
    </header>
  )
}
