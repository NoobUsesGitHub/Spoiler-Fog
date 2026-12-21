# Spoiler Fog — Specification Document

*Talk about your favorite shows. Never get spoiled.*

> Repo copy of the PRD, synced from Oz's Google Doc ("PRD") on 2026-12-21. The Google Doc is the live version: if they differ, the doc wins.

| Version | Date | Author | Status |
|---|---|---|---|
| 0.3 | 2026-12-15 | Oz Ben Moshe | Draft |

---

## 01 — General Idea

> *Your progress decides what you see.*

Spoiler Fog is a **social network for talking about your favorite media without getting spoiled.** It is made for people who want a community to talk about what they are watching or reading, but keep getting spoiled by posts and fan art on sites like Reddit.

Each user picks the media they are interested in or currently watching and **marks how far they are in it.** They will not see any content from people who are further ahead.

```
┌─────────────────────────────────────────┐
│  HARBOR LIGHTS           You're at S2E3 │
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

When you talk about shows today, or just scroll through social media, **one wrong click or one scroll** can show you a spoiler you did not want to see.

Muting words and spoiler tags do not always work. They miss comments that hint at what happens later, and badly tagged fan art in unmoderated forums.

| | Today | With Spoiler Fog |
|---|---|---|
| **Feeds** | Show everything to everyone | Show only what you have reached |
| **Muting words** | Misses hints and fan art | Not needed: filtering is by progress |
| **Spoiler tags** | Say *that* it is a spoiler, not *how far in* | Every post is tagged with an exact episode |
| **Talking with friends** | Only safe once everyone has finished | Safe at any point in the show |

**Our answer:** Spoiler Fog tracks each user's progress in every show they follow. Users who have not reached a certain point will not see posts from users who have. *Later*, we plan to add AI scanning of posts to catch anything that might count as a spoiler.

---

## 03 — Scope

> *Start small. Prove the idea. Then grow.*

### The first version

The smallest version that shows the core idea: **your progress decides what you see.**

| # | Feature |
|:---:|---|
| 1 | A small fixed list of shows (3–5, entered by hand) |
| 2 | Simple sign-in (just a username) |
| 3 | Set which episode you are on, per show |
| 4 | Write a post tagged with an episode |
| 5 | A feed where posts beyond your episode are fogged |

### Next

| Media | How progress works |
|---|---|
| **Movies** | Counted as a whole: watched or not watched. No minutes or seconds. |
| **Books** | Chapters work like episodes. Each is a small closed arc: you know everything up to it, nothing past it. |
| **Games** | *Not decided yet.* |

### Left out for now

| Feature | Feature |
|---|---|
| AI spoiler detection | Notifications |
| Comments and replies | Reporting and moderation |
| Revealing a fogged post | Images in posts |
| Searching all shows (TMDB API) | Editing or deleting posts |
| Movies, books and games | Profile pages |
| Real accounts (passwords, email, Google) | Mobile app |
| Likes, reactions, following users | Polished design |

---

## 04 — User Stories

> *"As a ___, I want ___ so that ___."*

### Who are the users?

| Persona | Who they are | What they fear or want |
|---|---|---|
| **The catcher-up** | Started a show years late, watching at their own pace | Any spoiler. Wants to talk about each episode as they go. |
| **The week-to-week watcher** | On the newest episode, watches as it airs | Wants to react right after watching, before the internet ruins it. |
| **The finisher** | Has seen everything | Wants to talk about the whole story, and help others without spoiling them. |
| **The rewatcher** | Watching again from the start | Wants to share "I noticed this the second time" without spoiling first-timers. |
| **The book reader** *(Next)* | Reads chapter by chapter | Same as the catcher-up, but for books. |

### Stories for the first version

#### A. Getting in

**US-01. Sign in with a username**
As a **new visitor**, I want to pick a username and get in, so that I can start without filling in a long form.
- *Given* the username "maya" is free, *when* I enter it and press Enter, *then* I am signed in and see the show list.
- *Given* the username "maya" is taken, *when* I enter it, *then* I am signed in as maya. *(First version: no passwords)*
- *Given* I am signed in, *when* I reload the page, *then* I am still signed in.
- *Given* I enter a username with other characters (like "mira!"), or one shorter than 3 or longer than 20 characters, *then* I see "Usernames can only use letters, numbers and _" and I am not signed in.

**US-12. First-time setup**
As a **new user**, I want to pick the shows I know and where I am in each right after I sign in for the first time, so that the app is useful from the first minute.
- *Given* I signed in for the first time, *then* I see the starter shows and can mark each one "Finished it", "Still watching" or "Want to start".
- *Given* I marked a show "Still watching", *when* I continue, *then* I pick my season and episode for it.
- *Given* I marked a show "Finished it", *then* every post in it is unlocked for me. *Given* I marked it "Want to start", *then* every post in it is fogged.
- *Given* I am about to finish, *then* I see how many posts will be unlocked for me.
- *Given* I press "Skip for now", *then* I land on the home feed without following any show.

#### B. Tracking progress

**US-02. Set my episode**
As a **catcher-up**, I want to pick a show and set which episode I am on, so that the app knows what is safe for me.
- *Given* I open a show, *when* I choose a season and an episode, *then* the header shows "You're at S2E3".
- *Given* I have not set progress for a show, *when* I open it, *then* I am asked to set it first, and every post is fogged until I do.

**US-03. Watched the next episode**
As a **week-to-week watcher**, I want a one-tap "Watched next episode" button, so that updating takes no effort.
- *Given* I am at S2E3, *when* I tap the button, *then* I am at S2E4, and posts tagged S2E4 unlock right away, without a reload.
- *Given* I am at the last episode of a season, *when* I tap it, *then* I move to E1 of the next season.
- *Given* I am at the last episode of the show, *then* the button says "Finished" and is disabled.

#### C. Posting

**US-04. Write a post tagged with an episode**
As a **viewer**, I want to write a post tagged with an episode, so that people know exactly which point in the story it is about.
- *Given* I am at S2E3, *when* I open "New post", *then* the episode is set to S2E3 by default.
- *Given* I am at S2E3, *then* I can pick any earlier episode, but not one I have not reached (S2E4 and later cannot be selected).
- *Given* the post body is empty, *then* the Post button is disabled.
- *Given* I post, *then* my post appears at the top of the feed with its episode tag.

**US-05. Talk about the ending safely**
As a **finisher**, I want to post about the last episode, so that I can talk freely without spoiling anyone.
- *Given* I post with the tag S5E16, *then* every user below S5E16 sees it as a fogged card, and only users at S5E16 see the text.

#### D. Reading safely

**US-06. A feed that fogs what I have not seen**
As a **catcher-up**, I want posts beyond my episode to be fogged, so that I can scroll without fear.
- *Given* I am at S2E3 and a post is tagged S2E5, *then* I see a fogged card: "Spoiler for S2E5. Come back when you get there."
- *Given* a post is fogged for me, *then* its text is **not sent to my browser at all**, not just hidden on the page.
- *Given* a post is tagged at or before my episode, *then* I see it normally.

**US-07. Fog lifts when I catch up**
As a **catcher-up**, I want fogged posts to unlock when I update my progress, so that the discussion grows as I watch.
- *Given* a post tagged S2E5 is fogged for me, *when* I set my progress to S2E5, *then* the post appears with its text.

**US-08. See my own posts**
As a **rewatcher**, I want to always see my own posts, so that I do not lose them if I move my progress back.
- *Given* I wrote a post tagged S3E1 and I move back to S1E1, *then* I still see my post.

### Stories for later (Next)

**US-09. "This spoiled me" (fog up)**
As a **viewer who got spoiled** by a wrongly tagged post, I want to vote to fog it up, so that people at my point are protected.
- *Given* I am at S2E3 and see a post tagged S2E1 that spoils season 3, *when* I vote "This spoiled me", *then* the post is fogged at once for everyone at or below S2E3, and stays visible to users further ahead.

**US-10. "Needs fog" and karma**
As a **finisher**, I want to mark a wrongly tagged post as "needs fog" and say which episode it really spoils, so that others are protected and I get karma for it.
- *Given* I mark a post tagged S1E2 as "needs fog: S3E2", *when* enough users agree (see Fog Rules), *then* the post's fog point moves to S3E2, and I gain karma.

**US-11. Book chapters**
As a **book reader**, I want to discuss a book chapter by chapter, so that I can talk about my book without getting spoiled.

### Definition of Done (applies to every story)
- Works on desktop and on a mobile-width browser.
- The server never sends the text of a fogged post.
- The fog logic has automated tests: before, exactly at, and past the user's episode.
- No TypeScript errors (strict mode).

---

## 05 — Fog Rules

> *The heart of the app: what you see depends on how far you have watched.*

### How does a user mark their progress?
- Progress is **per user, per show**: pick a season, then an episode. There is also the one-tap "Watched next episode" button.
- Behind the scenes, every episode gets one running number across the whole show (`order`). If season 1 has 7 episodes, S2E3 is `order = 10`. Every fog check becomes one simple comparison.
- A user can move progress backward (rewatching, or fixing a mistake).

### How is a post tagged with a point in the story?
- Every post has exactly one episode tag.
- The default is the author's current episode.
- An author can pick an **earlier** episode, but **never a later one**: you cannot discuss what you have not seen.

### Exactly when is a post visible, and when is it fogged?

| Situation | Result |
|---|---|
| The user has not set progress for this show | **Fogged** |
| Post episode is at or before the user's episode | **Visible** |
| Post episode is after the user's episode | **Fogged** |
| The user wrote the post | **Always visible** |
| The post was fogged up by votes (Next) | Use the post's **fog point** instead of its tag |

```
visible  = isAuthor || (progress exists && fogPoint(post) <= user.order)
fogPoint = post.fogOverrideOrder ?? post.order
```

This check runs **on the server, inside the database query.** The browser only ever receives the text of visible posts.

### What does a fogged post look like?
**A fogged card**, as in the sketch in section 01:
- It keeps its place in the feed and shows only the episode: "Spoiler for S2E5. Come back when you get there."
- No author, no text, no preview.
- It looks soft and misty, never broken or empty. Seeing that something is waiting is part of the fun, and a reason to keep watching.

### Can a user reveal a fogged post?
- **First version: no** (see "Left out for now"). The only way to lift the fog is to reach the episode.
- *Later idea:* "Reveal anyway", with a confirmation step ("This is from S2E5. You're at S2E3. Show it?").

### Wrongly tagged posts: the "fog up" system (Next)
Tags are set by people, and people make mistakes. Two kinds of users can fix a wrong tag:

- **Spoiled users vote "This spoiled me".** The post is fogged at once for everyone at or below that voter's episode. One vote is enough: **fogging is cheap, un-fogging is hard.** Hiding a post by mistake costs little; showing a spoiler by mistake cannot be undone.
- **Users further ahead mark "Needs fog: [episode]".** They know where the spoiler really is. When enough of them agree, the post's **fog point** moves to that episode, and they earn **karma** (internet points).

| Rule | Proposal |
|---|---|
| How many "needs fog" votes move the fog point | 2 (or 1 "needs fog" plus 1 "spoiled me") |
| Which episode wins when voters disagree | *Open question* (see section 09) |
| Who can vote "needs fog" | Only users whose progress is past the post's tag |
| Karma | +1 for each confirmed "needs fog" |
| Can a fog point move back down? | Not by votes. Only by a moderator (later). |

---

## 06 — Tech Stack

> *What we are building it with, and why.*

We're using the **PERN** stack: **P**ostgreSQL, **E**xpress, **R**eact and **N**ode.js, all written in **TypeScript**.

| Layer | Tool | Why? |
|---|---|---|
| Frontend | React + Vite | We're learning React this semester, and Vite makes it fast to set up and run. The app is used after signing in, so we don't need server-side rendering. |
| Backend | Node.js + Express | It's the same language as the frontend, so the whole project is TypeScript. Fog needs its own server: fogged posts are filtered there and never reach the browser. |
| Database | PostgreSQL | Our data is relational: users have progress in shows, and posts belong to a show and an author. The fog check ("is this post's episode at or before mine in this show?") is one simple SQL query. |
| Show data | A short list entered by hand | The first version has only 3–5 shows. Searching all shows through the TMDB API comes later. |

---

## 07 — Data Model

> *The pieces we store and how they connect.*

![Data model: users, shows, episodes, user_progress, posts](data-model.png)

We store five tables. Shows and users are the two anchors. Progress and posts connect them, and every progress row and every post points at one exact episode.

| Table | What it stores | Key rules |
|---|---|---|
| **shows** | The shows people can discuss: title and poster. | 3–5 shows, entered by hand. |
| **episodes** | Every episode of every show: season, episode number, title, and its running order across the whole show. | A show can't have two "S2E3" episodes, or two episodes with the same order. |
| **users** | Everyone who signed in: username and when they joined. | Usernames are unique, 3–20 characters, and use only letters, numbers and _. |
| **user_progress** | The last episode each user watched in each show. | One row per user per show. A row here means the user follows the show. |
| **posts** | What users write: author, show, the episode it's tagged with, an optional title, the text, and when it was posted. | The text can't be empty. |

Columns, as in the diagram (PK = primary key, FK = foreign key, NN = not null):

| Table | Columns |
|---|---|
| **users** | `id` integer PK · `username` varchar NN, unique · `created_at` timestamptz NN |
| **shows** | `id` integer PK · `title` varchar NN · `poster_url` varchar |
| **episodes** | `id` integer PK · `show_id` integer NN → shows · `season_number` integer NN · `episode_number` integer NN · `title` varchar · `episode_order` integer NN |
| **user_progress** | `user_id` integer NN → users · `show_id` integer NN → shows (PK is the pair) · `episode_id` integer NN → episodes |
| **posts** | `id` integer PK · `user_id` integer NN → users · `show_id` integer NN → shows · `episode_id` integer NN → episodes · `title` varchar · `body` text NN · `created_at` timestamptz NN |

### How the fog check uses this

Every episode has a running number, its **order** (if season 1 has 7 episodes, S2E3 is order 10). Progress and posts both point at an episode, so the fog check compares two numbers: the post's episode order and the viewer's episode order in the same show. If the viewer has no progress row for that show, the post is fogged.

### Rules the server checks

The diagram can't enforce these, so the server checks them before saving:

- **The episode belongs to the show.** A post or progress row for Harbor Lights can't point at an episode from another show.
- **No posting from the future.** A post can't be tagged with an episode later than the author's own progress.

### Added later (Next)

- **Fog up:** posts get a fog point (`fog_override_order`), plus a table for "This spoiled me" and "Needs fog" votes.
- **Comments, books and movies:** new tables once they're in scope.

---

## 08 — Milestones

> *From empty repo to first spoiler-free conversation.*

Solo project: every milestone is mine (Oz). Dates are in semester weeks until the semester dates are confirmed.

| # | Milestone | What is in it | Due |
|:---:|---|---|---|
| 1 | **Skeleton** | Repo from the club starter; React + Vite app; Express server; PostgreSQL running locally; the five tables created; seed data with 3–5 shows and their episodes; the app lists the shows from the database | Week 2 |
| 2 | **Sign in and progress** | Username sign-in (US-01); first-time setup (US-12); show page; set progress and "Watched next episode" (US-02, US-03) | Week 4 |
| 3 | **Posts and fog** | New post with an episode tag (US-04, US-05); feed with fog cards (US-06 to US-08); fog check inside the SQL query; tests for the fog rule. **First spoiler-free conversation.** | Week 7 |
| 4 | **Deploy and demo** | Deployed; works at mobile widths; demo data (users and posts at different episodes); a short demo script for the club | Week 9 |

### What gets built first?

The fog check (milestone 3) is the riskiest and most important part. Everything before it exists to make it possible.

### After the first version

1. Fog-up votes and karma (US-09, US-10)
2. Comments and replies, with the same fog rules
3. TMDB search: any show
4. Movies (watched / not watched), then books (chapters)
5. Real accounts (passwords or Google)

---

## 09 — Open Questions

> *Things we still need to decide.*

| # | Question | Options and notes | By when |
|:---:|---|---|---|
| 2 | How does the code talk to PostgreSQL? | Plain `pg` (write the SQL myself), Prisma, or Drizzle. | Before milestone 1 |
| 3 | Which 3–5 shows go in the seed data? | Well-known shows with clear twists, so the demo makes sense. | Before milestone 1 |
| 5 | How do we store "Want to start" (following a show before episode 1)? | `user_progress.episode_id` is required, so: allow it to be empty, or add a "before S1E1" position (order 0). | Before milestone 2 |
| 6 | If an author further ahead tags an early episode, should the post fog at the author's own progress? | **A:** Trust the tag, and fix mistakes with fog-up votes (current design). **B:** "Author's horizon": the post fogs at the author's progress unless they mark it "safe for S1E2". B is safer; A is simpler. | Before milestone 3 |
| 7 | When a user moves progress back, should posts they already read stay visible? | Rewatchers may want them; catcher-ups who set the wrong episode by mistake may not. | Before milestone 3 |
| 8 | Where do we host the demo? | My home server (Docker Compose), or a free tier (for example Render for the server and Neon for PostgreSQL). | Before milestone 4 |
| 9 | When "needs fog" voters disagree (S3E2 vs S3E5), which episode wins? | **Lowest:** more people see the post, but viewers at S3E2–S3E4 could still be spoiled. **Highest:** safest, but one troll can hide a post for long. Middle path: highest, once 2 voters agree. | Before fog-up votes |
| 10 | What is karma for? | Just a number on the profile, or does it unlock something (like votes counting more)? | Before fog-up votes |
| 11 | How does progress work for games? | Chapters, quests, a percentage, or not supported. | Later |
