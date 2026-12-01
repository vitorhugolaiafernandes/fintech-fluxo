# MoneyWise — Dashboard (Projeto Fintech FIAP)

Tela de **Dashboard** do MoneyWise, recriada a partir do protótipo da Fase 2.
Mostra saldo disponível, total de gastos, total de receitas, meta do mês,
despesas por categoria, últimas movimentações e metas financeiras.

## Como abrir

Basta dar dois cliques em **`index.html`**. O Tailwind CSS já está compilado em
`css/tailwind.css`, então a página abre sem internet e sem instalar nada.

## Tecnologias

- **HTML5** — estrutura da tela (`index.html`)
- **Tailwind CSS** — layout, grid responsivo e estilização (`css/tailwind.css`)
- **CSS** — identidade visual própria do MoneyWise (`css/style.css`)
- Sem JavaScript

## Responsividade

- **Celular:** cartões em uma coluna e barra de navegação fixa embaixo
- **Tablet:** grade de 2 colunas
- **Desktop:** menu lateral à direita e grade de até 4 colunas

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
