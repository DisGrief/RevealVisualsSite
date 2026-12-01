/* ==========================================================================
   Reveal Visuals — привязка к сборке лаунчера
   Лаунчер раздаётся с api.revealvisuals.fun. GitHub-релизов больше нет.
   ========================================================================== */

window.REVEAL_RELEASE = {
  // Манифест апдейтера. Из браузера читается только если сервер отдаст CORS,
  // иначе страница берёт значения из fallback ниже.
  manifestUrl: 'https://api.revealvisuals.fun/updater/?key=hos0SKo072Sjsjo',

  // Прямая ссылка на установщик: её получает кнопка «Скачать»
  loaderUrl: 'https://api.revealvisuals.fun/loader/?key=hos0SKo072Sjsjo',

  // Резервная копия установщика (в разметке её не видно)
  mirrorUrl: 'https://www.dropbox.com/scl/fi/mwcdb9g03mkn5aplykzma/RevealLauncher.exe?rlkey=5dsqoktkwlm3tge9df5gv06z&st=mo3m7wb1&e=1&dl=1',

  // Значения, которые видны до ответа сервера и если манифест недоступен
  fallbackVersion: '2.3',
  fallbackSize: '128 МБ'
};
