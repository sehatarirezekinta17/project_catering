import { useState } from 'react'
import { brand, whatsappUrl } from '../../data/siteData'
import './Contact.css'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(
      `Halo Angelica Catering,\n\nSaya ingin konsultasi catering.\n\n` +
        `Nama: ${form.name}\n` +
        `Email: ${form.email}\n` +
        `No HP: ${form.phone}\n` +
        `Tanggal acara: ${form.date}\n` +
        `Estimasi tamu: ${form.guests}\n\n` +
        `Detail: ${form.message}`,
    )
    window.open(`https://wa.me/${brand.phoneRaw}?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="ac-contact section" id="kontak">
      <div className="container">
        <div className="ac-contact__inner">
          <div className="ac-contact__info">
            <span className="section-eyebrow">Kontak</span>
            <h2 className="section-title">Mari wujudkan acara istimewa Anda</h2>
            <p className="ac-contact__lead">
              Ceritakan kebutuhan acara Anda, tim kami akan menghubungi
              dalam 1×24 jam dengan rekomendasi paket terbaik.
            </p>

            <div className="ac-contact__list">
              <a href={`tel:${brand.phoneRaw}`} className="ac-contact__item">
                <div className="ac-contact__icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <span>Telepon</span>
                  <strong>{brand.phoneDisplay}</strong>
                </div>
              </a>

              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="ac-contact__item">
                <div className="ac-contact__icon ac-contact__icon--wa">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.4.8-1.4.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.1.2 2.1 3.3 5.1 4.6 1.9.7 2.6.8 3.6.6.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
                  </svg>
                </div>
                <div>
                  <span>WhatsApp</span>
                  <strong>{brand.whatsappLabel}</strong>
                </div>
              </a>

              <div className="ac-contact__item">
                <div className="ac-contact__icon ac-contact__icon--addr">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <span>Alamat</span>
                  <strong>{brand.address}</strong>
                </div>
              </div>

              <div className="ac-contact__item">
                <div className="ac-contact__icon ac-contact__icon--time">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <span>Jam Operasional</span>
                  <strong>Senin – Sabtu, 08.00 – 20.00 WIB</strong>
                </div>
              </div>
            </div>
          </div>

          <form className="ac-contact__form" onSubmit={handleSubmit}>
            <h3>Konsultasi Gratis</h3>
            <p>Isi form di bawah ini, kami akan menghubungi Anda segera.</p>

            <div className="ac-contact__row">
              <div className="ac-contact__field">
                <label htmlFor="name">Nama</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Nama lengkap"
                  required
                />
              </div>
              <div className="ac-contact__field">
                <label htmlFor="phone">No. WhatsApp</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="08xxx"
                  required
                />
              </div>
            </div>

            <div className="ac-contact__field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="nama@email.com"
              />
            </div>

            <div className="ac-contact__row">
              <div className="ac-contact__field">
                <label htmlFor="date">Tanggal Acara</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>
              <div className="ac-contact__field">
                <label htmlFor="guests">Estimasi Tamu</label>
                <select
                  id="guests"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                >
                  <option value="">Pilih jumlah</option>
                  <option value="< 50">&lt; 50 orang</option>
                  <option value="50-100">50 – 100 orang</option>
                  <option value="100-300">100 – 300 orang</option>
                  <option value="300-500">300 – 500 orang</option>
                  <option value="> 500">&gt; 500 orang</option>
                </select>
              </div>
            </div>

            <div className="ac-contact__field">
              <label htmlFor="message">Detail Acara</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                placeholder="Ceritakan jenis acara, lokasi, menu yang diinginkan, dll."
              ></textarea>
            </div>

            <button type="submit" className="ac-btn ac-btn--primary ac-contact__submit">
              {sent ? '✓ Membuka WhatsApp...' : 'Kirim via WhatsApp'}
              {!sent && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

