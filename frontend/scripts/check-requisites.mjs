// Vite plugin: refuses to produce a production build while legal requisites are incomplete,
// so the privacy policy and public offer can never be published with missing data.
import { missingRequisites } from '../src/legal/requisites.js'

export default function checkRequisites() {
  return {
    name: 'check-legal-requisites',
    apply: 'build',
    buildStart() {
      const missing = missingRequisites()
      if (missing.length && process.env.LEGAL_PREVIEW !== '1') {
        this.error(`Legal requisites are incomplete (src/legal/requisites.js): ${missing.join(', ')}. Fill them in before building for production.`)
      }
    },
  }
}
