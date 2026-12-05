# Reveal Visuals

Бесплатная страница лаунчера для Minecraft: кастомное небо, мягкий свет, вода, туман, частицы и снег. Без оплаты, ключей и аккаунта.

## Что внутри

- `index.html` — вся страница: hero, возможности, сравнение до/после, конфиги, установка лаунчера, блок «бесплатно», FAQ, футер.
- `assets/img/before.jpg`, `assets/img/after.jpg` — кадры для ползунка сравнения.
- `assets/img/logo.png` — логотип (белая буква R, прозрачный фон), используется как маска в шапке и подвале.
- `assets/img/favicon.svg` — фавикон: тот же логотип на тёмном скруглённом квадрате.
- `assets/configs/test.json` — тестовый конфиг визуала для секции «Конфиги».
- `assets/configs/zombi.json` — конфиг «КФГ by Zombi».
- `assets/img/configs/zombi-bg.png`, `zombi-sky.jpg`, `zombi-fps.png` — скрины карточки Zombi (фон, небо, FPS).
- `assets/css/styles.css` — дизайн-система, тёмная и светлая темы, компонент сравнения, новогодние акценты.
- `assets/css/fonts.css` — `@font-face` для локальных шрифтов.
- `assets/fonts/*.woff2` — Inter и Unbounded (cyrillic + latin), variable, без внешних CDN.
- `assets/js/app.js` — тема, мобильное меню, ползунок до/после, синхронизация версии лаунчера с сервером, прогресс «скачивания», снег на canvas, тосты.
- `assets/js/config.js` — один файл для настройки: адреса манифеста и установщика на `api.revealvisuals.fun`.
- `server.mjs` — необязательный локальный статический сервер без зависимостей.

## Запуск

```bash
node server.mjs
# http://localhost:4173
```

Можно и просто открыть `index.html` в браузере — сборка не нужна.

## Настройка

- Палитра и радиусы — CSS-переменные в `:root` и `html[data-theme="light"]` в `assets/css/styles.css`.
- Кадры сравнения — замените `assets/img/before.jpg` и `assets/img/after.jpg` (16:9), разметка секции `#compare` в `index.html`.
- Стартовое положение ползунка — `--pos` на `#compareFrame` и `comparePos` в `assets/js/app.js`.
- Выбранная тема хранится в `localStorage` (`reveal_theme`).
- Шрифты лежат в `assets/fonts/`, подключены через `assets/css/fonts.css`. Внешний Google Fonts не используется — страница не зависит от CDN.

## Новогодняя тема

- Палитра праздника — переменные `--ny-ice`, `--ny-gold`, `--ny-red`, `--ny-green` в `:root` и `html[data-theme="light"]`.
- Гирлянда в hero — разметка `.garland` в `index.html`, свечения и позиции лампочек в блоке «New Year theme» в `styles.css`.
- Снег — `<canvas id="snow">` и модуль «new year snowfall» в `app.js`. Плотность зависит от площади экрана, при `prefers-reduced-motion` снег отключается.
- Сезонный текст — hero-лид, подпись в CTA и приветствие в футере.

## Версия лаунчера

Лаунчер раздаётся с собственного сервера `api.revealvisuals.fun`, GitHub-релизов больше нет. Страница берёт версию, размер и ссылку из манифеста апдейтера.

1. Откройте `assets/js/config.js`.
2. Проверьте поля:

```js
window.REVEAL_RELEASE = {
  manifestUrl: 'https://api.revealvisuals.fun/updater/?key=…', // манифест с версией
  loaderUrl: 'https://api.revealvisuals.fun/loader/?key=…',   // установщик
  mirrorUrl: '…',                                            // резервная копия
  fallbackVersion: '2.3',
  fallbackSize: '128 МБ'
};
```

3. При выпуске новой сборки версия поднимается в двух местах — `RevealLauncher.csproj` (`<Version>`) и манифест `update.json` на сервере, — а `fallbackVersion` и `fallbackSize` в конфиге повторяют её вручную.

Обновляется из манифеста: все места с версией, размер, ссылка кнопки «Скачать лаунчер» (`loaderUrl`) и подсказка на «Changelog» (первая строка `notes`).

Детали: API живёт на другом домене и не отдаёт `Access-Control-Allow-Origin`, поэтому браузер его чтение блокирует — страница показывает значения из `fallback*`. Код уже читает `launcher.version`, `launcher.size` и `launcher.notes` (кеш 5 минут, ключ `reveal_release` в `localStorage`), так что после включения CORS версия начнёт подтягиваться сама, без правок.

## Конфиги

Секция `#configs` раздаёт готовые пресеты визуала. Каждая карточка — JSON-файл из `assets/configs/`, который лаунчер читает из `%appdata%\.revealvisual\game\config\revealvisuals\presets`.

