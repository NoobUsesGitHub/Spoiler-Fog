# Spoiler Fog — Specification

**Version:** 0.1 (draft) · **Date:** 2026-12-07 · **Author:** Oz Ben Moshe

---

## 1. General Idea

Spoiler Fog is a social network for talking about TV shows without getting spoiled.

Each user marks how far they've watched in each show (for example *season 2, episode 4*). Every post is tagged with the episode it talks about. You see posts up to your progress, and anything beyond it is hidden behind a "fog" until you catch up.

## 2. The Problem

- On regular social networks (X, Reddit, Instagram, TikTok), spoilers show up in feeds, titles and comments. One scroll can ruin a twist.
- Muting keywords blocks too much and still misses most spoilers.
- Spoiler tags say *that* something is a spoiler, but not *how far in*.
- People at different points in the same show can't talk together safely.

**Our solution:** filter every discussion by each user's own progress.

## 3. Scope

**In the first version**
- TV shows only (data from the TMDB API)
- Sign up / log in
- Follow a show and set your progress
- Write posts and comments tagged with an episode
- Feed that fogs anything past your progress
- Reveal a fogged post if you choose

**Not in the first version**
- Movies, books, games
- Direct messages
- Moderation tools and reporting
- Mobile apps (web only, but it should work in a phone browser)

## 4. User Stories

1. **Sign up:** As a new user, I want to create an account so that my progress and posts are saved.
2. **Follow a show:** As a user, I want to search for a show and follow it so that I can join its discussion.
3. **Set progress:** As a user, I want to mark the last episode I watched so that I only see safe posts.
   - A "watched next episode" button makes updating quick.
4. **Write a post:** As a user, I want to post about an episode so that only people who've seen it can read it.
   - The tag defaults to my current episode. I can tag an earlier episode, but not a later one.
5. **Safe feed:** As a user, I want my feed to hide posts beyond my progress so that I can scroll without fear.
   - Hidden posts show as a fogged card: *"Spoiler for S2E5 — you're at S2E3."*
6. **Reveal:** As a user, I want to open one fogged post on purpose, after a confirmation.
7. **Comment:** As a user, I want to reply to posts so that I can join the conversation.

## 5. Fog Rules

1. Every show's episodes are numbered in order (S1E1 = 1, S1E2 = 2, …).
2. Every post and comment is tagged with one episode.
3. You see a post only if **its episode ≤ your progress** in that show.
4. If you don't follow a show, all of its posts are fogged.
5. You can't tag a post later than your own progress.
6. Filtering happens on the server, so hidden posts never reach the browser.

## 6. Tech Stack

| Part | Choice |
|---|---|
| Frontend | React |
| Backend | Node.js + Express |
| Database | PostgreSQL |
| Show data | TMDB API |
| Hosting | Vercel / Render (free tiers) |
| Code | GitHub |

*(To be confirmed by the team.)*

## 7. Data Model

| Entity | Fields |
|---|---|
| **User** | id, username, email, password_hash |
| **Show** | id, tmdb_id, name, poster_url |
| **Progress** | user_id, show_id, episode_index |
| **Post** | id, author_id, show_id, episode_index, text, created_at |
| **Comment** | id, post_id, author_id, episode_index, text, created_at |

## 8. Milestones

1. **Setup:** repo, project skeleton, database
2. **Core:** sign up, search and follow shows, set progress
3. **Posts:** create posts and a fog-filtered feed
4. **Social:** comments, reveal, title pages
5. **Polish:** design, phone layout, testing with club members

## 9. Open Questions

- Fully hide fogged posts, or show them as fogged cards?
- English only, or Hebrew too?
- Who handles wrongly tagged posts before we build reporting?
