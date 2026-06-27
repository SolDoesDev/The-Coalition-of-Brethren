import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return

    // POST to Substack in a new tab — no API key needed, works on static hosting
    const form = document.createElement('form')
    form.action = 'https://thecoalitionofbrethren.substack.com/api/v1/free'
    form.method = 'post'
    form.target = '_blank'
    const input = document.createElement('input')
    input.type = 'hidden'
    input.name = 'email'
    input.value = email.trim()
    form.appendChild(input)
    document.body.appendChild(form)
    form.submit()
    document.body.removeChild(form)

    setSubscribed(true)
  }

  return (
    <section style={{ background: '#ECE4D2', padding: 'clamp(64px,8vw,100px) 26px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#A07D3D', fontWeight: 600, marginBottom: 18 }}>
          Stay In The Loop
        </div>
        <h2 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: 'clamp(26px,3.2vw,38px)', lineHeight: 1.16, color: '#232A1C', margin: '0 0 14px' }}>
          Get the week's gatherings in your inbox.
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.7, color: '#5C5743', margin: '0 0 32px' }}>
          A short note now and then — what's coming up, nothing more.
        </p>
        {!subscribed ? (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="newsletter-input"
            />
            <button type="submit" className="btn-subscribe">Subscribe</button>
          </form>
        ) : (
          <p style={{ fontFamily: "'EB Garamond', serif", fontStyle: 'italic', fontSize: 20, color: '#2C3826', margin: 0 }}>
            Check your inbox to confirm — then you're in. 🤝
          </p>
        )}
      </div>
    </section>
  )
}
