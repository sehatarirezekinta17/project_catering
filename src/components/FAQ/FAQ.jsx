import { useState } from 'react'
import { faqs, whatsappUrl } from '../../data/siteData'
import './FAQ.css'

function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="ac-faq section" id="faq">
      <div className="container">
        <div className="ac-faq__inner">
          <div className="ac-faq__left">
            <span className="section-eyebrow">FAQ</span>
            <h2 className="section-title">Pertanyaan yang sering muncul</h2>
            <p className="ac-faq__lead">
              Belum menemukan jawabannya? Tim kami siap membantu Anda
              24/7 via WhatsApp untuk konsultasi cepat.
            </p>
            <a
              href={whatsappUrl}
              className="ac-btn ac-btn--primary"
              target="_blank"
              rel="noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.4.8-1.4.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.1.2 2.1 3.3 5.1 4.6 1.9.7 2.6.8 3.6.6.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
                <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.3c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.2.8.9-3.1-.2-.3C3.6 15 3 13.6 3 12c0-5 4-9 9-9s9 4 9 9-4 9.3-9 9.3z" />
              </svg>
              Tanya via WhatsApp
            </a>
          </div>

          <div className="ac-faq__list">
            {faqs.map((faq, i) => (
              <div
                key={faq.question}
                className={`ac-faq__item ${open === i ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="ac-faq__q"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                >
                  <span>{faq.question}</span>
                  <span className="ac-faq__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <div className="ac-faq__a">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ

