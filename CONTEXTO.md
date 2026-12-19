# Dra. Carmen Zamarian — prévia de site

- Cliente: Dra. Carmen Zamarian, médica, Tricologia & Transplante Capilar, CRM-SC 44378, Balneário Camboriú (SC). Instagram @dra.carmenzamarian.
- Fonte de conteúdo: Instagram público (bio, destaques Cabelo/Barba/Sobrancelha/Consultório, temas dos Reels), consultado em 2026-12-14. Sem login.
- Briefing enviado via Google Form (script em `forms/criar-form.gs`); respostas ainda não recebidas.

## Versões
- v1 (editorial escuro cacau/caramelo) removida do repositório em 2026-12-19; continua no histórico do git.
- v2 (agora na raiz `/`; `/v2/` redireciona): LP no modelo da ref Dr. Fábio Pacheco (grafite/creme/champanhe, Instrument Serif itálico). Design system em `docs/DESIGN-SYSTEM-v2.md`. Conceito "A Linha" descartado pelo usuário.
- Botões nas duas: arredondados, sem relevo; rótulo rola no hover (da Dobra).

## Fase atual
**APROVADO pelo usuário em 2026-12-19.** v2 é a definitiva, na raiz, publicada no GitHub Pages, com motion completo (preloader CZ, reveals, FAQ, form, Sobre). Paleta v2 final: grafite, creme e dourado #dcb662. Doc na biblioteca: `designer zika/90 - Projetos/Dra Carmen Zamarian`.

## Direção aprovada
"B com o visual da ref": conteúdo "Ciência Sem Mito" (títulos-pergunta, quando procurar, mito ou verdade, teste da hairline Norwood) sobre visual editorial escuro quente.
- Paleta: cacau #140e0b / #1c1410 / #2a1e17, caramelo #c99a6b / #ddb88f, linho #f3ebe1 (seção de mitos clara).
- Tipos: Cormorant Garamond (títulos caixa alta + itálico de destaque) e Manrope, auto-hospedadas em `assets/fonts/`.
- Refs (vault designer zika): "Camila Felix - Social Media Transplante Capilar (Behance)", "Gabriel Landing Page - Pagina de Vendas Transplante Capilar (Behance)". Ambas formam o clichê escuro+dourado do nicho; diferenciação pelo conteúdo e tom.

## Arquivos
`index.html`, `styles.css`, `script.js` (toggle de marcações, teste Norwood). Servidor: `dra-carmen` em `C:\Projetos\.claude\launch.json` (porta 4180).

## Pendências (marcadas "a confirmar" na página)
Fotos (retrato e consultório), RQE, formação, técnica FUE/FUT, tratamentos clínicos, respostas dos mitos (escritas pela Dra.), WhatsApp, endereço, citar mentoria Dr. Marcelo Ravasio?
Antes/depois só com autorização dos pacientes.

## Verificado
390/768/1440 sem overflow nem erro de console (qa-capture). Teste Norwood: clique e seleção ok. Não verificado: navegação por teclado no teste, contraste medido, PageSpeed.
