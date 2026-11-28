import { openCookieSettings } from './consent.js'
import { legalUi } from './texts.js'

export default function LegalLinks({ lang }) {
  const t = legalUi[lang].footer
  return (
    <div className="footer-legal">
      <a className="footer-link" href="/privacy/">{t.privacy}</a>
      <a className="footer-link" href="/offer/">{t.offer}</a>
      <button type="button" className="footer-link" onClick={openCookieSettings}>{t.cookies}</button>
    </div>
  )
}
