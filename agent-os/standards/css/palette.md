# Fog Palette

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
