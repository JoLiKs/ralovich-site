import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { content } from './data/content.js'
import ProjectCarousel, { buildCards } from './components/ProjectCarousel.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import { cardMeta, cardCopy } from './data/portfolioCards.js'
import './App.css'
import CookieBanner from './legal/CookieBanner.jsx'
import LegalLinks from './legal/LegalLinks.jsx'
import { legalUi } from './legal/texts.js'

const filterKeys = ['all', 'saas', 'automation']

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('preferred-language') || 'ru')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [filter, setFilter] = useState('all')
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('theme-anim')
    root.dataset.theme = theme
    localStorage.setItem('site-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f7f7fb' : '#0a0a0a')
    const id = setTimeout(() => root.classList.remove('theme-anim'), 450)
    return () => clearTimeout(id)
  }, [theme])
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState(null)

  const t = content[lang]

  useEffect(() => {
    localStorage.setItem('preferred-language', lang)
  }, [lang])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const portfolioItems = useMemo(
    () => (filter === 'all' ? t.portfolio.items : t.portfolio.items.filter((item) => item.category === filter)),
    [filter, t.portfolio.items],
  )

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  const handleNavClick = (event, hash) => {
    event.preventDefault()
    scrollTo(hash.replace('#', ''))
  }

  const navLinks = [
    { href: '#home', label: lang === 'ru' ? 'Главная' : 'Home' },
    { href: '#services', label: t.nav.services },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
    { href: '/aimaker/', label: lang === 'ru' ? 'AI-арт' : 'AI art', page: true },
  ]

  const showNotice = (text, type) => {
    setNotice({ text, type })
    setTimeout(() => setNotice(null), 4000)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      const formData = new FormData(event.target)
      const payload = Object.fromEntries(formData.entries())
      const response = await fetch('https://ralovich.by/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      event.target.reset()
      showNotice(t.contact.success, 'success')
    } catch (error) {
      console.error(error)
      showNotice(t.contact.error, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="App">
      {notice && <div className={`notification notification-${notice.type} show`}>{notice.text}</div>}

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <nav className="nav">
          <div className="nav-container">
            <div className="nav-logo">
              <span className="logo-text">Egor Ralovich</span>
            </div>

            <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
              {menuOpen && <div className="nav-menu-overlay" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
              <ul className="nav-list">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="nav-link" onClick={link.page ? undefined : (event) => handleNavClick(event, link.href)}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nav-controls">
              <button type="button" className="theme-toggle" onClick={() => setTheme((v) => (v === 'light' ? 'dark' : 'light'))} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} title={theme === 'light' ? 'Dark' : 'Light'}>
                <svg className="ti-sun" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><g strokeLinecap="round"><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></g></svg>
                <svg className="ti-moon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" /></svg>
              </button>
              <div className="language-switcher">
                <button type="button" className={`lang-btn ${lang === 'ru' ? 'active' : ''}`} onClick={() => setLang('ru')}>RU</button>
                <button type="button" className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
              </div>

              <button type="button" className={`nav-toggle ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle navigation menu">
                <span /><span /><span />
              </button>
            </div>
          </div>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-background" />
        <div className="hero-particles" />
        <div className="hero-container">
          <motion.div className="hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="hero-header">
              <h1 className="hero-title">
                <span className="title-line">{t.hero.title1}</span>
                <span className="title-line gradient-text">{t.hero.title2}</span>
                <span className="title-line">{t.hero.title3}</span>
              </h1>
              <p className="hero-subtitle">{t.hero.subtitle}</p>
            </div>
            <div className="hero-buttons">
              <button type="button" className="btn btn-primary" onClick={() => scrollTo('contact')}>{t.hero.ctaPrimary}</button>
              <button type="button" className="btn btn-secondary" onClick={() => scrollTo('portfolio')}>{t.hero.ctaSecondary}</button>
            </div>
            <div className="hero-stats">
              {t.hero.stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="code-window">
              <div className="window-header">
                <div className="window-buttons"><span className="btn-close" /><span className="btn-minimize" /><span className="btn-maximize" /></div>
                <div className="window-title">main.py</div>
              </div>
              <div className="window-content">
                <div className="code-line"><span className="code-keyword">from</span> <span className="code-module">fastapi</span> <span className="code-keyword">import</span> <span className="code-class">FastAPI</span></div>
                <div className="code-line"><span className="code-variable">app</span> <span className="code-dot">=</span> <span className="code-class">FastAPI</span><span className="code-bracket">()</span></div>
                <div className="code-line"><span className="code-deccorator">@app.post</span><span className="code-bracket">(</span><span className="code-string">"/api/orders"</span><span className="code-bracket">)</span></div>
                <div className="code-line"><span className="code-keyword">async def</span> <span className="code-function">create_order</span><span className="code-bracket">(</span><span className="code-param">order</span><span className="code-dot">:</span> <span className="code-class">OrderIn</span><span className="code-bracket">):</span></div>
                <div className="code-line code-indent"><span className="code-variable">saved</span> <span className="code-dot">=</span> <span className="code-keyword">await</span> <span className="code-variable">repo</span><span className="code-dot">.</span><span className="code-method">add</span><span className="code-bracket">(</span><span className="code-param">order</span><span className="code-bracket">)</span></div>
                <div className="code-line code-indent"><span className="code-keyword">return</span> <span className="code-bracket">{"{"}</span><span className="code-string">"id"</span><span className="code-dot">:</span> <span className="code-variable">saved</span><span className="code-dot">.</span><span className="code-param">id</span><span className="code-bracket">{"}"}</span></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.services.title}</h2>
            <p className="section-subtitle">{t.services.subtitle}</p>
          </div>
          <div className="services-grid">
            {t.services.items.map((service) => (
              <motion.div key={service.title} className={`service-card ${service.featured ? 'featured' : ''}`} whileHover={{ y: -6 }}>
                {service.featured && <div className="service-badge">{service.badge}</div>}
                {service.icon3d ? (
                  <div className="service-icon service-icon--3d">
                    <img src={`${service.icon3d}-192.webp`} srcSet={`${service.icon3d}-128.webp 128w, ${service.icon3d}-192.webp 192w`} sizes="(max-width: 480px) 60px, (max-width: 768px) 64px, 76px" width="76" height="76" alt="" decoding="async" draggable="false" />
                  </div>
                ) : (
                  <div className="service-icon">{service.icon}</div>
                )}
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div className="service-price">{service.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="portfolio">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.portfolio.title}</h2>
            <p className="section-subtitle">{t.portfolio.subtitle}</p>
          </div>
          <div className="portfolio-filter">
            {filterKeys.map((key) => (
              <button key={key} type="button" className={`filter-btn ${filter === key ? 'active' : ''}`} onClick={() => setFilter(key)}>
                {t.portfolio.filters[key]}
              </button>
            ))}
          </div>
          <div className="pgrid">
            {portfolioItems.map((item) => (
              <ProjectCard key={item.id} item={item} meta={cardMeta[item.id]} copy={cardCopy[lang][item.id]} labels={t.portfolio.labels} />
            ))}
          </div>
        </div>
        <div className="container"><ProjectCarousel title={t.portfolio.carousel.title} cards={buildCards(t.portfolio)} /></div>
      </section>

      <section className="section" id="about">
        <div className="container about-content">
          <div className="about-text">
            <div className="section-header text-left">
              <h2 className="section-title">{t.about.title}</h2>
            </div>
            <p className="about-description">{t.about.description}</p>
            <p className="about-description">{t.about.description2}</p>
            <div className="about-skills">
              <h3>{t.about.skillsTitle}</h3>
              <div className="portfolio-technologies skills-tags">
                {t.about.skills.map((skill) => <span className="tech-tag" key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <div className="avatar">
                <motion.div
                  className="avatar-shine"
                  style={{
                    backgroundImage: "url('/avatar.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <div className="floating-elements">
                <motion.div className="floating-icon python" animate={{ y: [0, -20, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>🐍</motion.div>
                <motion.div className="floating-icon telegram" animate={{ y: [0, -15, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}>📱</motion.div>
                <motion.div className="floating-icon web" animate={{ y: [0, -18, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>🌐</motion.div>
                <motion.div className="floating-icon automation" animate={{ y: [0, -22, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}>⚡</motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="section-subtitle">{t.contact.subtitle}</p>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <a className="contact-item" href="https://t.me/kiinaui" target="_blank" rel="noreferrer">
                <div className="contact-icon">📱</div>
                <div className="contact-details"><h3>{t.contact.telegram.title}</h3><p>{t.contact.telegram.value}</p></div>
              </a>
              <a className="contact-item" href="mailto:kiinaui@icloud.com">
                <div className="contact-icon">✉️</div>
                <div className="contact-details"><h3>{t.contact.email.title}</h3><p>{t.contact.email.value}</p></div>
              </a>
            </div>
            <form className="form" onSubmit={handleSubmit}>
              <div className="form-group"><input id="name" name="name" required placeholder=" " /><label htmlFor="name">{t.contact.formLabels.name}</label></div>
              <div className="form-group"><input id="telegram" name="telegram" required placeholder=" " /><label htmlFor="telegram">{t.contact.formLabels.telegram}</label></div>
              <div className="form-group form-group-select">
                <label htmlFor="service">{t.contact.formLabels.service}</label>
                <select id="service" name="service" required defaultValue="">
                  {t.contact.formLabels.serviceOptions.map((option, index) => (
                    <option key={option} value={index === 0 ? '' : option} disabled={index === 0}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="form-group"><textarea id="message" name="message" required placeholder=" " /><label htmlFor="message">{t.contact.formLabels.message}</label></div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? '...' : t.contact.formLabels.submit}</button>
              <p className="form-legal-note">{legalUi[lang].formNote.before}<a href="/privacy/">{legalUi[lang].formNote.link}</a>{legalUi[lang].formNote.after}</p>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo"><span className="logo-accent">Egor Ralovich</span></div>
            <div className="footer-links">
              <button type="button" className="footer-link" onClick={() => scrollTo('services')}>{t.nav.services}</button>
              <button type="button" className="footer-link" onClick={() => scrollTo('portfolio')}>{t.nav.portfolio}</button>
              <button type="button" className="footer-link" onClick={() => scrollTo('contact')}>{t.nav.contact}</button>
            </div>
            <div className="footer-social"><a className="social-link" href="https://t.me/kiinaui" target="_blank" rel="noreferrer">TG</a></div>
          </div>
          <LegalLinks lang={lang} />
          <div className="footer-bottom">© {new Date().getFullYear()} {t.footer.rights}</div>
        </div>
      </footer>
      <CookieBanner lang={lang} />
    </div>
  )
}

export default App
