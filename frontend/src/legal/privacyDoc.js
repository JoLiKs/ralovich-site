import { requisites as R } from './requisites.js'
import { val, operatorPhrase, requisiteLines } from './docHelpers.js'

// Политика обработки персональных данных.
// Структура – по Разъяснениям НЦЗПД по составлению документов, определяющих политику оператора (ред. 24.04.2025):
// общие положения; порядок и условия обработки; уполномоченные лица; трансграничная передача; права и механизм их реализации.
// Раздел о cookie – по Примерной политике обработки файлов cookie НЦЗПД (24.04.2025).

export function privacyDoc(lang) {
  const T = R.terms || {}
  const v = (x, k) => val(x, lang, k)
  if (lang === 'ru') {
    return {
      title: 'Политика обработки персональных данных',
      sections: [
        { id: 'general', title: '1. Общие положения', blocks: [
          { p: `1.1. Оператор – ${operatorPhrase('ru')}, УНП ${v(R.unp, 'unp')} (далее – оператор, «я»). Адрес для обращений: ${v(R.address, 'address')}. Email: ${v(R.email, 'email')}. Telegram: ${R.telegram}.` },
          { p: '1.2. Политика действует в отношении персональных данных, которые я обрабатываю в связи с работой сайта ralovich.by и ralovich.com (далее – сайт): данных из формы заявки, переписки с заказчиками, файлов cookie и технических данных.' },
          { p: '1.3. Политика издана во исполнение статьи 17 Закона Республики Беларусь от 7 мая 2021 г. № 99-З «О защите персональных данных» (далее – Закон). Она объясняет, какие данные, зачем, на каком основании и сколько времени я обрабатываю, кому их передаю и как вы можете реализовать свои права. Термины используются в значениях, определённых Законом.' },
          { p: '1.4. Ознакомление с Политикой – ваше право, а не обязанность. Я не требую согласия с Политикой ни для отправки заявки, ни для заказа услуг.' },
          { p: '1.5. Внутренний контроль за обработкой персональных данных осуществляю лично. Связаться со мной можно по контактам из пункта 1.1.' },
        ] },
        { id: 'processing', title: '2. Какие данные я обрабатываю, зачем и как долго', blocks: [
          { p: '2.1. Источник данных – вы сами: данные, которые вы вводите в форму, пишете в переписке или которые ваш браузер передаёт при открытии сайта. Я собираю, систематизирую, храню, изменяю, использую и удаляю персональные данные с использованием средств автоматизации (компьютер, мессенджер, почта). Персональные данные не распространяются (не публикуются).' },
          { h: '2.2. Заявка через форму на сайте', facts: [
            ['Чьи данные', 'лиц, отправивших заявку'],
            ['Какие данные', 'имя, имя пользователя в Telegram, выбранная услуга, описание задачи и другие сведения, которые вы сами укажете в сообщении'],
            ['Цель', 'рассмотреть заявку, связаться с вами, обсудить задачу и условия и заключить договор оказания услуг'],
            ['Правовое основание', 'абзац пятнадцатый статьи 6 Закона – обработка в связи с заключаемым с вами договором в целях совершения предусмотренных им действий; согласие не требуется'],
            ['Срок хранения', `${v(T.inquiryRetention, 'terms.inquiryRetention')}, если договор не заключён; если договор заключён – как данные заказчика (пункт 2.3)`],
          ] },
          { p: 'Пожалуйста, не указывайте в заявке лишних сведений, особенно о здоровье, убеждениях и других специальных персональных данных: для заявки они не нужны.' },
          { h: '2.3. Заключение и исполнение договора', facts: [
            ['Чьи данные', 'заказчиков – физических лиц и индивидуальных предпринимателей, представителей организаций'],
            ['Какие данные', 'фамилия, имя, отчество (или имя, которым вы представились), контакты (Telegram, email, телефон – если вы их сообщили), содержание заказа и переписки, сведения об оплате (сумма, дата, способ), для организаций и предпринимателей – реквизиты'],
            ['Цель', 'согласование заказа, оказание услуг, сдача и приёмка результата, расчёты, рассмотрение претензий'],
            ['Правовое основание', 'абзац пятнадцатый статьи 6 Закона (договор с вами); для учёта доходов и расчётов – абзац двадцатый статьи 6 Закона (обязанности по налоговому законодательству)'],
            ['Срок хранения', `${v(T.contractRetention, 'terms.contractRetention')}; документы, необходимые для налогообложения, – в течение сроков, установленных налоговым законодательством`],
          ] },
          { h: '2.4. Заявления о реализации прав субъекта персональных данных', facts: [
            ['Чьи данные', 'лиц, подавших заявление'],
            ['Какие данные', 'сведения, указанные в заявлении по статье 14 Закона: фамилия, имя, отчество, адрес, дата рождения, идентификационный номер (в случаях, предусмотренных Законом), суть требований, подпись'],
            ['Цель', 'рассмотреть заявление и ответить на него'],
            ['Правовое основание', 'абзац двадцатый статьи 6 Закона – выполнение обязанностей оператора по статьям 10–14 Закона'],
            ['Срок хранения', v(T.requestRetention, 'terms.requestRetention')],
          ] },
          { h: '2.5. Статистика посещений (Google Analytics) – только с вашего согласия', facts: [
            ['Чьи данные', 'посетителей сайта, нажавших «Принять» в баннере о cookie'],
            ['Какие данные', 'идентификаторы в файлах cookie Google Analytics, IP-адрес, сведения об устройстве и браузере, примерное местоположение (страна, город), просмотренные страницы, источник перехода, дата и время посещения'],
            ['Цель', 'сбор и анализ статистики посещений сайта в обобщённом виде'],
            ['Правовое основание', 'ваше согласие (статья 5 Закона), которое вы даёте кнопкой «Принять»; это же согласие – основание трансграничной передачи (раздел 5)'],
            ['Срок', 'согласие действует 6 месяцев с момента его получения, после этого сайт спросит снова; файлы cookie Google Analytics хранятся не дольше 6 месяцев; статистика хранится в Google Analytics не более 14 месяцев'],
          ] },
          { h: '2.6. Технические данные запросов', facts: [
            ['Чьи данные', 'посетителей сайта'],
            ['Какие данные', 'IP-адрес, сведения о браузере, адрес запрошенной страницы, дата и время запроса'],
            ['Цель', 'доставить страницу сайта на ваше устройство и защитить сайт от атак'],
            ['Как обрабатываются', 'автоматически, хостинг-провайдером и сетью Cloudflare (раздел 4); я не использую эти данные, чтобы установить вашу личность'],
          ] },
        ] },
        { id: 'cookies', title: '3. Файлы cookie и хранилище браузера', blocks: [
          { p: '3.1. Файлы cookie – небольшие текстовые файлы, которые сайт сохраняет в браузере вашего устройства. Похожим образом работает локальное хранилище браузера (localStorage).' },
          { p: '3.2. Необходимые данные (без согласия). Сайт сохраняет в localStorage вашего браузера: выбранный язык (preferred-language), тему оформления (site-theme) и ваш выбор по cookie (cookie-consent). Эти данные остаются на вашем устройстве, мне и третьим лицам не передаются и нужны для корректной работы сайта, поэтому согласие на них не требуется. Они хранятся, пока вы не очистите данные сайта в браузере; выбор по cookie действует 6 месяцев.' },
          { p: '3.3. Аналитические cookie (только с согласия). Google Analytics (Google LLC, США) устанавливает файлы cookie _ga и _ga_<идентификатор> для статистики посещений. Срок их хранения – не более 6 месяцев.' },
          { p: '3.4. При первом посещении сайт показывает баннер с кнопками «Принять» и «Отклонить». Пока вы не нажали «Принять», Google Analytics не загружается и аналитические cookie не устанавливаются. Пользоваться сайтом можно, не делая выбора, и отказ никак не ограничивает работу сайта.' },
          { p: '3.5. Изменить решение и отозвать согласие можно в любой момент кнопкой «Настройки cookie» внизу любой страницы сайта: нажмите «Отклонить», и Google Analytics будет отключён, а его cookie удалены из браузера. Отзыв согласия не делает незаконной обработку, которая велась до отзыва.' },
          { p: '3.6. Файлами cookie также можно управлять в настройках браузера: удалить их или запретить сохранение.' },
        ] },
        { id: 'processors', title: '4. Кто ещё обрабатывает данные', blocks: [
          { p: '4.1. Уполномоченные лица и сервисы, через которые проходят данные:' },
          { list: [
            'ООО «Надежные программы» (hoster.by), Республика Беларусь, г. Минск, – хостинг сайта: хранение файлов сайта и приём данных формы;',
            'Cloudflare, Inc., США, – сеть доставки содержимого: передача страниц сайта и данных формы между вашим браузером и хостингом, защита от атак;',
            'Telegram (Telegram FZ-LLC, ОАЭ, и связанные с ней компании) – мессенджер, через который заявка из формы приходит мне и в котором идёт переписка;',
            'Apple Inc., США, – почтовый сервис iCloud, через который я получаю и отправляю письма по email;',
            'Google LLC, США, – сервис Google Analytics, только если вы нажали «Принять».',
          ] },
          { p: '4.2. Другим лицам я передаю персональные данные только в случаях, прямо предусмотренных законодательными актами (например, по запросу государственных органов).' },
        ] },
        { id: 'crossborder', title: '5. Трансграничная передача', blocks: [
          { p: '5.1. Telegram. Данные из формы (имя, имя пользователя в Telegram, услуга, текст сообщения) и переписка передаются Telegram. Центры обработки данных Telegram находятся за пределами Республики Беларусь, и определить, в каких государствах обрабатываются данные, невозможно; среди них могут быть государства, где не обеспечивается надлежащий уровень защиты прав субъектов персональных данных. Основание – абзац третий пункта 1 статьи 9 Закона: данные получены в связи с заключаемым (заключённым) с вами договором для совершения предусмотренных им действий.' },
          { p: '5.2. Cloudflare. Страницы сайта и данные формы проходят через сеть Cloudflare, Inc. (США). США не относятся к государствам с надлежащим уровнем защиты прав субъектов персональных данных. Для данных формы основание то же, что в пункте 5.1.' },
          { p: '5.3. Google Analytics. Если вы нажали «Принять», данные статистики (пункт 2.5) передаются Google LLC в США, где не обеспечивается надлежащий уровень защиты прав субъектов персональных данных. Основание – абзац второй пункта 1 статьи 9 Закона: ваше согласие после информирования о рисках.' },
          { p: `5.4. Email. Письма на ${v(R.email, 'email')} обрабатываются почтовым сервисом iCloud компании Apple Inc. (США), где не обеспечивается надлежащий уровень защиты прав субъектов персональных данных. Для писем, связанных с заявкой или договором, основание то же, что в пункте 5.1. Заявление о реализации прав можно направить почтой (раздел 6) – тогда трансграничной передачи не будет.` },
          { p: '5.5. Риски. В государствах без надлежащего уровня защиты может не быть законодательства о персональных данных или независимого органа по их защите; ваши права могут быть обеспечены в меньшем объёме, чем в Республике Беларусь; данные могут стать доступны государственным органам этих государств; восстановить нарушенные права там может быть сложнее.' },
          { p: `5.6. Если вы не хотите, чтобы ваша заявка передавалась через Telegram, напишите мне на email ${v(R.email, 'email')} или почтой по адресу: ${v(R.address, 'address')}.` },
        ] },
        { id: 'rights', title: '6. Ваши права и как их реализовать', blocks: [
          { p: '6.1. Вы вправе:' },
          { list: [
            'в любое время без объяснения причин отозвать согласие на обработку персональных данных (статья 10 Закона); для cookie – кнопкой «Настройки cookie», в той же форме, в которой согласие дано;',
            'получить информацию об обработке своих персональных данных (пункт 1 статьи 11 Закона) – я отвечаю в течение 5 рабочих дней;',
            'потребовать изменить персональные данные, если они неполные, устаревшие или неточные (пункт 4 статьи 11 Закона), приложив подтверждающие документы, – в течение 15 дней;',
            'раз в календарный год бесплатно получить информацию о предоставлении своих данных третьим лицам (статья 12 Закона) – в течение 15 дней;',
            'потребовать бесплатно прекратить обработку и (или) удалить персональные данные при отсутствии оснований для обработки (статья 13 Закона) – в течение 15 дней;',
            'обжаловать мои действия (бездействие) и решения в Национальный центр защиты персональных данных Республики Беларусь (cpd.by), а его решение – в суд (статья 15 Закона).',
          ] },
          { p: `6.2. Заявление подаётся в письменной форме (почтой по адресу: ${v(R.address, 'address')}) или в виде электронного документа, подписанного электронной цифровой подписью (на email ${v(R.email, 'email')}). В заявлении укажите: фамилию, имя, отчество, адрес места жительства (места пребывания), дату рождения, идентификационный номер (а при его отсутствии – номер документа, удостоверяющего личность) – если он указывался при даче согласия или обработка ведётся без согласия, суть требований, личную подпись или электронную цифровую подпись (статья 14 Закона).` },
          { p: `6.3. Можно написать и обычное письмо на ${v(R.email, 'email')} – я отвечу. Если по такому письму нельзя убедиться, что оно от вас, я попрошу оформить заявление по пункту 6.2.` },
          { p: '6.4. Ответ направляется в той же форме, в которой подано заявление, если в самом заявлении не указано иное.' },
        ] },
        { id: 'security', title: '7. Защита данных', blocks: [
          { p: '7.1. Я принимаю меры против несанкционированного доступа к персональным данным: сайт работает по защищённому протоколу HTTPS, учётные записи, в которых хранятся данные (мессенджер, почта, хостинг), защищены паролями.' },
        ] },
        { id: 'final', title: '8. Заключительные положения', blocks: [
          { p: '8.1. Я поддерживаю Политику в актуальном состоянии. О существенных изменениях (целей, сроков хранения, порядка реализации прав, условий трансграничной передачи) сообщу на сайте заранее, до того как они начнут действовать.' },
          { p: '8.2. Реквизиты оператора:' },
          { list: requisiteLines('ru') },
        ] },
      ],
    }
  }
  return {
    title: 'Personal Data Processing Policy',
    sections: [
      { id: 'general', title: '1. General provisions', blocks: [
        { p: `1.1. The operator is ${operatorPhrase('en')}, taxpayer ID (UNP) ${v(R.unp, 'unp')} (the "operator", "I"). Address for requests: ${v(R.address, 'address')}. Email: ${v(R.email, 'email')}. Telegram: ${R.telegram}.` },
        { p: '1.2. This Policy covers personal data I process in connection with the ralovich.by and ralovich.com website (the "site"): data from the request form, correspondence with clients, cookies and technical data.' },
        { p: '1.3. The Policy is issued under Article 17 of Law of the Republic of Belarus No. 99-Z of 7 May 2021 "On Personal Data Protection" (the "Law"). It explains what data I process, why, on what legal basis and for how long, to whom I pass it and how you can exercise your rights. Terms have the meaning given in the Law.' },
        { p: '1.4. Reading this Policy is your right, not an obligation. I do not require you to accept it in order to send a request or order services.' },
        { p: '1.5. I personally oversee the processing of personal data. You can reach me using the contacts in clause 1.1.' },
      ] },
      { id: 'processing', title: '2. What data I process, why and for how long', blocks: [
        { p: '2.1. The data comes from you: what you enter in the form, write in correspondence, or what your browser sends when you open the site. I collect, organise, store, modify, use and delete personal data by automated means (computer, messenger, email). Personal data is not published.' },
        { h: '2.2. Request via the site form', facts: [
          ['Whose data', 'people who send a request'],
          ['What data', 'name, Telegram username, selected service, task description and anything else you choose to include in the message'],
          ['Purpose', 'to review the request, contact you, discuss the task and terms, and conclude a services contract'],
          ['Legal basis', 'paragraph 15 of Article 6 of the Law – processing in connection with a contract being concluded with you, to perform the actions it provides for; consent is not required'],
          ['Retention', `${v(T.inquiryRetention, 'terms.inquiryRetention')} if no contract is concluded; if a contract is concluded, as client data (clause 2.3)`],
        ] },
        { p: 'Please do not include unnecessary information in your request, especially health, beliefs or other special personal data: a request does not need it.' },
        { h: '2.3. Concluding and performing a contract', facts: [
          ['Whose data', 'clients – individuals, individual entrepreneurs, representatives of organisations'],
          ['What data', 'full name (or the name you introduced yourself with), contacts (Telegram, email, phone – if you provided them), order details and correspondence, payment details (amount, date, method), company or entrepreneur details'],
          ['Purpose', 'agreeing the order, providing services, delivery and acceptance of the result, payments, handling claims'],
          ['Legal basis', 'paragraph 15 of Article 6 of the Law (contract with you); for income accounting and payments – paragraph 20 of Article 6 of the Law (tax law obligations)'],
          ['Retention', `${v(T.contractRetention, 'terms.contractRetention')}; documents required for taxation – for the periods set by tax law`],
        ] },
        { h: '2.4. Requests to exercise data subject rights', facts: [
          ['Whose data', 'people who submit a request'],
          ['What data', 'information given in the request under Article 14 of the Law: full name, address, date of birth, identification number (where the Law requires it), the substance of the request, signature'],
          ['Purpose', 'to review and answer the request'],
          ['Legal basis', 'paragraph 20 of Article 6 of the Law – performing the operator\'s duties under Articles 10–14 of the Law'],
          ['Retention', v(T.requestRetention, 'terms.requestRetention')],
        ] },
        { h: '2.5. Visit statistics (Google Analytics) – only with your consent', facts: [
          ['Whose data', 'visitors who click "Accept" in the cookie banner'],
          ['What data', 'identifiers in Google Analytics cookies, IP address, device and browser information, approximate location (country, city), pages viewed, referral source, date and time of the visit'],
          ['Purpose', 'collecting and analysing aggregated statistics of site visits'],
          ['Legal basis', 'your consent (Article 5 of the Law) given with the "Accept" button; the same consent is the basis for the cross-border transfer (section 5)'],
          ['Period', 'consent is valid for 6 months, after which the site asks again; Google Analytics cookies are kept for no more than 6 months; statistics are kept in Google Analytics for no more than 14 months'],
        ] },
        { h: '2.6. Technical request data', facts: [
          ['Whose data', 'site visitors'],
          ['What data', 'IP address, browser information, requested page address, date and time of the request'],
          ['Purpose', 'to deliver the site page to your device and protect the site from attacks'],
          ['How it is processed', 'automatically, by the hosting provider and the Cloudflare network (section 4); I do not use this data to identify you'],
        ] },
      ] },
      { id: 'cookies', title: '3. Cookies and browser storage', blocks: [
        { p: '3.1. Cookies are small text files a site saves in your device\'s browser. Browser local storage (localStorage) works in a similar way.' },
        { p: '3.2. Necessary data (no consent needed). The site saves in your browser\'s localStorage: the chosen language (preferred-language), the colour theme (site-theme) and your cookie choice (cookie-consent). This data stays on your device, is not sent to me or third parties and is needed for the site to work correctly, so no consent is required. It is kept until you clear the site data in your browser; the cookie choice is valid for 6 months.' },
        { p: '3.3. Analytics cookies (only with consent). Google Analytics (Google LLC, USA) sets the _ga and _ga_<id> cookies for visit statistics. They are kept for no more than 6 months.' },
        { p: '3.4. On your first visit the site shows a banner with "Accept" and "Decline" buttons. Until you click "Accept", Google Analytics is not loaded and no analytics cookies are set. You can use the site without making a choice, and declining does not limit the site in any way.' },
        { p: '3.5. You can change your decision and withdraw consent at any time with the "Cookie settings" button at the bottom of every page: click "Decline" and Google Analytics is switched off and its cookies are deleted from your browser. Withdrawal does not make the processing carried out before it unlawful.' },
        { p: '3.6. You can also manage cookies in your browser settings: delete them or block them.' },
      ] },
      { id: 'processors', title: '4. Who else processes the data', blocks: [
        { p: '4.1. Processors and services the data passes through:' },
        { list: [
          'Nadezhnye Programmy LLC (hoster.by), Minsk, Republic of Belarus – site hosting: storing the site files and receiving form data;',
          'Cloudflare, Inc., USA – content delivery network: carrying site pages and form data between your browser and the hosting, attack protection;',
          'Telegram (Telegram FZ-LLC, UAE, and its affiliates) – the messenger through which form requests reach me and where correspondence takes place;',
          'Apple Inc., USA – the iCloud mail service I use to receive and send email;',
          'Google LLC, USA – Google Analytics, only if you clicked "Accept".',
        ] },
        { p: '4.2. I pass personal data to anyone else only where legislative acts expressly require it (for example, at the request of state authorities).' },
      ] },
      { id: 'crossborder', title: '5. Cross-border transfer', blocks: [
        { p: '5.1. Telegram. Form data (name, Telegram username, service, message text) and correspondence are transferred to Telegram. Telegram\'s data centres are outside the Republic of Belarus and it is impossible to determine in which countries the data is processed; they may include countries that do not ensure an adequate level of protection of data subjects\' rights. Legal basis: paragraph 3 of clause 1 of Article 9 of the Law – the data is received in connection with a contract being concluded (or concluded) with you, to perform the actions it provides for.' },
        { p: '5.2. Cloudflare. Site pages and form data pass through the network of Cloudflare, Inc. (USA). The USA is not among the countries that ensure an adequate level of protection of data subjects\' rights. For form data the legal basis is the same as in clause 5.1.' },
        { p: '5.3. Google Analytics. If you clicked "Accept", statistics data (clause 2.5) is transferred to Google LLC in the USA, which does not ensure an adequate level of protection of data subjects\' rights. Legal basis: paragraph 2 of clause 1 of Article 9 of the Law – your consent after being informed of the risks.' },
        { p: `5.4. Email. Emails to ${v(R.email, 'email')} are processed by the iCloud mail service of Apple Inc. (USA), which does not ensure an adequate level of protection of data subjects' rights. For emails about a request or a contract the legal basis is the same as in clause 5.1. A request to exercise your rights can be sent by post (section 6), in which case there is no cross-border transfer.` },
        { p: '5.5. Risks. Countries without an adequate level of protection may have no personal data law or independent supervisory authority; your rights may be protected to a lesser extent than in the Republic of Belarus; the data may become accessible to the authorities of those countries; restoring violated rights there may be harder.' },
        { p: `5.6. If you do not want your request to go through Telegram, email me at ${v(R.email, 'email')} or write to: ${v(R.address, 'address')}.` },
      ] },
      { id: 'rights', title: '6. Your rights and how to exercise them', blocks: [
        { p: '6.1. You have the right to:' },
        { list: [
          'withdraw your consent to processing at any time without giving reasons (Article 10 of the Law); for cookies – with the "Cookie settings" button, in the same way the consent was given;',
          'receive information about the processing of your personal data (clause 1 of Article 11 of the Law) – I answer within 5 working days;',
          'demand that your personal data be corrected if it is incomplete, outdated or inaccurate (clause 4 of Article 11 of the Law), attaching supporting documents – within 15 days;',
          'once per calendar year, free of charge, receive information about the provision of your data to third parties (Article 12 of the Law) – within 15 days;',
          'demand, free of charge, that processing stop and/or the data be deleted where there is no legal basis for processing (Article 13 of the Law) – within 15 days;',
          'appeal my actions (inaction) and decisions to the National Personal Data Protection Center of the Republic of Belarus (cpd.by), and its decision to court (Article 15 of the Law).',
        ] },
        { p: `6.2. A request is submitted in writing (by post to: ${v(R.address, 'address')}) or as an electronic document signed with a digital signature (to ${v(R.email, 'email')}). It must state: your full name, address of residence (stay), date of birth, identification number (or, if none, the number of your identity document) – if it was given when consenting or if processing is carried out without consent, the substance of your demands, and your handwritten or digital signature (Article 14 of the Law).` },
        { p: `6.3. You can also simply email ${v(R.email, 'email')} and I will answer. If such an email does not allow me to confirm it comes from you, I will ask you to submit a request as described in clause 6.2.` },
        { p: '6.4. The answer is sent in the same form as the request unless the request says otherwise.' },
      ] },
      { id: 'security', title: '7. Data protection', blocks: [
        { p: '7.1. I take measures against unauthorised access to personal data: the site works over HTTPS, and the accounts where data is kept (messenger, email, hosting) are password-protected.' },
      ] },
      { id: 'final', title: '8. Final provisions', blocks: [
        { p: '8.1. I keep this Policy up to date. I will announce material changes (purposes, retention periods, procedure for exercising rights, cross-border transfer conditions) on the site in advance, before they take effect.' },
        { p: '8.2. Operator details:' },
        { list: requisiteLines('en') },
      ] },
    ],
  }
}
