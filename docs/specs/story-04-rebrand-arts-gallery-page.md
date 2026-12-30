# STORY 04 — Rebrand Arts (Gallery) page

**Status:** Implemented
**Date:** 2026-11-14

> Paths in this spec are the original ones. Files were reorganised in the architecture refactor (2026-11-15, STORY 12); see `README.md` for the current structure.

## User story
As the portal owner, I want to redesign and rethink my Artes (Gallery) page, so that visitors feel comfortable and are impressed by a modern, fine-art portal that shows my fine arts.

## Goal
The gallery pages adopt the homepage/livros look, "Artes" is renamed **"Obras"** across the portal, and visitors browse the works year by year (one page per year), opening a work's detail page on click.

## Acceptance criteria
- [ ] Given any page of the portal (home, livros, pesquisas, gallery), then the menu and footer show "Obras" instead of "Artes", still linking to `artworks.html`.
- [ ] Given I open a gallery page, then it uses the shared style (dark, Fraunces "soft" + Inter, solid header with "Obras" highlighted, footer with logo) and shows the logo, the label "Artes plásticas" and the title "Obras".
- [ ] Given the year selector, then it shows only years with works — 2020 · 2017 · 2016 · 2015 · 2014 — as rounded buttons; the current year is filled, and each opens its own page (2020 = `artworks.html`).
- [ ] Given a year page, then all works of that year (2014: 15, 2015: 27, 2016: 6, 2017: 5, 2020: 3) appear in an aligned grid of rounded tiles, each with title and year below, and no image is broken.
- [ ] Given I hover a work, then the image zooms slightly; when I click it, then `artwork.html` opens.
- [ ] Given a 400px-wide screen, then the grid shows 2 columns, the year buttons wrap, and nothing overflows horizontally.

## Out of scope
- Restyling `artwork.html`, per-work detail pages and "where to buy" → **STORY 05**.
- Real titles, techniques, sizes, status and prices.
- Compressing the heavy 2015/2016 images (4–5 MB), a shared CSS file, renaming files/URLs.

## Implementation
| File | Action | What changes |
|---|---|---|
| `artworks.html` | change | Becomes the **2020** page in the new style (today: 2024 placeholders with broken images). |
| `artworks-2014.html`, `artworks-2015.html`, `artworks-2016.html` | change | Rewritten in the new style with their existing images. |
| `artworks-2017.html` | create | New page with the 5 images in `images/arts/2017/`. |
| `index.html`, `books.html`, `research.html` | change | Menu + footer link text "Artes" → "Obras". |
| `specs/story-01…03-*.md` | change | Nav lists updated to "Obras". |

Technical notes:
- Copy head/header/intro/footer/reveal script from `research.html`; `nav a.active` on "Obras".
- Year selector: `nav.year-selector` with `a.year-link` pills (same style as `.filter` in `research.html`; `.active` filled, `aria-current="page"`).
- Grid: `main.gallery-grid` (3 columns desktop, 2 below 900px), each `a.art-item` → `.art-thumb` (`aspect-ratio: 4/5`, `border-radius: var(--radius-sm)`, `object-fit: cover`, no border/frame) + `.art-info` (`h3` serif italic title, `span.label` year). The full uncropped image is for the detail page (STORY 05).
- Images: `loading="lazy"`; spaces in 2017 file names URL-encoded (`%20`).
- Drop the old green/grey `.status-*` labels until real status exists.

## Tasks
1. [x] Build `artworks-2014.html` in the new style (template for the others).
2. [x] Create/rewrite 2015, 2016, 2017 and 2020 (`artworks.html`) from it.
3. [x] Fix the year selector on all 5 pages.
4. [x] Rename "Artes" → "Obras" in `index.html`, `books.html`, `research.html` and specs 01–03.
5. [x] Check desktop and 400px; check no broken images.

## How to test
1. Open `artworks.html`: 2020 works, "2020" filled, "Obras" highlighted.
2. Click each year: the right page opens with the right number of works.
3. Click a work: `artwork.html` opens.
4. Open home, livros and pesquisas: menu/footer say "Obras".
5. DevTools at 400px: 2 columns, no horizontal scroll; Network: no 404.

## Assumptions
- Titles from file names: drop the number prefix, `_` → space, first letter capital (`10_macaco_2.jpg` → "Macaco 2"). Files without a real name (2016 `N_comp.JPG`, 2020 `IMG_…`) show "Sem título".
- Order follows the file numbering; 2017 alphabetical.
- Accents and proper names restored where the file name lost them (Pássaro, Crianças, Chorão, Não lembro, Tim Maia, Tom Zé, Guerra começa); 2017 titles match the homepage ("Tropas", "Baleia e seus navios II"); `inco9` → "Inco 9".
- Grid images get a fixed 5% zoom to hide the white photo borders of some 2017 files.
- Pages are generated from the image folders by a one-off script (not kept in the repo); edit the HTML directly from now on.
- Homepage section label "02 — Artes plásticas" stays (it describes the medium, not the menu).

## Open questions
- Real titles, techniques, sizes and sale status per work [TO FILL] (needed for STORY 05).
- STORY 05 (artwork detail page + where to buy) needs to be written in `user-stories.md`.
