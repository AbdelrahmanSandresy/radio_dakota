# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build to dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

## Architecture

React 19 + Vite SPA for **radioDakota** — a collaborative playlist/song-request app for Dakota cohort students and instructors.

### Routing

`src/main.jsx` wraps `<App>` in `<BrowserRouter>`. App defines two routes:
- `/` → `LoginPage` (public)
- `/home` → `HomePage` (guarded by `ProtectedRoute`, which redirects to `/` if not logged in)

### State — two React Contexts

**`AuthContext`** (`src/contexts/AuthContext.jsx`) — lives at the app root, persists for the session.
- Passwords are hardcoded: `'instructor'` → `{ isLoggedIn: true, isInstructor: true }`, `'dakota'` → listener.
- Exposes `{ isLoggedIn, isInstructor, login }` via `useAuth()`.

**`PlaylistContext`** (`src/contexts/PlaylistContext.jsx`) — mounted inside `HomePage`, so it resets on navigation away. All queue state is in-memory; a page refresh resets to `SEED_SONGS`.
- Exposes `{ nowPlaying, queue, addSong, skipSong, deleteSong }` via `usePlaylist()`.
- `nowPlaying` is always `queue[0]`.

### Components

| Component | Role |
|---|---|
| `NowPlaying` | Shows `queue[0]`; renders Skip button only for instructors |
| `Playlist` | Renders full queue; renders per-item delete button only for instructors |
| `AddSong` | Toggle-open form; any authenticated user can add |
| `ProtectedRoute` | Redirects unauthenticated users to `/` |

Each component has a co-located `.css` file; pages also have co-located `.css` files.

### No API layer

There are no backend calls. `axios` is installed but unused. All data lives in React state and resets on refresh. Design references are in `skeleton/`.
