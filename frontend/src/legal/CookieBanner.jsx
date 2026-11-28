import { useEffect, useState } from 'react'
import { readConsent, saveConsent, OPEN_EVENT } from './consent.js'
import { legalUi } from './texts.js'

export default function CookieBanner({ lang }) {
  const [consent, setConsent] = useState(() => readConsent())
  const [open, setOpen] = useState(() => readConsent() === null)
  const t = legalUi[lang].banner

  useEffect(() => {
    const onOpen = () => { setConsent(readConsent()); setOpen(true) }
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOpen)
  }, [])

  if (!open) return null

  const choose = (analytics) => {
    setConsent(saveConsent(analytics))
    setOpen(false)
  }

  return (
    <div className="cookie-banner" role="region" aria-label={t.aria}>
      <div className="cookie-banner-inner">
        <div className="cookie-banner-text">
          <strong>{t.title}</strong>
          <p>{t.text} <a href="/privacy/#cookies">{t.more}</a>.</p>
          {consent && <p className="cookie-banner-current">{t.current(consent.analytics)}</p>}
        </div>
        <div className="cookie-banner-actions">
          <button type="button" className="cookie-btn" onClick={() => choose(true)}>{t.accept}</button>
          <button type="button" className="cookie-btn" onClick={() => choose(false)}>{t.decline}</button>
        </div>
      </div>
    </div>
  )
}
