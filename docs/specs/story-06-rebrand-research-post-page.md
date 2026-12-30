# STORY 06 — Rebrand Research post page

**Status:** Implemented
**Date:** 2026-11-15

> Paths in this spec are the original ones. Files were reorganised in the architecture refactor (2026-11-15, STORY 12); see `README.md` for the current structure.

## User story
As the portal owner, I want to redesign and rethink my Detalhe da Pesquisa (research detail) page, so that visitors can have a better experience when reading my posts.

## Goal
One post template (`research-post.html`) in the portal's dark/soft style shows any research post, chosen by the link, as a calm, readable article. All posts live in a single data file, `posts.js`, that Caio edits, and the `research.html` feed is built from that same file.

## Acceptance criteria
- [ ] Given I click a post in `research.html`, then `research-post.html?post=<id>` opens in the shared style (header with "Pesquisas" highlighted, footer with logo), showing the category and date label, the title, the excerpt as a lead paragraph and the body.
- [ ] Given the post body, then text sits in one centred reading column (about 680px), left-aligned with comfortable line height. Images have rounded corners and an optional caption below, and quotes appear in serif italic with a thin left line. Nothing is oversized: the title is 3rem or less.
- [ ] Given an image in the post has no file yet, then a rounded empty placeholder with its caption is shown instead of a broken image.
- [ ] Given the post page, then "← Pesquisas" at the top and at the end takes me back to the feed, and at the end a "Próximo texto" link opens the next post in the list (wrapping to the first).
- [ ] Given a post with no body yet, then the page shows its title, label and excerpt plus "Texto em breve."
- [ ] Given an unknown or missing `?post=`, then the page shows "Texto não encontrado" and a link to `research.html`.
- [ ] Given `research.html`, then the feed shows the same 3 posts as today, now built from `posts.js`, and the filters and empty-category message still work.
- [ ] Given a 400px-wide screen, then the article fits with no horizontal overflow.

## Out of scope
- Real post texts and images. The current "A Semiótica do Silêncio" text stays as sample content.
- Feed thumbnails with real images (they stay `.is-empty` until a post has a `cover`), comments, sharing, reading time, and pagination.

## Implementation
| File | Action | What changes |
|---|---|---|
| `posts.js` | create | `window.POSTS` list with the 3 current posts. The first post carries the current sample body. |
| `research-post.html` | change | Full rewrite: shared head, header and footer (copied from `research.html`), plus a template filled by a small script from `posts.js`. |
| `research.html` | change | `.feed-list` is rendered from `posts.js` with the same `article.post` markup; links become `research-post.html?post=<id>`. |

Technical notes:
- Entry shape: `{ id: "semiotica-do-silencio", category: "pesquisa" | "notas" | "processo", date: "2024 — Em curso", title, excerpt, cover: null, body: [ ... ] }`.
- `id` is a kebab-case slug. List order is feed order, newest first.
- Body blocks are `{ p: "text" }`, `{ img: "images/research/x.jpg", caption: "..." }` and `{ quote: "..." }`. The script escapes the text before rendering it.
- Category names reuse the feed labels: Pesquisa / Notas de escrita / Processo.
- Layout: `main.article` with `max-width: 680px`.
  - The label uses `.label`.
  - `h1` uses the serif font at weight 300.
  - `.lead` is muted and slightly larger.
  - `.body p` is set at 1.05rem with line-height 1.8.
  - `figure` images use `border-radius: var(--radius-sm)`.
  - `figure.is-empty` is a 3/2 box on `--bg-2` with a `--line` border.
  - `blockquote` uses the serif italic with `border-left: 1px solid var(--line)`.
- `<title>` is set to "<title> | Caio Papai".
- Reveal and fade-in reuse the existing `.reveal` script.
- Images go in `images/research/`. Missing files fall back to `figure.is-empty` via `img.onerror`.

## Tasks
1. [x] Create `posts.js` with the 3 posts, moving the sample text and blocks from `research-post.html`.
2. [x] Rewrite `research-post.html`: layout, rendering, the "Texto em breve" state, the not-found state and the next-post link.
3. [x] Render the `research.html` feed from `posts.js`, keeping the filters.
4. [x] Check desktop and 400px; confirm there are no broken images and no console errors.

## How to test
1. Open `research.html` and click "A Semiótica do Silêncio": the restyled article opens. The two images show as placeholders with captions.
2. Click "Próximo texto": "Arqueologia do Gesto" opens with "Texto em breve."
3. Open `research-post.html?post=xyz`: "Texto não encontrado" appears.
4. In `research.html`, click each filter: the right posts appear, and the empty message shows when needed.
5. In DevTools at 400px: there is no horizontal scroll.

## Assumptions
- Posts use a template plus a data file, chosen by Caio, like `artwork.html` and `artworks.js`. The feed reads the same file, so Caio adds a post in one place.
- Text is left-aligned, not justified as on the old page, for easier reading on a dark background.
- The broken images in `processo/` are removed. Their captions stay as placeholders until real images exist.
- The end-of-article links use a `div.article-end`, not a `<nav>`, so the header's `nav` styles don't apply to them.
- Caio reviewed and approved the result on 2026-11-15.
- No "Dados de exemplo" badge is shown. The sample text is clearly a draft and is replaced post by post.

## Open questions
- Real post texts, dates, images and covers [TO FILL in `posts.js`]. The sample images are expected at `images/research/detalhe-material.jpg` and `images/research/caderno-esboco.jpg`.
- Titles and texts for "Arqueologia do Gesto" and the "Título a definir" note.
