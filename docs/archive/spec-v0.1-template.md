# SPOILER FOG
### Specification Document

> **Talk about your favorite shows. Never get spoiled.**

| Version | Date | Author | Status |
|:---:|:---:|:---:|:---:|
| 0.1 | 2026-12-07 | Oz Ben Moshe | *Draft* |

---

## 01 — General Idea

> *Your progress decides what you see.*

Spoiler Fog is a **social network for talking about your favorite media without getting spoiled.** It's made for people who want a community to talk about what they're watching or reading, but keep getting spoiled by posts and fan art on sites like Reddit.

Each user picks the media they're interested in or currently watching and **marks how far they are in it.** They won't see any content from people who are further ahead.

```
┌─────────────────────────────────────────┐
│  BREAKING BAD            You're at S2E3 │
├─────────────────────────────────────────┤
│  @maya · S2E3                           │
│  That ending though. I did NOT see      │
│  that coming.                           │
├─────────────────────────────────────────┤
│  @dan · S1E7                            │
│  Rewatching season 1, it's even better  │
│  the second time.                       │
├─────────────────────────────────────────┤
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│  ░░░  Spoiler for S2E5                  │
│  ░░░  Come back when you get there.     │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────────────┘
```

---

## 02 — The Problem

> *One comment or one thumbnail can ruin a twist the whole season was building toward.*

When you talk about shows today, or just scroll through social media, **one wrong click or one scroll** can show you a spoiler you didn't want to see.

Muting words and spoiler tags don't always work. They miss comments that hint at what happens later, and badly tagged fan art in unmoderated forums.

| | Today | With Spoiler Fog |
|---|---|---|
| **Feeds** | Show everything to everyone | Show only what you've reached |
| **Muting words** | Misses hints and fan art | Not needed: filtering is by progress |
| **Spoiler tags** | Say *that* it's a spoiler, not *how far in* | Every post is tagged with an exact episode |
| **Talking with friends** | Only safe once everyone has finished | Safe at any point in the show |

**Our answer:** Spoiler Fog tracks each user's progress in every show they follow. Users who haven't reached a certain point won't see posts or comments from users who have. *Later*, we plan to add AI scanning of posts to catch anything that might count as a spoiler.

---

## 03 — Scope

> *Start small. Prove the idea. Then grow.*

### The first version
The smallest version that shows the core idea: **your progress decides what you see.**

| # | Feature |
|:---:|---|
| 1 | A small fixed list of shows (3–5, entered by hand) |
| 2 | Simple sign-in (just a username) |
| 3 | Set which episode you're on, per show |
| 4 | Write a post tagged with an episode |
| 5 | A feed where posts beyond your episode are fogged |

### Next

| Media | How progress works |
|---|---|
| **Movies** | Counted as a whole: watched or not watched. No minutes or seconds. |
| **Books** | Chapters work like episodes. Each is a small closed arc: you know everything up to it, nothing past it. |
| **Games** | *Not decided yet.* |

### Left out for now

| Feature | | Feature |
|---|---|---|
| AI spoiler detection | | Notifications |
| Comments and replies | | Reporting and moderation |
| Revealing a fogged post | | Images in posts |
| Searching all shows (TMDB API) | | Editing or deleting posts |
| Movies, books and games | | Profile pages |
| Real accounts (passwords, email, Google) | | Mobile app |
| Likes, reactions, following users | | Polished design |

---

## 04 — User Stories

> *"As a ___, I want ___ so that ___."*

### Who are the users?

| The Weekly Viewer | The Late Binger | The Finisher |
|---|---|---|
| Watches each episode as it comes out and wants to talk about it right away. | Starts a show years later and wants to join old discussions without seeing the ending. | Has seen everything and wants to post freely without ruining it for others. |

### What do they want to do?

> **Story 1 — Sign in**
> As a user, I want to sign in with just a username so that my progress and posts are saved.
>
> **Done when:** I can type a username and see my feed. Next time, the same username brings back my progress.

> **Story 2 — Pick a show**
> As a user, I want to choose shows from the list so that I only see discussions I care about.
>
> **Done when:** I can pick one or more shows, and my feed only shows posts about those shows.

> **Story 3 — Set my progress**
> As a user, I want to mark which episode I'm on so that I only see safe posts.
>
> **Done when:** I can choose a season and episode for each show, and change it at any time.

> **Story 4 — Write a post**
> As a user, I want to post about an episode so that only people who've seen it can read it.
>
> **Done when:** every post has a show and an episode. The episode starts at my progress, and I can't pick one later than my own.

> **Story 5 — See a safe feed**
> As a user, I want my feed to fog posts beyond my progress so that I can scroll without fear.
>
> **Done when:** posts past my episode show only *"Spoiler for S2E5 — you're at S2E3"*, with none of their text.

---

## 05 — Fog Rules

> *The heart of the app.*

- [ ] How does a user mark their progress?
- [ ] How is a post tagged with a point in the story?
- [ ] Exactly when is a post visible, and when is it fogged?
- [ ] What does a fogged post look like: fully hidden, or a fogged card?
- [ ] Can a user reveal a fogged post? How?
- [ ] What happens if a post is tagged wrong?

---

## 06 — Tech Stack

> *What we're building it with, and why.*

| Layer | Tool | Why? |
|---|---|---|
| **Frontend** | React + Vite (TypeScript) | The app is behind a sign-in, so it doesn't need search-engine pages. A single-page app is the simplest fit, and the club starter already uses it. |
| **Backend** | Node.js + Express (TypeScript) | We need our own server because fogged posts must be filtered there and never reach the browser. Express is small and uses the same language as the frontend. |
| **Database** | PostgreSQL | Our data points to other data: users follow shows, posts belong to shows, comments belong to posts. The fog check ("post episode ≤ my progress") is a simple SQL query. |
| **Show data** | A short list entered by hand | The first version has only 3–5 shows. Searching all shows through the TMDB API comes later. |
| **Hosting** | *Not decided yet* | |

- [ ] What do we use for each layer? *(hosting still open)*
- [x] Where does show/episode data come from?
- [x] Why did we pick each one?

---

## 07 — Data Model

> *The pieces we store and how they connect.*

- [ ] What are the main things we store (users, shows, posts…)?
- [ ] What fields does each one need?
- [ ] How are they connected?

---

## 08 — Milestones

> *From empty repo to the first spoiler-free conversation.*

| # | Milestone | Due | Who |
|:---:|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |

- [ ] What gets built first?
- [ ] What are the steps after that?
- [ ] When is each step due, and who works on it?

---

## 09 — Open Questions

> *Things we still need to decide as a club.*

| Question | Who decides | By when |
|---|---|---|
| | | |
| | | |

- [ ] What haven't we decided yet?
- [ ] Who decides, and by when?

---

*Spoiler Fog · Stay in the fog until you're ready.*
