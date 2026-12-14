# Design system — versão 2 (LP no modelo da ref Dr. Fábio Pacheco)

Pedido do usuário (2026-12-14): seguir a LP de referência "Gabriel Landing Page - Pagina de Vendas Transplante Capilar (Behance)" (Dr. Fábio Pacheco). O conceito "A Linha" foi descartado (ver `DESIGN-SYSTEM-a-linha-descartado.md`).

## Princípios (da ref, sem copiar composição)
- Ritmo escuro / creme alternado; cartão creme sobre fundo escuro para a seção de empatia.
- Títulos em serifada, com a frase-chave em itálico na cor de acento.
- Sequência de LP: hero com retrato e CTA → empatia → quando procurar → processo em 4 etapas com fotos → tratamentos → resultados (só com autorização) → teste da hairline → sobre → mito ou verdade (acordeão) → contato.
- Sem sobretítulos (eyebrows): a ref usa, mas é proibição do método.

## Cores (contraste medido)
| Token | Hex | Uso |
|---|---|---|
| grafite-950 `--bg` | #0f0e0d | fundo |
| grafite-900 `--surface` | #181614 | cartões |
| grafite-700 `--line` | #35302b | divisórias |
| creme-100 `--text` / `--light-bg` | #f3ede4 | texto no escuro, fundo claro |
| areia-500 `--muted` | #b3a99c | texto secundário no escuro (8,33:1) |
| champanhe-300 `--accent` | #d4b07a | itálico, ícones, botão (9,45:1 sobre grafite) |
| tinta `--on-accent` | #16130f | texto do botão (9,07:1 sobre champanhe) |
| terra-600 `--light-muted` | #5f564c | texto secundário no creme (6,18:1) |
| champanhe-700 `--light-accent` | #7a5a2c | itálico sobre creme (só texto grande) |

## Tipografia
Instrument Serif (regular e itálico) nos títulos; Instrument Sans no texto. Auto-hospedadas em `assets/fonts/` (OFL).

## Raios
Botão 8 px · cartões 14 px · itens de FAQ e estágios 10–12 px.

## Botão
Champanhe em gradiente vertical, arredondado, sem relevo sólido (pedido do usuário). Hover: brilho leve e sombra maior; o rótulo rola (comportamento do botão da Dobra). Traço curto depois do rótulo no lugar de seta.

## Imagens
Todas as fotos são espaços reservados com legenda do que enviar. Antes/depois só com autorização escrita dos pacientes.
