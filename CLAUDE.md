# Spoiler Fog: context for Claude Code

Spoiler Fog ("Fog") is a spoiler-safe discussion app. Each user sets how far they are in a show, and only sees posts tagged at or before that episode. Posts from further ahead stay "fogged" until the user catches up.

This is my solo Dev club project (COLMAN) for learning React + TypeScript with its own backend, over one semester.

## Where things are

| File | What it is |
|---|---|
| `docs/spec-files/fog-prd.md` | The spec. **Source of truth for scope, stack and data model.** Repo copy of my Google Doc ("PRD"), which is the live version: if they differ, the doc wins. |
| `docs/spec-files/data-model.png` | The database diagram (ERD) from PRD section 07 |
| `docs/spec-files/design-notes.md` | Palette, color rules, fog card direction |
| `docs/spec-files/stitch-prompts.md` | Prompts for designing the screens in Google Stitch |
| `docs/spec-files/fog-brief.md` | Background: competition research, long-term twists, spoiler-guard design. **Vision, not current scope.** |
| `docs/spec-files/fog-overview.pdf` | An earlier overview. It includes comments, groups and profiles, which are not in the first version. |
| `docs/design/mockups/` | Screen designs (PNG, Figma exports) to build pages from |
| `docs/design/wireframes/` | My hand-drawn wireframes, named by screen (profile and search are out of scope for now) |
| `docs/archive/` | Old spec versions (v0.1) |

**PRD sections 06–09 (tech stack, data model, milestones, open questions) are mine.** Don't rewrite them unless I ask; review them when I ask.

## Current scope: the first version (from the PRD)

1. A fixed list of 3–5 shows, seeded by hand
2. Username-only sign-in (no passwords)
3. Set your episode, per show (plus a first-time setup screen, US-12)
4. Write a post tagged with an episode
5. A feed where posts past your episode are fogged

**Out for now:** comments and replies, groups (on hold), profile pages, TMDB search, movies/books/games, real accounts, notifications, editing/deleting posts, revealing a fogged post, images, likes, AI spoiler detection, a mobile app. Flag scope creep when you see it.

## Fog rules (the heart of the app)

- Every episode has a running `episode_order` across the whole show (if season 1 has 7 episodes, S2E3 is order 10). Progress and posts point at an episode, so every fog check compares two orders in the same show.
- A post is **visible** to a viewer if the viewer wrote it, **or** the viewer has progress in that show **and** `fogPoint(post) <= viewer's order`, where `fogPoint = fog_override_order ?? the post episode's order`. (`fog_override_order` comes later, with fog-up votes.)
- No progress in a show → every post in it is fogged.
- An author can tag their current episode or an earlier one, never a later one. The server also checks that the episode belongs to the show.
- **Filter on the server, inside the SQL query.** A fogged post is returned only as its id, show and episode, never its body. Never rely on hiding text in the UI.
- Write tests for the fog rule: before, exactly at, and after the viewer's episode.
- Still undecided (PRD section 09): how "Want to start" is stored (Q3), the "author's horizon" rule (Q4), what happens when progress moves back (Q5).

## Stack: PERN, on the club starter

PRD section 06 picks **PERN**: PostgreSQL, Express, React, Node.js, all TypeScript. Keep the starter for everything except the database.

Two separate npm projects: run `backend/` and `frontend/` in two terminals.

**Frontend (`frontend/`):** Vite + React 19 + TypeScript · React Router v7 · Redux Toolkit, with **RTK Query** for server data (`src/store/apis/`) · Tailwind CSS v4 + shadcn/ui (`src/shadcn/components/ui/`) · React Hook Form + Zod · socket.io-client (provider + hooks in `src/sockets/`) · alias `@/` → `frontend/src`. Folders are by layer: pages in `src/ui/pages/`, components grouped by screen area in `src/ui/components/{layout,feed,show}/`, mock data for the frontend-first phase in `src/mocks/` (shaped exactly like the server's responses: fogged posts have no body).

**Backend (`backend/`):** Node 24 + Express 5 + TypeScript (ESM, run with `tsx`) · helmet, cors, dotenv. Request flow: `routes/` → `validators/` → `controllers/`, with request types in `types/`. Logic that isn't HTTP (the fog query) goes in `services/` as plain functions, so it can be tested without Express. Seed scripts for the shows go in `seed/`.

**Database:** PostgreSQL. The starter's backend still uses MongoDB + Mongoose (`models/`, `MONGODB_URI`); replacing it is part of milestone 1. Don't swap it out until I ask. How the code talks to PostgreSQL (plain `pg`, Prisma or Drizzle) is still open (PRD section 09, Q1).

**Env:** `backend/.env` (`MONGODB_URI` for now, later a PostgreSQL connection string; `FRONTEND_URL`, `PORT`); `frontend/.env.*` (`VITE_API_URL`).

**Checks:** frontend `npm run check`; backend `npm run typecheck && npm run lint`.

The starter's example code (Pokémon API, counter slice, a User with email/name, a Post with title/content) is a template. Adapt it into Fog's tables, and ask me before deleting example files.

**Tables (PRD section 07):** `users` (unique `username`, 3–20 chars, letters/numbers/_) · `shows` (title, poster_url) · `episodes` (show_id, season_number, episode_number, title, `episode_order`; unique per show) · `user_progress` (user_id + show_id as the key, episode_id; a row means the user follows the show) · `posts` (user_id, show_id, episode_id, optional title, body, created_at). Keep the code in line with section 07.

## How to work with me

- I'm learning React + TypeScript. Briefly explain the reasons behind architecture and typing choices.
- When I use a non-professional term, correct it to the standard term first, then answer.
- Ask me for my current Docker Compose files before helping with any Docker or Caddy networking (relevant if I host the demo on my home server).
