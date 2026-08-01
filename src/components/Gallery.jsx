import img0136 from '../assets/images/gallery/IMG_0136.webp'
import img0139 from '../assets/images/gallery/IMG_0139.webp'
import img0148 from '../assets/images/gallery/IMG_0148.webp'
import img0516 from '../assets/images/gallery/IMG_0516.webp'
import img0521 from '../assets/images/gallery/IMG_0521.webp'

const SHOTS = [
  { label: 'Winter hike, the crew', img: img0136, fit: 'contain' },
  { label: 'High desert morning', img: img0139 },
  { label: 'Up the canyon', img: img0148 },
  { label: 'Summit, summer', img: img0516 },
  { label: 'Alpine lake', img: img0521 },
  { label: 'More to come…', img: null },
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
          {SHOTS.map(({ label, img, fit }) => (
            <div key={label} className="gallery-thumb">
              {img ? (
                <img
                  src={img}
                  alt={label}
                  style={{
                    width: '100%',
                    aspectRatio: '4/3',
                    objectFit: fit || 'cover',
                    background: fit === 'contain' ? '#232A1C' : undefined,
                    display: 'block',
                  }}
                />
              ) : (
                <div className="placeholder-img" style={{ aspectRatio: '4/3' }}>
                  <span>[ photo ]</span>
                </div>
              )}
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
