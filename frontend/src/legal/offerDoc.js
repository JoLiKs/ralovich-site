import { requisites as R } from './requisites.js'
import { val, operatorPhrase, requisiteLines } from './docHelpers.js'

// Публичная оферта на оказание услуг.
// ГК РБ: ст. 404 (форма договора), 405 (оферта), 407 (публичная оферта), 408 (акцепт), гл. 39 (ст. 733–737, возмездное оказание услуг).
// Закон РБ от 9 января 2002 г. № 90-З «О защите прав потребителей»: ст. 7, 8 (информация), 19, 29–33, 38, 38-1.

function n(x, key) { return typeof x === 'number' ? String(x) : `⟦${key}⟧` }

function paymentRu(P) {
  const pct = P?.prepaymentPercent
  if (typeof pct !== 'number') return 'Порядок оплаты: ⟦payment.prepaymentPercent⟧.'
  if (pct === 0) return 'Предоплата не требуется. Заказчик оплачивает услуги в течение 5 рабочих дней после приёмки результата (этапа).'
  if (pct === 100) return 'Заказчик вносит предоплату в размере 100 % стоимости Заказа (этапа) до начала оказания услуг.'
  return `Заказчик вносит предоплату в размере ${pct} % стоимости Заказа (этапа) до начала оказания услуг, оставшуюся часть – в течение 5 рабочих дней после приёмки результата (этапа).`
}
function paymentEn(P) {
  const pct = P?.prepaymentPercent
  if (typeof pct !== 'number') return 'Payment terms: ⟦payment.prepaymentPercent⟧.'
  if (pct === 0) return 'No prepayment is required. The Client pays for the services within 5 working days after accepting the result (stage).'
  if (pct === 100) return 'The Client prepays 100% of the Order (stage) price before the services start.'
  return `The Client prepays ${pct}% of the Order (stage) price before the services start and pays the rest within 5 working days after accepting the result (stage).`
}
function acceptRu(P, T) {
  const days = n(T?.orderValidityDays, 'terms.orderValidityDays')
  if (P?.prepaymentPercent === 0) return `3.4. Акцептом оферты является сообщение Заказчика о принятии Заказа без оговорок, направленное в той же переписке, в которой согласован Заказ, в течение ${days} календарных дней с даты отправки Заказа, если в Заказе не указан другой срок (пункт 1 статьи 408 ГК). С этого момента договор считается заключённым в письменной форме (пункт 2 статьи 404 ГК).`
  return `3.4. Акцептом оферты является оплата Заказчиком суммы, указанной в Заказе (предоплаты), в течение ${days} календарных дней с даты отправки Заказа, если в Заказе не указан другой срок (пункт 3 статьи 408 ГК). С момента оплаты договор считается заключённым в письменной форме (пункт 3 статьи 404 ГК).`
}
function acceptEn(P, T) {
  const days = n(T?.orderValidityDays, 'terms.orderValidityDays')
  if (P?.prepaymentPercent === 0) return `3.4. The offer is accepted by the Client's message accepting the Order without reservations, sent in the same correspondence where the Order was agreed, within ${days} calendar days of the Order being sent unless the Order states another period (clause 1 of Article 408 of the Civil Code). From that moment the contract is deemed concluded in writing (clause 2 of Article 404 of the Civil Code).`
  return `3.4. The offer is accepted by the Client paying the amount stated in the Order (prepayment) within ${days} calendar days of the Order being sent unless the Order states another period (clause 3 of Article 408 of the Civil Code). From the moment of payment the contract is deemed concluded in writing (clause 3 of Article 404 of the Civil Code).`
}

