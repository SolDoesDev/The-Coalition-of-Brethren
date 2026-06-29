export default function Foundation() {
  return (
    <section id="foundation" style={{ background: '#2C3826', color: '#E9E3D2', padding: 'clamp(80px,11vw,140px) 26px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.34em', textTransform: 'uppercase', color: '#C7A45A', fontWeight: 600, marginBottom: 34 }}>
          Our Foundation
        </div>
        <p style={{ fontFamily: "'EB Garamond', serif", fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(28px,4.4vw,48px)', lineHeight: 1.34, color: '#F1ECDC', margin: 0 }}>
          "As iron sharpens iron, so one man sharpens another."
        </p>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C7A45A', fontWeight: 600, marginTop: 30 }}>
          Proverbs 27:17
        </div>
        <svg width="20" height="28" viewBox="0 0 22 30" aria-hidden="true" style={{ margin: '42px 0 0' }}>
          <rect x="9.5" y="0" width="3" height="30" fill="rgba(199,164,90,0.55)" />
          <rect x="3" y="8" width="16" height="3" fill="rgba(199,164,90,0.55)" />
        </svg>
        <p style={{ fontSize: 'clamp(17px,2vw,20px)', lineHeight: 1.8, color: '#B9C0A4', maxWidth: 640, margin: '30px auto 0' }}>
          This is a ministry first. The fun is real and so is the faith behind it. Every hike, every game, 
          every shared table is an open door to walk with Christ and to do it shoulder to shoulder with 
          brothers who want the same.
        </p>
      </div>
    </section>
  )
}
