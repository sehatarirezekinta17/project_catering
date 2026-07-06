import { services } from '../../data/siteData'
import './Services.css'

const iconMap = {
  sparkle: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l1.8 5.4 5.4 1.8-5.4 1.8L12 17.4l-1.8-5.4L4.8 10.2l5.4-1.8L12 3z" fill="currentColor" />
      <circle cx="19" cy="5" r="1.5" fill="currentColor" />
      <circle cx="5" cy="19" r="1.5" fill="currentColor" />
    </svg>
  ),
  plate: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
  gift: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="8" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M3 12h18M12 8v13M8 8a3 3 0 0 1 0-6c2 0 4 6 4 6M16 8a3 3 0 0 0 0-6c-2 0-4 6-4 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
}

function Services() {
  return (
    <section className="ac-services section" id="layanan">
      <div className="container">
        <div className="ac-services__header">
          <div>
            <span className="section-eyebrow">Layanan</span>
            <h2 className="section-title">Paket fleksibel untuk setiap momen istimewa</h2>
          </div>
          <p className="section-subtitle">
            Tiga kategori utama yang bisa disesuaikan dengan kebutuhan acara,
            mulai dari ritual adat hingga gathering kantor berskala besar.
          </p>
        </div>

        <div className="ac-services__grid">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="ac-service-card"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="ac-service-card__icon" aria-hidden="true">
                {iconMap[service.icon]}
              </div>
              <span className="ac-service-card__num">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="ac-service-card__tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="ac-service-card__tag">
                    {tag}
                  </span>
                ))}
              </div>
              <a href="#kontak" className="ac-service-card__link">
                Konsultasi sekarang
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

