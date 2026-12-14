# Spoiler Fog: context for Claude Code

Spoiler Fog ("Fog") is a spoiler-safe discussion app. Each user sets how far they are in a show, and only sees posts tagged at or before that episode. Posts from further ahead stay "fogged" until the user catches up.

This is my solo Dev club project (COLMAN) for learning React + TypeScript with its own backend, over one semester.

## Where things are

| File | What it is |
|---|---|
| `docs/fog-prd.md` | The spec. **Source of truth for scope.** The live version is my Google Doc ("PRD"). |
| `docs/design-notes.md` | Palette, color rules, fog card direction |
| `docs/stitch-prompts.md` | Prompts for designing the screens in Google Stitch |
| `docs/wireframe/` | My hand-drawn wireframes |
| `docs/fog-brief.md` | Background: competition research, long-term twists, spoiler-guard design. **Vision, not current scope.** |
| `docs/fog-overview.pdf` | An earlier overview. It includes comments, groups and profiles, which are not in the first version. |

**PRD sections 06–09 (tech stack, data model, milestones, open questions) are mine to write.** Don't write them for me unless I ask; review them when I ask.

## Current scope: the first version (from the PRD)

1. A fixed list of 3–5 shows, seeded by hand
2. Username-only sign-in (no passwords)
3. Set your episode, per show
4. Write a post tagged with an episode
5. A feed where posts past your episode are fogged

**Out for now:** comments and replies, groups (on hold), profile pages, TMDB search, movies/books/games, real accounts, notifications, editing/deleting posts, images, likes, AI spoiler detection, a mobile app. Flag scope creep when you see it.

## Fog rules (the heart of the app)

- Every episode has a running `order` across the whole show (if season 1 has 7 episodes, S2E3 is `order = 10`). Progress and post tags store this number, so every fog check is one comparison.
- A post is **visible** to a viewer if the viewer wrote it, **or** the viewer has progress in that show **and** `fogPoint(post) <= viewer's order`, where `fogPoint = fogOverrideOrder ?? episodeOrder`.
- No progress in a show → every post in it is fogged.
- An author can tag their current episode or an earlier one, never a later one.
- **Filter on the server, inside the MongoDB query.** A fogged post is returned only as `id`, `showId` and its episode, never its body. Never rely on hiding text in the UI.
- Write tests for the fog rule: before, exactly at, and after the viewer's episode.
- Still undecided (PRD section 09): the "author's horizon" rule, what happens when progress moves back, what a fog card shows.

## Stack: the club starter (use it, don't swap it out)

Two separate npm projects: run `backend/` and `frontend/` in two terminals.

**Frontend (`frontend/`):** Vite + React 19 + TypeScript · React Router v7 · Redux Toolkit, with **RTK Query** for server data (`src/store/apis/`) · Tailwind CSS v4 + shadcn/ui (`src/shadcn/components/ui/`) · React Hook Form + Zod · socket.io-client (provider + hooks in `src/sockets/`) · alias `@/` → `frontend/src`.

**Backend (`backend/`):** Node 24 + Express 5 + TypeScript (ESM, run with `tsx`) · MongoDB via **Mongoose** · helmet, cors, dotenv. Request flow: `routes/` → `validators/` → `controllers/`, with schemas in `models/` and request types in `types/`.

**Env:** `backend/.env` (`MONGODB_URI`, `FRONTEND_URL`, `PORT`); `frontend/.env.*` (`VITE_API_URL`).

**Checks:** frontend `npm run check`; backend `npm run typecheck && npm run lint`.

The starter's example code (Pokémon API, counter slice, a User with email/name, a Post with title/content) is a template. Adapt it into Fog's models, and ask me before deleting example files.

**Planned models (Mongoose, draft):** `User` (unique `username`) · `Show` (title, posterUrl, episodes with season, number, title and `order`) · `Progress` (userId, showId, episodeOrder; unique per user and show) · `Post` (authorId, showId, episodeOrder, body, createdAt, optional `fogOverrideOrder`). Keep these in line with PRD section 07 once I write it.

`docs/fog-brief.md` mentions PostgreSQL, Prisma and TanStack Query. That was before the starter: the starter's stack wins.

## How to work with me

- I'm learning React + TypeScript. Briefly explain the reasons behind architecture and typing choices.
- When I use a non-professional term, correct it to the standard term first, then answer.
- Ask me for my current Docker Compose files before helping with any Docker or Caddy networking (relevant if I host the demo on my home server).
