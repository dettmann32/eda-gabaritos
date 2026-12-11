# EDA · Gabaritos comentados

Site estático com as resoluções comentadas das duas provas de **Estrutura de Dados**, além de um guia de revisão da teoria.

## O que tem no site

- **Prova 1** — listas duplamente encadeadas, pilhas, fila circular, tabela hash e fila dinâmica (10 questões).
- **Prova 2** — árvores binárias, percursos, ABB, remoção pelo sucessor, AVL, Merge Sort e busca binária (11 questões).
- **Guia de conteúdo** — 11 temas com complexidades, diagramas, exemplos em C e links para as questões.
- **Progresso de estudo** — botão “Revisar” por questão, salvo no `localStorage` do navegador.
- **Extras** — filtros por tipo de questão, busca no enunciado, tema claro/escuro e layout responsivo.

## Estrutura

```text
.
├── index.html          # página inicial
├── prova1.html         # resolução da Prova 1
├── prova2.html         # resolução da Prova 2
├── conteudo.html       # guia de conteúdo
├── assets/
│   ├── css/style.css
│   ├── js/app.js
│   └── img/favicon.svg
├── Prova1.md           # material original
├── Prova2.md           # material original
└── .nojekyll           # publicado como está no GitHub Pages
```

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Não há build, dependências ou etapa de compilação.

## Publicar no GitHub Pages

O site é publicado diretamente a partir da branch `main`, na raiz do repositório.

```bash
gh repo create eda-gabaritos --public --source=. --remote=origin --push
gh api -X POST repos/SEU_USUARIO/eda-gabaritos/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

A URL fica no formato:

```text
https://SEU_USUARIO.github.io/eda-gabaritos/
```

Também é possível ativar em **Settings → Pages → Deploy from a branch → main / (root)**.

## Observações sobre o gabarito

As resoluções seguem o gabarito fornecido. Onde a justificativa original tinha alguma imprecisão, a questão traz uma **nota de revisão** explicando o comportamento real do código — é o caso da questão 5 da Prova 1 (condição `fim > MAX` combinada com o guarda `qtd == MAX`).

## Tecnologia

HTML, CSS e JavaScript puros. Sem frameworks, sem CDNs e sem rastreamento.
