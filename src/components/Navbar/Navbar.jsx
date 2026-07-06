import { useEffect, useState } from 'react'
import { brand, navLinks, whatsappUrl } from '../../data/siteData'
import './Navbar.css'
import logo from '../../assets/logo/logo_angelica_catering.jpg';

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={`ac-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container ac-navbar__inner">
        <a
          href="#beranda"
          className="ac-navbar__brand"
          onClick={(e) => handleNavClick(e, '#beranda')}
        >
          {/* <span className="ac-navbar__mark" aria-hidden="true">AC</span> */}
          <img src={logo} alt="Angelica Catering" className="ac-navbar__logo"/>
          <span className="ac-navbar__brand-text">
            <strong>{brand.name}</strong>
            <em>{brand.tagline}</em>
          </span>
        </a>

        <nav className="ac-navbar__links" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappUrl}
          className="ac-navbar__cta"
          target="_blank"
          rel="noreferrer"
        >
          Pesan Sekarang
        </a>

        <button
          type="button"
          className={`ac-navbar__toggle ${open ? 'is-open' : ''}`}
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`ac-navbar__drawer ${open ? 'is-open' : ''}`}>
        <nav aria-label="Navigasi mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl}
            className="ac-navbar__drawer-cta"
            target="_blank"
            rel="noreferrer"
          >
            Pesan via WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar

