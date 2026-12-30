/*
 * Obras selecionadas da Home (seção "Obras selecionadas").
 *
 * Para trocar as obras, edite só esta lista:
 *   id   → o ID da obra em data/artworks.js (ex.: "2014-01")
 *   size → o tamanho do bloco no mosaico:
 *          "1x1" pequeno · "2x1" largo (obras horizontais)
 *          "1x2" alto (obras verticais) · "2x2" grande (destaque)
 *
 * A ordem da lista é a ordem do mosaico.
 * Para não sobrar buraco no computador (4 colunas), a soma dos blocos deve dar
 * um múltiplo de 4: 1x1 = 1, 2x1 e 1x2 = 2, 2x2 = 4.
 */
window.FEATURED = [
    { id: "2014-01", size: "2x2" },  // Clockphante
    { id: "2014-03", size: "2x1" },  // Pássaro
    { id: "2014-04", size: "1x2" },  // Tropas
    { id: "2015-11", size: "1x2" },  // Peixe
    { id: "2017-01", size: "1x1" },  // Aves e barcos
    { id: "2017-03", size: "1x1" },  // Baleia e seus navios II
];

// Versão 1: as obras do mosaico não abrem a página da obra (a página Obras ainda está escondida).
// Mude para true quando a página Obras estiver no ar.
window.FEATURED_LINKS = false;
