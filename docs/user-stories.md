# User Stories

Write each story below using the format in the template.
To generate a spec, give the spec-writer skill just the story ID, e.g. `STORY 01`.

Rules:
- One `## STORY NN - Title` heading per story, with a 2-digit sequential number (01, 02, 03...).
- `Context:` is optional: use it for technical details, links, data, references, anything that helps.
- Don't renumber stories once they have a spec.

<!--
TEMPLATE — copy from here:

## STORY NN - Short title
As a <who>
I want <what>
So that <why>

Context:
Technical details, data, links, references...
-->

---

## STORY 01 - Rebrand homepage
As the portal owner
I want to redesign and rethink my homepage
So that visitors feel comfortable and are impressed by a modern, fine-art portal

Context:
The portal should feel modern and professional, with a modular layout: minimalist, conveying fine art and a touch of luxury while still feeling approachable. Keep the current logo. Components should be rounded and monochromatic.

Decisions (2026-11-13 → 2026-11-14):
- Scope: homepage only (`index.html`). Other pages and a shared CSS file are a future story.
- Direction: inspired by art museum, gallery and luxury brand sites, but restrained (no oversized type) and soft: rounded corners and a serif with rounded terminals (Fraunces "soft").
- Hero: full-screen black-and-white artworks rotating every 7s (Baleia e seus navios, Tropas, Derrubou, 2020 untitled) with the logo centered and a caption + counter.
- Sections: 01 Livros (equal, aligned covers), 02 Obras selecionadas (one large work + compact title index, no frame), statement quote, 03 Exposições, 04 Sobre.
- Palette: dark monochrome (near-black background, warm off-white text, grays).
- Status: implemented. Spec: `specs/story-01-rebrand-homepage.md`.

## STORY 02 - Rebrand Books page
As the portal owner
I want to redesign and rethink my Livros (books) page
So that visitors feel comfortable and are impressed by a modern, fine-art portal that shows my writing timeline and lets them buy a copy

Context:
The page should feel modern and professional, with a modular layout: minimalist, conveying fine art and a touch of luxury while still feeling approachable. Keep the current logo. Components should be rounded and monochromatic, following the homepage aesthetic. Visitors can buy a print copy, a digital copy or an author's copy. When a book is in pre-sale, this must be clearly visible, with a watermark in the top-right corner of the book cover.

Decisions (2026-11-14):
- Scope: `books.html` only (plus the homepage "Adquirir" links pointing to each book on this page).
- Look: same as the homepage (dark monochrome, Fraunces "soft" + Inter, same header and footer), with the logo centered at the top.
- Timeline: vertical, restyled (thin line, rounded year stations), newest book first.
- Books: *Além do muro vermelho* (2026) is in pre-sale ("Pré-venda" badge on the cover), with the new synopsis provided by Caio; *O Despertar* (2020) keeps its Amazon links, and its author's edition is shown as sold out.
- Author's copy: placeholder link for now; the sales channel is still to be decided.
- Still to fill: pre-sale links for *Além do muro vermelho* and the author's-copy channel.
- Status: implemented. Spec: `specs/story-02-rebrand-books-page.md`.

## STORY 03 - Rebrand Research page
As the portal owner
I want to redesign and rethink my Pesquisas (research) page
So that visitors feel comfortable and are impressed by a modern, fine-art portal that shows my research and writing notes

Context:
The page should feel modern and professional, with a modular layout: minimalist, conveying fine art and a touch of luxury while still feeling approachable. Keep the current logo. Components should be rounded and monochromatic, following the homepage aesthetic. Visitors can read my research, writing notes and creative process. The page should look like a blog or Medium feed: each post shows only a brief description with an image, not the whole post.

