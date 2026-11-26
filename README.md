# zvonimasteru

Концепт лендинга «Ремонт квартир под ключ» для [zvonimasteru.by](https://zvonimasteru.by/).
Главное на странице — калькулятор, который подводит к заявке на бесплатный замер.

Сайт: https://gerych2.github.io/zvonimasteru/

## Запуск

```bash
npm install
npm run dev      # локально, http://localhost:5173/zvonimasteru/
npm run build    # сборка в папку dist
```

## Где что менять

Все тексты, телефоны, города и цены лежат в одном файле: `src/data.js`.

Ставки калькулятора (`RATES`) сейчас условные. Их нужно заменить реальными расценками компании.
Заявки пока никуда не отправляются: форму нужно подключить к почте, Telegram-боту или CRM.

## Выкладка

При каждом пуше в ветку `main` GitHub Actions собирает сайт и выкладывает его на GitHub Pages
(`.github/workflows/deploy.yml`). В настройках репозитория: Settings → Pages → Source: GitHub Actions.

Стек: React 19 + Vite. Шрифты: Dela Gothic One и Geologica (Google Fonts).
