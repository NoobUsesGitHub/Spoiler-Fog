# Design Tokens, Not Raw Values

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
