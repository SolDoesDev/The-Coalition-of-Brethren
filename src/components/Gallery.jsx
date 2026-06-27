const SHOTS = [
  'Summit, Cedar Ridge',
  'Friday night court',
  'The long table',
  'Range morning',
  'Campfire & coffee',
  'Moving day, the Diaz home',
]

export default function Gallery() {
  return (
    <section id="gallery" style={{ background: '#ECE4D2', padding: 'clamp(80px,11vw,140px) 26px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(40px,6vw,60px)' }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 18 }}>
            From Our Gatherings
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(28px,3.6vw,42px)', lineHeight: 1.16, color: '#232A1C', margin: 0 }}>
            Time well spent.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 14 }}>
          {SHOTS.map(label => (
            <div key={label} className="gallery-thumb">
              <div className="placeholder-img">
                <span>[ photo ]</span>
              </div>
              <div style={{ background: '#F4EEDF', padding: '13px 16px', fontFamily: "'EB Garamond', serif", fontStyle: 'italic', fontSize: 16, color: '#6E5639' }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
