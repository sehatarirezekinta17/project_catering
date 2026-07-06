import { brand, navLinks, whatsappUrl } from '../../data/siteData'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="ac-footer">
      {/* Diagonal top divider */}
      <div className="ac-footer__divider" aria-hidden="true">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none">
          <path
            d="M0,80 L0,40 L1200,0 L1200,80 Z"
            fill="var(--color-footer-bg)"
          />
          <path
            d="M0,80 L0,55 L1200,15 L1200,80 Z"
            fill="var(--color-footer-bg-2)"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="ac-footer__top">
        <div className="container ac-footer__top-inner">
          <div className="ac-footer__brand">
            <div className="ac-footer__brand-mark" aria-hidden="true">AC</div>
            <div className="ac-footer__brand-text">
              <h3>{brand.name}</h3>
              <em>{brand.tagline}</em>
            </div>
          </div>
          <p className="ac-footer__intro">{brand.description}</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="ac-footer__cta"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.4.8-1.4.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.1.2 2.1 3.3 5.1 4.6 1.9.7 2.6.8 3.6.6.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
              <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
            </svg>
            {brand.whatsappLabel}
          </a>
        </div>
      </div>

      <div className="ac-footer__divider-thin" aria-hidden="true"></div>

      <div className="container ac-footer__columns">
        {/* Column 1: Brand */}
        <div className="ac-footer__col ac-footer__col--brand">
          <h4 className="ac-footer__heading">Tentang Kami</h4>
          <p>
            {brand.fullName} adalah layanan catering yang menghidangkan
            sajian khas adat Batak dan menu nasional dengan penuh cinta
            dan profesionalisme.
          </p>
          <div className="ac-footer__socials">
            <a href="#" aria-label="Instagram" className="ac-footer__social">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook" className="ac-footer__social">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
              </svg>
            </a>
            <a href="#" aria-label="TikTok" className="ac-footer__social">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.83a8.16 8.16 0 0 0 4.77 1.52V6.93a4.85 4.85 0 0 1-1.84-.24z" />
              </svg>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="ac-footer__social ac-footer__social--wa"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.4.8-1.4.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.1.2 2.1 3.3 5.1 4.6 1.9.7 2.6.8 3.6.6.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
                <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Hubungi Kami */}
        <div className="ac-footer__col">
          <h4 className="ac-footer__heading">Hubungi Kami</h4>
          <ul className="ac-footer__list">
            <li>
              <span className="ac-footer__list-label">Alamat</span>
              <span className="ac-footer__list-value">{brand.address}</span>
            </li>
            <li>
              <span className="ac-footer__list-label">Telepon</span>
              <a href={`tel:${brand.phoneRaw}`} className="ac-footer__list-value ac-footer__link">
                {brand.phoneDisplay}
              </a>
            </li>
            <li>
              <span className="ac-footer__list-label">WhatsApp</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="ac-footer__list-value ac-footer__link"
              >
                {brand.whatsappLabel}
              </a>
            </li>
            <li>
              <span className="ac-footer__list-label">Jam Buka</span>
              <span className="ac-footer__list-value">Senin – Sabtu, 08.00 – 20.00 WIB</span>
            </li>
          </ul>
        </div>

        {/* Column 3: Navigasi */}
        <div className="ac-footer__col">
          <h4 className="ac-footer__heading">Navigasi</h4>
          <ul className="ac-footer__nav">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ac-footer__bottom">
        <div className="container ac-footer__bottom-inner">
          <p>© {year} {brand.fullName}. Semua hak dilindungi.</p>
          <p className="ac-footer__bottom-credit">
            Dibuat dengan <span>♥</span> untuk keluarga Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

