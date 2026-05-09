import { useEffect, useState } from 'react'
import { site } from '../data/site.js'
import './Navbar.css'

const links = [
  { href: '#sobre', label: 'Sobre el Dr.' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#ubicaciones', label: 'Ubicaciones' },
  { href: '#agendar', label: 'Agendar' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__row">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__logo" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#38bdf8"/>
                  <stop offset="1" stopColor="#0369a1"/>
                </linearGradient>
              </defs>
              <rect width="32" height="32" rx="8" fill="url(#lg)"/>
              <path d="M11 8c-2.5 0-4.5 2-4.5 4.5 0 2 .5 3.5 1.5 6 .5 1.5 1 3 1.5 4 .5.5 1 1 2 1 1 0 1.5-1 2-2.5l.5-2c.5-1 1-1.5 2-1.5s1.5.5 2 1.5l.5 2c.5 1.5 1 2.5 2 2.5s1.5-.5 2-1c.5-1 1-2.5 1.5-4 1-2.5 1.5-4 1.5-6 0-2.5-2-4.5-4.5-4.5-1.5 0-2.5.5-3.5 1-.5 0-1 .5-1.5.5s-1-.5-1.5-.5c-1-.5-2-1-3.5-1z" fill="#fff"/>
            </svg>
          </span>
          <span className="nav__title">
            <strong>{site.brand}</strong>
            <em>{site.tagline}</em>
          </span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a className="btn btn-primary nav__cta" href="#agendar" onClick={() => setOpen(false)}>
            Agendar hora
          </a>
        </nav>

        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <span/><span/><span/>
        </button>
      </div>
    </header>
  )
}
