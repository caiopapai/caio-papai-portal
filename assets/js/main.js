/*
 * Código compartilhado por todas as páginas.
 * Carregado em cada página antes dos dados (data/*.js) e do script da página
 * (assets/js/pages/*.js).
 */

(() => {
    // Raiz do site, calculada a partir deste arquivo (assets/js/main.js).
    // Funciona no domínio final, num subcaminho (ex.: GitHub Pages) e no servidor local.
    const root = new URL('../../', document.currentScript.src);

    window.Site = {
        // Caminho a partir da raiz do site -> URL completa.
        // Ex.: Site.url('artworks/2014/'), Site.url('assets/images/arts/2014/x.jpg')
        url: path => new URL(path, root).href,
    };

    // Elementos .reveal aparecem suavemente ao entrar na tela.
    // Roda depois dos scripts da página, que podem criar novos .reveal.
    document.addEventListener('DOMContentLoaded', () => {
        const items = document.querySelectorAll('.reveal');
        if (!('IntersectionObserver' in window)) {
            items.forEach(el => el.classList.add('in'));
            return;
        }
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        items.forEach(el => io.observe(el));
    });
})();