- Карточка «КФГ by Zombi» — широкая: три скрина из `assets/img/configs/` с подписями (фон, небо, FPS) и лайтбоксом по клику.
- Скачивание — обычная ссылка с атрибутом `download` (`href="assets/configs/zombi.json"`).
- Чтобы добавить пресет: положите `имя.json` в `assets/configs/`, скопируйте карточку в `index.html` и поменяйте заголовок, описание, скрины и путь в `href`.
- Тестовый `assets/configs/test.json` остался в репозитории как эталон структуры, но на странице не выводится.

## Свой домен

Сайт живёт на GitHub Pages и открывается по адресу **https://revealvisuals.fun/**. В корне репозитория лежит `CNAME` с этим доменом, HTTPS включён принудительно.

Если домен нужно переехать:

1. В DNS домена `revealvisuals.fun` (нейм-серверы Cloudflare) записи должны смотреть прямо на GitHub Pages, прокси выключен — **DNS only**, серое облако:

```
A     @     185.199.108.153
A     @     185.199.109.153
A     @     185.199.110.153
A     @     185.199.111.153
CNAME www   disgrief.github.io      (по желанию: GitHub сам отдаст 301 на апекс)
```

2. Включите домен в Pages:

```bash
'{"cname":"revealvisuals.fun"}' | gh api -X PUT repos/DisGrief/RevealVisualsSite/pages --input -
```

3. Если сертификат не выпустился (в ответе `cert: null`, а HTTPS отдаёт `CN=*.github.io` и браузер ругается на имя), перевыпустите его — снять домен и добавить заново. Это единственное, что ставит выпуск в очередь:

```bash
'{"cname":null}' | gh api -X PUT repos/DisGrief/RevealVisualsSite/pages --input -
'{"cname":"revealvisuals.fun"}' | gh api -X PUT repos/DisGrief/RevealVisualsSite/pages --input -
```

4. Проверьте статус и включите принудительный HTTPS:

```bash
gh api repos/DisGrief/RevealVisualsSite/pages --jq '{cname,status,https_enforced,cert:.https_certificate.state}'
'{"cname":"revealvisuals.fun","https_enforced":true}' | gh api -X PUT repos/DisGrief/RevealVisualsSite/pages --input -
```

Файл `CNAME` в корне репозитория делает то же самое — GitHub читает его при сборке. После привязки домена старый адрес `disgrief.github.io/RevealVisualsSite/` отдаёт 301 на кастомный домен.

## Проверка на робота (Cloudflare Turnstile)

На входе в сайт стоит Turnstile-гейт: оверлей `.gate`, виджет Cloudflare, после успеха — `sessionStorage.reveal_gate = 'ok'` до конца сессии вкладки. Пока `siteKey` пустой, гейт выключен и сайт открывается сразу.

1. Cloudflare Dashboard → **Turnstile** → **Add widget**. Домены: `revealvisuals.fun` (при локальной проверке добавьте `localhost`). Режим — Managed.
2. Публичный site key вставьте в `index.html`:

```js
window.REVEAL_TURNSTILE = {
  siteKey: '0x4AAA...',
  action: 'site-entry',
  verifyUrl: 'https://reveal-turnstile.<account>.workers.dev/'
};
```

3. `verifyUrl` — воркер из `cloudflare/turnstile-worker.js`. Он проверяет токен через `siteverify`, сверяет `hostname` и `action` и отдаёт `{ success: true }`. Без воркера гейт доверяет токену на клиенте — это экран, а не стена: обойти можно через DevTools.
4. Деплой воркера:

```bash
npx wrangler deploy cloudflare/turnstile-worker.js --name reveal-turnstile
npx wrangler secret put TURNSTILE_SECRET    # secret key виджета
npx wrangler deploy --var EXPECTED_HOSTNAME:revealvisuals.fun
```

5. Настоящая защита всей зоны (а не только страницы) делается на стороне Cloudflare: домен должен быть proxied (оранжевое облако), SSL/TLS — **Full**, затем WAF → Managed Challenge или Turnstile на `revealvisuals.fun/*`. Это меняет схему DNS для GitHub Pages, поэтому включайте осознанно и после этого проверьте выдачу сертификата и редирект HTTP → HTTPS.

Гейт не трогает `api.revealvisuals.fun`: лаунчер, манифест и загрузка обновлений работают как раньше.

## Деплой

Это статика: загрузите `index.html` и папку `assets` на GitHub Pages, Netlify, Vercel или любой веб-сервер. `server.mjs` для продакшена не нужен.

## Демо-моменты

- Кнопка «Скачать лаунчер» показывает прогресс и тост, а файл отдаёт по `loaderUrl` из `assets/js/config.js`.
- `mirrorUrl` в `assets/js/config.js` — резервная ссылка на копию установщика. Отдельной кнопки нет: она подставляется, только если `loaderUrl` не задан.
- Ссылки соцсетей и служебные ссылки футера помечены `data-toast` и показывают демо-уведомление.
- Страница не связана с Mojang Studios и Microsoft.
