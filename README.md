# React Learning Dashboard

Beginner-friendly React + Vite project for the **Style React for Web - Day 4 Junior** challenge.

## Features

- View learning modules in a dashboard layout
- Filter modules by category
- Mark modules as completed
- See progress percentage and completion count
- Toggle light and dark themes
- Persist theme and progress in `localStorage`
- Reusable component gallery
- Responsive layout with clean card styling
- Empty state and error handling for saved data

## Tech Stack

- React
- Vite
- Plain CSS
- JavaScript

## Setup

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build

## Project Structure

- `src/main.jsx` - app entry point
- `src/App.jsx` - page composition and state wiring
- `src/data/modules.js` - dashboard content
- `src/hooks/useLocalStorage.js` - safe localStorage persistence hook
- `src/hooks/useProgress.js` - progress calculations
- `src/components/*` - UI sections and reusable cards
- `src/styles/global.css` - dashboard styling and responsive layout

## Hooks

### `useLocalStorage`

Loads and stores values in `localStorage` with fallback handling. If saved data is invalid or storage is unavailable, the hook falls back to the provided default value and exposes an error message.

### `useProgress`

Calculates completion percentage, completed count, total count, and category breakdown from the current module list.

## Design Decisions

- Mobile-first layout with `min-width` breakpoints
- Soft blue-and-white visual language for a technology feel
- Rounded cards, subtle shadows, and hover transitions for a polished dashboard look
- Theme is driven by a `data-theme` attribute on the document root so the whole page switches consistently
- Progress and theme are persisted separately so each concern stays simple and reusable

## Notes

- The project uses functional components and React hooks only
- No backend is required
- Tests were intentionally left out to keep the challenge focused on core React, styling, and state management
