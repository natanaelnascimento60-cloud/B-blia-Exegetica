# Introduções de livros e capítulos

O app reconhece esta pasta sozinho. Para acrescentar uma introdução nova:

1. Salve o arquivo `.json` aqui, com o nome certo (veja abaixo).
2. Envie para o GitHub. Pronto: o app abre a introdução quando a pessoa tocar em **Introdução** na leitura.

Não precisa mexer em código nem avisar o app.

## Nome do arquivo

| Tipo | Nome | Exemplo |
|---|---|---|
| Livro | `nome-do-livro.json` | `genesis.json`, `1-samuel.json`, `salmos.json` |
| Capítulo | `nome-do-livro-NUMERO.json` | `genesis-1.json`, `salmos-23.json` |

O nome é o do livro **sem acento, em minúsculas e com hífen no lugar de espaço**
(`Êxodo` → `exodo`, `1 João` → `1-joao`, `Cantares` → `cantares`).

**Opcional:** liste os arquivos em `index.json` (ex.: `["genesis.json","genesis-1.json"]`).
Isso só serve para o app mostrar um pontinho dourado no botão Introdução antes de abrir.
Sem o índice tudo funciona do mesmo jeito.

## Importar sem GitHub

Em **Configurações → Importar módulos → Escolher arquivos** (ou no botão **Importar** dentro da
própria introdução). O app lê o JSON, descobre o livro pelo conteúdo (ou pelo nome do arquivo)
e liga ao lugar certo. Aceita vários arquivos de uma vez e `.zip`. Uma importação nova
**substitui** a anterior do mesmo livro/capítulo. Os arquivos importados entram no backup.

Qual vale quando existem várias: arquivo importado > pasta `intros/` > gerado por IA.

## Formato (resumo)

Campos mínimos: `content_type` (`book_introduction` ou `chapter_introduction`),
`book.name_pt`, `chapter` (só no capítulo) e `sections`.

Cada seção tem `id`, `title` e qualquer combinação de:

- `content`: lista de parágrafos
- `intro`: parágrafo de abertura em destaque
- `subsections`: lista de seções menores (com os mesmos campos)
- `items`: blocos com `label`, `reference`, `description`
- `references`: lista de passagens
- `cross_references`: `{theme, book_references[], related[]}`
- `questions`: `{question, reference, field}`

Opcionais no topo: `summary` (lista de pontos-chave, aparece em "Em resumo"),
`bibliography`, `methodological_notes`, `editorial_metadata`.

O que o app faz sozinho: tira a numeração dos títulos e numera de novo; transforma
passagens como "Gênesis 1:1–2:3" ou "Sl 23:1" em links para a Bíblia; destaca hebraico e grego
no meio do texto; entende **negrito** e *itálico*; mostra qualquer campo novo que você inventar.

`genesis.json` é o modelo de livro e `MODELO-capitulo.json` é o modelo de capítulo.

## Gerar em outra IA

Na tela de Introdução, o botão **Copiar prompt para outra IA** copia as instruções completas
(com o esqueleto do formato). Cole no ChatGPT, Claude ou outra, salve a resposta como `.json`
e importe ou coloque nesta pasta.
