import { brand } from '../../data/siteData'
import './Map.css'

function Map() {
  // Encode alamat untuk query Google Maps embed
  const encodedAddress = encodeURIComponent(brand.address)
  const mapSrc = `https://www.google.com/maps?q=${encodedAddress}&output=embed`

  return (
    <section className="ac-map section" id="lokasi">
      <div className="container">
        <div className="ac-map__head">
          <div>
            <span className="section-eyebrow">Lokasi</span>
            <h2 className="section-title">Temui kami di dapur utama</h2>
          </div>
          <p className="section-subtitle">
            Kunjungi dapur kami untuk tasting menu atau diskusi langsung
            terkait konsep acara Anda.
          </p>
        </div>

        <div className="ac-map__wrap">
          <iframe
            title="Lokasi Angelica Catering"
            src={mapSrc}
            className="ac-map__frame"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
          <div className="ac-map__card">
            <div className="ac-map__card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div className="ac-map__card-body">
              <strong>{brand.fullName}</strong>
              <p>{brand.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
                target="_blank"
                rel="noreferrer"
                className="ac-map__card-link"
              >
                Buka di Google Maps
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M7 7h10v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Map

