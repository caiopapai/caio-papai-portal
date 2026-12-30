# STORY 08 — Shared stylesheet

**Status:** Implemented
**Date:** 2026-11-15

> Paths in this spec are the original ones. Files were reorganised in the architecture refactor (2026-11-15, STORY 12); see `README.md` for the current structure.

## User story
As the portal owner, I want all pages to share one stylesheet, so that design changes are made in one place and the pages stay consistent.

## Goal
All CSS that is repeated across the 10 pages moves to `styles.css`, and the CSS shared by the 5 gallery pages moves to `artworks.css`. Each page keeps inline only what is unique to it, and the site looks exactly the same as before.

## Acceptance criteria
- [ ] Given any of the 10 pages, when I compare it with a screenshot taken before the change (desktop 1440px and 400px), then nothing has moved or changed: colours, fonts, header, footer, spacing, hover and fade-in all match.
- [ ] Given I change a token in `styles.css` (e.g. `--bg`), when I reload any page, then the change shows on every page.
- [ ] Given the homepage, when I scroll, then the header still starts transparent over the hero and turns solid (its own override stays in `index.html`).
- [ ] Given any page, when I open DevTools → Network, then `styles.css` (and `artworks.css` on the gallery pages) load with no 404, and the Console shows no errors.
- [ ] Given the 5 `artworks*.html` pages, then their `<style>` block is gone or holds only page-specific rules.

## Out of scope
- Sharing the header and footer HTML. They stay copied in each page, which keeps the site working without JavaScript; this could be a later story.
- Any visual change or redesign, CSS minification, or a build step.
- Moving page-specific CSS (homepage hero, books timeline, artwork carousel, research feed, post article) out of its page.

## Implementation
| File | Action | What changes |
|---|---|---|
| `styles.css` | create | Shared base: `:root` tokens, reset, typography, `.label`, `.link`, header and nav, `.lang-menu`, `.intro` and its logo, footer, `.reveal`, reduced motion, and the shared 900px header/nav media rules. |
| `artworks.css` | create | Gallery-only styles shared by the 5 year pages: year selector, count, grid, tiles. |
| `index.html`, `books.html`, `research.html`, `research-post.html`, `artwork.html` | change | Add `<link rel="stylesheet" href="styles.css">` and remove the moved rules from `<style>`. |
| `artworks.html`, `artworks-2014…2017.html` | change | Link `styles.css` and `artworks.css`, and remove the inline `<style>`. |

Technical notes:
- `<link>` goes after the Google Fonts link and before any inline `<style>`, so page rules still override shared ones.
- Only rules that are identical on every page that uses them move; rules with different values stay inline as overrides. These are:
  - the homepage's transparent header, `header.scrolled` and its bigger padding;
  - the books page's `--cover-w` and `--rail-gap` tokens.
- `font-variation-settings: 'SOFT' 100, 'WONK' 0` is set once on `body` and inherited. Inter has no such axes and ignores them. This replaces the per-page selector lists.
- `.intro` is used by 7 pages; `index.html`, `artwork.html` and `research-post.html` simply don't use it.
- `styles.css` is ordered top to bottom: tokens, base, components, layout, motion, media queries. Each section gets a short Portuguese comment, as in the pages today.

## Tasks
1. [x] Take "before" screenshots of all 10 pages (desktop and 400px).
2. [x] Create `styles.css` from the rules that are identical across pages; link it on all 10 pages and remove the duplicates.
3. [x] Create `artworks.css` from the 5 gallery pages; link it and remove their inline styles.
4. [x] Take "after" screenshots and compare with "before"; fix any difference.
5. [x] Check Network and Console on every page.

## How to test
1. Open each page in the browser: it looks exactly as before on desktop and in DevTools at 400px.
2. Scroll the homepage: the header changes from transparent to solid.
3. In `styles.css`, change `--bg` to `#202020` and reload a few pages: all change. Then undo the change.
4. In DevTools → Network: `styles.css` and `artworks.css` return 200.

## Assumptions
- One file for shared styles plus one for the gallery family, chosen by Caio; other pages keep their unique CSS inline.
- Plain relative paths (`styles.css`) work both when the files are opened from disk and on the hosted site.
- Before and after are compared visually with screenshots; tiny anti-aliasing differences are acceptable.
- Result: 16 of 20 screenshots identical; the others differ only by render noise (also seen between two runs of the old code) or ±1 colour value on one anti-aliased edge.
- The architecture refactor (STORY 12) then renamed `styles.css` → `assets/css/base.css` and `artworks.css` → `assets/css/pages/artworks.css`, and moved each page's remaining CSS to `assets/css/pages/<page>.css`.

## Open questions
- None.
