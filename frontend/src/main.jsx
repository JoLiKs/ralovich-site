import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import App from './App.jsx'
import LegalPage from './legal/LegalPage.jsx'
import { applyStoredConsent } from './legal/consent.js'
import './App.css'
import './legal/legal.css'

// Google Analytics starts only if the visitor has already accepted analytics cookies.
applyStoredConsent()

const path = window.location.pathname.replace(/\/+$/, '')
const page = path === '/privacy' ? <LegalPage doc="privacy" /> : path === '/offer' ? <LegalPage doc="offer" /> : <App />

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {page}
  </React.StrictMode>,
)
