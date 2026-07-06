import './About.css'

function About() {
  return (
    <section className="ac-about section" id="tentang">
      <div className="container ac-about__inner">
        <div className="ac-about__visual">
          <div className="ac-about__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1555244162-803834f70033?w=900&auto=format&fit=crop"
              alt="Suasana penyajian Angelica Catering"
              loading="lazy"
            />
            <div className="ac-about__image-accent" aria-hidden="true"></div>
          </div>
          <div className="ac-about__badge">
            <div className="ac-about__badge-num">10+</div>
            <div className="ac-about__badge-text">
              <strong>Tahun</strong>
              <span>menghidangkan rasa terbaik</span>
            </div>
          </div>
          <div className="ac-about__mini-card">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8 2 6 6 6 10c0 4 2 7 6 12 4-5 6-8 6-12 0-4-2-8-6-8zm0 11a3 3 0 110-6 3 3 0 010 6z" fill="currentColor" />
            </svg>
            <div>
              <strong>Sidikalang</strong>
              <span>Kabupaten Dairi, Sumatera Utara</span>
            </div>
          </div>
        </div>

        <div className="ac-about__copy">
          <span className="section-eyebrow">Tentang Angelica</span>
          <h2 className="section-title">
            Catering dengan <em>hati, rasa,</em> dan <em>warisan</em> keluarga.
          </h2>
          <p className="ac-about__lead">
            Angelica Catering lahir dari kecintaan terhadap kuliner Batak
            dan keinginan untuk melayani setiap momen istimewa dengan sajian
            yang otentik, elegan, dan penuh makna.
          </p>

          <div className="ac-about__points">
            <div className="ac-about__point">
              <div className="ac-about__point-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4M21 12c0 5-4 9-9 9s-9-4-9-9 4-9 9-9c2 0 4 .7 5.5 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <strong>Bahan berkualitas</strong>
                <span>Bumbu dan rempah pilihan terbaik untuk cita rasa otentik.</span>
              </div>
            </div>
            <div className="ac-about__point">
              <div className="ac-about__point-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <strong>Tim profesional</strong>
                <span>Koki dan pramusaji berpengalaman yang siap melayani Anda.</span>
              </div>
            </div>
            <div className="ac-about__point">
              <div className="ac-about__point-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2v6M12 22v-6M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M2 12h6M22 12h-6M4.93 19.07l4.24-4.24M14.83 9.17l4.24-4.24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <strong>Standar higienitas</strong>
                <span>Proses dapur sesuai standar keamanan pangan modern.</span>
              </div>
            </div>
            <div className="ac-about__point">
              <div className="ac-about__point-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <strong>Konsultasi gratis</strong>
                <span>Bantu susun menu dan konsep sesuai kebutuhan acara Anda.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

