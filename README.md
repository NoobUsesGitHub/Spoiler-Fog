# Spoiler Fog

A social network where you talk about your favorite media without getting spoiled.

Each user sets how far they are in a show. Posts tagged with a later episode stay "fogged" until they catch up.

## Docs

| File | What it is |
|---|---|
| [`docs/fog-prd.md`](docs/fog-prd.md) | The spec (PRD): scope, user stories, fog rules |
| [`docs/design-notes.md`](docs/design-notes.md) | Palette and visual direction |
| [`docs/wireframe/`](docs/wireframe/) | Hand-drawn wireframes |
| [`docs/fog-brief.md`](docs/fog-brief.md) | Background research and long-term vision |
| [`docs/archive/`](docs/archive/) | Older spec drafts |

## Stack

Built on the club's full-stack starter.

- **Frontend (`frontend/`):** Vite + React 19 + TypeScript, React Router v7, Redux Toolkit + RTK Query, Tailwind CSS v4 + shadcn/ui
- **Backend (`backend/`):** Node 24 + Express 5 + TypeScript, MongoDB via Mongoose

## Setup

The repo has two separate Node projects. Install dependencies in each:

```bash
cd backend && npm i
cd ../frontend && npm i
```

### Environment variables

**`backend/.env`**

- `MONGODB_URI` (required): MongoDB connection string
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
