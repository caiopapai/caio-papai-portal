# STORY 03 — Rebrand Research page

**Status:** Implemented
**Date:** 2026-11-14

> Paths in this spec are the original ones. Files were reorganised in the architecture refactor (2026-11-15, STORY 12); see `README.md` for the current structure.

## User story
As the portal owner, I want to redesign and rethink my Pesquisas page, so that visitors feel comfortable and are impressed by a modern, fine-art portal that shows my research and writing notes.

## Goal
`research.html` adopts the homepage/livros look and lists Caio's research, writing notes and creative-process texts as a Medium-style feed — one post per row with a short excerpt and an image, never the full text — filterable by category.

## Acceptance criteria
- [ ] Given I open `research.html`, then it uses the same style as `books.html`: dark background, Fraunces "soft" + Inter, same solid header (with "Pesquisas" highlighted), same footer with logo and "© 2026 Caio Papai".
- [ ] Given the top of the page, then I see the logo centered, a small label and the title "Pesquisas", followed by rounded filter buttons: Todos · Pesquisa · Notas de escrita · Processo.
- [ ] Given the feed, then each post is one row: on the left its category tag, date, title (serif), a 2–3 line excerpt and "Ler →"; on the right a rounded image; rows are separated by thin lines.
- [ ] Given I click a filter (e.g. "Processo"), then only posts of that category stay visible, the button looks selected, and "Todos" shows everything again; an empty category shows a short "Nenhum texto nesta categoria ainda." message.
- [ ] Given I click a post (title, image or "Ler →"), then its post page opens (only the first example has one today).
- [ ] Given a 400px-wide screen, then the image sits above the text in each post, the filters wrap, and nothing overflows horizontally.

## Out of scope
- Restyling the post page `research-post.html` and creating new post pages (separate story).
- Real content (titles, texts, images): placeholders for now.
- Search, pagination, comments, read-time.

## Implementation
| File | Action | What changes |
|---|---|---|
| `research.html` | change | Full rewrite: header/intro/footer from `books.html` + filter bar + Medium-style feed. |

Technical notes:
- Reuse from `books.html`: `:root` tokens, fonts link, `.label`, `.link`, static solid `header` (`nav a.active` on Pesquisas), `.intro` + `.intro-logo`, `footer`/`.footer-logo`, reveal script.
- Filters: `div.filters` with `button.filter[data-filter="all|pesquisa|notas|processo"]` (pill, outline; selected = filled off-white, `aria-pressed="true"`). Small inline script toggles `hidden` on posts.
- Feed: `main.feed` (max-width ~880px) > `article.post[data-category]` containing `a.post-link` with `.post-text` (`span.label` category · date, `h2.post-title`, `p.post-excerpt` clamped to 3 lines, `span.link` "Ler →") and `.post-thumb` (`aspect-ratio: 4/3`, `border-radius: var(--radius-sm)`, ~240px wide, image `object-fit: cover`, subtle zoom on hover).
- Missing images: `.post-thumb.is-empty` shows a soft `var(--bg-2)` rounded block instead of a broken image (today's `processo/*.jpg` files don't exist).
- Fix nav: Exposições → `index.html#exibicoes`, Sobre → `index.html#sobre`; drop the old "Home" link (the "Caio Papai" wordmark goes home).

## Tasks
1. [x] Rebuild head/header/intro/footer from `books.html`.
2. [x] Add the filter bar and its script.
3. [x] Build the feed with 3 example posts (one per category).
4. [x] Add the empty-image block and the empty-category message.
5. [x] Check desktop and 400px.

## How to test
1. Open `research.html`: same look as `books.html`, "Pesquisas" highlighted in the menu.
2. Click each filter: only matching posts remain; "Todos" restores all.
3. Click the first post: `research-post.html` opens.
4. DevTools at 400px: image above text, filters wrap, no horizontal scroll, no broken images.

## Assumptions
- Example posts: "A Semiótica do Silêncio" (Pesquisa, 2024 — Em curso) → `research-post.html`; "Arqueologia do Gesto" (Processo, 2023) → `#`; a third Notas de escrita post shown as "Título a definir" / "Resumo a definir" / "Data a definir" → `#`.
- Intro label: "Ensaios, notas e processo". All texts are Caio's existing placeholders.
- Newest first; date shown as year (or month + year when known).
- Category names in Portuguese: Pesquisa, Notas de escrita, Processo.

## Open questions
- Real posts: titles, categories, dates, excerpts and cover images [TO FILL].
- Where post images will live (suggest `images/pesquisas/`).
