import { requisites as R } from './requisites.js'

// In dev/preview builds a missing value is rendered as a visible marker so the page can be reviewed.
// Production builds never get here with gaps: scripts/check-requisites.mjs fails `vite build` first.
export function val(x, lang, key) {
  if (x === null || x === undefined || x === '') return `⟦${key}⟧`
  if (typeof x === 'object' && !Array.isArray(x)) return x[lang] ?? `⟦${key}.${lang}⟧`
  return String(x)
}

export function operatorPhrase(lang) {
  const name = val(R.fullName, lang, 'fullName')
  if (R.status === 'ip') return lang === 'ru' ? `индивидуальный предприниматель ${name}` : `individual entrepreneur ${name}`
  if (R.status === 'npd') return lang === 'ru' ? `${name}, физическое лицо, плательщик налога на профессиональный доход` : `${name}, an individual paying the professional income tax`
  return `${name} (⟦status⟧)`
}

export function requisiteLines(lang, role = 'operator') {
  const ru = lang === 'ru'
  const lines = [
    `${role === 'contractor' ? (ru ? 'Исполнитель' : 'Contractor') : (ru ? 'Оператор' : 'Operator')}: ${operatorPhrase(lang)}`,
    `${ru ? 'УНП' : 'Taxpayer ID (UNP)'}: ${val(R.unp, lang, 'unp')}`,
  ]
  if (R.status === 'ip' || R.status === null) lines.push(`${ru ? 'Государственная регистрация' : 'State registration'}: ${val(R.ipRegistration, lang, 'ipRegistration')}`)
  lines.push(`${ru ? (R.status === 'ip' ? 'Место жительства, адрес для обращений' : 'Адрес для обращений') : 'Postal address for requests'}: ${val(R.address, lang, 'address')}`)
  if (R.status === 'ip' || R.status === null) lines.push(`${ru ? 'Режим работы' : 'Working hours'}: ${val(R.workingHours, lang, 'workingHours')}`)
  lines.push(`Email: ${val(R.email, lang, 'email')}`)
  lines.push(`Telegram: ${R.telegram}`)
  lines.push(`${ru ? 'Сайт' : 'Website'}: ralovich.by, ralovich.com`)
  return lines
}
