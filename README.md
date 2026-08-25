# PokéExplorer

PokéExplorer is a single-page application (SPA) built with React and TypeScript that consumes the public [PokéAPI](https://pokeapi.co/). It demonstrates typed components, a generic custom hook, API integration, and state management with `useReducer`.

## Technologies

- Vite (build tool and dev server)
- React 18
- TypeScript (strict mode)
- Plain CSS (no Tailwind)
- PokéAPI (REST API)

## Features

- Browse Pokémon with a responsive card grid
- Pagination through the PokéAPI list
- Case-insensitive search over the currently loaded Pokémon
- Friendly empty state when no Pokémon match
- Pokémon detail modal (image, height, weight, base experience, types)
- Loading, error, and success states
- Light/dark theme toggle persisted in `localStorage`
- Strict TypeScript with no `any` types

## API

- List: `https://pokeapi.co/api/v2/pokemon?limit=20&offset=<page * 20>`
- Details: `https://pokeapi.co/api/v2/pokemon/<name>`
- Sprites: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/<id>.png`

## Installation

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Open the URL printed in the terminal (default `http://localhost:5173`).

## Type Checking

```bash
npx tsc --noEmit
```

Should produce zero TypeScript errors.

## Project Structure

```
src/
  api/
    pokemon.ts          Typed fetch functions for the PokéAPI
  components/
    PokemonCard.tsx     A single Pokémon card (opens the modal)
    PokemonList.tsx     Maps a typed list of Pokémon into cards
    SearchBar.tsx       Controlled search input
    LoadingState.tsx    Loading spinner UI
    ErrorState.tsx      Error message with retry button
    PokemonModal.tsx    Detail modal, fetches a Pokémon's details
  hooks/
    useFetch.ts         Generic fetch hook using a discriminated union
    useTheme.ts         Light/dark theme with localStorage persistence
  reducers/
    pokemonReducer.ts   State + discriminated union actions for useReducer
  types/
    pokemon.ts          TypeScript interfaces for PokéAPI responses
  App.tsx               Composes the app, owns the reducer state
  App.css               All styles, theme variables, responsive layout
  main.tsx              React entry point
```

### Key concepts

- **TypeScript interfaces** (`src/types/pokemon.ts`) describe the shape of PokéAPI responses so the rest of the app never works with `any`.
- **Generic hook** (`src/hooks/useFetch.ts`) — `useFetch<T>` reuses the same loading/success/error logic for both the list and detail fetches. The generic `<T>` means one hook works for `PokemonListResponse` and `PokemonDetails`.
- **Discriminated union** (`AsyncState<T>`) models the async lifecycle as `idle | loading | success | error`; TypeScript narrows the state for you.
- **`useReducer`** (`src/reducers/pokemonReducer.ts`) centralizes app state changes (search, selected Pokémon, page) into one place with typed actions.
- **API layer** (`src/api/pokemon.ts`) keeps fetching logic out of components and reusable.

## Final Verification Checklist

- [x] Vite, React, TypeScript used
- [x] TypeScript strict mode enabled
- [x] No `any` types
- [x] Interfaces/types used
- [x] Typed component props (at least 3 typed components)
- [x] Generic `useFetch()` hook with a discriminated union
- [x] PokéAPI consumed
- [x] Loading, error, success states with conditional rendering
- [x] `.map()` used for typed lists
- [x] `useReducer` implemented
- [x] Case-insensitive search with empty state
- [x] Responsive CSS
- [x] `npm install` / `npm run dev` / `npx tsc --noEmit` work