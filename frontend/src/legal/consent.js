// Cookie consent (Закон РБ № 99-З, ст. 5, 9; Разъяснения НЦЗПД по cookie).
// Google Analytics is loaded only after the visitor clicks «Принять». Language, theme and this choice
// are kept in localStorage: they are strictly necessary and never leave the device.

import { GA_ID } from '../data/content.js'

const KEY = 'cookie-consent'
const VERSION = 1
// Consent to analytics cookies is valid for 6 months (as in the НЦЗПД sample cookie policy), then we ask again.
export const CONSENT_MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000
const GA_COOKIE_SECONDS = 182 * 24 * 60 * 60
const LINKER_DOMAINS = ['ralovich.by', 'www.ralovich.by', 'ralovich.com', 'www.ralovich.com']

export function readConsent() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!raw || raw.v !== VERSION || typeof raw.analytics !== 'boolean' || typeof raw.ts !== 'number') return null
    if (Date.now() - raw.ts > CONSENT_MAX_AGE_MS) return null
    return raw
  } catch {
    return null
  }
}

export function saveConsent(analytics) {
  const value = { v: VERSION, analytics: Boolean(analytics), ts: Date.now() }
  try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* storage unavailable: choice lives for this page view */ }
  if (analytics) enableAnalytics()
  else disableAnalytics()
  return value
}

let loaded = false

export function enableAnalytics() {
  if (!GA_ID || typeof window === 'undefined') return
  window[`ga-disable-${GA_ID}`] = false
  if (loaded) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, {
    page_path: window.location.pathname,
    cookie_expires: GA_COOKIE_SECONDS,
    linker: { domains: LINKER_DOMAINS },
  })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

export function disableAnalytics() {
  if (!GA_ID || typeof window === 'undefined') return
  window[`ga-disable-${GA_ID}`] = true
  // Remove cookies Google Analytics may have set earlier (_ga, _ga_<id>, legacy _gid/_gat).
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga($|_)|^_gid$|^_gat/.test(n))
  const host = window.location.hostname
  const parts = host.split('.')
  const domains = ['', host, `.${host}`]
  for (let i = 1; i < parts.length - 1; i += 1) domains.push(`.${parts.slice(i).join('.')}`)
  for (const name of names) {
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`
    }
  }
}

export function applyStoredConsent() {
  const c = readConsent()
  if (c?.analytics) enableAnalytics()
  return c
}

// Lets the footer «Настройки cookie» button reopen the banner from anywhere.
export const OPEN_EVENT = 'cookie-settings-open'
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}
