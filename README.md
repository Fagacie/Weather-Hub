# Weather Hub

Weather Hub is a responsive weather dashboard for local conditions, forecasts, and capital cities around the world. The home dashboard is built with React and Vite; the interactive map uses Leaflet.

## Features

- Current conditions based on browser location, with a Terengganu fallback when location access is unavailable.
- Hourly and five-day forecasts, UV index, and severe-weather advisories.
- Searchable weather cards for world capitals and a map with place search.
- Light/dark theme, language selection, and Firebase sign-in/profile pages.
- Responsive layouts, reduced-motion support, keyboard focus states, and accessible forecast tabs.

## Requirements

- Node.js 20 or newer.
- An OpenWeather API key for current conditions and forecasts.
- Firebase project configuration for authentication, profile, and contact features.

## Run locally

```sh
npm install
cp .env.example .env.local
```

Set `VITE_OPENWEATHER_API_KEY` in `.env.local`. Firebase settings can be supplied with the `VITE_FIREBASE_*` variables; the app also has a project configuration fallback in `src/js/firebase-config.js`. `VITE_GIPHY_API_KEY` is optional and enables the decorative weather GIF.

Start the development server:

```sh
npm run dev
```

Vite prints the local URL. The HTML pages are multi-page entry points: `index.html`, `map.html`, `login.html`, `register.html`, `profile.html`, and `about.html`.

## Build and checks

```sh
npm run build
npm run preview
```

`npm run test:api` checks the external services used by the app. It requires a working OpenWeather key and internet access; the Giphy check is skipped when its optional key is not configured.

## Data and deployment

Weather data and place search use OpenWeather and Open-Meteo. The browser calls these providers directly, so Vite `VITE_*` values are included in the client bundle and must not contain private credentials. Firebase Realtime Database rules are in `database.rules.json`; Firebase Hosting serves the generated `dist/` directory. Build before deploying Hosting with the Firebase CLI.

The `functions/` directory contains Cloud Functions source, but the current `firebase.json` Hosting configuration does not deploy Functions.
