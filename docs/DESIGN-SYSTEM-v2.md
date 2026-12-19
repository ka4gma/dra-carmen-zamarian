# Design system — versão final (v2, aprovada em 2026-12-19)

A v2 está na raiz do site desde 2026-12-19; a v1 foi removida.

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
| dourado `--accent` | #dcb662 | itálico, ícones, números (10,02:1 sobre grafite) |
| champanhe-300 (base) | #d4b07a | primitivo original, substituído pelo dourado em 2026-12-19 |
| tinta `--on-accent` | #16130f | texto do botão (8,77:1 no meio do gradiente, 5,95:1 na base) |
| terra-600 `--light-muted` | #5f564c | texto secundário no creme (6,18:1) |
| dourado escuro `--light-accent` | #85651c | itálico sobre creme (4,66:1, passa AA) |

## Tipografia
Newsreader (regular e itálico, eixo óptico) nos títulos; Instrument Sans no texto. Auto-hospedadas em `assets/fonts/` (OFL).
- Títulos com `text-wrap: balance`, `letter-spacing: -.015em`; frase-chave em `<em>` itálico dourado.
- Monograma CZ sempre reto (`font-style: normal`), nunca itálico.

## Raios
Botão 8 px · cartões 14 px · itens de FAQ e estágios 10–12 px.

## Botão
Dourado em gradiente vertical (`#f2d58c → #d8ac52 → #b98a35`), arredondado, sem relevo sólido (pedido do usuário). Hover: brilho leve e sombra maior; o rótulo rola (comportamento do botão da Dobra). Traço curto depois do rótulo no lugar de seta.

## Imagens
Fotos do Unsplash (sessão de Jonathan Borba) e imagens de casos fictícias, rotuladas na página. Trocar pelas reais da Dra. Antes/depois só com autorização escrita dos pacientes.
- Retratos recortados (fundo removido) sem filtro de cor e sem moldura com forma (arco, blob, pílula, contorno).

## Regra: zero palavras órfãs
Nenhum bloco termina com uma palavra sozinha na última linha.
- CSS: `text-wrap: balance` nos títulos, `pretty` nos parágrafos.
- JS (`script.js`): une as duas últimas palavras com U+00A0 quando a última tem menos de 16 caracteres.
- `&nbsp;` manual dentro de `<em>` quando necessário.
- Conferir em 390, 768 e 1440 px por `Range.getClientRects()`.

## Componentes
- **Hero:** tipografia grande à esquerda, retrato recortado à direita (altura 92%, fade só na base, 12%). ≥1280 px: foto puxada `-6vw` para o centro. Mobile: foto primeiro, chip do Instagram sobre a base da foto.
- **Comparador antes/depois** (`figure.cmp`, `--cut`): duas imagens, linha com alça dourada e `input type=range` acessível; pílulas "antes", "depois" e número do caso.
- **Colagem do Sobre:** bloco preto à esquerda, foto P&B dentro dele, foto vertical atrás do ombro, figura recortada com halo creme (`drop-shadow` à direita). Desktop: `aspect-ratio: 5/6`, máx. 52rem. Mobile: figura centrada em 42%, foto vertical na borda direita.
- **FAQ "Mito ou verdade":** `details` com número dourado e filete na resposta.
- **Formulário:** foco dourado, máscara de WhatsApp, estados `.ok` / `.bad`. Não envia nada (prévia).

## Motion (`motion.css`, `motion.js`)
Ligado só com `html.m` (ausente com `prefers-reduced-motion`). Curva padrão `--ease: cubic-bezier(.16, 1, .3, 1)`.
- **Preloader** (1º acesso da sessão, `sessionStorage 'pl'`): C, depois Z, anel desenhado, nome e barra; mín. 2,5 s, máx. 4,5 s. A hero espera `.ready`.
- **Hero:** h1 entra por palavras (`.w`, `--i`); brilho que corre no itálico. Só desktop: poeira em canvas, luz de cursor, parallax, botões magnéticos.
- **Rolagem:** `[data-r]` recebe `.in` via IntersectionObserver; h2 em linhas mascaradas (`.ln`, `aria-label` com o texto inteiro); contagem 0,0 → 5,0; estrelas em sequência; linha do tempo desenhada; etapas reveladas por recorte.
- **Sobre:** bloco entra da esquerda, foto P&B por cortina, foto vertical desce, figura sobe. No mobile o estado inicial mantém `translate: -50%` no X.
- **FAQ:** altura animada por WAAPI (480 ms; 380 ms no mobile, um item aberto por vez).
- **Formulário:** campos em sequência, tremida no erro (`void el.offsetWidth` para reiniciar), botão com spinner.
- Mobile: sem stagger longo, limiar .06, sem efeitos de cursor e sem a animação do glifo de fundo da hero.