Decisions (2026-11-14):
- Scope: the list page `research.html` only. Restyling the post page (`research-post.html`) and creating new post pages is a separate story.
- Look: same as `books.html` (dark monochrome, Fraunces "soft" + Inter, same header and footer), with the logo centered at the top.
- Layout: Medium-style feed, one post per row: category, date, title, a short excerpt and "Ler →" on the left, a rounded image on the right (image above the text on mobile).
- Categories: Pesquisa, Notas de escrita, Processo, shown as a tag on each post, with rounded filter buttons at the top (Todos / Pesquisa / Notas de escrita / Processo).
- Content: the current posts are placeholders; real titles, dates, excerpts and images will come later (suggested folder: `images/pesquisas/`).
- Status: implemented. Spec: `specs/story-03-rebrand-research-page.md`.

## STORY 04 - Rebrand Arts (Gallery) page
As the portal owner
I want to redesign and rethink my Artes (Gallery) page
So that visitors feel comfortable and are impressed by a modern, fine-art portal that shows my artworks

Context:
The page should feel modern and professional, with a modular layout: minimalist, conveying fine art and a touch of luxury while still feeling approachable. Keep the current logo. Components should be rounded and monochromatic, following the homepage aesthetic. Visitors can browse my artworks by year. I want to rename "Artes" to a word that better represents the section (e.g. "Galeria"); this may require refactoring the other portal pages and updating their specs as well. When visitors click an artwork, they are taken to its detail page, where they find its details and where to buy it.

Decisions (2026-11-14):
- Name: "Artes" becomes "Obras" in the menu and footer of every page (home, livros, pesquisas, gallery) and in specs 01–03. File names stay `artworks*.html` so links don't break.
- Years: one page per year, only years with artworks: 2020 (`artworks.html`), 2017 (new `artworks-2017.html`), 2016, 2015, 2014. Rounded year buttons, current year filled.
- Grid: aligned grid of rounded tiles (no frame), title and year below; 3 columns on desktop, 2 on mobile. The full uncropped image is shown on the detail page.
- Data: titles come from file names for now ("Sem título" when the file has no real name: 2016 `comp` files and 2020 `IMG_` files); techniques, sizes and sale status are still to be provided.
- Split: the artwork detail page and "where to buy" become STORY 05; for now, clicking a work opens the existing `artwork.html`.
- Status: implemented. Spec: `specs/story-04-rebrand-arts-gallery-page.md`.

## STORY 05 - Rebrand Artwork detail page
As the portal owner
I want to redesign and rethink my Detalhe da Obra (artwork detail) page
So that visitors can see each artwork's details and dimensions, and buy the original or a print

Context:
The page should feel modern and professional, with a modular layout: minimalist, conveying fine art and a touch of luxury while still feeling approachable. Keep the current logo. Components should be rounded and monochromatic, following the homepage aesthetic. Every artwork should show its dimensions, prices, materials and techniques, and whether the original or limited prints are available, plus a projection of its real size on a gallery wall. Visitors can go back to the previous gallery page and buy through Saatchi Art. Other sales channels (e.g. selling directly) should be explored later, as a new user story.

