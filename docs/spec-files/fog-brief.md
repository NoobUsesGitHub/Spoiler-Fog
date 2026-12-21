# Fog: Project Brief

> Working name: **Fog** (also called "Spoiler Fog"). Spoiler-safe discussion for books, TV series and movies, gated by each person's progress.
>
> **This is background and long-term vision.** For the current scope, the stack and the data model, `fog-prd.md` wins (sections 03, 06 and 07). Stack, as of PRD v0.3: **PERN** (PostgreSQL, Express, React, Node.js, all TypeScript), on the club starter's frontend (Redux Toolkit / RTK Query, not TanStack Query).

---

## 1. Context

- **Framework:** a Dev club project. The goal is to learn **React + TypeScript**.
- **Constraints:** solo, about one semester (can continue afterwards), with **its own backend** (a full-stack project).
- **The club's bar** (from the mentor's feedback on an earlier idea):
  1. **"Enough meat":** real full-stack problems (permissions, real-time, background jobs, external APIs, complex data modeling), not just CRUD.
  2. **"Not something a chatbot already does":** if one prompt to a chatbot solves the need, the idea gets rejected.
- Fog passes both: visibility is filtered on the server, and the value comes from many people at different points in a story, not from answering a question.

---

## 2. The idea

Each user records **where they are** in a book, series or movie, and sees **only discussions, reactions and theories up to their own point**. Comments from people further ahead are "from the future" and unlock automatically when you reach them. Friends' progress bars update live.

**The core mechanic:** every person sees a different version of the same discussion, depending on their position in the story.

---

## 3. Competition (checked Nov 2026)

| App | What it has | Gaps / complaints |
|---|---|---|
| **StoryGraph** (books) | Buddy reads: comments open only once you've logged enough progress | Different editions break the gating (40% ≠ 40%); rereaders are locked out of comments they've already passed; different formats (print/ebook/audio) get out of sync |
| **Fable** (books + TV) | The closest: spoiler-free chapter rooms and episode rooms, book clubs and TV clubs | Books that aren't in their catalog have no structure; the user decides when to enter a room |
| **TV Time** (TV) | Episode comments hidden until marked as watched | **Shut down on July 15, 2026**, which leaves a gap for TV |
| **Bantr** (TV) | Pick where you are in a series, spoiler-free discussions | Small, TV only |

**Takeaway:** the basic mechanic exists. The value is in the **twists**, which solve what those apps' users complain about.

---

## 4. The twists (pick 1–2 as the core)

1. **Story timeline instead of page numbers.** Each work gets a timeline (chapters/scenes/episodes), and comments attach to a *point on the timeline*. Each edition, audiobook timestamp or episode maps onto it. This fixes the most common complaint.
2. **Fog across media.** A comment can depend on progress in *several* works: a book plus its TV adaptation, a shared universe (like the Cosmere), or a movie franchise. You only see what's safe on every axis.
3. **Sealed theories.** You write a prediction at chapter 12 and seal it until chapter 30. When readers get there it opens automatically, and people vote on whether it came true. There's a reputation score for the best predictors. This is the clever mechanic and the reason to come back.
4. **Live and replay.** Live rooms for episode premieres with real-time reactions. For movies, reactions are pinned to the exact second and pop up for whoever watches later.
5. **Spoiler guard.** Before publishing, checks whether a comment mentions things that are revealed later in the timeline (see section 6).

**Current recommendation:** core = **1 (timeline) + 3 (sealed theories)**, with 4 and 5 as stretch goals.

---

## 5. The key visibility rule: the "author's horizon"

By default, a comment unlocks at **the furthest point its author had reached when writing it**, not at the point it was posted under:

```
visibleFrom = max(anchorPoint, authorProgressAtWriteTime)
```

- Someone at chapter 40 who comments in the chapter 10 discussion is hidden from readers until they reach chapter 40.
- Only when an advanced author explicitly marks a comment as "safe for chapter 10" is there any leak risk. **Only those comments go through the spoiler guard.**
- Filtering happens **in the query on the server**. The client never receives content it isn't allowed to see.

