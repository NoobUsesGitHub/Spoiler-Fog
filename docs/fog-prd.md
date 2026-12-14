# Spoiler Fog — Specification Document

*Talk about your favorite shows. Never get spoiled.*

> Repo copy of the PRD. The live version is Oz's Google Doc ("PRD"). Sections 06–09 are being written by Oz.

| Version | Date | Author | Status |
|---|---|---|---|
| 0.2 | 2026-12-14 | Oz Ben Moshe | Draft |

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

| Persona | Who they are | What they fear / want |
|---|---|---|
| **The catcher-up** | Started a show years late, watching at their own pace | Any spoiler. Wants to talk about each episode as they go. |
| **The week-to-week watcher** | On the newest episode, watches as it airs | Wants to react right after watching, before the internet ruins it. |
| **The finisher** | Has seen everything | Wants to talk about the whole story, and help others without spoiling them. |
| **The rewatcher** | Watching again from the start | Wants to share "I noticed this the second time" without spoiling first-timers. |
| **The book reader** *(Next)* | Reads chapter by chapter | Same as the catcher-up, but for books. |

### Stories for the first version

Each story has **acceptance criteria** (*Given / When / Then*): that's how we know it's done.

#### A. Getting in

**US-01. Sign in with a username**
As a **new visitor**, I want to pick a username and get in, so that I can start without filling in a long form.
- *Given* the username "maya" is free, *when* I enter it and press Enter, *then* I'm signed in and see the show list.
- *Given* the username "maya" is taken, *when* I enter it, *then* I'm signed in as maya. *(First version: no passwords. See Open Questions.)*
- *Given* I'm signed in, *when* I reload the page, *then* I'm still signed in.

#### B. Tracking progress

**US-02. Set my episode**
As a **catcher-up**, I want to pick a show and set which episode I'm on, so that the app knows what's safe for me.
- *Given* I open a show, *when* I choose a season and an episode, *then* the header shows "You're at S2E3".
- *Given* I haven't set progress for a show, *when* I open it, *then* I'm asked to set it first, and every post is fogged until I do.

**US-03. Watched the next episode**
As a **week-to-week watcher**, I want a one-tap "Watched next episode" button, so that updating takes no effort.
- *Given* I'm at S2E3, *when* I tap the button, *then* I'm at S2E4, and posts tagged S2E4 unlock right away, without a reload.
- *Given* I'm at the last episode of a season, *when* I tap it, *then* I move to E1 of the next season.
- *Given* I'm at the last episode of the show, *then* the button says "Finished" and is disabled.

#### C. Posting

**US-04. Write a post tagged with an episode**
As a **viewer**, I want to write a post tagged with an episode, so that people know exactly which point in the story it's about.
- *Given* I'm at S2E3, *when* I open "New post", *then* the episode is set to S2E3 by default.
- *Given* I'm at S2E3, *then* I can pick any earlier episode, but not one I haven't reached (S2E4+ is not selectable).
- *Given* the post body is empty, *then* the Post button is disabled.
- *Given* I post, *then* my post appears at the top of the feed with its episode tag.

**US-05. Talk about the ending safely**
As a **finisher**, I want to post about the last episode, so that I can talk freely without spoiling anyone.
- *Given* I post with the tag S5E16, *then* every user below S5E16 sees it as a fogged card, and only users at S5E16 see the text.

#### D. Reading safely

**US-06. A feed that fogs what I haven't seen**
As a **catcher-up**, I want posts beyond my episode to be fogged, so that I can scroll without fear.
- *Given* I'm at S2E3 and a post is tagged S2E5, *then* I see a fogged card: "Spoiler for S2E5. Come back when you get there."
- *Given* a post is fogged for me, *then* its text is **not sent to my browser at all** (not just hidden with CSS).
- *Given* a post is tagged at or before my episode, *then* I see it normally.

**US-07. Fog lifts when I catch up**
As a **catcher-up**, I want fogged posts to unlock when I update my progress, so that the discussion grows as I watch.
- *Given* a post tagged S2E5 is fogged for me, *when* I set my progress to S2E5, *then* the post appears with its text.

**US-08. See my own posts**
As a **rewatcher**, I want to always see my own posts, so that I don't lose them if I move my progress back.
- *Given* I wrote a post tagged S3E1 and I move back to S1E1, *then* I still see my post.

### Stories for later (Next)

**US-09. "This spoiled me" (fog up)**
As a **viewer who got spoiled** by a wrongly tagged post, I want to vote to fog it up, so that people at my point are protected.
- *Given* I'm at S2E3 and see a post tagged S2E1 that spoils S3, *when* I vote "This spoiled me", *then* the post is fogged for everyone at or below S2E3 at once, and stays visible to users further ahead.

