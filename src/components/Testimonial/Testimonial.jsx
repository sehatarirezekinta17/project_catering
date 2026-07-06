import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../../data/siteData'
import './Testimonial.css'

function Testimonial() {
  const [active, setActive] = useState(0)
  const trackRef = useRef(null)
  const total = testimonials.length

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % total)
    }, 6000)
    return () => clearInterval(id)
  }, [total])

  const go = (i) => setActive((i + total) % total)

  return (
    <section className="ac-testimonial section" id="testimoni">
      <div className="container">
        <div className="ac-testimonial__head">
          <div>
            <span className="section-eyebrow">Testimoni</span>
            <h2 className="section-title">Kesan tamu yang kembali memesan</h2>
          </div>
          <p className="section-subtitle">
            Lebih dari 500 acara keluarga, adat, dan korporat telah kami
            hidangkan. Berikut beberapa cerita dari mereka.
          </p>
        </div>

        <div className="ac-testimonial__viewport">
          <div
            ref={trackRef}
            className="ac-testimonial__track"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {testimonials.map((t) => (
              <article key={t.name} className="ac-testimonial__card">
                <div className="ac-testimonial__rating">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3 6 6 1-4.5 4 1 6L12 16l-5.5 3 1-6L3 9l6-1 3-6z" />
                    </svg>
                  ))}
                </div>
                <blockquote>
                  <p>"{t.quote}"</p>
                </blockquote>
                <div className="ac-testimonial__person">
                  <div className="ac-testimonial__avatar">{t.avatar}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="ac-testimonial__controls">
          <button
            type="button"
            className="ac-testimonial__arrow"
            onClick={() => go(active - 1)}
            aria-label="Testimoni sebelumnya"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="ac-testimonial__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`ac-testimonial__dot ${active === i ? 'is-active' : ''}`}
                onClick={() => go(i)}
                aria-label={`Testimoni ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            className="ac-testimonial__arrow"
            onClick={() => go(active + 1)}
            aria-label="Testimoni berikutnya"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonial

