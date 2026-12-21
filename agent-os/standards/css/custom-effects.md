# Custom Effects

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