---

## 6. Spoiler guard: design

**The principle:** it can't be exact, and doesn't need to be. The section 5 rule removes most of the risk, and the guard is a *warning*, not a judge.

### The knowledge base: `SpoilerFact`
Facts and terms, each tied to the point in the timeline where it's first revealed. **The book's own text is never ingested** (copyright, and there's no access to it anyway).

Sources:
- **TMDB:** characters and guest stars per episode → "character X first appears in S2E5".
- **Fan wikis:** "first appearance" fields and chapter/episode summaries (e.g. Coppermind). **Check each wiki's license before use.**
- **The community:** whoever finishes a work adds facts, with votes for accuracy.
- **Reports:** every "this spoiled me" report becomes a new fact.

### Detection in layers (cheap → expensive)
1. **Term matching:** names and aliases (Kelsier = "the Survivor") that first appear after the reader's point.
2. **Semantic similarity:** embedding the comment and comparing it with later facts (pgvector).
3. **LLM only for borderline cases:** given the specific facts found and asked "does this comment reveal them?". It decides only from what it was given, never from its own memory of the book.

### UX and measurement
- A false positive = a prompt: "this might spoil chapter 30+. Lock it until then?" The author decides.
- Measurement: label about 100 real comments and track precision/recall.

---

## 7. Data model (draft)

```ts
type WorkType = "book" | "series" | "movie";

type Work = {
  id: string;
  type: WorkType;
  title: string;
  externalIds: { tmdb?: number; openLibrary?: string };
  universeId?: string;            // for fog across media / shared universes
};

// A point on the story's canonical timeline
type StoryPoint = { workId: string; position: number }; // chapter/scene/episode index

type TimelineEntry = {
  workId: string;
  position: number;
  label: string;                  // "Chapter 12" / "S02E05"
};

// Maps an edition or format onto the canonical timeline (twist 1)
type Edition = {
  id: string;
  workId: string;
  format: "print" | "ebook" | "audio" | "broadcast";
  mapping: Array<{ editionMarker: string; position: number }>; // page/timestamp → position
};

type Progress = {
  userId: string;
  workId: string;
  position: number;
  updatedAt: Date;
};

type Comment = {
  id: string;
  authorId: string;
  anchor: StoryPoint;
  visibleFrom: StoryPoint;        // max(anchor, author progress) unless claimedSafe
  claimedSafe: boolean;           // author says "safe for anchor", so the spoiler guard runs
  body: string;
  createdAt: Date;
};

type Theory = {
  id: string;
  authorId: string;
  writtenAt: StoryPoint;
  sealedUntil: StoryPoint;        // unlocks automatically
  body: string;
  votes: { userId: string; cameTrue: boolean }[];
};

type SpoilerFact = {
  id: string;
  revealedAt: StoryPoint;
  terms: string[];                // names + aliases
  statement: string;              // "Kelsier dies at the end of the book"
  embedding?: number[];
  source: "tmdb" | "wiki" | "community" | "report";
  confidence: number;             // from votes and reports
};

// On hold (not in current scope):
// type Group = { id: string; name: string; workIds: string[]; memberIds: string[] };
```

The visibility query (concept, PostgreSQL, using the tables in PRD section 07):

```sql
-- $1 = viewer's user id, $2 = show id
SELECT p.*, e.episode_order
FROM posts p
JOIN episodes e ON e.id = p.episode_id
LEFT JOIN user_progress up ON up.user_id = $1 AND up.show_id = p.show_id
LEFT JOIN episodes ve ON ve.id = up.episode_id
WHERE p.show_id = $2
  AND (p.user_id = $1 OR e.episode_order <= ve.episode_order);
-- This returns only visible posts. A fogged post still needs a card, so the real
-- query returns it too, without its body (only id, show and episode).
-- Later (fog up): compare COALESCE(p.fog_override_order, e.episode_order).
```

---

## 8. Scope

| Tier | When | Contents |
|---|---|---|
| **MVP** | Weeks 1–6 | Login, works with a timeline, progress updates, comments with the "author's horizon" rule (filtered on the server), **deployed** |
| **v1** | Weeks 7–11 | Sealed theories + automatic unlocking (scheduled job) + voting, friends' progress bars and discussion in real time |
| **On hold** | Not scheduled | Groups (watch-alongs with members' progress). Decision, Dec 2026: not now |
| **Stretch** | Week 12+ / after the semester | Edition/audiobook mapping, fog across media, spoiler guard (terms → embeddings → LLM), live premiere rooms, replay for movies |

**Practical recommendation:** start with **TV series**, because TMDB provides the episode structure for free. For books, Open Library has no chapter data, so chapters have to be entered manually or by the community. Add books after the core works.

### Rough weekly plan
1. Weeks 1–2: monorepo setup, DB schema, auth
2. Weeks 3–4: importing works and timelines from TMDB, progress screen
3. Weeks 5–6: gated posts and comments, **MVP deploy**
4. Weeks 7–9: sealed theories, unlock job, voting
5. Weeks 10–11: real-time (progress + discussion)
6. Weeks 12–13: polish, tests on the visibility logic, demo prep

---

## 9. Stack (PERN, on the club starter)

- **Frontend:** Vite + React 19 + TypeScript, React Router v7, Redux Toolkit + RTK Query, Tailwind v4 + shadcn/ui, React Hook Form + Zod, socket.io-client
- **Backend:** Node 24 + Express 5 + TypeScript (tsx), helmet, cors
- **Database:** PostgreSQL (decided in PRD v0.3, replacing the starter's MongoDB). How the code talks to it (plain `pg`, Prisma or Drizzle) is still open: PRD section 09, question 1.
- **Later:** a Socket.IO server for real-time; a job scheduler (for example pg-boss or node-cron) for sealed theories; pgvector or a separate store for the spoiler guard
- **External APIs:** TMDB (series/movies, needs attribution), Open Library (books)

---

## 10. "The meat" (what to tell the club)

- Visibility filtering on the server across several dimensions (progress, works, author's horizon)
- A complex data model: work → timeline → editions
- Scheduled jobs (unlocking theories)
- Real-time sync (progress, discussion)
- Integration with external APIs (TMDB, Open Library), with messy data
- Stretch: vector search and a layered spoiler-detection system

---

## 11. Risks

- **Empty community (cold start):** seed it with friends and a niche community (e.g. Cosmere fans).
- **Edition mapping** is complex, which is why it's a stretch goal.
- **Copyright:** never store book text; check wiki licenses; show TMDB attribution.
- **Scope creep:** five twists is too many. Stick to the core.

---

## 12. The pitch sent to the mentor (Hebrew)

> היי, יש לי רעיון חדש:
>
> Fog – דיונים על ספרים וסדרות בלי ספוילרים. כל משתמש מעדכן איפה הוא אוחז, ורואה רק תגובות עד הנקודה שלו. תגובות של מי שמקדים נפתחות כשמגיעים אליהן, ואפשר לנעול ניחושים שנפתחים אוטומטית בהמשך.
>
> הבשר: סינון תוכן בצד השרת לפי התקדמות, real-time, משימות מתוזמנות, מודל נתונים של ציר זמן, ואינטגרציה עם TMDB ו-Open Library.

---

## 13. Open decisions

- [ ] Which twists are the core (recommendation: timeline + sealed theories)
- [ ] TV first or books first (recommendation: TV, via TMDB)
- [x] Database and server: PostgreSQL + Express (PRD v0.3)
- [ ] Plain `pg`, Prisma or Drizzle (PRD section 09, question 1)
- [ ] WebSockets or SSE
- [ ] Final product name
- [ ] The mentor's feedback on the pitch

---

## Sources (competition research)

- StoryGraph roadmap on buddy reads and spoilers: https://roadmap.thestorygraph.com/requests-ideas/posts/add-visible-comments-to-buddy-reads
- Fable: https://apps.apple.com/us/app/fable-books-tv/id1488170618
- TV Time (discontinued): https://en.wikipedia.org/wiki/TV_Time
- Bantr: https://apps.apple.com/app/id1636930396
