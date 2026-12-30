# STORY 05 — Rebrand Artwork detail page

**Status:** Implemented
**Date:** 2026-11-14 (rev. 2 — image + wall view in one carousel; mock data)

> Paths in this spec are the original ones. Files were reorganised in the architecture refactor (2026-11-15, STORY 12); see `README.md` for the current structure.

## User story
As the portal owner, I want to redesign and rethink my Detalhe da Obra page, so that visitors can see details and dimensions, and buy the originals or prints.

## Goal
One detail page template, in the portal's dark/soft style, shows any of the 56 works (chosen by the link) with its full image, technical sheet, availability and prices, a to-scale "on the wall" view, and a Saatchi Art button — all read from a single data file Caio can edit.

## Acceptance criteria
- [ ] Given I click a work on any `artworks*.html` page, then `artwork.html?obra=<id>` opens showing that work's full, uncropped image (rounded corners), title and year, in the shared style (header with "Obras" highlighted, footer with logo).
- [ ] Given the detail page, then a "← Obras <year>" link takes me back to that year's gallery page.
- [ ] Given the technical sheet, then I see Técnica, Dimensões, Original (Disponível / Vendida) and Impressões limitadas (edition), each with its price in € when known, or "Sob consulta" / "A definir" when the data is still empty.
- [ ] Given a work with a Saatchi Art link, then a rounded "Comprar na Saatchi Art" button opens it in a new tab; without a link, no buy button is shown.
- [ ] Given a work with dimensions, then the image area is a carousel with two slides in the same place — "Obra" and "Na parede" (drawn wall, 1.70 m silhouette, work at real scale) — switched by arrows, "Obra / Na parede" tabs, keyboard arrows or swipe; without dimensions, only the work is shown and no carousel controls appear.
- [ ] Given an unknown or missing `?obra=`, then the page shows "Obra não encontrada" and a link to `artworks.html`.
- [ ] Given a 400px-wide screen, then image, sheet and wall view stack in one column with no horizontal overflow.

## Out of scope
- Other sales channels (direct sale, WhatsApp, email…) → future story; the current WhatsApp/email placeholders are removed.
- Real data entry (Caio fills `artworks.js`; it currently holds MOCK data with `OBRAS_MOCK = true`, which shows a "Dados de exemplo" badge), cart/checkout, currency other than €.
- Real room photos; zoom/lightbox on the image.

## Implementation
| File | Action | What changes |
|---|---|---|
| `artworks.js` | create | `window.OBRAS` list: one entry per work, generated from `images/arts/` with STORY 04 titles; other fields empty. |
| `artwork.html` | change | Full rewrite: shared head/header/footer + template filled by a small script from `artworks.js`. |
| `artworks.html`, `artworks-2014…2017.html` | change | Each `a.art-item` links to `artwork.html?obra=<id>`. |

Technical notes:
- Entry shape: `{ id: "2014-01", year: "2014", title, image, technique: null, width_cm: null, height_cm: null, original: { status: null, price: null }, prints: { edition: null, price: null }, saatchi: null }`. `id` = year + position in the gallery (2 digits). `status`: `"available"` | `"sold"` | `null`.
- Layout: `main.detail` grid `minmax(0,1.3fr) minmax(280px,0.7fr)`; left column is `section.carousel` > `.slides` (fixed height `min(74vh, 680px)`, 4:5 on mobile) with `figure.slide` "Obra" and "Na parede" (crossfade), round `.carousel-btn` arrows and `.carousel-tabs` pills; image `object-fit: contain`, `border-radius: var(--radius-sm)`; sheet in `dl.spec-list` rows with `--line` separators; status as monochrome pills (no green/red).
- Wall view (2nd slide, legend below it): inline SVG, wall 4 m wide × 2.6 m high (1 unit = 1 cm), floor line, person silhouette 170 cm high; work drawn as `<image>` at `width_cm × height_cm`, centred at 150 cm height.
- Prices formatted with `Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })`.
- `<title>` and image `alt` set from the work's title and year.

## Tasks
1. [x] Generate `artworks.js` from the image folders (56 entries).
2. [x] Rewrite `artwork.html` (layout, sheet, buy button, not-found state).
3. [x] Add the "Na parede" SVG view.
4. [x] Point the gallery tiles to `?obra=<id>`.
5. [x] Test with sample values for one work (in a temporary copy; `artworks.js` stays empty).
6. [x] Check desktop and 400px.

## How to test
1. Open `artworks-2014.html`, click "Clockphante": its detail page opens with the right image; "← Obras 2014" goes back.
2. Check the sheet shows "A definir" / "Sob consulta" and no buy button (empty data).
3. Fill `width_cm`, `height_cm`, a price and a `saatchi` link for one work in `artworks.js`, reload: price in €, wall view and Saatchi button appear.
4. Open `artwork.html?obra=xyz`: "Obra não encontrada".
5. DevTools at 400px: single column, no horizontal scroll.

## Assumptions
- Prices in euros (Caio lives in Portugal), shown only when filled.
- Original and limited prints are the two offers; print sizes per edition are not modelled yet.
- Dimensions are shown as height × width (art convention): `70 × 50 cm`.
- A sold original shows no price; empty prices show "Sob consulta", empty text fields "A definir".
- `artworks.js` and the gallery links were generated once from the image folders; from now on edit `artworks.js` by hand (instructions at the top of the file).

- Rev. 2: Caio found the wall view too far below the image; it became the 2nd slide of a carousel next to the technical sheet, so everything is visible in one place.
- Mock data in `artworks.js` for review: dimensions follow each image's real proportions (longest side 40–100 cm); 2 of 3 works "Disponível" with price and Saatchi button, 1 of 3 "Vendida".

## Open questions
- Per work: technique, dimensions, original status/price, print edition/price, Saatchi Art link [TO FILL in `artworks.js`].
- Next channel to explore after Saatchi Art (future user story).
