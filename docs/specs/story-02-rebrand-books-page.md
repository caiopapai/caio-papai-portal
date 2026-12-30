# STORY 02 — Rebrand Books page

**Status:** Implemented
**Date:** 2026-11-14

> Paths in this spec are the original ones. Files were reorganised in the architecture refactor (2026-11-15, STORY 12); see `README.md` for the current structure.

## User story
As the portal owner, I want to redesign and rethink my livros page, so that visitors feel comfortable and are impressed by a modern, fine-art portal with my writing timeline where it is possible to buy a copy.

## Goal
`books.html` adopts the homepage look (STORY 01: dark, soft, museum-like) and shows Caio's books as a vertical timeline, newest first, each with clear purchase options (print, digital, author's copy) and a visible "Pré-venda" mark on covers of books in pre-sale.

## Acceptance criteria
- [ ] Given I open `books.html`, then it uses the homepage style: near-black background, Fraunces "soft" + Inter, same header (solid, "Caio Papai" wordmark, nav) and the same footer with the logo and "© 2026 Caio Papai".
- [ ] Given the top of the page, then I see the logo centered, the label "Literatura" and the title "Livros".
- [ ] Given the timeline, then books appear newest first along a thin vertical line, each with a rounded year "station", a rounded cover, title, year and synopsis: 2026 *Além do muro vermelho*, then 2020 *O Despertar*.
- [ ] Given a book in pre-sale (*Além do muro vermelho*), then its cover shows a "Pré-venda" badge in the top-right corner and its buy options read "Pré-venda".
- [ ] Given each book, then I see up to three options — Impresso, Digital, Edição do autor — as rounded buttons; a sold-out option (*O Despertar* author's edition) is shown muted, not clickable, with "Esgotada".
- [ ] Given *O Despertar*, when I click Impresso or Digital, then the existing Amazon Brazil pages open in a new tab.
- [ ] Given a 400px-wide screen, then the line moves to the left edge, the cover sits above the text, and nothing overflows horizontally.

## Out of scope
- Real purchase flow / cart, prices, payment (no backend).
- Author's-copy sales channel (placeholder until Caio decides).
- Book detail pages, EN/ES translations, a shared CSS file.

## Implementation
| File | Action | What changes |
|---|---|---|
| `books.html` | change | Full rewrite: homepage tokens/fonts/header/footer + restyled vertical timeline and purchase options. |
| `index.html` | change | "Adquirir" on each home book card links to its entry on `books.html` (`#alem-do-muro-vermelho`, `#o-despertar`). |

Technical notes:
- Copy from `index.html`: `:root` tokens (`--bg`, `--text`, `--muted`, `--line`, `--radius`, `--radius-sm`), fonts link, `.label`, `.link`, `header` (static `class="scrolled"`, `.brand` visible), `footer`/`.footer-logo`, reveal script. Logo uses `filter: invert(1)` + `mix-blend-mode: screen`.
- Nav: Livros (current, highlighted), Obras (renamed from "Artes" in STORY 04), Pesquisas, Exposições → `index.html#exibicoes`, Sobre → `index.html#sobre` (today `#exibicoes`/`#sobre` are broken on this page).
- Timeline: keep `main.timeline` > `article.book-entry` (`id` = book slug) with `.visual-side` (year + cover) and `.info-side`; line = 1px `var(--line)`, station = 12px rounded dot with off-white border. Covers: `aspect-ratio: 2/3`, `border-radius: var(--radius-sm)`.
- Pre-sale: `.book-entry.is-presale` adds `span.badge-presale` over `.book-cover` (top-right, rounded pill, blurred dark background, small uppercase "Pré-venda").
- Buy options: `.purchase-options` with `a.buy-btn` (pill, outline; hover fills off-white). Sold out: `span.buy-btn.is-soldout` (muted, `cursor: default`). External links: `target="_blank" rel="noopener"`.
- Fix the synopsis paragraph class (today `class="Além do muro vermelho"` instead of `summary`).

## Tasks
1. [x] Rebuild `books.html` head/header/footer from `index.html`.
2. [x] Add the intro block (logo, "Literatura", "Livros").
3. [x] Restyle the timeline and book entries (newest first, slugs as `id`).
4. [x] Add purchase options and states (available, pre-sale, sold out).
5. [x] Add the "Pré-venda" badge to *Além do muro vermelho* and its real synopsis.
6. [x] Point home "Adquirir" links to the book anchors.
7. [x] Check desktop and 400px.

## How to test
1. Open `books.html`: same look as the homepage; logo, title and timeline visible.
2. Check the "Pré-venda" badge on *Além do muro vermelho* and the muted "Esgotada" on *O Despertar*.
3. Click *O Despertar* Impresso/Digital: Amazon opens in a new tab.
4. On the homepage, click "Adquirir" on a book: `books.html` opens at that book.
5. DevTools at 400px: single column, no horizontal scroll, no 404 images.

## Assumptions
- Years come from the current page: *Além do muro vermelho* 2026, *O Despertar* 2020.
- Synopsis of *Além do muro vermelho* (from Caio): "Esta obra reúne a jornada iniciada em 2013, transitando entre as pequenas observações do dia a dia e o gigante poema que se transformou durante uma década. É o registro de um encontro entre o Eu de hoje e o Eu que escreveu. É me estranhar no íntimo. É também, parar de costurar o texto e finalmente permitir que ele seja lido."
- Category label under the year: "Pré-venda" for *Além do muro vermelho*, "Ficção" for *O Despertar* (from its cover: "uma ficção de Caio Papai").
- *Além do muro vermelho* offers all three options in pre-sale; *O Despertar* keeps Impresso, Digital and "Edição do autor — Esgotada".

## Open questions
- Pre-sale links for *Além do muro vermelho* (Impresso, Digital): [TO FILL].
- Author's-copy channel and link (WhatsApp, email, Instagram…): [TO FILL].
