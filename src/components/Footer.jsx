import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Foundation', to: '/foundation' },
  { label: 'The Founder', to: '/about/founder' },
  { label: 'Our Story', to: '/about' },
  { label: 'What We Do', to: '/activities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Gatherings', to: '/gatherings' },
  { label: 'Join', to: '/join' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#1F2A1C', color: '#FFFFFF', padding: 'clamp(56px,7vw,80px) 26px 40px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 36, justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ maxWidth: 340 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 16 }}>
              <svg width="15" height="21" viewBox="0 0 16 22" aria-hidden="true">
                <rect x="6.5" y="0" width="3" height="22" fill="#C7A45A" />
                <rect x="1.5" y="5" width="13" height="3" fill="#C7A45A" />
              </svg>
              <span style={{ fontFamily: "'Cinzel', serif", fontWeight: 600, fontSize: 15, letterSpacing: '0.12em', color: '#FFFFFF', textTransform: 'uppercase' }}>
                Coalition of Brethren
              </span>
            </div>
            <p style={{ fontFamily: "'EB Garamond', serif", fontStyle: 'italic', fontSize: 17, lineHeight: 1.6, color: '#FFFFFF', margin: 0 }}>
              Where Men Gather Together to Have Fun with God.
            </p>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {NAV_LINKS.map(l => (
              <Link key={l.to} to={l.to} className="footer-nav-link">{l.label}</Link>
            ))}
          </nav>
        </div>
        <div style={{ borderTop: '1px solid rgba(169,176,149,0.18)', marginTop: 44, paddingTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#FFFFFF' }}>© 2026 The Coalition of Brethren</span>
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#FFFFFF' }}>Iron Sharpens Iron</span>
        </div>
      </div>
    </footer>
  )
}
