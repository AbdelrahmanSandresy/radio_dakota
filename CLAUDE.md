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

This is a React 19 + Vite frontend for **radioDakota** — a collaborative playlist/song-request app for Dakota cohort students and instructors.

**Current state:** The project is in early scaffolding. `src/App.jsx` is the default Vite starter template; the actual application UI has not been built yet.

**Planned app structure** (from `skeleton/appDesign.md`):
- **Login page** — password-protected entry to the app
- **Home/Player view** — shows the currently playing song and the queued song list
- **Song request flow** — any authenticated user can add songs to the queue (PUT/POST)
- **Instructor controls** — privileged users can skip or delete tracks (requires role distinction)

**User types:**
- Regular listeners — can view now-playing, view queue, add song requests
- Instructors — same as listeners plus skip/delete tracks

**Routing:** `react-router-dom` v7 is installed; routes have not been wired up yet. Entry point is `src/main.jsx` → `src/App.jsx`.

**Design references:** `skeleton/radio_home.png` and `skeleton/login_page.png` contain the intended UI mockups.
