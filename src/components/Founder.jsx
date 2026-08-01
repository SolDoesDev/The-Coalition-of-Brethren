import founderImg from '../assets/images/founder/founder.webp'

export default function Founder() {
  return (
    <section style={{ background: '#ECE4D2', padding: 'clamp(80px,11vw,140px) 26px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 'clamp(40px,6vw,80px)', alignItems: 'center' }}>
        <div style={{ aspectRatio: '4/5', borderRadius: 3, overflow: 'hidden', border: '1px solid rgba(35,42,28,0.12)' }}>
          <img src={founderImg} alt="Lawrence Douglas, founder of The Coalition of Brethren" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }} />
        </div>
        <div>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 22 }}>
            The Founder
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(28px,3.6vw,42px)', lineHeight: 1.18, color: '#232A1C', margin: '0 0 26px' }}>
            Lawrence Douglas
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', margin: '0 0 18px' }}>
            I started The Coalition of Brethren on a hunch: most men don't need another program.
            They need a standing invitation.
          </p>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', margin: '0 0 18px' }}>
            So that's what this is. No gatherings yet — just a date I'm going to pick, a trail I'm
            going to walk, and an open text thread. If you come, you'll find me there, because right
            now I'm the only one who's committed to it.
          </p>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', margin: '0 0 18px' }}>
            [Your church, your work, your family — one line. Then two or three sentences on the season
            that made you want this.]
          </p>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', margin: 0 }}>
            It was never really my idea anyway. I just opened a door and started walking.
          </p>
        </div>
      </div>
    </section>
  )
}
