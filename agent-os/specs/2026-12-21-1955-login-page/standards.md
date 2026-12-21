# Standards for Login page

The following standards apply to this work.

---

## css/design-tokens


Style with tokens from `frontend/src/styles/index.css`.

```tsx
// ✅
<h1 className="text-display-lg font-serif text-foreground">
<p className="text-body-sm text-muted-foreground">
// ❌
<h1 className="text-3xl text-[#1c1917]">
<span className="bg-blue-500/10 text-[13px]">
```

- Font size: Fog scale only (`text-display-lg`, `text-headline-lg/md`, `text-title-lg/md`, `text-body-lg/md/sm`, `text-label-lg/md`), never `text-sm`/`text-xl`
- Color: semantic names only (`bg-primary`, `text-muted-foreground`, `border-border`), never hex or Tailwind palette (`blue-500`, `stone-700`)
- Opacity tints of semantic colors are fine: `bg-primary/10`
- Spacing, radius, shadow: Tailwind defaults are fine (`p-4`, `gap-6`, `rounded-lg`)
- No arbitrary values (`text-[28px]`, `bg-[#abc]`). Missing value → add a token to `@theme` / `:root` first, then use the class
- Exception: generated files in `src/shadcn/` keep their defaults

---

## css/palette


Source of truth: `frontend/src/styles/index.css` (from the Figma export). `docs/spec-files/design-notes.md` hex values are old exploration; ignore them.

- Fog colors fill shadcn's variable names (`--primary` = progress green, `--background`, `--muted`...), so shadcn components pick them up
- Colors shadcn lacks get a Fog var + theme mapping:

```css
:root { --tan: #...; --tan-foreground: #...; }
.dark { --tan: #...; --tan-foreground: #...; }
@theme inline { --color-tan: var(--tan); --color-tan-foreground: var(--tan-foreground); }
```

- Every color var needs both a `:root` and a `.dark` value

## Color meanings

- **Green (`primary`) = you.** Only the viewer's own progress: progress bar, current-episode pill, "Watched next episode". Strict: no other solid-green buttons ("+ New post", "Sign in" use outline/ghost/secondary)
- **Tan (`tan`) = content.** A post's episode tag, secondary actions
- **Fog/mist = hidden.** Fogged posts only

---

## css/typography


- **Serif** (`font-serif`, Newsreader): pair with `text-display-*` and `text-headline-*` only (wordmark, page titles, show titles, section headings)
- **Sans** (Plus Jakarta Sans): everything else (`text-title-*`, `text-body-*`, `text-label-*`). It's the default font, so don't write `font-sans`
- `font-mono` is loaded but has no role yet; don't use it
- design-notes.md font names (Fraunces/Lora/Inter) are outdated
- Fonts load from Google Fonts in `frontend/index.html`. A new weight or style → add it to that URL, or the browser fakes it

```tsx
<h1 className="text-display-lg font-serif">Fog</h1>
<h2 className="text-headline-md font-serif">Severance</h2>
<h3 className="text-title-md">Your shows</h3>
```

---

## css/custom-effects


Define signature visuals once; never copy gradients or arbitrary values between pages.

- **Pure CSS look** (gradients, grain, blur, masks) → `@utility` in `frontend/src/styles/index.css`, named `bg-fog-*` / `fog-*`

```css
@utility bg-fog-mist { background: radial-gradient(...), linear-gradient(...); }
```

- **Markup or props** → one component in `src/ui/components/` that uses those utilities (e.g. `FogCard`)
- Colors inside a utility: use theme vars (`var(--color-muted)`) where possible; raw rgb/hex is allowed only inside `index.css`

## Fog card

- Props are episode/count data only (e.g. `episodeLabel`, `hiddenCount`). Never pass a post body, title or author
- Placeholder shapes are abstract (lines, avatar circle). Never blur real text as a stand-in
- Label and episode pill stay crisp on top of the mist
