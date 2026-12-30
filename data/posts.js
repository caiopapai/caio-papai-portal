/*
 * Textos da seção Pesquisas.
 * Este arquivo alimenta o feed (/research/) e a página de cada texto
 * (/research/post/?post=<id>). Para publicar um texto novo, adicione uma
 * entrada aqui. A ordem da lista é a ordem do feed: o mais recente primeiro.
 *
 * Campos de cada texto:
 *   id        identificador no link, em minúsculas e com hífens (ex.: "meu-texto")
 *   category  "pesquisa" | "notas" | "processo"
 *   date      texto livre exibido no rótulo (ex.: "Maio de 2024", "2023")
 *   title     título
 *   excerpt   resumo curto (aparece no feed e abre o texto)
 *   (caminhos de imagem a partir da raiz do site)
 *   cover     imagem do feed, ex.: "assets/images/research/capa.jpg" (null = bloco vazio)
 *   body      lista de blocos, na ordem de leitura:
 *               { p: "parágrafo" }
 *               { img: "assets/images/research/foto.jpg", caption: "legenda" }
 *               { quote: "citação" }
 *             Lista vazia [] mostra "Texto em breve."
 *
 * [TO FILL] Os textos abaixo são de exemplo.
 */
window.POSTS = [
    {
        id: "semiotica-do-silencio",
        category: "pesquisa",
        date: "2024 — Em curso",
        title: "A Semiótica do Silêncio",
        excerpt: "Uma investigação sobre o peso narrativo do vazio nas artes visuais e sua relação com a literatura existencialista.",
        cover: null,
        body: [
            { p: "O ponto de partida desta pesquisa reside na inquietação sobre o que não é dito. Na pintura, o silêncio não é ausência, mas uma presença latente que exige a participação ativa do observador..." },
            { img: "assets/images/research/detalhe-material.jpg", caption: "Estudo de texturas: o silêncio expresso através da rugosidade da matéria." },
            { quote: "Onde não se pode falar, deve-se calar — mas na pintura, o calar é onde a imagem começa a gritar." },
            { p: "Durante o processo de experimentação no atelier, utilizei pigmentos minerais coletados em zonas de mineração desativadas. Essa escolha não foi puramente estética; havia um desejo de trazer o \"tempo geológico\" para a discussão sobre o vazio..." },
            { img: "assets/images/research/caderno-esboco.jpg", caption: "Anotações de campo e primeiros diagramas de composição." },
            { p: "Escrevo este ensaio para documentar as etapas de falha e acerto, pois acredito que a pesquisa artística é, acima de tudo, uma arqueologia do próprio erro." }
        ]
    },
    {
        id: "arqueologia-do-gesto",
        category: "processo",
        date: "2023",
        title: "Arqueologia do Gesto",
        excerpt: "Estudo sobre a caligrafia medieval e a memória muscular do artista no desenho contemporâneo.",
        cover: null,
        body: []
    },
    {
        id: "notas-titulo-a-definir",
        category: "notas",
        date: "Data a definir",
        title: "Título a definir",
        excerpt: "Resumo a definir.",
        cover: null,
        body: []
    }
];
