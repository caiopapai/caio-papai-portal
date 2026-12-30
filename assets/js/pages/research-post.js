const CATEGORIES = { pesquisa: 'Pesquisa', notas: 'Notas de escrita', processo: 'Processo' };
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);

const posts = window.POSTS || [];
const id = new URLSearchParams(location.search).get('post');
const index = posts.findIndex(p => p.id === id);
const post = posts[index];

if (!post) {
    $('not-found').hidden = false;
    document.title = 'Texto não encontrado — Caio Papai';
} else {
    document.title = `${post.title} | Caio Papai`;
    $('post-label').innerHTML = `${esc(CATEGORIES[post.category] || post.category)} &nbsp;·&nbsp; ${esc(post.date)}`;
    $('post-title').textContent = post.title;
    $('post-lead').textContent = post.excerpt || '';
    $('post-lead').hidden = !post.excerpt;

    // Corpo: parágrafos, imagens com legenda e citações
    const blocks = post.body || [];
    $('post-body').innerHTML = blocks.length
        ? blocks.map(b => {
            if (b.quote) return `<blockquote class="reveal">${esc(b.quote)}</blockquote>`;
            if (b.img) return `<figure class="reveal">
                <img src="${esc(Site.url(b.img))}" alt="${esc(b.caption || '')}" loading="lazy">
                ${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}
            </figure>`;
            return `<p>${esc(b.p)}</p>`;
        }).join('')
        : '<p class="soon">Texto em breve.</p>';

    // Imagem que ainda não existe vira um bloco vazio arredondado
    $('post-body').querySelectorAll('figure img').forEach(img => {
        const toEmpty = () => {
            const frame = document.createElement('div');
            frame.className = 'frame';
            frame.setAttribute('aria-hidden', 'true');
            img.closest('figure').classList.add('is-empty');
            img.replaceWith(frame);
        };
        if (img.complete && img.naturalWidth === 0) toEmpty();
        else img.addEventListener('error', toEmpty);
    });

    // Próximo texto (volta ao primeiro no fim da lista)
    if (posts.length > 1) {
        const next = posts[(index + 1) % posts.length];
        $('next').href = Site.url(`research/post/?post=${encodeURIComponent(next.id)}`);
        $('next-title').textContent = next.title;
        $('next').hidden = false;
    }

    $('article').hidden = false;
}
