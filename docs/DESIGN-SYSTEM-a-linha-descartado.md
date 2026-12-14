# Design system — "A Linha" (versão 2)

## Conceito
*Hairline* tem dois sentidos: a linha frontal do cabelo, que o transplante redesenha, e, na tipografia, o traço mais fino de uma letra. O site inteiro é feito de uma linha: fina, contínua, desenhada à mão, que vai do desenho recuado ao desenho restaurado.

Princípios:
1. **Uma linha, um traço.** Toda forma gráfica é traço de 1,25 px na cor da tinta (ou do acento). Sem preenchimentos decorativos, sem ícones de biblioteca.
2. **Pele, não tela.** Fundo no tom do couro cabeludo claro; tinta quase preta. O acento aparece só onde há ação ou onde a linha "é refeita".
3. **Contraste de traço.** Didone (Bodoni Moda) em tamanho grande, onde os traços finos ficam visíveis; sans neutra e calma no texto.
4. **Diagrama, não decoração.** Quando a linha desenha algo, desenha algo real: linha frontal, escala de Norwood, contorno da barba ou da sobrancelha.

Diferença para a versão 1 (escura, cacau/caramelo, Cormorant): a v1 segue o padrão do nicho (refs Camila Felix e Gabriel LP no vault). A v2 é clara e gráfica, e a assinatura vem do conceito, não da paleta.

## Cores
| Token | Primitivo | Hex | Uso |
|---|---|---|---|
| `--bg` | pele-100 | #efe5d9 | fundo da página |
| `--bg-alt` | pele-200 | #e5d7c7 | faixas alternadas |
| `--ink` | tinta-900 | #1d1916 | texto, linhas |
| `--muted` | tinta-600 | #5c5049 | texto secundário |
| `--accent` | ferrugem-600 | #9b3a22 | CTA, linha restaurada, foco |
| `--on-accent` | pele-100 | #efe5d9 | texto sobre CTA |

Contraste medido (WCAG): tinta/pele 14,03 · muted/pele 6,25 · muted/pele-200 5,51 · ferrugem/pele 5,59 · ferrugem/pele-200 4,92 · pele sobre ferrugem 5,59. Todos AA para texto normal.

## Tipografia
- **Display:** Bodoni Moda (variável, eixo de tamanho óptico), 400–500, caixa baixa com inicial maiúscula. Tamanho de 3,25 a 7,5 rem no hero. Tracking -0,02em.
- **Texto:** Instrument Sans 400/500, 1,0625 rem, entrelinha 1,6, medida máx. 62ch.
- **Rótulos:** Instrument Sans 500, 0,75 rem, caixa alta, tracking 0,14em. Usados só em dados (registro, estágio), nunca como sobretítulo.
- Fontes auto-hospedadas em `assets/fonts/` (licença OFL).

## A linha
- Traço: `stroke-width: 1.25`, `vector-effect: non-scaling-stroke`, `stroke-linecap: round`.
- **Linha-mestra (hero):** um SVG da linha frontal vista de frente. Começa recuada (Norwood III, em M) e, com a rolagem, se redesenha até uma curva contínua, trocando de tinta para ferrugem. Com `prefers-reduced-motion`, mostra o estado final, sem animação.
- **Divisórias:** fio de 1,25 px com leve ondulação (path), não `border`.
- **Escala de Norwood:** cabeças só em contorno, vistas de cima; área sem cabelo em hachura de linhas finas.
- **Controles:** botão principal = retângulo de traço com preenchimento ferrugem; secundário = texto sublinhado pelo traço.

## Movimento
Um momento autoral: o redesenho da linha-mestra na rolagem (interpolação de path). O resto é estático, exceto hover (traço avança). Ease `cubic-bezier(.16,1,.3,1)`.

## Componentes
Cabeçalho, botão, link-traço, lista de sinais, lista de tratamentos (linhas com diagrama do tratamento), mito ou verdade (acordeão `details`), teste Norwood (radiogroup com setas), bloco sobre, contato, rodapé.
