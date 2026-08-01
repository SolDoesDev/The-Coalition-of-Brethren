export default function Founder() {
  return (
    <section style={{ background: '#ECE4D2', padding: 'clamp(80px,11vw,140px) 26px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 'clamp(40px,6vw,80px)', alignItems: 'center' }}>
        <div className="placeholder-img" style={{ aspectRatio: '4/5' }}>
          <span>[ photo ]</span>
        </div>
        <div>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 22 }}>
            The Founder
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(28px,3.6vw,42px)', lineHeight: 1.18, color: '#232A1C', margin: '0 0 26px' }}>
            [Founder Name]
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', margin: '0 0 18px' }}>
            [Founder Name] started The Coalition of Brethren with a simple hunch: most men don't need
            another program, they need a standing invitation. What began as a handful of guys meeting
            for a Saturday hike turned into a weekly rhythm of trails, tables, and open Bibles.
          </p>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', margin: 0 }}>
            He still shows up to nearly every gathering, same as day one. Ask him why, and he'll tell
            you it was never really his idea to begin with. He just opened the door and kept it open.
          </p>
        </div>
      </div>
    </section>
  )
}
