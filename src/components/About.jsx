import aboutImg from '../assets/images/IMG_0143.webp'

export default function About() {
  return (
    <section id="about" style={{ background: '#ECE4D2', padding: 'clamp(80px,11vw,140px) 26px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 'clamp(40px,6vw,80px)', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 22 }}>
            Our Story
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(28px,3.6vw,42px)', lineHeight: 1.18, color: '#232A1C', margin: '0 0 26px' }}>
            It began with a few men and a standing invitation.
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', margin: '0 0 18px' }}>
            There's no shortage of men who feel the weight of going it alone, long on responsibility, 
            and short on real friendship. We started The Coalition of Brethren to change that, one 
            ordinary gathering at a time.
          </p>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', margin: 0 }}>
            No dues, no pressure, no posturing. Just an open chair, a full week of things to do, and a God who meets 
            us in the middle of all of it. Come once and you'll see that you already belong here.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 30, marginTop: 36 }}>
            {[
              { label: 'Faith', sub: 'First, always.' },
              { label: 'Fellowship', sub: 'Shoulder to shoulder.' },
              { label: 'Fun', sub: 'Without apology.' },
            ].map(({ label, sub }) => (
              <div key={label}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#6E5639', fontWeight: 600 }}>{label}</div>
                <div style={{ fontSize: 16, color: '#7A7560', marginTop: 4 }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ aspectRatio: '4/5', borderRadius: 3, overflow: 'hidden', border: '1px solid rgba(35,42,28,0.12)' }}>
          <img src={aboutImg} alt="The brethren together" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
        </div>
      </div>
    </section>
  )
}
