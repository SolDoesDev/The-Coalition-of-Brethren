import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const ABOUT_LINKS = [
  { label: 'The Founder', to: '/about/founder' },
  { label: 'Our Story', to: '/about' },
  { label: 'What We Do', to: '/activities' },
]

const NAV_LINKS = [
  { label: 'Foundation', to: '/foundation' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Gatherings', to: '/gatherings' },
]

export default function Nav() {
  const [navOpen, setNavOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutRef = useRef(null)
  const location = useLocation()
  const aboutActive = ABOUT_LINKS.some(l => l.to === location.pathname)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 860) setNavOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target)) setAboutOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    setAboutOpen(false)
    setNavOpen(false)
  }, [location.pathname])

  const close = () => setNavOpen(false)

  const linkClass = ({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(236,228,210,0.92)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(35,42,28,0.14)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '16px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <svg width="16" height="22" viewBox="0 0 16 22" aria-hidden="true">
            <rect x="6.5" y="0" width="3" height="22" fill="#A07D3D" />
            <rect x="1.5" y="5" width="13" height="3" fill="#A07D3D" />
          </svg>
          <span style={{ fontFamily: "'Cinzel', serif", fontWeight: 600, fontSize: 15, letterSpacing: '0.13em', color: '#232A1C', textTransform: 'uppercase' }}>
            Coalition of Brethren
          </span>
        </Link>

        <nav className="desktop-nav" style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
          <NavLink to="/foundation" className={linkClass}>Foundation</NavLink>

          <div
            className="nav-dropdown"
            ref={aboutRef}
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger${aboutActive ? ' nav-link-active' : ''}`}
              aria-haspopup="true"
              aria-expanded={aboutOpen}
              onClick={() => setAboutOpen(o => !o)}
            >
              About
            </button>
            {aboutOpen && (
              <div className="nav-dropdown-menu">
                {ABOUT_LINKS.map(l => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end
                    className={({ isActive }) => `nav-dropdown-item${isActive ? ' nav-dropdown-item-active' : ''}`}
                  >
                    {l.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/gallery" className={linkClass}>Gallery</NavLink>
          <NavLink to="/gatherings" className={linkClass}>Gatherings</NavLink>
          <Link to="/join" className="btn-join-nav">Join Us</Link>
        </nav>

        <button
          className="mobile-toggle"
          onClick={() => setNavOpen(o => !o)}
          style={{ display: 'none', fontFamily: "'Cinzel', serif", fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#232A1C', fontWeight: 600, background: 'transparent', border: '1px solid rgba(35,42,28,0.3)', padding: '9px 16px', borderRadius: 2, cursor: 'pointer' }}
        >
          {navOpen ? 'Close' : 'Menu'}
        </button>

        <div className={`mobile-nav-overlay${navOpen ? ' open' : ''}`}>
          <NavLink to="/foundation" className={linkClass} onClick={close}>Foundation</NavLink>

          <div className="mobile-nav-group">
            <div className="mobile-nav-group-label">About</div>
            {ABOUT_LINKS.map(l => (
              <NavLink key={l.to} to={l.to} end className={linkClass} onClick={close}>{l.label}</NavLink>
            ))}
          </div>

          <NavLink to="/gallery" className={linkClass} onClick={close}>Gallery</NavLink>
          <NavLink to="/gatherings" className={linkClass} onClick={close}>Gatherings</NavLink>
          <Link to="/join" className="btn-join-nav" onClick={close}>Join Us</Link>
        </div>
      </div>
    </header>
  )
}
