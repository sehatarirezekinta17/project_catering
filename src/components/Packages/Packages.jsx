import { packages, whatsappUrl } from '../../data/siteData'
import './Packages.css'

function Packages() {
  return (
    <section className="ac-packages section" id="paket">
      <div className="container">
        <div className="ac-packages__header">
          <span className="section-eyebrow">Pilihan Paket</span>
          <h2 className="section-title">Paket catering yang siap disesuaikan</h2>
          <p className="section-subtitle">
            Setiap paket dapat dimodifikasi sesuai kebutuhan, mulai dari jumlah
            tamu, jenis hidangan, hingga layanan dekorasi dan pramusaji.
          </p>
        </div>

        <div className="ac-packages__grid">
          {packages.map((pkg) => (
            <article
              key={pkg.name}
              className={`ac-package-card ac-package-card--${pkg.accent} ${
                pkg.popular ? 'is-popular' : ''
              }`}
            >
              {pkg.popular && (
                <div className="ac-package-card__ribbon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2l3 6 6 1-4.5 4 1 6L12 16l-5.5 3 1-6L3 9l6-1 3-6z" fill="currentColor" />
                  </svg>
                  Paling Populer
                </div>
              )}

              <header className="ac-package-card__head">
                <h3>{pkg.name}</h3>
                <p>{pkg.description}</p>
              </header>

              <div className="ac-package-card__price">
                <span className="ac-package-card__price-from">Mulai</span>
                <strong>{pkg.price}</strong>
                <span className="ac-package-card__price-unit">{pkg.unit}</span>
              </div>

              <ul className="ac-package-card__features">
                {pkg.features.map((feature) => (
                  <li key={feature}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={whatsappUrl}
                className={`ac-btn ${pkg.popular ? 'ac-btn--primary' : 'ac-btn--ghost'}`}
                target="_blank"
                rel="noreferrer"
              >
                Pilih Paket
              </a>
            </article>
          ))}
        </div>

        <p className="ac-packages__note">
          * Harga dapat berubah sesuai musim, jarak lokasi, dan permintaan khusus.
          Hubungi kami untuk penawaran personal.
        </p>
      </div>
    </section>
  )
}

export default Packages