export function offerDoc(lang) {
  const P = R.payment || {}
  const T = R.terms || {}
  const v = (x, k) => val(x, lang, k)
  if (lang === 'ru') {
    return {
      title: 'Публичная оферта на оказание услуг',
      sections: [
        { id: 'general', title: '1. Общие положения', blocks: [
          { p: `1.1. ${operatorPhrase('ru').replace(/^./, (c) => c.toUpperCase())}, УНП ${v(R.unp, 'unp')} (далее – Исполнитель), предлагает любому лицу (далее – Заказчик) заключить договор возмездного оказания услуг на условиях настоящей оферты.` },
          { p: '1.2. Настоящий документ является публичной офертой в соответствии со статьями 405 и 407 Гражданского кодекса Республики Беларусь (далее – ГК). Договор заключается путём акцепта оферты в порядке, указанном в разделе 3, и регулируется главой 39 ГК, а если Заказчик – потребитель, то также Законом Республики Беларусь от 9 января 2002 г. № 90-З «О защите прав потребителей» (далее – Закон о защите прав потребителей).' },
          { p: '1.3. Условия оферты, ограничивающие права потребителя по сравнению с законодательством о защите прав потребителей, к Заказчику-потребителю не применяются (статья 19 Закона о защите прав потребителей).' },
          { p: '1.4. Оферта опубликована на сайте ralovich.by (ralovich.com). Обязательной является редакция на русском языке.' },
        ] },
        { id: 'terms', title: '2. Термины', blocks: [
          { list: [
            'Услуги – услуги по разработке программного обеспечения, перечисленные в разделе «Мои услуги» сайта: разработка SaaS-проектов, backend и API, скриптов автоматизации, мобильных приложений на Flutter, а также консультации;',
            'Заказ – согласованные Исполнителем и Заказчиком в переписке (Telegram, email) состав услуг, требования к результату, стоимость, сроки, этапы и порядок оплаты; Заказ является неотъемлемой частью договора;',
            'Результат – программный код, приложение, настроенный сервис, документация или консультация, предусмотренные Заказом;',
            'Потребитель – Заказчик, который является физическим лицом и заказывает услуги для личных, семейных, домашних и иных нужд, не связанных с предпринимательской деятельностью.',
          ] },
        ] },
        { id: 'order', title: '3. Оформление Заказа и заключение договора', blocks: [
          { p: '3.1. Заказчик направляет заявку через форму на сайте, в Telegram или по email.' },
          { p: '3.2. Исполнитель уточняет задачу и направляет Заказчику Заказ: что будет сделано, требования к Результату, стоимость, сроки, этапы, порядок оплаты и способ передачи Результата. До заключения договора Исполнитель сообщает Заказчику сведения об услуге, предусмотренные статьёй 7 Закона о защите прав потребителей.' },
          { p: '3.3. Цены в разделе «Мои услуги» сайта указаны как минимальные («от») и не являются окончательными. Итоговая стоимость определяется в Заказе.' },
          { p: acceptRu(P, T) },
          { p: '3.5. Изменения Заказа (состава работ, стоимости, сроков) действуют после их согласования обеими сторонами в той же переписке.' },
        ] },
        { id: 'price', title: '4. Стоимость и оплата', blocks: [
          { p: '4.1. Стоимость услуг указывается в Заказе в белорусских рублях.' },
          { p: `4.2. ${paymentRu(P)}` },
          { p: `4.3. Оплата производится ${v(P.methods, 'payment.methods')}.` },
          { p: '4.4. Обязательство по оплате считается исполненным с момента зачисления денег на счёт Исполнителя (получения денег Исполнителем).' },
          { p: '4.5. Исполнитель не оказывает за плату дополнительные услуги без согласия Заказчика (пункт 3 статьи 19 Закона о защите прав потребителей).' },
        ] },
        { id: 'deadlines', title: '5. Сроки оказания услуг', blocks: [
          { p: '5.1. Сроки начала и окончания оказания услуг и отдельных этапов указываются в Заказе. Если для начала работы нужна предоплата или материалы (доступы, тексты, макеты) от Заказчика, срок исчисляется со дня их получения.' },
          { p: '5.2. Если становится ясно, что срок не будет соблюдён, Исполнитель сразу сообщает об этом Заказчику и указывает причину.' },
          { p: '5.3. При нарушении сроков Исполнителем Заказчик-потребитель вправе по своему выбору назначить новый срок, поручить оказание услуг третьим лицам и потребовать возмещения расходов, потребовать уменьшения цены или расторгнуть договор, а также потребовать возмещения убытков (статья 30 Закона о защите прав потребителей).' },
        ] },
        { id: 'acceptance', title: '6. Сдача и приёмка', blocks: [
          { p: '6.1. Исполнитель передаёт Результат способом, указанным в Заказе (доступ к репозиторию, архив, развёртывание на сервере Заказчика и т.п.), и сообщает об этом Заказчику.' },
          { p: `6.2. Заказчик в течение ${n(T.acceptanceDays, 'terms.acceptanceDays')} рабочих дней проверяет Результат и сообщает о его приёмке или направляет перечень замечаний – отступлений от Заказа.` },
          { p: `6.3. Замечания, относящиеся к согласованному Заказу, Исполнитель устраняет бесплатно в течение ${n(T.fixDays, 'terms.fixDays')} дней, если стороны не согласовали более длительный срок. Новые требования, не входящие в Заказ, оформляются как изменение Заказа.` },
          { p: '6.4. Если в срок, указанный в пункте 6.2, Заказчик не сообщил о приёмке и не направил замечания, услуги считаются принятыми. Для Заказчика-потребителя это не ограничивает его права при обнаружении недостатков (статья 31 Закона о защите прав потребителей).' },
          { p: `6.5. Недостатки Результата, обнаруженные в течение ${n(T.warrantyDays, 'terms.warrantyDays')} дней после приёмки, Исполнитель устраняет бесплатно в течение ${n(T.fixDays, 'terms.fixDays')} дней. Если недостаток устранить невозможно, Исполнитель по выбору Заказчика уменьшает цену или возвращает уплаченные за услугу деньги. Права Заказчика-потребителя по статьям 31–33 Закона о защите прав потребителей этим не ограничиваются.` },
          { p: '6.6. По запросу Заказчика Исполнитель составляет акт оказанных услуг.' },
        ] },
        { id: 'rights', title: '7. Права и обязанности сторон', blocks: [
          { p: '7.1. Исполнитель обязан оказать услуги лично, качественно и в сроки, указанные в Заказе, сообщать Заказчику о ходе работ и обстоятельствах, которые могут повлиять на результат, и не разглашать конфиденциальную информацию Заказчика.' },
          { p: '7.2. Заказчик обязан своевременно предоставлять информацию, материалы и доступы, нужные для оказания услуг, принять и оплатить услуги в соответствии с договором.' },
          { p: '7.3. Если Результат включает программный код, исключительные права на код, созданный по Заказу, переходят к Заказчику с момента полной оплаты, если в Заказе не указано иное. На сторонние компоненты (библиотеки с открытой лицензией и т.п.) права Заказчика определяются их лицензиями.' },
        ] },
        { id: 'liability', title: '8. Ответственность', blocks: [
          { p: '8.1. Стороны несут ответственность за неисполнение или ненадлежащее исполнение договора в соответствии с законодательством Республики Беларусь.' },
          { p: '8.2. Права Заказчика-потребителя при недостатках услуг и нарушении сроков, включая право на неустойку, определяются статьями 30–33 Закона о защите прав потребителей.' },
          { p: '8.3. Если Заказчик – индивидуальный предприниматель или организация, ответственность Исполнителя ограничивается реальным ущербом в пределах стоимости соответствующего Заказа.' },
          { p: '8.4. Стороны освобождаются от ответственности, если докажут, что надлежащее исполнение договора невозможно вследствие непреодолимой силы (статья 372 ГК).' },
        ] },
        { id: 'refund', title: '9. Отказ от договора и возврат денег', blocks: [
          { p: '9.1. Заказчик вправе в любое время отказаться от договора (статья 736 ГК, статья 38-1 Закона о защите прав потребителей). Если Заказчик отказался до начала оказания услуг, предоплата возвращается полностью.' },
          { p: '9.2. Если Заказчик отказался после начала оказания услуг, ему возвращается уплаченная сумма за вычетом стоимости уже оказанных услуг (фактически понесённых Исполнителем расходов), а выполненная часть Результата передаётся Заказчику.' },
          { p: '9.3. Если Исполнитель нарушил сроки или не может оказать услуги по своей вине, Заказчик вправе расторгнуть договор, и ему возвращается вся уплаченная сумма (статьи 30, 33 Закона о защите прав потребителей).' },
          { p: `9.4. Для возврата Заказчик направляет заявление на email ${v(R.email, 'email')} и указывает реквизиты банковского счёта. Деньги возвращаются банковским переводом по этим реквизитам (платёж через ЕРИП не может быть отозван через ЕРИП) в течение ${n(P.refundDays, 'payment.refundDays')} рабочих дней со дня получения заявления, а в случае, указанном в пункте 9.3, – в течение 7 дней (статья 33 Закона о защите прав потребителей). Чек, сформированный при оплате, Исполнитель корректирует в порядке, установленном для плательщиков налога на профессиональный доход.` },
          { p: '9.5. Исполнитель вправе отказаться от договора только при условии полного возмещения Заказчику убытков (пункт 2 статьи 736 ГК).' },
        ] },
        { id: 'data', title: '10. Персональные данные', blocks: [
          { p: '10.1. Персональные данные Заказчика обрабатываются для заключения и исполнения договора в соответствии с Политикой обработки персональных данных, размещённой на сайте (ralovich.by/privacy/).' },
        ] },
        { id: 'disputes', title: '11. Разрешение споров', blocks: [
          { p: '11.1. Договор регулируется законодательством Республики Беларусь.' },
          { p: '11.2. Стороны решают споры путём переговоров. Претензия рассматривается в течение 14 дней со дня получения, требования потребителя – в сроки, установленные Законом о защите прав потребителей. Для Заказчика-потребителя претензионный порядок не обязателен: он вправе сразу обратиться в суд.' },
          { p: '11.3. Если спор не урегулирован, он рассматривается судом в соответствии с законодательством Республики Беларусь.' },
        ] },
        { id: 'final', title: '12. Срок действия и изменение оферты', blocks: [
          { p: '12.1. Оферта действует с даты, указанной в начале страницы, до её отзыва. Исполнитель может изменить оферту, опубликовав новую редакцию на сайте; изменения не распространяются на договоры, заключённые до их публикации.' },
          { p: '12.2. Реквизиты Исполнителя:' },
          { list: requisiteLines('ru', 'contractor') },
        ] },
      ],
    }
  }
  return {
    title: 'Public Offer for Services',
    sections: [
      { id: 'general', title: '1. General provisions', blocks: [
        { p: `1.1. ${operatorPhrase('en').replace(/^./, (c) => c.toUpperCase())}, taxpayer ID (UNP) ${v(R.unp, 'unp')} (the "Contractor"), offers any person (the "Client") to conclude a services contract on the terms of this offer.` },
        { p: '1.2. This document is a public offer under Articles 405 and 407 of the Civil Code of the Republic of Belarus (the "Civil Code"). The contract is concluded by accepting the offer as described in section 3 and is governed by Chapter 39 of the Civil Code and, where the Client is a consumer, also by Law of the Republic of Belarus No. 90-Z of 9 January 2002 "On Consumer Protection" (the "Consumer Protection Law").' },
        { p: '1.3. Terms of this offer that restrict consumer rights compared with consumer protection legislation do not apply to a consumer Client (Article 19 of the Consumer Protection Law).' },
        { p: '1.4. The offer is published on ralovich.by (ralovich.com). The Russian version is binding.' },
      ] },
      { id: 'terms', title: '2. Definitions', blocks: [
        { list: [
          'Services – software development services listed in the "Services" section of the site: SaaS projects, backend and APIs, automation scripts, Flutter mobile apps, and consultations;',
          'Order – the scope of services, result requirements, price, deadlines, stages and payment terms agreed by the Contractor and the Client in correspondence (Telegram, email); the Order is an integral part of the contract;',
          'Result – the code, app, configured service, documentation or consultation provided for by the Order;',
          'Consumer – a Client who is an individual ordering services for personal, family, household or other needs not related to business.',
        ] },
      ] },
      { id: 'order', title: '3. Placing an Order and concluding the contract', blocks: [
        { p: '3.1. The Client sends a request via the site form, Telegram or email.' },
        { p: '3.2. The Contractor clarifies the task and sends the Client an Order: what will be done, result requirements, price, deadlines, stages, payment terms and how the Result will be delivered. Before the contract is concluded, the Contractor provides the information about the service required by Article 7 of the Consumer Protection Law.' },
        { p: '3.3. Prices in the "Services" section of the site are minimum ("from") prices and are not final. The final price is set in the Order.' },
        { p: acceptEn(P, T) },
        { p: '3.5. Changes to the Order (scope, price, deadlines) take effect once both parties agree them in the same correspondence.' },
      ] },
      { id: 'price', title: '4. Price and payment', blocks: [
        { p: '4.1. The price is stated in the Order in Belarusian roubles.' },
        { p: `4.2. ${paymentEn(P)}` },
        { p: `4.3. Payment is made ${v(P.methods, 'payment.methods')}.` },
        { p: '4.4. Payment is deemed made when the money reaches the Contractor\'s account (or is received by the Contractor).' },
        { p: '4.5. The Contractor does not provide additional paid services without the Client\'s consent (clause 3 of Article 19 of the Consumer Protection Law).' },
      ] },
      { id: 'deadlines', title: '5. Deadlines', blocks: [
        { p: '5.1. Start and end dates of the services and of individual stages are set in the Order. If work requires a prepayment or materials from the Client (access, texts, designs), the period runs from the day they are received.' },
        { p: '5.2. If it becomes clear that a deadline will be missed, the Contractor informs the Client immediately and gives the reason.' },
        { p: '5.3. If the Contractor misses a deadline, a consumer Client may, at their choice, set a new deadline, have the services provided by third parties and claim the costs, demand a price reduction or terminate the contract, and claim damages (Article 30 of the Consumer Protection Law).' },
      ] },
      { id: 'acceptance', title: '6. Delivery and acceptance', blocks: [
        { p: '6.1. The Contractor delivers the Result as stated in the Order (repository access, archive, deployment to the Client\'s server, etc.) and notifies the Client.' },
        { p: `6.2. Within ${n(T.acceptanceDays, 'terms.acceptanceDays')} working days the Client checks the Result and either confirms acceptance or sends a list of remarks – deviations from the Order.` },
        { p: `6.3. The Contractor fixes remarks related to the agreed Order free of charge within ${n(T.fixDays, 'terms.fixDays')} days unless the parties agree a longer period. New requirements outside the Order are handled as a change to the Order.` },
        { p: '6.4. If within the period in clause 6.2 the Client neither confirms acceptance nor sends remarks, the services are deemed accepted. For a consumer Client this does not limit their rights if defects are found (Article 31 of the Consumer Protection Law).' },
        { p: `6.5. Defects in the Result found within ${n(T.warrantyDays, 'terms.warrantyDays')} days after acceptance are fixed by the Contractor free of charge within ${n(T.fixDays, 'terms.fixDays')} days. If a defect cannot be fixed, the Contractor, at the Client's choice, reduces the price or refunds the money paid for the service. This does not limit a consumer Client's rights under Articles 31–33 of the Consumer Protection Law.` },
        { p: '6.6. At the Client\'s request the Contractor draws up a certificate of services rendered.' },
      ] },
      { id: 'rights', title: '7. Rights and obligations', blocks: [
        { p: '7.1. The Contractor provides the services personally, with due quality and within the deadlines in the Order, keeps the Client informed of progress and of circumstances that may affect the result, and keeps the Client\'s confidential information secret.' },
        { p: '7.2. The Client provides the information, materials and access needed for the services in good time, and accepts and pays for the services under the contract.' },
        { p: '7.3. Where the Result includes code, the exclusive rights to code created under the Order pass to the Client upon full payment unless the Order says otherwise. The Client\'s rights to third-party components (open-source libraries, etc.) are governed by their licences.' },
      ] },
      { id: 'liability', title: '8. Liability', blocks: [
        { p: '8.1. The parties are liable for non-performance or improper performance of the contract under the law of the Republic of Belarus.' },
        { p: '8.2. A consumer Client\'s rights in case of defective services and missed deadlines, including the right to a penalty, are governed by Articles 30–33 of the Consumer Protection Law.' },
        { p: '8.3. If the Client is an individual entrepreneur or an organisation, the Contractor\'s liability is limited to actual damage within the price of the relevant Order.' },
        { p: '8.4. The parties are released from liability if they prove that proper performance is impossible due to force majeure (Article 372 of the Civil Code).' },
      ] },
      { id: 'refund', title: '9. Withdrawal and refunds', blocks: [
        { p: '9.1. The Client may withdraw from the contract at any time (Article 736 of the Civil Code, Article 38-1 of the Consumer Protection Law). If the Client withdraws before the services start, the prepayment is refunded in full.' },
        { p: '9.2. If the Client withdraws after the services have started, the amount paid is refunded minus the price of the services already provided (the costs actually incurred by the Contractor), and the completed part of the Result is handed over to the Client.' },
        { p: '9.3. If the Contractor misses a deadline or cannot provide the services through its own fault, the Client may terminate the contract and the full amount paid is refunded (Articles 30 and 33 of the Consumer Protection Law).' },
        { p: `9.4. To get a refund, the Client emails a request to ${v(R.email, 'email')} with their bank account details. The money is refunded by bank transfer to that account (an ERIP payment cannot be reversed through ERIP) within ${n(P.refundDays, 'payment.refundDays')} working days of receiving the request, and in the case described in clause 9.3 – within 7 days (Article 33 of the Consumer Protection Law). The Contractor corrects the receipt issued for the payment in the manner established for professional income tax payers.` },
        { p: '9.5. The Contractor may withdraw from the contract only by fully compensating the Client\'s losses (clause 2 of Article 736 of the Civil Code).' },
      ] },
      { id: 'data', title: '10. Personal data', blocks: [
        { p: '10.1. The Client\'s personal data is processed to conclude and perform the contract in accordance with the Personal Data Processing Policy published on the site (ralovich.by/privacy/).' },
      ] },
      { id: 'disputes', title: '11. Disputes', blocks: [
        { p: '11.1. The contract is governed by the law of the Republic of Belarus.' },
        { p: '11.2. The parties settle disputes by negotiation. A claim is reviewed within 14 days of receipt, consumer demands – within the periods set by the Consumer Protection Law. A consumer Client is not required to follow a claim procedure and may go to court directly.' },
        { p: '11.3. Unresolved disputes are heard by a court in accordance with the law of the Republic of Belarus.' },
      ] },
      { id: 'final', title: '12. Validity and changes', blocks: [
        { p: '12.1. The offer is valid from the date shown at the top of the page until withdrawn. The Contractor may change it by publishing a new version on the site; changes do not apply to contracts concluded before they were published.' },
        { p: '12.2. Contractor details:' },
        { list: requisiteLines('en', 'contractor') },
      ] },
    ],
  }
}
