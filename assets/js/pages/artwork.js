const $ = id => document.getElementById(id);
const id = new URLSearchParams(location.search).get('obra');
const obra = (window.OBRAS || []).find(o => o.id === id);

const euro = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const cm = n => new Intl.NumberFormat('pt-PT').format(n);
const galleryPage = year => Site.url(year === '2020' ? 'artworks/' : `artworks/${year}/`);

// Preenche um campo; vazio mostra o texto padrão em itálico
function fill(el, value, emptyText) {
    const empty = value === null || value === undefined || value === '';
    el.textContent = empty ? emptyText : value;
    el.classList.toggle('is-empty', empty);
}

if (!obra) {
    $('not-found').hidden = false;
    document.title = 'Obra não encontrada — Caio Papai';
} else {
    const label = `${obra.title}, ${obra.year}`;
    document.title = `${label} — Caio Papai`;
    $('detail').hidden = false;
    if (window.OBRAS_MOCK) $('mock-note').hidden = false;

    $('art-img').src = Site.url(obra.image);
    $('art-img').alt = label;
    $('art-year').textContent = obra.year;
    $('art-title').textContent = obra.title;
    $('back').href = galleryPage(obra.year);
    $('back').textContent = `← Obras ${obra.year}`;

    fill($('f-tech'), obra.technique, 'A definir');
    const hasDims = obra.width_cm && obra.height_cm;
    fill($('f-dims'), hasDims ? `${cm(obra.height_cm)} × ${cm(obra.width_cm)} cm` : null, 'A definir');

    // Original: situação + preço
    const st = obra.original && obra.original.status;
    const orig = $('f-orig');
    orig.textContent = '';
    if (st === 'available' || st === 'sold') {
        const pill = document.createElement('span');
        pill.className = `pill ${st}`;
        pill.textContent = st === 'available' ? 'Disponível' : 'Vendida';
        orig.appendChild(pill);
    } else {
        fill(orig, null, 'A definir');
    }
    const op = obra.original && obra.original.price;
    $('f-orig-price').textContent = st === 'sold' ? '' : (op ? euro.format(op) : 'Sob consulta');

    // Impressões limitadas: edição + preço
    fill($('f-prints'), obra.prints && obra.prints.edition, 'A definir');
    const pp = obra.prints && obra.prints.price;
    $('f-prints-price').textContent = pp ? euro.format(pp) : 'Sob consulta';

    if (obra.saatchi) {
        $('buy').href = obra.saatchi;
        $('buy').hidden = false;
    }

    if (hasDims) drawWall(obra);
    setupCarousel();
}

// Carrossel: só os slides visíveis (a parede só existe com dimensões)
function setupCarousel() {
    const root = $('carousel');
    const slides = [...root.querySelectorAll('.slide')].filter(s => !s.hidden);
    if (slides.length < 2) return;
    const tabs = root.querySelector('.carousel-tabs');
    let cur = 0;
    const show = i => {
        cur = (i + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle('active', k === cur));
        [...tabs.children].forEach((b, k) => b.setAttribute('aria-selected', String(k === cur)));
    };
    slides.forEach((s, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.textContent = s.dataset.label;
        b.addEventListener('click', () => show(i));
        tabs.appendChild(b);
    });
    tabs.hidden = false;
    root.querySelectorAll('.carousel-btn').forEach(b => b.hidden = false);
    root.querySelector('.prev').addEventListener('click', () => show(cur - 1));
    root.querySelector('.next').addEventListener('click', () => show(cur + 1));
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') show(cur - 1);
        if (e.key === 'ArrowRight') show(cur + 1);
    });
    let x0 = null;
    root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
        x0 = null;
    });
    show(0);
}

// "Na parede": parede desenhada em centímetros (1 unidade = 1 cm),
// silhueta de 1,70 m e a obra no tamanho real, centrada a 1,50 m do chão.
function drawWall(o) {
    const w = o.width_cm, h = o.height_cm;
    const floor = 260;
    const W = Math.max(400, w + 220);
    const H = Math.max(floor + 14, h + 120);
    const top = H - 14 - floor;                // espaço extra no alto para obras muito altas
    const floorY = H - 14;
    const cy = Math.min(floorY - 150, floorY - h / 2 - 20);
    const cx = 110 + (W - 110) / 2;
    const x = cx - w / 2, y = Math.max(top + 10, cy - h / 2);
    const px = 60;                              // posição da silhueta
    const headTop = floorY - 170;
    const person = `
        <g fill="#3b3a37">
            <circle cx="${px}" cy="${headTop + 11}" r="11"/>
            <rect x="${px - 14}" y="${headTop + 25}" width="28" height="60" rx="11"/>
            <rect x="${px - 21}" y="${headTop + 27}" width="8" height="56" rx="4"/>
            <rect x="${px + 13}" y="${headTop + 27}" width="8" height="56" rx="4"/>
            <rect x="${px - 12}" y="${headTop + 80}" width="11" height="${170 - 80}" rx="5"/>
            <rect x="${px + 1}" y="${headTop + 80}" width="11" height="${170 - 80}" rx="5"/>
        </g>`;
    $('wall-scene').innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.title} na parede, ao lado de uma pessoa de 1,70 m">
            <defs>
                <clipPath id="art-clip"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/></clipPath>
                <filter id="art-shadow" x="-20%" y="-20%" width="140%" height="160%">
                    <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity="0.55"/>
                </filter>
            </defs>
            <rect width="${W}" height="${H}" rx="8" fill="#1b1a18"/>
            <rect y="${floorY}" width="${W}" height="14" fill="#121211"/>
            <line x1="0" x2="${W}" y1="${floorY}" y2="${floorY}" stroke="#2c2b28" stroke-width="1"/>
            ${person}
            <g filter="url(#art-shadow)">
                <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#222"/>
            </g>
            <image href="${Site.url(o.image)}" x="${x}" y="${y}" width="${w}" height="${h}"
                   preserveAspectRatio="xMidYMid slice" clip-path="url(#art-clip)"/>
        </svg>`;
    $('wall-legend').textContent = `Na parede · obra ${cm(h)} × ${cm(w)} cm · silhueta 1,70 m`;
    $('slide-wall').hidden = false;
}
