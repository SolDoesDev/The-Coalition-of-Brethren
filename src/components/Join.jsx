import { useState } from 'react'

export default function Join() {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('https://formspree.io/f/xdarzndl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, contact, message: msg }),
      })
      if (res.ok) {
        setSent(true)
      } else {
        setError('Something went wrong — please try again.')
      }
    } catch {
      setError('Something went wrong — please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="join" style={{ background: '#2C3826', color: '#E9E3D2', padding: 'clamp(80px,11vw,140px) 26px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 'clamp(40px,6vw,72px)' }}>
        <div>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#C7A45A', fontWeight: 600, marginBottom: 22 }}>
            Join Us
          </div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(28px,3.6vw,44px)', lineHeight: 1.16, color: '#F1ECDC', margin: '0 0 24px' }}>
            Come as you are.
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.8, color: '#B9C0A4', margin: '0 0 36px', maxWidth: 440 }}>
            Send a note and we'll point you to the next gathering. No commitment, no cost — just show up and meet the brethren.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {[
              { n: '01', text: 'Reach out — a name and a hello is plenty.' },
              { n: '02', text: 'Show up to whatever sounds fun.' },
              { n: '03', text: "Belong. That's the whole point." },
            ].map(({ n, text }) => (
              <div key={n} style={{ display: 'flex', gap: 18, alignItems: 'baseline' }}>
                <span style={{ fontFamily: "'Cinzel', serif", color: '#C7A45A', fontWeight: 600, fontSize: 15, letterSpacing: '0.1em' }}>{n}</span>
                <span style={{ fontSize: 18, color: '#D8DAC8' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'rgba(244,238,223,0.05)', border: '1px solid rgba(233,227,210,0.18)', borderRadius: 4, padding: 'clamp(28px,4vw,40px)' }}>
          {!sent ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <label style={{ fontFamily: "'Cinzel', serif", fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C7A45A', fontWeight: 600 }}>
                Your Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="First name is fine"
                  className="contact-input"
                />
              </label>
              <label style={{ fontFamily: "'Cinzel', serif", fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C7A45A', fontWeight: 600 }}>
                Email or Phone
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={e => setContact(e.target.value)}
                  placeholder="How we'll reach you"
                  className="contact-input"
                />
              </label>
              <label style={{ fontFamily: "'Cinzel', serif", fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C7A45A', fontWeight: 600 }}>
                A Note{' '}
                <span style={{ textTransform: 'none', letterSpacing: 0, fontFamily: "'EB Garamond', serif", fontStyle: 'italic', color: '#9AA088' }}>(optional)</span>
                <textarea
                  rows={3}
                  value={msg}
                  onChange={e => setMsg(e.target.value)}
                  placeholder="Anything you'd like us to know"
                  className="contact-input"
                />
              </label>
              {error && (
                <p style={{ fontSize: 15, color: '#E07B6A', margin: 0 }}>{error}</p>
              )}
              <button type="submit" className="btn-send" disabled={loading}>
                {loading ? 'Sending…' : 'Send My Hello'}
              </button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '30px 10px' }}>
              <svg width="26" height="36" viewBox="0 0 22 30" aria-hidden="true" style={{ marginBottom: 18 }}>
                <rect x="9.5" y="0" width="3" height="30" fill="#C7A45A" />
                <rect x="3" y="8" width="16" height="3" fill="#C7A45A" />
              </svg>
              <h3 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 25, color: '#F1ECDC', margin: '0 0 12px' }}>Welcome, brother.</h3>
              <p style={{ fontSize: 18, lineHeight: 1.7, color: '#B9C0A4', margin: 0 }}>
                We've got your note and we'll be in touch with the next gathering. The chair's already yours.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
