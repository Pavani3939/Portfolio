import React, { useState, useEffect } from 'react'
import { NAV_LINKS, PERSONAL } from '../data/profile'
import { MenuIcon, CloseIcon } from './Icons'

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="navbar-wrap">
      <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
        <a href="#top" className="nav-brand">
          <span className="nav-status-dot" title="Open to opportunities" />
          <span>{PERSONAL.lastName}</span>
        </a>

        <div className={`nav-links ${mobileOpen ? 'mobile-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href={PERSONAL.resume}
            download="Pavani_Resume.pdf"
            className="nav-link"
            style={{ color: '#f472b6', fontWeight: 600 }}
            onClick={() => setMobileOpen(false)}
          >
            Resume
          </a>
        </div>

        <button
          className="mobile-nav-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </nav>
    </header>
  )
}
