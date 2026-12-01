# Fluxo — Painel Financeiro (Projeto Fintech FIAP)

Tela de **painel financeiro** do Fluxo, uma fintech de controle de finanças pessoais.
Mostra saldo, receitas, despesas, investimentos, gráfico mensal, cartão de crédito,
últimas transações e metas de economia.

## Como abrir

Basta dar dois cliques em **`index.html`**. O Tailwind CSS já está compilado em
`css/tailwind.css`, então a página abre sem internet e sem instalar nada.

## Tecnologias

- **HTML5** — estrutura da tela (`index.html`)
- **Tailwind CSS** — layout, grid responsivo e estilização (`css/tailwind.css`)
- **CSS** — identidade visual própria do Fluxo (`css/style.css`)
- Sem JavaScript

## Responsividade

- **Celular:** cartões em uma coluna e barra de navegação fixa embaixo
- **Tablet:** grade de 2 colunas
- **Desktop:** menu lateral fixo e grade de até 4 colunas

## Estrutura

```
index.html          → a tela
css/tailwind.css    → Tailwind compilado (gerado)
css/style.css       → estilos próprios
img/                → logo e avatar (SVG)
src/input.css       → entrada do Tailwind
tailwind.config.js  → cores e tema da marca
```

## Recompilar o Tailwind (opcional)

```bash
npx tailwindcss@3 -i src/input.css -o css/tailwind.css --minify
```
