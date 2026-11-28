// UI strings for the cookie banner, footer legal links and the contact form note.
export const legalUi = {
  ru: {
    banner: {
      title: 'Файлы cookie',
      text: 'Сайт хранит в браузере только выбранные язык и тему – без этого он не работает так, как вы настроили. С вашего согласия подключится Google Analytics: он ставит cookie для статистики посещений и передаёт данные Google LLC в США, где не обеспечивается надлежащий уровень защиты персональных данных.',
      more: 'Подробнее и о рисках – в Политике обработки персональных данных',
      accept: 'Принять',
      decline: 'Отклонить',
      current: (a) => (a ? 'Сейчас: аналитика разрешена.' : 'Сейчас: аналитика отклонена.'),
      aria: 'Согласие на файлы cookie',
    },
    footer: { privacy: 'Политика конфиденциальности', offer: 'Публичная оферта', cookies: 'Настройки cookie' },
    formNote: {
      before: 'Заявка передаётся мне через Telegram, его серверы находятся за пределами Беларуси. Как обрабатываются данные и какие есть риски – в ',
      link: 'Политике обработки персональных данных',
      after: '. Не хотите через Telegram – напишите на email.',
    },
    page: { back: '← На главную', updated: 'Редакция от', toc: 'Содержание', binding: '' },
  },
  en: {
    banner: {
      title: 'Cookies',
      text: 'The site keeps only your chosen language and theme in the browser – it needs them to work the way you set it up. With your consent, Google Analytics will be enabled: it sets cookies for visit statistics and sends data to Google LLC in the USA, a country that does not ensure an adequate level of personal data protection.',
      more: 'Details and risks are in the Personal Data Processing Policy',
      accept: 'Accept',
      decline: 'Decline',
      current: (a) => (a ? 'Current choice: analytics allowed.' : 'Current choice: analytics declined.'),
      aria: 'Cookie consent',
    },
    footer: { privacy: 'Privacy policy', offer: 'Public offer', cookies: 'Cookie settings' },
    formNote: {
      before: 'Your request reaches me via Telegram, whose servers are outside Belarus. How the data is processed and what the risks are is explained in the ',
      link: 'Personal Data Processing Policy',
      after: '. Prefer not to use Telegram? Email me instead.',
    },
    page: { back: '← Home', updated: 'Version of', toc: 'Contents', binding: 'This is an English translation for convenience. The Russian version is the legally binding one.' },
  },
}
