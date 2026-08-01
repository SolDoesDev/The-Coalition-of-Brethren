import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Foundation', to: '/foundation' },
  { label: 'Our Story', to: '/about' },
  { label: 'What We Do', to: '/activities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Gatherings', to: '/gatherings' },
]

export default function Nav() {
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 860) setNavOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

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
          {NAV_LINKS.map(l => (
            <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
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
          {NAV_LINKS.map(l => (
            <NavLink key={l.to} to={l.to} className={linkClass} onClick={close}>{l.label}</NavLink>
          ))}
          <Link to="/join" className="btn-join-nav" onClick={close}>Join Us</Link>
        </div>
      </div>
    </header>
  )
}
