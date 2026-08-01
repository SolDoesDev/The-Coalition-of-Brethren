const COMPARISON = [
  {
    key: 'is',
    heading: 'It is',
    items: [
      "A men's ministry — faith is the point, not the garnish",
      "Open to any man, wherever he's at with God",
      'Free. No dues, no membership, no sign-up',
      'Built to send you back to your church sharper',
      'Being figured out in public, slowly',
    ],
  },
  {
    key: 'isnt',
    heading: "It isn't",
    items: [
      'A church, and it has no interest in becoming one',
      'A replacement for one. Go to church. Bring a friend',
      'A non-profit, a program, or an organization',
      "A place where you're recruited, pitched, or counted",
      'Big, established, or pretending to be',
    ],
  },
]

export default function WhatThisIs() {
  return (
    <section style={{ background: '#ECE4D2', padding: 'clamp(80px,11vw,140px) 26px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(44px,6vw,68px)' }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 18 }}>
            What this is
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(28px,3.6vw,42px)', lineHeight: 1.16, color: '#232A1C', margin: '0 0 22px' }}>
            We go do stuff. God's in it. That's the whole thing.
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#54503D', maxWidth: 700, margin: '0 auto' }}>
            Plenty of men are long on responsibility and short on real friendship. This is an attempt
            to fix that the ordinary way — shoulder to shoulder, doing something, over and over until
            it turns into the real thing.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 'clamp(24px,4vw,32px)' }}>
          {COMPARISON.map(({ key, heading, items }) => (
            <div key={key} className={`comparison-card comparison-card-${key}`}>
              <h3 style={{ fontFamily: "'Cinzel', serif", fontWeight: 600, fontSize: 13, letterSpacing: '0.22em', textTransform: 'uppercase', color: key === 'is' ? '#A07D3D' : '#8A7F66', margin: '0 0 22px' }}>
                {heading}
              </h3>
              <ul className="comparison-list">
                {items.map(item => (
                  <li key={item} className={`comparison-item comparison-item-${key}`}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <blockquote style={{ borderLeft: '3px solid #A07D3D', paddingLeft: 'clamp(20px,3vw,28px)', maxWidth: 640, margin: 'clamp(56px,7vw,80px) auto 0' }}>
          <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 'clamp(21px,2.4vw,25px)', lineHeight: 1.5, color: '#232A1C', margin: 0 }}>
            "Man's chief end is to glorify God — <em>and to enjoy Him forever.</em>"
          </p>
          <cite style={{ display: 'block', fontFamily: "'Cinzel', serif", fontStyle: 'normal', fontSize: 13, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginTop: 16 }}>
            Westminster Shorter Catechism, Q. 1 · 1647
          </cite>
        </blockquote>
      </div>
    </section>
  )
}
