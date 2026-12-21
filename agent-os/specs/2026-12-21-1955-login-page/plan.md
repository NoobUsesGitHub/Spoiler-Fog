# Login page (username-only, static UI): plan

## Context

`/login` is a placeholder ([Login.tsx](frontend/src/ui/pages/Login.tsx)). The Figma export `docs/design/mockups/login.png` shows a "generic" two-panel login with email, password and Google sign-in. The PRD (US-01) scopes the first version to **username-only sign-in**, so we take the design's *look* and drop its fields.

The app is in the frontend-first phase, so there's no backend yet. Submitting the form stores the username in Redux, persists it to localStorage (so a reload keeps you signed in, per US-01) and navigates to `/`. It's shaped so RTK Query can replace it later.

The work follows the learning style: Claude does the setup (state, persistence, schema, strings). Oz writes the page component from a task list, then Claude reviews.

## Decisions (from shaping)

- **One panel, one field.** The page has the mist background, a cloud icon in a circle, the serif "Fog" wordmark and the tagline. Below that is one white card with a serif heading, a subtitle, a **Username** field and a submit button. No email, password, Google, "Forgot password?" or "or" divider.
- **Validation (US-01):** 3–20 characters, letters, numbers and `_` only. Error text: "Usernames can only use letters, numbers and _". The error state follows the design: red border on the input and a red message with an alert icon below it.
- **Button color follows palette.md, not the design.** Green means "you", so the submit button uses `variant="secondary"` or `outline` instead of solid green.
- **Submit** dispatches `signIn(username)`, the store persists it to localStorage, then `navigate('/')`.
- **Out of scope (later specs):** route guards (redirecting a signed-out user to `/login`), sign-out UI, a dark-mode version of `bg-fog-mist`, replacing the starter `Home`, and any backend.

## Task 1: Save spec documentation

Create `agent-os/specs/2026-12-21-1955-login-page/` with:
- **plan.md**: this plan
- **shape.md**: scope, the decisions above, context (visual: loginPage.png; refs below; product folder: N/A), standards applied
- **standards.md**: full text of `css/design-tokens`, `css/palette`, `css/typography`, `css/custom-effects`
- **references.md**: the references below
- **visuals/loginPage.png**: a copy of `docs/design/mockups/login.png`

## Task 2: Setup (Claude)

1. **Adapt the starter user state to Fog's User** (adapt, don't delete):
   - [user.type.ts](frontend/src/types/user.type.ts): `User = { username: string }`
   - [user.slice.ts](frontend/src/store/slices/user.slice.ts): state is `{ username: string | null }` (`null` = signed out). Reducers are `signIn(username)` and `signOut()`. The initial state comes from `loadUsername()`.
   - *Why `null`:* it makes "signed out" an explicit state that TypeScript forces you to handle.
2. **Persistence:** add `frontend/src/utils/session.ts` with `loadUsername()` and `saveUsername()`, which read and write localStorage key `fog.username`. In [store/index.ts](frontend/src/store/index.ts), call `store.subscribe(() => saveUsername(...))`.
   - *Why not inside the reducer:* reducers must be pure, so side effects like localStorage belong outside them.
3. **Zod schema:** add `frontend/src/utils/username.schema.ts` with `usernameSchema` (min 3, max 20, regex `^[A-Za-z0-9_]+$`, US-01 message) and `type LoginForm = z.infer<...>`.
4. **Strings:** add `frontend/src/consts/strings/login.ts` with the tagline, heading, subtitle, label, placeholder and button text, so the page has no hard-coded copy.
5. Update the comment in [Login.tsx](frontend/src/ui/pages/Login.tsx) to point to the task list.
6. Run `npm run check` in `frontend/` to confirm the setup compiles.

## Task 3: Login page (Oz writes it, from a task list with hints)

Hand over these steps. Each gets a hint about which component or class to use and the concept involved:
1. **Layout:** `<main className="bg-fog-mist min-h-screen ...">` centered with flex, plus a header block holding the logo, wordmark and tagline. Use `text-display-lg font-serif` for the wordmark and `text-body-lg text-muted-foreground` for the tagline.
2. **Logo:** a `Cloud` icon from lucide-react inside a round `bg-card` circle (`rounded-full`, `shadow-sm`).
3. **Card:** shadcn `Card`/`CardHeader`/`CardTitle`/`CardDescription`/`CardContent`. Use `text-headline-md font-serif` for the heading and `text-body-sm` for the subtitle.
4. **Form:** `useForm<LoginForm>({ resolver: zodResolver(usernameSchema) })`, then `Label` + `Input {...register('username')}`.
   - Concepts: controlled vs. uncontrolled inputs, and why a resolver is used.
5. **Error state:** set `aria-invalid` on the `Input`, which gives the red border for free. Show the message as `CircleAlert` + `text-body-sm text-destructive`.
6. **Submit:** `Button type="submit" variant="secondary"` at full width. `onSubmit` calls `useAppDispatch()(signIn(...))` and then `useNavigate()('/')`.
7. Follow the css standards: Fog type scale, semantic colors only, no arbitrary values.

## Task 4: Review (Claude)

When Oz says the page is done, review it against the standards and US-01, and fix what Oz agrees to.

## Files

- Modify: `frontend/src/types/user.type.ts`, `frontend/src/store/slices/user.slice.ts`, `frontend/src/store/index.ts`, `frontend/src/ui/pages/Login.tsx`
- New: `frontend/src/utils/session.ts`, `frontend/src/utils/username.schema.ts`, `frontend/src/consts/strings/login.ts`, `agent-os/specs/2026-12-21-1955-login-page/*`
- Reuse: shadcn `Input`, `Label`, `Button`, `Card` (`frontend/src/shadcn/components/ui/`), `useAppDispatch` (`frontend/src/store/hooks/index.ts`), `bg-fog-mist` utility (`frontend/src/styles/index.css`). `/login` is already routed outside `Root` in [router/index.ts](frontend/src/router/index.ts).

## Verification

- `cd frontend && npm run check` (typecheck + lint + prettier)
- Run `npm run dev` and open `/login`:
  - Typing `mira!` or `ab` and submitting shows a red border and the US-01 message, and the page doesn't navigate
  - Typing `maya` and submitting navigates to `/`, and DevTools → Application → localStorage shows `fog.username = "maya"`
  - Reloading keeps the username in Redux (check it with Redux DevTools)
- Compare the page side by side with `loginPage.png`: spacing, fonts and card look should match, minus the removed fields and the green button
