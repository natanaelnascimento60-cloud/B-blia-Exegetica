# Introduções de livros e capítulos

O app reconhece esta pasta sozinho. Para acrescentar uma introdução:

1. Salve o `.json` aqui com o nome certo (veja abaixo).
2. Envie para o GitHub. Na próxima vez que o app abrir com internet, ele encontra o arquivo
   (ele lê a lista da pasta pelo próprio GitHub, então não precisa mexer em mais nada).

## Nome do arquivo

`livro[-capitulo][--versao].json`

| O que é | Nome |
|---|---|
| Livro (versão padrão) | `genesis.json` |
| Outra versão do livro | `genesis--conservadora.json` |
| Capítulo | `genesis-1.json` |
| Outra versão do capítulo | `genesis-1--conservadora.json` |

O nome do livro vai **sem acento, em minúsculas e com hífen** (`1-joao`, `exodo`, `cantares`).
Depois do `--` vem o nome da versão, que aparece no seletor.

**Nomes diferentes também funcionam**, desde que tenham o nome do livro no meio
(ex.: `ot_genesis_introduction_merrill.json` vira "Merrill", `nt_joao_3_introducao.json` vira o
capítulo 3 de João). Palavras como `ot`, `nt`, `introduction` e `introducao` são ignoradas e o que
sobra é o nome da versão. O app confere o conteúdo do arquivo: se o livro ou o capítulo dentro dele
não bater com o nome, o arquivo é ignorado. Um nome sem o livro (ex.: `minha-intro.json`) não é achado
pela pasta, mas pode ser importado no app.

Depois de enviar um arquivo novo, o app o enxerga em até 10 minutos (o GitHub Pages também demora
1 a 3 minutos para publicar). Para ver na hora: na Introdução, abra o seletor e toque em
**Buscar novas introduções**.

## Várias versões da mesma introdução

Na tela de Introdução o leitor escolhe a versão pelo seletor (mesmo padrão do seletor de
Bíblias), pode tocar na ★ para deixar uma como padrão e ainda adicionar outras por IA ou por arquivo.
O nome que aparece no seletor vem, nesta ordem, de: `variant_label` → `editorial_metadata.perspective`
→ nome do arquivo → "Acadêmica".

Para dar o nome exato, acrescente no JSON (opcional):

```json
"variant_label": "Evangélica conservadora",
"variant_description": "Carlos Osvaldo Cardoso Pinto"
```

## Importar sem GitHub

**Configurações → Importar módulos** ou o menu do seletor na própria introdução. O app descobre o
livro pelo conteúdo. Aceita vários arquivos e `.zip`. Importar de novo o mesmo arquivo
(mesmo `id`) substitui o anterior; arquivos com `id` diferente convivem como versões distintas.
Entram no backup.

Quando há várias fontes, abre primeiro a ★ que você marcou; senão, a importada; senão, a da biblioteca.

## Formato

Mínimo: `content_type` (`book_introduction` ou `chapter_introduction`), `book` com o nome do livro,
`chapter` (só no capítulo) e `sections`.

Cada seção: `title` (ou `heading`) e qualquer combinação de `content`, `intro`, `subsections`,
`items`, `references`, `cross_references`, `questions`. Qualquer campo novo é exibido.

Nomes alternativos aceitos: `title`/`heading`; `authors`/`author`; `book.name_pt`/`book.name`;
`name_hebrew`/`hebrew_name`; `chapter_count`/`chapters`; `review_status`/`status`.
Aceita ainda `summary` (Em resumo), `bibliography`, `methodological_notes`,
`comparison_notes` e `document_metadata` (aparecem em "Sobre esta versão").

O app numera os títulos sozinho, liga passagens ("Gênesis 1:1–2:3", "Sl 23:1") à Bíblia,
destaca hebraico e grego e entende **negrito** e *itálico*.

## Gerar em outra IA

Em Introdução, abra o seletor e toque em **Copiar prompt para outra IA**. Cole no ChatGPT ou
Claude, salve o resultado como `.json` e importe, ou ponha nesta pasta.
