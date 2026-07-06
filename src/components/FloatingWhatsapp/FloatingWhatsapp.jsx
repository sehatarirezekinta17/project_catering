import { useEffect, useState } from 'react'
import { whatsappUrl } from '../../data/siteData'
import './FloatingWhatsapp.css'

function FloatingWhatsapp() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={`ac-fab-wa ${show ? 'is-visible' : ''}`}
      aria-label="Chat WhatsApp Angelica Catering"
      title="Chat WhatsApp"
    >
      <span className="ac-fab-wa__pulse" aria-hidden="true"></span>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M16.02 3.2c-7 0-12.67 5.68-12.67 12.68 0 2.24.59 4.42 1.71 6.33L3.2 28.8l6.76-1.77a12.75 12.75 0 0 0 6.06 1.54h.01c7 0 12.77-5.68 12.77-12.69 0-3.39-1.32-6.57-3.71-8.97A12.6 12.6 0 0 0 16.02 3.2Zm0 22.93h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4 .99 1.07-3.9-.26-.4a10.5 10.5 0 0 1-1.62-5.63c0-5.83 4.76-10.59 10.62-10.59 2.83 0 5.49 1.1 7.49 3.11a10.52 10.52 0 0 1 3.1 7.49c0 5.84-4.76 10.6-10.6 10.6Zm5.8-7.92c-.32-.16-1.88-.93-2.18-1.04-.29-.1-.5-.15-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.31-.16-1.31-.48-2.49-1.54-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.13-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.53.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.32-1.1 1.08-1.1 2.62s1.13 3.04 1.29 3.25c.16.21 2.21 3.37 5.35 4.72.75.32 1.34.51 1.8.65.76.24 1.45.2 2 .12.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.37.18-1.5-.08-.13-.29-.21-.61-.37Z"
          fill="currentColor"
        />
      </svg>
      <span className="ac-fab-wa__label">Chat dengan kami</span>
    </a>
  )
}

export default FloatingWhatsapp

