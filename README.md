# Dr. Cinema

A React Native (Expo) app that helps you decide what to watch — in the cinema tonight or on the streaming services you already pay for. All movie, cinema, showtime and streaming data comes from the [kvikmyndir.is](https://kvikmyndir.is) API.

**Group:** Group 10
**Team:** Kormákur Örn Magnússon · Yeabsira Tesfaye · Sara Elísabet Jónsdóttir
**Repository:** https://github.com/yeabsiraassefa/Dr.Cinema

## Features

| Area      | What it does                                                                                                                                                                                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Sign in   | Sign in with a kvikmyndir.is account; fields are validated with errors shown next to them. The session (token + user id) is kept in `expo-secure-store`, checked with `POST /auth/session` on startup, and removed on sign-out or when no longer valid.                        |
| Home      | Today's movies grouped by cinema, with search by title and filters on IMDb and Rotten Tomatoes minimum, showtime range and age rating (filters can be combined).                                                                                                               |
| Cinemas   | All cinemas alphabetically with letter headings; a cinema screen with address, phone and website (tappable) and today's movies and showtimes.                                                                                                                                  |
| Movie     | Poster, plot, duration, year, age rating, director, cast, genres, IMDb and Rotten Tomatoes ratings, the trailer (in a WebView), today's showtimes with ticket links (only that cinema's when opened from a cinema), watchlist toggle and a link to the movie on kvikmyndir.is. |
| Upcoming  | Upcoming movies by release date; opening one shows its details and trailer.                                                                                                                                                                                                    |
| Watchlist | The user's "Langar að sjá" list, marked with where and when a movie is showing today. Add/remove from the movie screen updates it immediately.                                                                                                                                 |
| Tonight   | Choose your streaming services (saved to your account) and see which watchlist movies you can stream now, filtered by service and maximum duration.                                                                                                                            |

Extras: none implemented.

## Getting started

Requirements: Node.js, and the **Expo Go** app on a phone (or an Android emulator / iOS simulator).

```bash
npm ci
cp .env.example .env    # then add your API key
npx expo start          # scan the QR code with Expo Go
```

`.env` needs one variable — a personal key created under _Stillingar_ while logged in on kvikmyndir.is ([forritaskil](https://kvikmyndir.is/forritaskil)):

```
EXPO_PUBLIC_KVIKMYNDIR_KEY=your-key-here
```

`.env` is not committed. The app targets Android/iOS; the web build is not supported (`expo-secure-store` does not work in a browser).

**Tested on:** Samsung Galaxy A71 (Android 13) and iPhone 15 Pro Max (iOS 27.2.1), both running the app in Expo Go.

## Scripts

| Command                           | What it does                      |
| --------------------------------- | --------------------------------- |
| `npm start`                       | Start the Expo dev server         |
| `npm run lint`                    | ESLint (`expo lint`)              |
| `npm run typecheck`               | TypeScript check (`tsc --noEmit`) |
| `npm run format` / `format:check` | Prettier                          |

## How it is built

**Stack:** Expo SDK 58, Expo Router, TypeScript (strict), TanStack Query, Zustand, `expo-secure-store`, `react-native-webview`.

**Data flow:** every request goes through one API client, which adds the API key and (when signed in) the user token headers:

```
view → hook (TanStack Query) → service + mapper → apiClient → kvikmyndir.is
```

- `services/api-client.ts` — the single client; throws `ApiError` with the HTTP status.
- `services/*.ts` — one function per endpoint; mappers turn API types (`types/api/`) into the app's own types (`types/`), e.g. normalising `17:30` / `16.00` showtimes and treating empty ratings as missing.
- `hooks/queries`, `hooks/mutations` — queries for reading, mutations for changes; mutations invalidate the affected queries so screens update.
- `stores/` — Zustand for client state: the signed-in user, Home filters and Tonight filters.

**Navigation:** the root layout restores the session, then an auth gate (`Stack.Protected`) shows either the login screen or the tabs (Home, Cinemas, Upcoming, Watchlist, Tonight). Cinema and movie screens open on top of the tabs.

## Project structure

```
src/
  app/          routes (thin: each renders a view)
  views/        one folder per screen
  components/   UI components, grouped by feature; shared ones in common/
  hooks/        query, mutation and auth hooks
  services/     API client, endpoint functions and mappers
  stores/       Zustand stores
  types/        app types; types/api/ for raw API responses
  utils/        shared helpers (grouping, filtering, formatting)
  constants/    shared constants
docs/           component graphs for every screen
```

**Conventions:** one folder per component with a `*.styles.ts` file (default export), kebab-case file names, API types only used inside services, `any` not used.

## Component graphs

`docs/` contains the component graphs as images, one per page: app navigation, every screen with its components marked on a screenshot, and the shared components with where they are used.

## Credits

Movie data and images: [kvikmyndir.is](https://kvikmyndir.is). Built for the course Þróun smáforrita
