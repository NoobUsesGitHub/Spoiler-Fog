# Login page: shaping notes

## Scope

The `/login` page, frontend only. It's a username-only sign-in (PRD US-01) styled after `docs/design/mockups/login.png`. Submitting stores the username in Redux, persists it to localStorage and navigates to `/`. No backend in this phase.

## Decisions

- **We use the design's look, not its fields.** The Figma export is a generic login (email, password, Google, sign-up and log-in panels). The PRD's first version is username-only, so the page has one card with one Username field. Real accounts stay out of scope (PRD "Out for now").
- **Validation follows US-01:** 3–20 characters, letters, numbers and `_` only. The message is "Usernames can only use letters, numbers and _". The error looks like the design's: a red input border plus a red message with an alert icon.
- **Button color:** palette.md wins over the design. Green (`primary`) means the viewer's progress only, so the submit button is `secondary` or `outline`, not solid green.
- **Submit:** `signIn(username)` goes into the user slice. `store.subscribe` saves it to localStorage (`fog.username`), and the page navigates to `/`. Reload keeps you signed in. It can be swapped for RTK Query when the backend exists.
- **Starter code is adapted, not deleted.** `User` becomes `{ username }`, and `user.slice` gets `signIn`/`signOut` with `username: string | null`.
- **Who writes what:** Claude does the setup (types, slice, persistence, Zod schema, strings). Oz writes `Login.tsx` from a task list, then Claude reviews it.
- **Out of scope:** route guards, sign-out UI, dark-mode `bg-fog-mist`, replacing the starter `Home`, and any backend.

## Context

- **Visuals:** `visuals/loginPage.png` (Figma export)
- **References:** see `references.md`
- **Product alignment:** there's no `agent-os/product/` folder. The page aligns with PRD US-01 and milestone 2 ("Sign in and progress").

## Standards applied

- css/design-tokens: the page uses the Fog type scale and semantic colors only
- css/palette: green = you, which is why the submit button isn't green
- css/typography: serif for the wordmark and card heading, sans for everything else
- css/custom-effects: the `bg-fog-mist` utility for the page background
