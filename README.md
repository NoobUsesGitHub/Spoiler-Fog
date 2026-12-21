# Spoiler Fog

A social network where you talk about your favorite media without getting spoiled.

Each user sets how far they are in a show. Posts tagged with a later episode stay "fogged" until they catch up.

## Docs

| File | What it is |
|---|---|
| [`docs/spec-files/fog-prd.md`](docs/spec-files/fog-prd.md) | The spec (PRD): scope, user stories, fog rules, stack, data model, milestones, open questions |
| [`docs/spec-files/data-model.png`](docs/spec-files/data-model.png) | Database diagram (ERD) |
| [`docs/spec-files/design-notes.md`](docs/spec-files/design-notes.md) | Palette and visual direction |
| [`docs/spec-files/stitch-prompts.md`](docs/spec-files/stitch-prompts.md) | Prompts for designing the screens in Google Stitch |
| [`docs/spec-files/fog-brief.md`](docs/spec-files/fog-brief.md) | Background research and long-term vision |
| [`docs/design/mockups/`](docs/design/mockups/) | Screen designs |
| [`docs/design/wireframes/`](docs/design/wireframes/) | Hand-drawn wireframes |
| [`docs/archive/`](docs/archive/) | Older spec drafts |

## Stack

**PERN** (PostgreSQL, Express, React, Node.js), all in TypeScript, built on the club's full-stack starter.

- **Frontend (`frontend/`):** Vite + React 19 + TypeScript, React Router v7, Redux Toolkit + RTK Query, Tailwind CSS v4 + shadcn/ui
- **Backend (`backend/`):** Node 24 + Express 5 + TypeScript
- **Database:** PostgreSQL (see the PRD, section 07)

> **Work in progress:** the backend still runs on the starter's MongoDB + Mongoose setup. Moving it to PostgreSQL is part of milestone 1. Until then, you need a MongoDB connection string to run it.

## Setup

The repo has two separate Node projects. Install dependencies in each:

```bash
cd backend && npm i
cd ../frontend && npm i
```

### Environment variables

**`backend/.env`**

- `MONGODB_URI` (required for now): MongoDB connection string. It will be replaced by a PostgreSQL connection string after the move to PostgreSQL.
- `FRONTEND_URL`: allowed CORS origin, e.g. `http://localhost:5173`
- `PORT`: server port (default `3000`)

**`frontend/.env.development`**

- `VITE_API_URL`: backend URL, e.g. `http://localhost:3000`

## Running locally

Run the backend and the frontend in two terminals:

```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

## Checks

- Frontend: `npm run check` (typecheck, lint, format)
- Backend: `npm run typecheck && npm run lint`
