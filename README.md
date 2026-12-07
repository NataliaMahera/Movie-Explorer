# Movie Explorer

[![CI](https://github.com/NataliaMahera/Movie-Explorer/actions/workflows/ci.yml/badge.svg)](https://github.com/NataliaMahera/Movie-Explorer/actions/workflows/ci.yml)

A movie discovery app on top of the TMDB API: browse popular films, search the whole catalogue, open details with recommendations, and keep a favourites list.

**[Live demo](https://movie-finder-alpha-lilac.vercel.app)**

![Movie Explorer screenshot](docs/screenshot.jpg)

## Features

- Popular movies with infinite scroll
- Search across all of TMDB, not just the loaded list, with debounced input
- Movie details with genres, rating, release year and paginated recommendations
- Favourites saved between visits, behind sign-in
- Sign-up and log-in forms validated with Zod
- Shareable URLs: the page number and search query live in the query string

## Stack

React 18 · TypeScript · Vite · Redux Toolkit · redux-persist · React Router · nuqs · React Hook Form · Zod · Axios · Tailwind CSS · Vitest

## How it works

- **URL as state.** `nuqs` keeps `page`, `search` and `searchPage` in the query string, so a search result or a scroll position can be shared or restored on reload.
- **Infinite scroll without a library.** A small `useIntersectionObserver` hook loads the next page when a sentinel enters the viewport, and new results are merged by movie id so pages never duplicate a card.
- **Persisted slices.** Favourites and the session are persisted with `redux-persist`; routes are code-split with `React.lazy`.
- **Demo auth.** Accounts are stored in `localStorage` to demonstrate protected routes and form validation. There is no backend, so this is not real authentication.

## Run locally

```bash
git clone https://github.com/NataliaMahera/Movie-Explorer.git
cd Movie-Explorer
npm install
cp .env.example .env   # set VITE_API_KEY to your TMDB API key
npm run dev
```

Run the tests with `npm test`. CI runs lint, tests and a production build on every push.

Get a free API key at [themoviedb.org](https://www.themoviedb.org/settings/api).
