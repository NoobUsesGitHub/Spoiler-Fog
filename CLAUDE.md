# Fog: context for Claude Code

Fog is a spoiler-safe discussion platform for books, TV series and movies. Each user sees only comments up to their own progress in the story. This is my solo Dev club project for learning React + TypeScript, with its own backend, over one semester.

**The full brief:** `docs/fog-brief.md` (idea, competition, twists, data model, scope, stack). Read it before any architecture decision.

## Core rules
- **Visibility is filtered on the server, inside the query.** The client never receives a comment or theory the user isn't allowed to see. This rule must never be broken.
- **The author's horizon:** `visibleFrom = max(anchor, authorProgressAtWriteTime)`, unless the author explicitly marked the comment as safe (`claimedSafe`).
- Never store book text (copyright).

## Stack
- Monorepo (pnpm workspaces): `apps/web` (Vite + React + TS), `apps/server` (Node + TS), `packages/shared` (Zod schemas + types)
- PostgreSQL + Prisma/Drizzle, pg-boss for scheduled jobs, WebSockets/SSE for real-time
- TypeScript in `strict` mode everywhere

## How to work with me
- I'm learning React + TypeScript. Briefly explain the reasons behind architecture and typing choices.
- When I use a non-professional term, correct it to the standard term first, then answer.
- Keep to the current scope (MVP → v1 → stretch, in `docs/fog-brief.md`). Flag scope creep.
- Write tests for the visibility logic. It's the heart of the project.
