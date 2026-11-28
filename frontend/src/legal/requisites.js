// Operator / contractor requisites used by the privacy policy, the public offer and the cookie banner.
// Every value marked "required" must be filled with real data before a production build:
// `vite build` stops with an error while any of them is missing (see scripts/check-requisites.mjs).

export const requisites = {
  // ФИО полностью, как в документах
  fullName: { ru: 'Ралович Егор Валерьевич', en: 'Egor Valerievich Ralovich' },
  shortName: { ru: 'Ралович Е.В.', en: 'E. V. Ralovich' },

  // required: 'ip' (индивидуальный предприниматель) or 'npd' (плательщик налога на профессиональный доход)
  status: 'npd',
  // required: УНП (9 characters; for individuals it can start with letters)
  unp: 'CE5520487',
  // required only for status 'ip' (Закон о защите прав потребителей, ст. 8):
  // { ru: 'зарегистрирован <орган> <дата> в ЕГР за № <номер>', en: '...' }
  ipRegistration: null,
  // required only for status 'ip' (ст. 8, 9 Закона о защите прав потребителей): режим работы
  workingHours: null, // { ru: '...', en: '...' }

  // required: адрес для обращений по персональным данным (место жительства или пребывания), ст. 5, 11 Закона № 99-З
  address: { ru: 'Республика Беларусь, г. Глубокое, ул. Советская, д. 240, кв. 15', en: 'apt. 15, 240 Sovetskaya St., Glubokoye, Republic of Belarus' },
  // required: email для обращений
  email: 'kiinaui@icloud.com',
  telegram: '@kiinaui',

  // required: оплата по оферте
  payment: {
    methods: { ru: 'через систему «Расчёт» (ЕРИП)', en: 'via the ERIP (Raschet) payment system' },
    prepaymentPercent: 40,
    refundDays: 7, // рабочих дней (не более 14 календарных дней по ст. 38-1 ЗПП)
  },
  // payment shape:
  // {
  //   methods: { ru: 'банковский перевод по реквизитам ...', en: '...' },
  //   prepaymentPercent: 50,          // 0 = без предоплаты, 100 = полная предоплата
  //   refundDays: 14,                 // срок возврата денег при отказе заказчика (не более 14 дней, ст. 38-1 ЗПП)
  // }

  // Сроки, которые нужно подтвердить у владельца сайта (предложены по умолчанию из закона):
  terms: {
    orderValidityDays: 10,
    acceptanceDays: 5,
    fixDays: 14,
    warrantyDays: 30,
    inquiryRetention: { ru: '1 год с даты последнего сообщения', en: '1 year from the last message' },
    contractRetention: { ru: '3 года после исполнения договора (срок исковой давности)', en: '3 years after the contract is performed (limitation period)' },
    requestRetention: { ru: '3 года после ответа на заявление', en: '3 years after the answer' },
  },
  // terms shape:
  // {
  //   orderValidityDays: 10,         // сколько дней Заказ можно акцептовать, если в нём не указан другой срок
  //   acceptanceDays: 5,             // рабочих дней на проверку результата заказчиком
  //   fixDays: 14,                   // дней на устранение замечаний (ст. 32 ЗПП: 14 дней, если не оговорено больше)
  //   inquiryRetention: { ru: '1 год с последнего сообщения', en: '1 year after the last message' },
  //   contractRetention: { ru: '3 года после исполнения договора', en: '3 years after the contract is performed' },
  //   requestRetention: { ru: '3 года после ответа на заявление', en: '3 years after the answer' },
  // }

  // Дата редакции документов (ставится при публикации)
  effectiveDate: { ru: '29 ноября 2026 г.', en: '29 November 2026' },
}

export function missingRequisites(r = requisites) {
  const missing = []
  if (!r.fullName?.ru) missing.push('fullName')
  if (r.status !== 'ip' && r.status !== 'npd') missing.push('status')
  if (!/^[0-9A-Z]{9}$/.test(String(r.unp || ''))) missing.push('unp')
  if (r.status === 'ip' && !r.ipRegistration?.ru) missing.push('ipRegistration')
  if (r.status === 'ip' && !r.workingHours?.ru) missing.push('workingHours')
  if (!r.address?.ru || !r.address?.en) missing.push('address')
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(r.email || ''))) missing.push('email')
  if (!r.payment?.methods?.ru || !r.payment?.methods?.en || typeof r.payment?.prepaymentPercent !== 'number' || typeof r.payment?.refundDays !== 'number') missing.push('payment')
  if (typeof r.terms?.orderValidityDays !== 'number' || typeof r.terms?.acceptanceDays !== 'number' || typeof r.terms?.fixDays !== 'number' || typeof r.terms?.warrantyDays !== 'number' || !r.terms?.inquiryRetention?.ru || !r.terms?.contractRetention?.ru || !r.terms?.requestRetention?.ru) missing.push('terms')
  if (!r.effectiveDate?.ru || !r.effectiveDate?.en) missing.push('effectiveDate')
  return missing
}
