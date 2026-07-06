import { useState } from 'react'
import { galleryImages } from '../../data/siteData'
import './Gallery.css'

const categories = ['Semua', 'Adat', 'Buffet', 'Dessert', 'Setup']

function Gallery() {
  const [active, setActive] = useState('Semua')
  const [lightbox, setLightbox] = useState(null)

  // Simple category assignment for variety
  const getCategory = (i) => {
    const cats = ['Adat', 'Buffet', 'Dessert', 'Setup', 'Adat', 'Buffet', 'Dessert', 'Setup']
    return cats[i] || 'Adat'
  }

  const filtered = active === 'Semua'
    ? galleryImages
    : galleryImages.filter((_, i) => getCategory(i) === active)

  return (
    <section className="ac-gallery section" id="galeri">
      <div className="container">
        <div className="ac-gallery__header">
          <div>
            <span className="section-eyebrow">Galeri</span>
            <h2 className="section-title">Momen yang pernah kami hidangkan</h2>
          </div>
          <div className="ac-gallery__filter">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`ac-gallery__chip ${active === cat ? 'is-active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="ac-gallery__grid">
          {filtered.map((img, i) => (
            <button
              type="button"
              key={img.src}
              className="ac-gallery__item"
              onClick={() => setLightbox({ ...img, category: getCategory(i) })}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="ac-gallery__item-overlay">
                <span className="ac-gallery__item-category">
                  {getCategory(i)}
                </span>
                <span className="ac-gallery__item-zoom">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM11 7v8M7 11h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="ac-gallery__lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="ac-gallery__lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Tutup"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <img src={lightbox.src} alt={lightbox.alt} onClick={(e) => e.stopPropagation()} />
          <div className="ac-gallery__lightbox-caption">
            <span>{lightbox.category}</span>
            <p>{lightbox.alt}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery

