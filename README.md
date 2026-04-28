# Translation POC - React Native Expo App

A React Native Expo app demonstrating internationalization (i18n) with translations fetched from Strapi CMS.

## Features

- Language selector dropdown with 4 language options:
  - English USA (en)
  - English Canada (en-ca)
  - English United Kingdom (en-gb)
  - Spanish (es)
- Dynamic translation loading from Strapi CMS API
- Loading indicators during API calls
- Persistent language selection using AsyncStorage
- Example screens displaying translated labels

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Run on your preferred platform:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your device

## API configuration

1. Copy `.env.example` to `.env`.
2. Use either:
   - **`EXPO_PUBLIC_STRAPI_BASE_URL`** — origin only (no `/api`). The app calls `{base}/api/languages`.
   - **`EXPO_PUBLIC_STRAPI_LANGUAGES_URL`** — full REST URL including **`/api/languages`** (this wins if both are set).

Production examples:

- `EXPO_PUBLIC_STRAPI_BASE_URL=https://wendysstrapicms-production.up.railway.app`
- or `EXPO_PUBLIC_STRAPI_LANGUAGES_URL=https://wendysstrapicms-production.up.railway.app/api/languages`

Local dev: `http://localhost:1337` as the base, or the full `…/api/languages` URL on your machine.

Restart Expo after changing `.env` (`npx expo start -c` if cached values stick).

## Project structure

```
Translation POC/
├── App.tsx
├── .env.example
├── src/
│   ├── config/
│   │   └── env.ts           # STRAPI_BASE_URL + languages URL
│   ├── i18n/
│   │   └── index.ts
│   ├── services/
│   │   └── api.ts
│   ├── components/
│   └── screens/
```

## Usage

1. Select a language from the dropdown
2. The app will fetch translations from Strapi API
3. All labels will update to show translations for the selected language
4. Your language preference is saved and will be restored on app restart
