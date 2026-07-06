import { brand, stats, whatsappUrl } from '../../data/siteData'
import { useState, useEffect  } from 'react'
import './Hero.css'


function Hero() {
  const events = [
    'Marhusip',
    'Pesta Adat',
    'Martumpol',
    'Pernikahan',
    'Syukuran',
    'Ulang Tahun',
    'Gathering',
    'Seminar',
  ];
  
  const [currentEvent, setCurrentEvent] = useState(0)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentEvent((prev) => (prev + 1) % events.length)
    }, 2500)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="ac-hero" id="beranda">
      <div className="ac-hero__bg" aria-hidden="true">
        <div className="ac-hero__blob ac-hero__blob--1"></div>
        <div className="ac-hero__blob ac-hero__blob--2"></div>
        <div className="ac-hero__pattern"></div>
      </div>

      <div className="container ac-hero__inner">
        <div className="ac-hero__copy">
          <span className="section-eyebrow">
            <span className="ac-hero__dot"></span>
            Melayani acara adat, keluarga, dan korporat
          </span>

          <h1 className="ac-hero__title">
            Rasa tradisi,
            <br />
            <span className="ac-hero__title-accent">presentasi modern</span>
            <br />
            untuk setiap momen.
          </h1>

          <p className="ac-hero__lead">
            Sajian khas adat Batak dan menu nasional dalam satu pengalaman
            yang hangat, anggun, dan siap menghidupkan momen penting Anda.
          </p>

          <div className="ac-hero__actions">
            <a
              className="ac-btn ac-btn--primary"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>Konsultasi Gratis</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="ac-btn ac-btn--ghost" href="#menu">
              Lihat Menu Unggulan
            </a>
          </div>

          <div className="ac-hero__stats">
            {stats.map((s) => (
              <div key={s.label} className="ac-hero__stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ac-hero__visual">
          <div className="ac-hero__ring ac-hero__ring--1" aria-hidden="true"></div>
          <div className="ac-hero__ring ac-hero__ring--2" aria-hidden="true"></div>
          <div className="ac-hero__ring ac-hero__ring--3" aria-hidden="true"></div>

          <article className="ac-hero__card ac-hero__card--main">
            <div className="ac-hero__card-media">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&auto=format&fit=crop"
                alt="Hidangan signature Angelica Catering"
                loading="eager"
              />
              <div className="ac-hero__card-media-shine"></div>
            </div>
            <div className="ac-hero__card-body">
              <p className="ac-hero__card-kicker">Signature experience</p>
              <h3>Sajian otentik, tampilan premium</h3>
              <p>
                Perpaduan tradisi Batak dan hidangan nasional untuk acara
                yang terasa personal sekaligus berkesan.
              </p>
            </div>
          </article>

          <article className="ac-hero__card ac-hero__card--side">
            <div className="ac-hero__card-side-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2l3 6 6 1-4.5 4 1 6L12 16l-5.5 3 1-6L3 9l6-1 3-6z" fill="currentColor" />
              </svg>
            </div>
            <span>Favorit keluarga</span>
            <strong>Arsik · Napinadar</strong>
          </article>

          <article className="ac-hero__card ac-hero__card--bottom">
          <div
            className="ac-hero__card-side-icon ac-hero__card-side-icon--alt"
            aria-hidden="true"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 11l3 3 8-8 1.5 1.5-9.5 9.5L7.5 12.5 9 11z"
                fill="currentColor"
              />
              <path
                d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          <div className="ac-hero__event">
            <span className="ac-hero__event-label">
              Siap Untuk
            </span>

            <div className="ac-hero__event-slider">
              <strong
                key={events[currentEvent]}
                className="ac-hero__event-text"
              >
                {events[currentEvent]}
              </strong>
            </div>
            
          </div>

        </article>

          <article className="ac-hero__card ac-hero__card--rating">
            <div className="ac-hero__rating-stars" aria-label="Rating 5 dari 5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3 6 6 1-4.5 4 1 6L12 16l-5.5 3 1-6L3 9l6-1 3-6z" />
                </svg>
              ))}
            </div>
            <strong>4.9 / 5.0</strong>
            <span>500+ ulasan tamu</span>
          </article>
        </div>
      </div>

      <div className="ac-hero__brand" aria-hidden="true">
        <span>{brand.name}</span>
      </div>
    </section>
  )
}

export default Hero

