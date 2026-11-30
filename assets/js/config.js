/* ==========================================================================
   Reveal Visuals — привязка к релизам GitHub
   Заполните два поля ниже. Всё остальное подтянется само.
   ========================================================================== */

window.REVEAL_RELEASE = {
  owner: 'DisRiks',        // ник или организация на GitHub, например 'reveal-team'
  repo: 'RevealLoader',         // имя репозитория с релизами, например 'reveal-launcher'
  assetPattern: /\.exe$/i,   // какой файл из релиза считать установщиком

  // Зеркало: прямая ссылка на копию установщика (в разметке её не видно)
  mirrorUrl: 'https://www.dropbox.com/scl/fi/mwcdb9g03mkn5aplykzma/RevealLauncher.exe?rlkey=5dsqoktktwlm3tge9df5gv06z&st=9c32qq25&dl=1',

  // Значения, которые видны до ответа GitHub и если API недоступен
  fallbackVersion: '1.5.2',
  fallbackSize: '133 МБ'
};
