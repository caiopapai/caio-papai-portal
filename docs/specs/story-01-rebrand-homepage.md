# STORY 01 — Rebrand homepage

**Status:** Implemented
**Date:** 2026-11-13 (rev. 2 — museum / luxury direction; rev. 3 2026-11-14 — softer, smaller, aligned)

> Paths in this spec are the original ones. Files were reorganised in the architecture refactor (2026-11-15, STORY 12); see `README.md` for the current structure.

## User story
As the portal owner, I want to redesign my homepage, so that visitors feel comfortable and are impressed by a modern, fine-art portal.

## Goal
`index.html` gets an editorial, museum-like dark look inspired by art museum, gallery and luxury brand sites: full-screen artwork, large serif typography, generous whitespace, thin lines, numbered sections and slow motion. The logo stays; the content stays the same.

## Acceptance criteria
- [ ] Given I open `index.html`, then the first screen is a full-viewport, black-and-white artwork with the logo centered over it (white, no visible box), a short line of text bottom-left and the artwork caption bottom-right.
- [ ] Given I stay on the hero, then every 7s the artwork crossfades to the next one (Baleia e seus navios 2017 → Tropas 2017 → Derrubou 2014 → Sem título 2020) and the caption + counter ("02 / 04") follow. On portrait screens the 2020 piece is skipped (too low-res when cropped). With "reduce motion" on, only the first artwork shows.
- [ ] Given I scroll, then the header turns solid with a "Caio Papai" wordmark, and content fades in as it enters the screen.
- [ ] Given I scroll down, then I see numbered sections in this order: 01 Livros, 02 Obras selecionadas, a statement quote, 03 Exposições, 04 Sobre, each with a large serif title and a thin divider.
- [ ] Given the Livros section, then all covers have the same size, sit aligned in one row (4 per row on desktop) with rounded corners, title in serif and an "Adquirir →" link.
- [ ] Given the "Obras selecionadas" section, then one work is shown large and uncropped (rounded corners, no frame or border) next to a compact numbered index of 6 titles with years; hovering, focusing or tapping a title crossfades to that work, and all images load. On mobile the work sits above the list.
- [ ] Given any title or text, then sizes feel restrained (section titles ≤ 3rem) — nothing oversized.
- [ ] Given a 400px-wide screen, then nothing overflows horizontally and books and works show 2 per row.
- [ ] Given the footer, then it shows the logo, the nav and "© 2026 Caio Papai".

## Out of scope
- Other pages (`books.html`, `artworks*.html`, `research.html`, `detalhe-*.html`) — future story.
- Shared CSS file, light mode, EN/ES translations (lang menu stays as is).
- New content (real buy links, artwork techniques, more exhibitions).

## Implementation
| File | Action | What changes |
|---|---|---|
| `index.html` | change | Full rewrite of markup, CSS and a small inline script (header on scroll + reveal). |

Technical notes:
- Fonts: Fraunces with `'SOFT' 100` (serif with rounded terminals) for titles and captions + Inter (labels, body). Radius tokens: `--radius 14px` (frames), `--radius-sm 10px` (covers, list rows). Tokens in `:root`: `--bg #0a0a0a`, `--text #ece9e4` (warm off-white), `--muted #8d8a85`, `--line` (14% off-white).
- Logo: `filter: invert(1)` + `mix-blend-mode: screen` makes the PNG's white background disappear over any dark area (hero and footer).
- Hero images: one `.slide` per artwork (CSS background), `grayscale(1)` + darkened, crossfade + slow zoom-out; per-slide tuning via inline CSS vars `--pos` (focus), `--s` (extra zoom, hides the white border of "Tropas"), `--b`/`--c` (brightness/contrast). `.slide-strip` zooms into the 2020 strip. Gradient fades into the page.
- Rev. 3: Caio found sharp edges too aggressive and the offset layout uncomfortable → soft rounded corners on covers/frames and a strictly aligned grid. The hero stays exactly as in rev. 2 (approved).
- Reveal: `IntersectionObserver` adds `.in` to `.reveal`; everything is visible with `prefers-reduced-motion`.
- Artwork titles come from the file names (`images/arts/...`); no technique is shown because none is known.

## Tasks
1. [x] Rewrite `index.html` with the new structure and styles.
2. [x] Check desktop (1440px) and mobile (400px) in the browser.
3. [x] Caio reviews and approves the direction (2026-11-14; last change: section title "Livros publicados" → "Livros").

## How to test
1. Open `index.html`: hero fills the screen, logo fades in, no white box around the logo.
2. Scroll: header becomes solid, sections fade in, nav links jump to the right sections.
3. Hover books, works and links: slow zoom / underline animations.
4. DevTools → Console/Network: no 404 images.
5. Responsive mode at 400px: no horizontal scroll, single column.

## Assumptions
- Hero line "Entre a palavra e a pintura" and the quote come from Caio's own "Sobre" text.
- Rev. 4: the 3x2 framed grid was rejected; Caio picked "destaque + índice" from two previews (the other was a single-work viewer with arrows/thumbnails), with a bigger image, a narrower list (280px) and no frame/border around the work.

## Open questions
- Buy links for the two books ("Adquirir" still points to `#`).
- Confirm or correct the artwork titles/years taken from file names.
- Is the hero artwork the right one to represent the portal?
