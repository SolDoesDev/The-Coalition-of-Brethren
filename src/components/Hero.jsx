import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section style={{ background: '#ECE4D2', padding: 'clamp(72px,11vw,140px) 26px' }}>
      <div style={{ maxWidth: 880, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <svg width="22" height="30" viewBox="0 0 22 30" aria-hidden="true" style={{ marginBottom: 26 }}>
          <rect x="9.5" y="0" width="3" height="30" fill="#A07D3D" />
          <rect x="3" y="8" width="16" height="3" fill="#A07D3D" />
        </svg>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.34em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 22 }}>
          A Brotherhood Ministry
        </div>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontWeight: 600, fontSize: 'clamp(34px,6vw,64px)', lineHeight: 1.08, color: '#232A1C', margin: 0, letterSpacing: '0.01em' }}>
          The Coalition<br />of Brethren
        </h1>
        <p style={{ fontFamily: "'EB Garamond', serif", fontStyle: 'italic', fontSize: 'clamp(20px,2.6vw,28px)', color: '#6E5639', margin: '24px 0 0', lineHeight: 1.4 }}>
          Where Men Gather Together to Have Fun with God.
        </p>
        <p style={{ fontSize: 'clamp(17px,2vw,20px)', lineHeight: 1.75, color: '#54503D', maxWidth: 620, margin: '30px 0 0' }}>
          We're a fellowship of young men in the neighborhood pursuing Christ together. 
          We believe the Christian life isn't meant to be lived in isolation, so we hike, 
          we share meals, we laugh, and we build lasting friendships that strengthen our 
          faith and sharpen one another.
        </p>
        <div className="hero-ctas" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginTop: 38 }}>
          <Link to="/join" className="btn-primary">Join the Brethren</Link>
          <Link to="/activities" className="btn-outline">See What We Do</Link>
        </div>
      </div>
    </section>
  )
}
