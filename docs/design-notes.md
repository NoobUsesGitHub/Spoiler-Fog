# Fog: design notes

**Status (Dec 14, 2026):** exploring. **Misty birch** is the current favorite. Not final: dark mode hasn't been tested yet.

## Palette: Misty birch (light)

| Role | Hex | Used for |
|---|---|---|
| Background | `#F5F6F2` | Page background |
| Surface | `#FFFFFF` | Cards |
| Text | `#22302A` | Body text, headings |
| Progress (primary) | `#4F7D63` | Progress bars, "your episode" pill, "Watched next episode" button. White text on it: ~4.7:1 contrast |
| Second color | `#B8A88A` | Post episode tags, secondary buttons. Dark text on it: ~5.8:1 contrast |
| Fog / mist | `#E3E9E4` | Fogged content, progress bar track |

## Color rules

- **Green = you.** Your progress bar, your current-episode pill, "Watched next episode". It's the only solid button color.
- **Tan = content.** A post's episode tag, secondary actions.
- "+ New post" should be an outline or text button, so it doesn't compete with the green.

## The fog card (the product's signature)

It should look like **mist covering something**, not a grey disabled box:
- No hard border, soft faded edges, a white-to-sage gradient with subtle grain
- Blurred placeholder shapes behind it (lines plus an avatar circle): abstract, never real text
- The label stays crisp on top: "14 posts unlock as you watch", plus an episode pill ("S2E5+")

## Type

Serif headings (Fraunces or Lora) + sans-serif body text (Inter).

## Other palettes tried

| Name | Verdict |
|---|---|
| Forest at dawn (pine `#2F6B4F` on parchment) | Too dark and all-green: the buttons competed and the fog card disappeared |
| Autumn forest (pine + rust `#C2703D` on `#F6F0E6`) | Not tested yet |
| Mossy stone (moss `#5E7F4A` + slate `#6E7F8A` on `#EEF0EC`) | Not tested yet |

## Implementing (later)

Map the palette onto the shadcn/Tailwind CSS variables in `frontend/src/styles/index.css`: `--background`, `--foreground`, `--card`, `--primary` (+ `--primary-foreground`), `--secondary` (+ foreground), `--muted`. Keep the fog styles in one reusable component.
