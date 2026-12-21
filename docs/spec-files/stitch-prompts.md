# Fog: Stitch prompts

Ready-to-paste prompts for Google Stitch: one per screen. Each one combines your sketch with what was missing from it, based on `fog-overview.pdf`.

## How to use

- **Order:** 0 Style (or 0B Forest) → 4 Series page → 3 Home → 5 Post page → 2 Search → 1 Login → 6 Profile → 8 Modals. (7 Group is on hold.)
  The series page defines the look, so the rest follow it.
- **Screens with a sketch** (Login, Home, Search, Series, Profile): upload the sketch **and** paste the prompt. The prompt carries what the sketch doesn't show (fog, progress, episode tags).
- **Screens without a sketch** (Post, Modals): paste the text only (Standard mode, which exports to Figma reliably).
- **Desktop first** (1440px wide). Once a screen looks right, ask for the mobile version (see the end).
- **Iterate small:** one change per message ("make the fog band softer", "move Update progress next to the bar").
- **Same fake data everywhere:** *Harbor Lights* (3 seasons: S1 = 8 episodes, S2 = 8, S3 = 6), *Night Shift*, *The Long Coast*. Users: `mira`, `dan_k`, `jo`. The logged-in user is at **S2E4** of Harbor Lights.

---

## 0. Global style (send first)

```
Design system for "Fog", a web app for spoiler-safe discussion of TV series. Each user sets how far they've watched, and only sees posts up to that point.

Look and feel: calm and readable, made for long discussions. Generous spacing, clear sans-serif type (Inter or similar), 12px rounded corners, subtle 1px borders, very light shadows. Slate/grey neutral base. ONE accent color, a soft teal, used only for progress: progress bars, the current-episode pill, and the "Watched next episode" button. Light theme first; dark theme later.

Episode tags: small rounded pills like "S2E4".

Signature element, "the fog": locked content is shown as a soft, blurred, misty band (frosted-glass gradient with gentle grain) with a short centered label and a small cloud or lock icon, for example "14 posts unlock as you watch". It never looks like an empty or broken area, and there is never readable hidden text behind it.

Top bar on every logged-in screen: "Fog" logo left, search field center ("Search series..."), "+ New post" button, avatar menu right.
```

---

## 0B. Alternative style: Forest (send instead of 0, in a new Stitch project, to compare)

```
Design system for "Fog", a web app for spoiler-safe discussion of TV series. Each user sets how far they've watched, and only sees posts up to that point. Mood: a quiet forest at dawn, with mist rolling between the trees. Calm, warm, made for long discussions. Not a nature or camping brand: the forest is in the colors and textures, not in leaf icons.

Colors, light theme:
- Background: parchment #F4F1EA. Cards and surfaces: #FBFAF6, with 1px borders in #DCD8CC.
- Text: deep forest ink #1F2A24. Secondary text: lichen grey #5E6B62.
- Primary accent, used only for progress (progress bars, current-episode pill, "Watched next episode" button): pine green #2F6B4F, hover #24553E.
- Secondary accent for small highlights and tags: moss #7A9A5B.
- Warm neutral for avatars and badges: bark #8A6A4F.
- Warning (moving progress backward): lantern amber #C98A3A. Error: rust #B5533C.

Colors, dark theme: background night forest #121A16, surfaces #1A241F, borders #2C3832, text #E6EDE7, secondary text #9AA89F, progress accent fern #6FB28A.

Type: headings in a soft serif with character (Fraunces or Lora), body in a clean sans-serif (Inter). Generous spacing, 12px rounded corners, very light shadows.

Episode tags: small rounded pills, moss outline with dark text, like "S2E4".

Signature element, "the fog": locked content looks like morning mist between trees. A soft, blurred, sage-white band (#DDE5DE fading to transparent, gentle grain), with a short centered label like "14 posts unlock as you watch" and a small cloud icon. In dark mode the mist is a smoky #2A3530. It never looks empty or broken, and there's never readable text behind it.

Optional texture: a very faint tree-line silhouette or topographic lines in the page header only.

Top bar on every logged-in screen: "Fog" logo left (serif), search field center ("Search series..."), "+ New post" button, avatar menu right.
```

