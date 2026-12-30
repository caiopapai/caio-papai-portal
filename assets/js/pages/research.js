// Monta o feed a partir de data/posts.js
const CATEGORIES = { pesquisa: 'Pesquisa', notas: 'Notas de escrita', processo: 'Processo' };
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const feedList = document.querySelector('.feed-list');
const feedHtml = (window.POSTS || []).map(p => `
<article class="post reveal" data-category="${esc(p.category)}">
    <a class="post-link" href="${Site.url(`research/post/?post=${encodeURIComponent(p.id)}`)}">
        <div class="post-text">
            <span class="label">${esc(CATEGORIES[p.category] || p.category)} &nbsp;·&nbsp; ${esc(p.date)}</span>
            <h2 class="post-title">${esc(p.title)}</h2>
            <p class="post-excerpt">${esc(p.excerpt)}</p>
            <span class="link">Ler <span class="arrow">→</span></span>
        </div>
        ${p.cover
            ? `<div class="post-thumb"><img src="${esc(Site.url(p.cover))}" alt="" loading="lazy"></div>`
            : '<div class="post-thumb is-empty" aria-hidden="true"></div>'}
    </a>
</article>`).join('');
feedList.insertAdjacentHTML('afterbegin', feedHtml);
feedList.querySelector('.feed-empty').hidden = feedList.querySelectorAll('.post').length > 0;

// Filtros: mostra só os textos da categoria escolhida
const filters = document.querySelectorAll('.filter');
const posts = document.querySelectorAll('.post');
const emptyMsg = document.querySelector('.feed-empty');
filters.forEach(btn => btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    let visible = 0;
    posts.forEach(p => {
        const show = cat === 'all' || p.dataset.category === cat;
        p.hidden = !show;
        if (show) { visible++; p.classList.add('in'); }
    });
    emptyMsg.hidden = visible > 0;
}));