Decisions (2026-11-14):
- Structure: one template (`artwork.html`) for all 56 artworks, chosen by the link (`artwork.html?obra=2014-01`); the data lives in a single file, `artworks.js`, that Caio edits. Gallery tiles link to their artwork.
- Content: full uncropped image, title and year, technique, dimensions, original (available / sold) and limited prints (edition), prices in € when known ("Sob consulta" / "A definir" while empty), and a "← Obras <year>" link back to the gallery.
- Wall view: a drawn wall with a 1.70 m person silhouette and the artwork at real scale, shown in a carousel in the same spot as the artwork (slides "Obra" / "Na parede", switched by arrows, tabs, keyboard or swipe), so visitors see everything in one place without scrolling; only when the artwork has dimensions.
- Buying: "Comprar na Saatchi Art" button, shown only when the artwork has a Saatchi link. The old WhatsApp/email placeholders are removed.
- Data: `artworks.js` currently holds mock data (dimensions follow each image's real proportions) so the page can be reviewed; `OBRAS_MOCK = true` shows a "Dados de exemplo" badge. Caio replaces it with real technique, dimensions, availability, prices and Saatchi links, then sets `OBRAS_MOCK = false`.
- Status: implemented. Spec: `specs/story-05-rebrand-artwork-detail-page.md`.

## STORY 06 - Rebrand Research post page
As the portal owner
I want to redesign and rethink my research post page (Detalhe da Pesquisa)
So that visitors can have a better experience when reading my posts

Context:
The page should feel modern and professional, with a modular layout: minimalist, conveying fine art and a touch of luxury while still feeling approachable. Keep the current logo. Components should be rounded and monochromatic, following the homepage aesthetic.

Decisions (2026-11-15):
- Structure: one template (`research-post.html`) for every post, chosen by the link (`research-post.html?post=semiotica-do-silencio`); all posts live in a single file, `posts.js`, that Caio edits. The `research.html` feed is built from the same file, so a new post is added in one place.
- Look: same as `research.html` (dark monochrome, Fraunces "soft" + Inter, same header and footer), with one centred reading column (~680px), left-aligned text, rounded images with captions and serif italic quotes.
- Navigation: "← Pesquisas" at the top and end of the post, plus a "Próximo texto" link to the next post.
- Content: the current "A Semiótica do Silêncio" text stays as a sample; its broken images become rounded placeholders (captions kept). Posts with no text yet show "Texto em breve."; an unknown link shows "Texto não encontrado".
- Still to fill: real post texts, dates and images (folder `images/research/`).
- Status: implemented and approved (2026-11-15). Spec: `specs/story-06-rebrand-research-post-page.md`.

## STORY 07 - Language versions (EN / ES)
As the portal owner
I want the PT / EN / ES menu to work
So that visitors who don't read Portuguese can also understand the portal

Context:
Every page shows a PT / EN / ES menu, but the EN and ES links go nowhere. Decide whether to translate the pages or hide the menu until translations exist. The site is static (no build step, no backend).

## STORY 08 - Shared stylesheet
As the portal owner
I want all pages to share one stylesheet
So that design changes are made in one place and the pages stay consistent

Context:
Each page (`index.html`, `books.html`, `artworks*.html`, `artwork.html`, `research.html`, `research-post.html`) repeats the same tokens, header, footer and reveal styles inline. Move the shared parts to a `styles.css` and keep only page-specific styles in each page. The look must not change.

Decisions (2026-11-15):
- Files: `styles.css` holds everything repeated across all pages (tokens, base, `.label`/`.link`, header and nav, `.intro`, footer, reveal); `artworks.css` holds the gallery styles shared by the 5 `artworks*.html` pages. Unique styles (homepage hero, books timeline, artwork carousel, research feed and post) stay inline in their page.
- Overrides: rules that differ per page stay inline, e.g. the homepage's transparent header that turns solid on scroll.
- HTML: CSS only. The header and footer markup stays copied in each page (works without JavaScript); sharing it could be a later story.
- Done when: every page looks exactly as before (compared with before/after screenshots, desktop and 400px), with no 404 or console errors.
- Status: implemented (2026-11-15). Spec: `specs/story-08-shared-stylesheet.md`.
- Later (same day), the architecture refactor moved them to `assets/css/base.css` and `assets/css/pages/artworks.css`, and every page's own CSS to `assets/css/pages/<page>.css`.

## STORY 09 - Compress heavy artwork images
As the portal owner
I want the artwork pages to load fast
So that visitors don't wait or spend mobile data opening the gallery

Context:
Some 2015 and 2016 images are 4–5 MB each. Resize and compress them (keeping enough quality for the detail page), or create lighter thumbnails for the gallery grid. File names should stay the same, or `artworks.js` and the gallery pages must be updated.

## STORY 10 - Exhibitions and About pages
As the portal owner
I want my exhibitions and my biography to have up-to-date content, possibly on their own pages
So that visitors, curators and buyers learn more about my career

Context:
"Exposições" and "Sobre" exist only as sections of the homepage (`index.html#exibicoes`, `index.html#sobre`), and the menu links there. Decide whether they stay on the homepage with new content or become their own pages.

## STORY 11 - Update spec-writer context
As the portal owner
I want the spec-writer skill to know the portal's current design and structure
So that new specs start from the right context

Context:
The spec-writer context file still describes the old light theme and the Playfair font. Update it with the dark monochrome design (Fraunces "soft" + Inter, tokens, shared header/footer), the English file names and the data files (`artworks.js`, `posts.js`).

Decisions (2026-11-15):
- Done as part of the architecture refactor: `context.md` now describes the dark design, the folder structure (`assets/`, `data/`, `docs/`, pages in folders) and the data files; the skill and its example use the new `docs/` paths.
- Status: implemented (2026-11-15), no separate spec.

## STORY 12 - Project architecture
As the portal owner
I want the project files organised in folders following good practices
So that the project is easier to understand, maintain and extend

Context:
All pages, styles, scripts, data and docs were in a single folder. Reorganise it so that each kind of file has its place and new pages or content can be added without touching everything.

Decisions (2026-11-15):
- Pages in folders with clean URLs: `/books/`, `/artworks/` and `/artworks/<year>/`, `/artwork/?obra=<id>`, `/research/`, `/research/post/?post=<id>`. Old URLs (`books.html`, `artworks-2014.html`…) no longer exist.
- Assets: `assets/css/base.css` (shared) + `assets/css/pages/<page>.css`; `assets/js/main.js` (shared: `Site.url()` helper, reveal on scroll) + `assets/js/pages/<page>.js`; images in `assets/images/`. No inline `<style>` or `<script>` left in the pages.
- Data: `data/artworks.js` and `data/posts.js`, with image paths from the site root (resolved by `Site.url()`).
- Docs: `docs/user-stories.md` and `docs/specs/`; the spec-writer skill and its context were updated. A `README.md` explains the structure, how to run a local server and how to extend the site.
- All paths are relative, so the site works on its own domain or under a sub-path (GitHub Pages). Browsing locally needs a server (VS Code Live Server or `python -m http.server`).
- The header and footer HTML is still copied in every page.
- Checked: same look as before on every page (pixel comparison, desktop and 400px), no broken internal links (332 checked), all images load.
- Status: implemented (2026-11-15), no separate spec (direct refactor request).

## STORY 13 - First release (soft launch)
As the portal owner
I want to publish a small first version of the site and add content little by little
So that the domain goes live sooner, I can start collecting emails for the book pre-sale, and I don't have to finish 50+ artworks before launching

Context:
Release in steps instead of all at once. Version 1 shows only what is real and finished; the rest is added later, without empty or "mock" pages.

Decisions (2026-12-30):
- Version 1 includes: Home (short presentation), Livros (O Despertar with its real links; Além do muro vermelho with "quero ser avisado"), a small selection of artworks (6 to 10, starting with 2026), and contact/Instagram.
- Later: galleries by year, Pesquisas, Exposições, Sobre (full bio), EN/ES. Pages not ready leave the menu (or show "em breve"); no link may lead to an empty page or to example data.
- Each artwork gets a "published" flag in `data/artworks.js`; galleries and the home show only published artworks. All mock data is removed before going live.
- Artworks are added from 2026 backwards (2026 → 2025 → … → 2014). Each new batch = photos + real data → mark as published → push → the site updates.
- Images reduced to max 1600 px before publishing (originals kept outside the repository, in `_originais/`, git-ignored). Hidden pages redirect to the home with a `meta refresh` (+ `noindex`).
- Prefer few things done well: a short curated selection, not a site full of "em breve".
- Hidden in Version 1 (2026-12-30): "Obras" and "Pesquisas" in the header and footer of every page, the EN/ES language links, the "Acervo completo" link on the home, and the hero caption (STORY 14). Done with `data-v1="hidden"` (rule in `assets/css/base.css`): remove the attribute to show an item again. The home mosaic does not link to artwork pages while `FEATURED_LINKS = false` in `data/featured.js`.
- Photographing is the bottleneck (30+ works on paper, A4/A3/smaller/much larger): overhead photos with the two LED bars at 45°, same background and margin for all; a 3D-printed holder for the LED bars may help.

## STORY 14 - Show the artwork caption on the homepage hero again
As the portal owner
I want the homepage hero to show again the title and year of the artwork on screen (with the "Em destaque 01 / 06" counter)
So that visitors know which work they are seeing in the rotating banner

Context:
Backlog, after Version 1. The caption sits at the bottom right of the hero and changes with each slide (titles and years come from each slide's `data-title` / `data-year` in `index.html`).

Decisions (2026-12-30):
- Hidden in Version 1 because the titles and years of the hero artworks are not confirmed yet (the two new photos show "Sem título, 2026").
- The code stays in place: the caption has the `hidden` attribute in `index.html`. To bring it back, confirm each slide's `data-title` and `data-year`, then remove `hidden`.
- Status: backlog.


## STORY 15 - Bring back the Obras pages
As the portal owner
I want the Obras pages (gallery by year and artwork detail) back in the menu
So that visitors can browse all my artworks, not only the home selection

Context:
Backlog, after Version 1. Hidden in V1 with `data-v1="hidden"` (see STORY 13).

Decisions (2026-12-30):
- Done when: the artworks shown have real photos and data (no mock data, `OBRAS_MOCK = false`), starting from 2026 and going back year by year.
- To bring back: remove `data-v1="hidden"` from the "Obras" links (header and footer of every page) and from "Acervo completo" on the home; set `FEATURED_LINKS = true` in `data/featured.js`; delete the 2 redirect lines (`meta http-equiv="refresh"` and `robots noindex`) at the top of `artworks/**/index.html` and `artwork/index.html`.
- Status: backlog.

## STORY 16 - Bring back the Pesquisas pages
As the portal owner
I want the Pesquisas pages back in the menu
So that visitors can read my research texts

Context:
Backlog, after Version 1. Hidden in V1 with `data-v1="hidden"` (see STORY 13).

Decisions (2026-12-30):
- Done when: `data/posts.js` has only real texts and images (no example posts or missing images).
- To bring back: remove `data-v1="hidden"` from the "Pesquisas" links (header and footer of every page) and delete the 2 redirect lines at the top of `research/index.html` and `research/post/index.html`.
- Status: backlog.

## STORY 17 - Contact page
As the portal owner
I want a contact page where visitors can write to me
So that galleries, buyers and press can reach me easily

Context:
Backlog. The page exists at `contact/` with a form (name, email, message, consent checkbox, bot trap, size limits, text handled only as plain text), but it is inactive and hidden in V1.

Decisions (2027-01-01):
- Open question: how messages are delivered. Options considered: (a) a plain mailto link with the address obfuscated, no third party; (b) a form service such as Web3Forms or Formspree (data goes through an outside company; Web3Forms keeps submissions for 3 years by default, can be set to 7 days); (c) a small PHP script on a Hostinger web hosting plan (paid; data stays with Hostinger; we maintain the code).
- No email address is written in the code until this is decided.
- To bring back: remove `data-v1="hidden"` from the "Contato" links (header and footer of every page); delete the 2 redirect lines at the top of `contact/index.html`; set `ENDPOINT` in `assets/js/pages/contact.js` and the key/action in the form; add the delivery host to `connect-src` and `form-action` in the Content-Security-Policy of every page.
- Status: backlog.