**Then, to compare the two styles:** send the series page prompt (4) in both projects and put the results side by side.

---

## 1. Login and sign up (upload: login/signup sketch)

```
Using the Fog style (calm slate UI, one teal accent, fog bands for locked content), design the login / sign-up page from this sketch.

Above the card: the "Fog" logo and one value line: "Talk about every episode. See nothing you haven't watched." The page background is a subtle misty fog gradient.

Centered card split into two columns:
- Left, "New here? Create an account": display name, email, password, primary button "Create account", an "or" divider, then "Continue with Google".
- Right, "Welcome back": email, password, a "Forgot password?" link, primary button "Log in", "or" divider, "Continue with Google".

Also show error states: under the right column's password, "Wrong email or password" in red; under the left column's email, "This email is already registered. Log in instead?".
```

*Changes from the sketch:* Apple login dropped (it needs a paid Apple developer account); Google kept as optional. "Returning readers" → "Welcome back", because the MVP is TV.

---

## 1B. First sign-up: "What have you already watched?" (no sketch, text only)

Netflix-style onboarding, right after creating an account. With a Fog twist: every show you pick needs a *where are you* answer, because that decides what unlocks.

```
Using the Fog style, design the first screen after sign-up: a Netflix-style picker of popular shows. No top bar yet; just the Fog logo, and a progress indicator "Step 1 of 2".

Heading: "What have you already watched?" Subtext: "Pick the shows you know. Fog unlocks their discussions up to where you are."

Under it: a search field ("Find a show...") and a row of category chips: Popular (selected), Drama, Sci-Fi, Fantasy, Comedy, Crime, Anime.

Main area: a responsive grid of portrait posters (6 per row on desktop), each with its title under it. Use made-up shows with original poster art: Harbor Lights, Night Shift, The Long Coast, Wildwood, Iron Valley, Glass Orchard, The Quiet Signal, Ember Court, Northbound, Paper Moons, The Ninth Door, Low Tide Kings.

Selecting a poster: it gets a thick accent border and a check badge in the corner, and a small popover opens on it with three choices:
- "Finished it" (the poster then shows a small badge "All unlocked")
- "Still watching" (the poster then shows a progress pill, like "S2E4")
- "Want to start" (the poster then shows "From the start")

Show the screen with 4 posters already selected: Harbor Lights (Still watching, S2E4), Wildwood (Finished it, All unlocked), Night Shift (Still watching, S1E3), Glass Orchard (Want to start). Show the popover open on one more poster, The Long Coast.

Sticky bottom bar: tiny thumbnails of the selected posters, "4 shows selected", a "Skip for now" text link, and a primary button "Continue".
```

**Follow-up prompt (step 2: set the episodes):**
```
Now design "Step 2 of 2: Where are you?" It lists only the shows marked "Still watching". One row per show: poster thumbnail, title, a season dropdown and an episode dropdown (Harbor Lights: Season 2, Episode 4; Night Shift: Season 1, Episode 3), and a small preview line in the accent color: "86 posts will be unlocked for you". Below the list, a calm note: "You can change this any time. Nothing past your episode will ever be shown." Bottom: "Back" and a primary button "Start exploring".
```

**Follow-up prompt (empty state):**
```
Show the same step 1 screen when a search finds nothing: "No shows match 'harbr'." with a "Clear search" button.
```

---

## 2. Search and add a series (upload: search sketch)

```
Using the Fog style, design the "Search and add a series" screen from this sketch, with the Fog top bar.

First-time (onboarding) variant: heading "Add the first show you're watching" and a small "Skip for now" link.

A large search input with an icon, value "harbor". Results as a responsive grid of cards. Each card: poster, title, years ("2021–2024"), "3 seasons", and an "Add" button. One card is already added: instead of "Add" it shows "Added ✓" and a small teal progress bar with "S2E4".

Small footer: "Series data from TMDB".

Also show two states: loading (skeleton cards), and no results ("No series found for 'harbr'. Check the spelling.").
```

---

## 3. Home (upload: home sketch)

