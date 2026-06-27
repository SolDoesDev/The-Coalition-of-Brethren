import { useState } from 'react'

const EVENTS = [
  { id: 'e1', month: 'Jul', day: '12', title: 'Sunrise Trail Hike', time: 'Sat · 6:30 AM', loc: 'Cedar Ridge Trailhead', desc: 'A morning climb, breakfast at the summit, and an open Bible. Down by noon.' },
  { id: 'e2', month: 'Jul', day: '19', title: 'Range Day & Lunch', time: 'Sat · 10:00 AM', loc: 'Northgate Range', desc: 'Safety first, then steady hands. Burgers and conversation after.' },
  { id: 'e3', month: 'Jul', day: '26', title: 'Driveway Basketball', time: 'Fri · 7:00 PM', loc: 'The Harmon Court', desc: 'Pickup games, cold drinks, zero pretense. All skill levels welcome.' },
  { id: 'e4', month: 'Aug', day: '02', title: 'Game Night & Devotional', time: 'Sat · 7:30 PM', loc: 'The Loft on 5th', desc: 'Controllers, board games, and a short word before we head home.' },
]

export default function Events() {
  const [rsvped, setRsvped] = useState({})

  const handleRsvp = (id) => {
    setRsvped(prev => ({ ...prev, [id]: true }))
  }

  return (
    <section id="events" style={{ background: '#E4DBC6', padding: 'clamp(80px,11vw,140px) 26px', borderTop: '1px solid rgba(35,42,28,0.1)' }}>
      <div style={{ maxWidth: 920, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(44px,6vw,64px)' }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 18 }}>
            Upcoming Gatherings
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(28px,3.6vw,42px)', lineHeight: 1.16, color: '#232A1C', margin: 0 }}>
            Pull up a chair.
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {EVENTS.map(ev => {
            const isIn = !!rsvped[ev.id]
            return (
              <div key={ev.id} className="event-card" style={{ background: '#F4EEDF', border: '1px solid rgba(35,42,28,0.12)', borderRadius: 3, padding: '26px 28px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24 }}>
                <div className="event-date" style={{ flex: '0 0 auto', width: 72, textAlign: 'center', borderRight: '1px solid rgba(35,42,28,0.14)', paddingRight: 24 }}>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.16em', color: '#A07D3D', fontWeight: 600, textTransform: 'uppercase' }}>{ev.month}</div>
                  <div className="event-day" style={{ fontFamily: "'Cinzel', serif", fontSize: 34, lineHeight: 1, color: '#232A1C', fontWeight: 600, marginTop: 4 }}>{ev.day}</div>
                </div>
                <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                  <h3 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 21, color: '#232A1C', margin: '0 0 6px' }}>{ev.title}</h3>
                  <div style={{ fontSize: 15, color: '#6E5639', fontStyle: 'italic', marginBottom: 8 }}>{ev.time} · {ev.loc}</div>
                  <p style={{ fontSize: 17, lineHeight: 1.6, color: '#5C5743', margin: 0 }}>{ev.desc}</p>
                </div>
                <button
                  className={`rsvp-btn ${isIn ? 'rsvp-in' : 'rsvp-out'}`}
                  onClick={() => !isIn && handleRsvp(ev.id)}
                  disabled={isIn}
                >
                  {isIn ? "You're in ✓" : 'Save my spot'}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
