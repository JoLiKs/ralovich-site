import { useEffect, useState } from 'react'
import { content } from '../data/content.js'
import { requisites } from './requisites.js'
import { privacyDoc } from './privacyDoc.js'
import { offerDoc } from './offerDoc.js'
import { legalUi } from './texts.js'
import { val } from './docHelpers.js'
import CookieBanner from './CookieBanner.jsx'
import LegalLinks from './LegalLinks.jsx'

const DOCS = { privacy: privacyDoc, offer: offerDoc }

function Block({ b }) {
  if (b.p) return <p>{b.p}</p>
  if (b.list) return <ul>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>
  if (b.facts) {
    return (
      <div className="legal-card">
        <h3>{b.h}</h3>
        <dl>{b.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    )
  }
  return null
}

export default function LegalPage({ doc }) {
  const [lang, setLang] = useState(() => localStorage.getItem('preferred-language') || 'ru')
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const t = content[lang]
  const ui = legalUi[lang].page
  const d = DOCS[doc](lang)

  useEffect(() => {
    localStorage.setItem('preferred-language', lang)
    document.documentElement.lang = lang
    document.title = `${d.title} – Egor Ralovich`
  }, [lang, d.title])

  useEffect(() => {
    // The page is rendered by React after load, so the browser cannot jump to #section by itself.
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const go = () => document.getElementById(id)?.scrollIntoView()
    go()
    document.fonts?.ready.then(() => requestAnimationFrame(go))
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('theme-anim')
    root.dataset.theme = theme
    localStorage.setItem('site-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f7f7fb' : '#0a0a0a')
    const id = setTimeout(() => root.classList.remove('theme-anim'), 450)
    return () => clearTimeout(id)
  }, [theme])

  return (
    <div className="App legal-app">
      <header className="header scrolled">
        <nav className="nav">
          <div className="nav-container">
            <a className="nav-logo legal-home" href="/"><span className="logo-text">Egor Ralovich</span></a>
            <div className="nav-controls">
              <button type="button" className="theme-toggle" onClick={() => setTheme((x) => (x === 'light' ? 'dark' : 'light'))} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} title={theme === 'light' ? 'Dark' : 'Light'}>
                <svg className="ti-sun" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><g strokeLinecap="round"><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></g></svg>
                <svg className="ti-moon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" /></svg>
              </button>
              <div className="language-switcher">
                <button type="button" className={`lang-btn ${lang === 'ru' ? 'active' : ''}`} onClick={() => setLang('ru')}>RU</button>
                <button type="button" className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <main className="legal-main">
        <div className="container legal-container">
          <a className="legal-back" href="/">{ui.back}</a>
          <h1 className="legal-title">{d.title}</h1>
          <p className="legal-meta">{ui.updated} {val(requisites.effectiveDate, lang, 'effectiveDate')}</p>
          {ui.binding && <p className="legal-note">{ui.binding}</p>}
          <nav className="legal-toc" aria-label={ui.toc}>
            <strong>{ui.toc}</strong>
            <ol>{d.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title.replace(/^\d+\.\s*/, '')}</a></li>)}</ol>
          </nav>
          {d.sections.map((s) => (
            <section key={s.id} id={s.id} className="legal-section">
              <h2>{s.title}</h2>
              {s.blocks.map((b, i) => <Block key={i} b={b} />)}
            </section>
          ))}
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo"><a href="/" className="logo-accent">Egor Ralovich</a></div>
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