```
Using the Fog style, design the Home screen from this sketch, with the Fog top bar.

Left sidebar "My shows": a list of the user's series, each with a tiny poster, title and progress label ("Harbor Lights · S2E4"), and "+ Add show" at the bottom. Below it, greyed out with a "Coming soon" label: "Books" and "Movies".

Main column:
1. "Continue watching": a horizontal strip of cards (poster, title, teal progress bar, "S2E4", teal button "Watched next episode"). Shows: Harbor Lights S2E4, Night Shift S1E3, The Long Coast S3E9.
2. "Your feed" with a "Filter by show" dropdown ("All my shows" selected). Post cards, newest first. Each card: show name, episode pill ("S2E4"), title, a 2-line excerpt, author, age, comment count. Some cards have a small fog chip "3 replies locked".
   Example posts: [S2E4] Harbor Lights, "Was the lighthouse scene a flashback?", by mira, 2h, 18 comments. [S1E3] Night Shift, "Best cold open of the season", by dan_k, 5h, 6 comments.
3. At the end of the feed, a full-width fog band: "9 more posts unlock as you keep watching".

Also show the empty state for a new user: friendly illustration, "You're not following any shows yet", button "Add the first show you're watching".
```

*Changes from the sketch:* the floating "Update progress" button became a "Watched next episode" button on each card, so it's clear which series it updates. The "General / per media switch" became the feed's "Filter by show" control. Book/movie are shown as "Coming soon" because the MVP is TV only.

---

## 4. Series page: the community (upload: series/media page sketch)

```
Using the Fog style, design the series page for "Harbor Lights" from this sketch, with the Fog top bar. This is the most important screen of the product.

Header: poster, title "Harbor Lights", "3 seasons · 2021–2024". A wide teal progress bar labeled "You: S2E4". Buttons: primary teal "Watched next episode", secondary "Update progress", and "+ New post".

Tabs under the header: "Feed | By episode" (plus a disabled "Theories" tab with a small "soon" label).

Show the "By episode" view:
- "Season 1": collapsed, "All watched ✓".
- "Season 2": expanded, one row per episode with number, title, post count:
  E1 The Harbor Wakes, 34 posts. E2 Low Tide, 21 posts. E3 Signals, 15 posts.
  E4 The Keeper's Log, 12 posts, a "You are here" marker in teal, and a small fog chip "4 locked".
  E5 to E8: only the episode number is visible. The title and post count are covered by a soft fog band labeled "Locked".
- "Season 3": collapsed and fully fogged, "Locked".
```

**Follow-up prompt (same screen, the Feed tab):**
```
Now show the same page with the "Feed" tab selected: post cards newest first, each with an episode pill (S2E4, S2E2, S1E8...), title, excerpt, author, age, comment count. End the list with a fog band: "14 posts unlock as you watch".
```

**Follow-up prompt (state: series not added):**
```
Show a variant where the user hasn't added this series yet: under the header, a banner "Add Harbor Lights and set your progress to join the discussion" with an "Add and set progress" button. The whole posts area below is covered by fog.
```

---

## 5. Post page: thread (no sketch, text only)

```
Using the Fog style, design a Reddit-style post page for Fog, with the Fog top bar.

Breadcrumb: "Harbor Lights › S2E4".
The post: episode pill "S2E4", title "Was the lighthouse scene a flashback?", "by mira · 2h", body text: "I think the keeper we saw is the same one from S1E2, but younger." Actions: Reply, Share, Report.

Comment box: "Write a comment..." with a small hint under it: "Visible from S2E4, your progress."

Threaded comments with indent lines, collapse toggles, and Reply / Report actions:
- dan_k · 1h: "The coat is the same one from the first episode."
  - jo · 40m: "Good catch, and the ship's name matches too."
  - A thin fog line inside the thread: "2 replies unlock at S2E6".
- At the bottom: a fog band "3 comments unlock at S2E7".

Sort control: "Oldest | Newest".

Show a second post example with a small grey badge "Author marked safe for S2E4" next to the author name.
```

---

## 6. Profile (upload: profile sketch)

