# Caio Papai — Portal

Site de Caio Papai, artista visual e escritor: livros, obras, pesquisas, exposições e sobre.

Site estático: HTML, CSS e JavaScript puros, sem framework, sem build e sem backend.

## Estrutura

```
index.html                     Home (/)
books/index.html               Livros (/books/)
artworks/index.html            Obras — ano mais recente (/artworks/)
artworks/<ano>/index.html      Obras por ano (/artworks/2014/ …)
artwork/index.html             Detalhe de uma obra (/artwork/?obra=2014-01)
research/index.html            Pesquisas (/research/)
research/post/index.html       Um texto de pesquisa (/research/post/?post=<id>)

assets/
  css/base.css                 estilos compartilhados (cores, fontes, header, footer…)
  css/pages/<página>.css       estilos de uma página
  js/main.js                   JS compartilhado (Site.url, animação ao rolar)
  js/pages/<página>.js         JS de uma página
  images/                      arts/<ano>/, books/, research/, logo

data/
  artworks.js                  dados de todas as obras
  posts.js                     todos os textos de pesquisa

docs/
  user-stories.md              user stories
  specs/                       specs de cada story (Spec-Driven Development)
```

Cada página carrega, nesta ordem:
- no `<head>`: as fontes, `base.css` e o CSS da página;
- no fim do `<body>`: `main.js`, o arquivo de dados (se houver) e o JS da página.

## Rodar localmente

As páginas são pastas com `index.html`, então use um servidor local; abrir o arquivo direto no navegador não segue os links do menu.

- **VS Code:** extensão *Live Server* → botão "Go Live".
- **Terminal (recomendado):** `python tools/dev-server.py` na pasta do projeto e abra http://localhost:8000. É como o `python -m http.server`, mas sem cache: as mudanças aparecem com um F5 normal em todas as páginas.
- **Terminal (simples):** `python -m http.server 8000`. Funciona, mas o navegador pode mostrar páginas antigas guardadas em cache (use Ctrl + F5).

## Como editar

| Quero… | Onde |
|---|---|
| Mudar cores, fontes ou o header/footer de todas as páginas | `assets/css/base.css` |
| Mudar o visual de uma página | `assets/css/pages/<página>.css` |
| Preencher técnica, dimensões, preços e links de uma obra | `data/artworks.js` (depois mude `OBRAS_MOCK` para `false`) |
| Trocar as obras de "Obras selecionadas" na Home (e o tamanho de cada bloco) | `data/featured.js` |
| Publicar um texto de pesquisa | nova entrada em `data/posts.js` (imagens em `assets/images/research/`) |
| Adicionar uma imagem | `assets/images/…` |
| Mudar o menu | o `header`/`footer` de cada `index.html` (o HTML ainda é copiado em cada página) |

## Como estender

- **Nova página:** crie `<nome>/index.html` a partir de uma página parecida, ajuste os caminhos relativos (`../` por nível de pasta), crie `assets/css/pages/<nome>.css` e, se precisar, `assets/js/pages/<nome>.js`, e adicione o link no menu de todas as páginas.
- **Novo ano de obras:** crie `artworks/<ano>/index.html` a partir de outro ano, adicione as obras em `data/artworks.js` e o botão do ano no seletor de todas as páginas de obras.
- **Caminhos em arquivos de dados** são sempre a partir da raiz do site (`assets/images/...`); no JS, use `Site.url('caminho')` para transformá-los em URL.

## Processo (SDD)

1. Escreva a story em `docs/user-stories.md`.
2. Gere a spec da story em `docs/specs/` (skill local `spec-writer`).
3. Implemente a spec e marque o status como `Implemented`.