**US-10. "Needs fog" + karma**
As a **finisher**, I want to mark a wrongly tagged post as "needs fog" and say which episode it really spoils, so that others are protected and I get karma for it.
- *Given* I mark a post tagged S1E2 as "needs fog: S3E2", *when* enough users agree (see Fog Rules), *then* the post's fog point moves to S3E2, and I gain karma.

**US-11. Book chapters**
As a **book reader**, I want to discuss a book chapter by chapter, so that I can talk about my book without getting spoiled.

### Definition of Done (applies to every story)
- Works on desktop and on a mobile-width browser.
- The server never sends the text of a fogged post.
- The fog logic has automated tests (inside / exactly at / past the user's episode).
- No TypeScript errors (strict mode).

---

## 05 — Fog Rules

> *The heart of the app: what you see depends on how far you've watched.*

### How does a user mark their progress?
- Progress is **per user, per show**: pick a season, then an episode. There's also the one-tap "Watched next episode" button.
- Behind the scenes, every episode gets one running number across the whole show (`order`). For example, if season 1 has 7 episodes, S2E3 is `order = 10`. This turns every fog check into one simple comparison.
- A user can move progress backward (rewatching, or fixing a mistake).

### How is a post tagged with a point in the story?
- Every post has exactly one episode tag.
- The default is the author's current episode.
- An author can pick an **earlier** episode, but **never a later one**: you can't discuss what you haven't seen.

### Exactly when is a post visible, and when is it fogged?
For a user looking at a post in a show:

| Situation | Result |
|---|---|
| User hasn't set progress for this show | Fogged |
| `post.order` ≤ `user.order` | Visible |
| `post.order` > `user.order` | Fogged |
| The user wrote the post | Always visible |
| The post was fogged up by votes (Next) | Use the post's **fog point** instead of its tag |

```
visible = isAuthor || (progress exists && fogPoint(post) <= user.order)
fogPoint(post) = post.fogOverrideOrder ?? post.order
```

This check runs **on the server, inside the database query.** The browser only ever receives the text of visible posts.

### What does a fogged post look like: fully hidden, or a fogged card?
**A fogged card**, as in the sketch in section 01:
- It keeps its place in the feed and shows only the episode: "Spoiler for S2E5. Come back when you get there."
- No author, no text, no preview.
- It looks soft and misty, never broken or empty. Seeing that something is waiting is part of the fun, and a reason to keep watching.

### Can a user reveal a fogged post? How?
- **First version: no.** (See "Left out for now".) The only way to lift the fog is to reach the episode.
- *Later idea:* "Reveal anyway", with a confirmation step ("This is from S2E5. You're at S2E3. Show it?").

### Wrongly tagged posts: the "fog up" system (Next)
Tags are set by people, and people make mistakes. Two kinds of users can fix a wrong tag:

1. **Spoiled users vote "This spoiled me".**
   The post is fogged at once for everyone at or below that voter's episode. One vote is enough: **fogging is cheap, un-fogging is hard.** Hiding a post by mistake costs little; showing a spoiler by mistake can't be undone.
2. **Users further ahead mark "Needs fog: [episode]".**
   They know where the spoiler really is. When enough of them agree, the post's **fog point** moves to that episode, and they earn **karma** (internet points).

| Rule | Proposal |
|---|---|
| How many "needs fog" votes to move the fog point | 2 (or 1 "needs fog" + 1 "spoiled me") |
| Which episode wins when voters disagree | *Open question* (see section 09) |
| Who can vote "needs fog" | Only users whose progress is past the post's tag |
| Karma | +1 for each confirmed "needs fog" |
| Can a fog point move back down? | Not by votes. Only by a moderator (later). |

---

## 06 — Tech Stack

> *What we're building it with, and why.*

*To be written by Oz.* Guiding questions:
- What do we use for each layer (frontend, backend, database, show data, hosting)?
- Where does show/episode data come from?
- Why did we pick each one?

Note: the club starter already decides most of the stack (React + Vite + TS, Redux Toolkit / RTK Query, Tailwind + shadcn/ui, Express 5, MongoDB + Mongoose). See `CLAUDE.md`.

---

## 07 — Data Model

> *The pieces we store and how they connect.*

*To be written by Oz.* Guiding questions:
- What are the main things we store (users, shows, posts...)?
- What fields does each one need?
- How are they connected?

---

## 08 — Milestones

> *From empty repo to first spoiler-free conversation.*

*To be written by Oz.* Guiding questions:
- What gets built first?
- What are the steps after that?
- When is each step due, and who works on it?

---

## 09 — Open Questions

> *Things we still need to decide.*

*To be written by Oz.* For each: the question, and by when it must be decided.