```
Using the Fog style, design the user profile page from this sketch, with the Fog top bar.

Header: large round avatar, display name "mira", "Member since March 2026", and an "Edit profile" button (own profile). A stats row: "5 watching · 12 finished · 48 posts". Button "+ Add show", which leads to search.

Sections (tabs): "Watching" | "Finished" | "Dropped".
Watching: cards with poster, title, teal progress bar and label ("Harbor Lights · S2E4", "Night Shift · S1E3").

"Recent posts": compact post rows with episode pills. A post about an episode past the viewer's progress is shown as a fog row: "Post about S3E2, unlocks at S3E2".
```

**Follow-up prompt (another user's profile):**
```
Show a variant where you are viewing someone else's profile and you're not friends: there's no Edit button, and the progress bars are replaced by a soft fog line "Progress visible to friends only".
```

---

## 7. Group page: ON HOLD

> Groups are out of the current scope. Kept here for later; don't send this to Stitch for now.

```
Using the Fog style, design a private group page for Fog, with the Fog top bar.

Header: group name "Harbor Lights watch-along", a chip with the series poster and title, "6 members", and an "Invite link" button with a copy icon.

Main section "Who's where": one row per member with avatar, name, a teal progress bar and an episode label, sorted from furthest to least far (jo S2E7, mira S2E5, you S2E4 highlighted, dan_k S2E2, ...). A thin vertical marker shows the current user's position across all the bars.

Below: "Group feed", post cards with episode pills, ending in a fog band "5 posts unlock as you watch".
```

**Follow-up prompt (states):**
```
Show two variants: (1) invited but not joined, with a top banner "mira invited you to Harbor Lights watch-along" and a "Join group" button, and the feed covered in fog. (2) An empty group: "Invite friends to start watching together" with the invite link button.
```

---

## 8. Modals (text only, one prompt each)

**Update progress**
```
Using the Fog style, design a modal "Where are you in Harbor Lights?". Season selector as pills (S1, S2, S3; S2 selected). An episode grid E1–E8: watched episodes show a check, E4 is highlighted as current, the user clicks E5. Under the grid, a teal summary line: "7 new posts will unlock". Buttons: Cancel, Save.

Variant (moving backward to S1E5): an amber warning box "Moving back to S1E5 will hide posts you haven't read past this point. Posts you've already read stay visible." Buttons: Cancel, "Move back".
```

**New post**
```
Using the Fog style, design a "New post" modal. Fields: Series (dropdown, preselected "Harbor Lights"), Episode (dropdown, default "S2E4 · your progress"), Title, Body (multi-line with simple formatting buttons). Buttons: Cancel, Post.

Variant: the user picks an earlier episode, S1E5. A checkbox appears: "This is safe for people at S1E5", with a small amber note: "Only check this if your post reveals nothing after S1E5. Otherwise it stays locked until S2E4."
```

**Report**
```
Using the Fog style, design a small "Report" modal. Radio options: "This spoiled me" (selected), "Offensive", "Other". An optional note field. Buttons: Cancel, Submit.
```

---

## 9. Optional, v1: Theories tab

```
Using the Fog style, show the "Theories" tab on the Harbor Lights series page. A "Write a theory" button. Sealed theories appear as locked cards with a wax-seal or lock icon: "Theory by mira · sealed until S2E8". Opened theories show their text plus voting: "Came true ✓ 24 | Didn't ✗ 3", with a small "Called it!" badge on the winning ones.
```

---

## After each screen

- **Mobile:** `Create the mobile version (390px wide) of this screen. Sidebar becomes a bottom tab bar; cards stack in one column.`
- **Dark theme:** `Create the dark theme version of this screen. Keep the teal accent; the fog bands become darker smoky gradients.`

## States checklist (make sure each exists)

- [ ] Login: wrong password, email already used
- [ ] Search: loading, no results, first-time onboarding
- [ ] Home: empty (no shows)
- [ ] Series: not added yet; feed + by episode
- [ ] Post: nested fog lines, "author marked safe" badge
- [ ] Profile: own vs someone else's (not friends)
- [ ] Update progress: forward + backward confirmation
- [ ] New post: "safe for an earlier episode" checkbox
