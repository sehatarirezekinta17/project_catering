import { signatureMenus, processSteps, whatsappUrl } from '../../data/siteData'
import './Menu.css'

function Menu() {
  return (
    <section className="ac-menu section" id="menu">
      <div className="container">
        <div className="ac-menu__head">
          <div>
            <span className="section-eyebrow">Menu Favorit</span>
            <h2 className="section-title">Hidangan yang membawa tamu lebih dekat</h2>
          </div>
          <p className="section-subtitle">
            Paduan sempurna antara resep tradisional Batak dan hidangan
            nasional pilihan yang selalu dinanti tamu.
          </p>
        </div>

        <div className="ac-menu__grid">
          {signatureMenus.map((menu, i) => (
            <article
              key={menu.name}
              className="ac-menu-card"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="ac-menu-card__num">0{i + 1}</div>
              <span className={`ac-menu-card__cat ac-menu-card__cat--${menu.category.toLowerCase()}`}>
                {menu.category}
              </span>
              <h3>{menu.name}</h3>
              <p>{menu.description}</p>
              <div className="ac-menu-card__line"></div>
            </article>
          ))}
        </div>

        <div className="ac-menu__process">
          <div className="ac-menu__process-head">
            <span className="section-eyebrow">Cara kerja</span>
            <h3>Dari briefing sampai sajian tiba</h3>
          </div>
          <div className="ac-menu__process-grid">
            {processSteps.map((step) => (
              <div key={step.step} className="ac-menu__process-step">
                <span className="ac-menu__process-num">{step.step}</span>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
          <a
            href={whatsappUrl}
            className="ac-btn ac-btn--primary ac-menu__cta"
            target="_blank"
            rel="noreferrer"
          >
            Mulai Konsultasi
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Menu

