# Typography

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
