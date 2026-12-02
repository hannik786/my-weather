# 🌦️ My Weather (`my-weather-pv511`)

Застосунок прогнозу погоди на базі **React 19**, **TypeScript** та **Vite** з глобальною стилізацією.

## Функціонал

- 🌡️ `/` — поточна погода, погодинний прогноз на залишок дня, 4 найближчі міста
- 📅 `/forecast` — 5 днів із вибором дня та погодинним прогнозом
- 🔗 місто зберігається в URL (`?city=`), при першому відкритті — геолокація, інакше Vinnytsia
- 🚫 екран 404 для неіснуючого міста, сторінка 404 для маршруту, ErrorBoundary
- 📝 пошук міста з валідацією через react-hook-form + zod
- ⚡ кешування запитів через TanStack Query v5

## Структура

```text
src/
├── api/          # axios-клієнт та запити до OpenWeatherMap
├── components/   # UI-компоненти
├── data/         # список міст
├── hooks/        # useWeatherTarget, useWeather
├── layouts/      # RootLayout
├── pages/        # TodayPage, ForecastPage, NotFoundPage
├── types/        # TypeScript-моделі
├── utils/        # форматування часу, вітру, групування днів
├── router.tsx
├── index.css
└── main.tsx
```

## Команди

1. `npm install`
2. скопіювати `.env.example` у `.env` та вказати ключ OpenWeatherMap
3. `npm run dev`
4. `npm run build`
5. `npm run lint`
