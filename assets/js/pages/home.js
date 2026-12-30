// Header fica sólido ao rolar
const header = document.getElementById('top');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Abertura: obras se revezam a cada 7s, legenda acompanha
const slides = [...document.querySelectorAll('.hero .slide')]
    .filter(s => getComputedStyle(s).display !== 'none');
const capTitle = document.getElementById('hero-title');
const capCount = document.getElementById('hero-count');
const swaps = document.querySelectorAll('.hero-caption .cap-swap');
const pad = n => String(n).padStart(2, '0');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let current = 0;
capCount.textContent = `01 / ${pad(slides.length)}`;
if (slides.length > 1 && !reduceMotion) {
    setInterval(() => {
        if (document.hidden) return;
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        const s = slides[current];
        s.classList.add('active');
        swaps.forEach(el => el.classList.add('out'));
        setTimeout(() => {
            capTitle.textContent = `${s.dataset.title}, ${s.dataset.year}`;
            capCount.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
            swaps.forEach(el => el.classList.remove('out'));
        }, 700);
    }, 7000);
}

// Obras selecionadas: monta o mosaico a partir de data/featured.js + data/artworks.js
(() => {
    const box = document.getElementById('featured');
    if (!box || !window.FEATURED || !window.OBRAS) return;
    const byId = Object.fromEntries(window.OBRAS.map(o => [o.id, o]));
    const sizes = ['1x1', '2x1', '1x2', '2x2'];
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    box.innerHTML = window.FEATURED.map(({ id, size }) => {
        const o = byId[id];
        if (!o) { console.warn(`featured.js: obra "${id}" não existe em artworks.js`); return ''; }
        const s = sizes.includes(size) ? size : '1x1';
        const inner = `<img src="${Site.url(o.image)}" alt="${esc(o.title)}, ${esc(o.year)}" loading="lazy">
            <span class="mosaic-cap"><span class="t">${esc(o.title)}</span><span class="label">${esc(o.year)}</span></span>`;
        return window.FEATURED_LINKS === false
            ? `<div class="mosaic-item m-${s}">${inner}</div>`
            : `<a href="${Site.url('artwork/?obra=' + encodeURIComponent(o.id))}" class="mosaic-item m-${s}">${inner}</a>`;
    }).join('');
})();
