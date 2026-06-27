const ACTIVITIES = [
  { num: '01', title: 'Hiking & Trails', desc: 'Early miles, big views, and breath enough to be thankful.' },
  { num: '02', title: 'The Range', desc: 'Discipline, focus, and respect — sharpened together.' },
  { num: '03', title: 'Shared Meals', desc: 'The oldest fellowship there is: a table and an open chair.' },
  { num: '04', title: 'Basketball', desc: 'Sweat, trash talk, and the teamwork that carries off the court.' },
  { num: '05', title: 'Game Nights', desc: 'Controllers down, guards down. Some of the best talks start here.' },
  { num: '06', title: 'Service & Hands', desc: 'Faith with sleeves rolled up — fixing, building, showing up.' },
]

export default function Activities() {
  return (
    <section id="activities" style={{ background: '#E4DBC6', padding: 'clamp(80px,11vw,140px) 26px', borderTop: '1px solid rgba(35,42,28,0.1)', borderBottom: '1px solid rgba(35,42,28,0.1)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(44px,6vw,68px)' }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 18 }}>
            What We Do
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(28px,3.6vw,42px)', lineHeight: 1.16, color: '#232A1C', margin: 0 }}>
            Whatever it is, we do it together.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 18 }}>
          {ACTIVITIES.map(({ num, title, desc }) => (
            <div key={num} className="activity-card">
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '0.14em', color: '#A07D3D', fontWeight: 600 }}>{num}</div>
              <h3 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 23, color: '#232A1C', margin: '14px 0 12px' }}>{title}</h3>
              <p style={{ fontSize: 18, lineHeight: 1.7, color: '#5C5743', margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
