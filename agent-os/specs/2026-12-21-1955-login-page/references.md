# References for the login page

## Similar implementations

### Login placeholder and router

- **Location:** `frontend/src/ui/pages/Login.tsx`, `frontend/src/router/index.ts`
- **Relevance:** `/login` is already routed, outside `Root`, so the page has no app header
- **Key patterns:** a named export `Login`, and `bg-fog-mist` is already in use

### Starter user slice

- **Location:** `frontend/src/store/slices/user.slice.ts`, `frontend/src/types/user.type.ts`, `frontend/src/store/index.ts`
- **Relevance:** this is where the signed-in username lives
- **Key patterns:** `createSlice` + `PayloadAction`. Typed hooks `useAppDispatch`/`useAppSelector` are in `frontend/src/store/hooks/index.ts`

### shadcn components

- **Location:** `frontend/src/shadcn/components/ui/` (`input`, `label`, `button`, `card`)
- **Relevance:** these are the building blocks of the form
- **Key patterns:** `Input` already styles `aria-invalid` with a red border and ring. `Button` has `secondary`/`outline` variants. `Card` has `CardHeader`/`CardTitle`/`CardDescription`/`CardContent`

### Theme

- **Location:** `frontend/src/styles/index.css`
- **Relevance:** the Fog type scale, palette and the `bg-fog-mist` utility
