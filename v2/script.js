// Marcações de prévia
const toggle = document.querySelector('.preview-toggle');
toggle?.addEventListener('click', () => {
  const hidden = document.body.classList.toggle('hide-tags');
  toggle.setAttribute('aria-pressed', String(!hidden));
  toggle.textContent = hidden ? 'Mostrar marcações' : 'Ocultar marcações';
});

// Botão (Dobra): rótulo duplicado que rola no hover; a cópia é só visual
document.querySelectorAll('.btn').forEach(b => {
  const html = b.innerHTML;
  b.innerHTML = `<span class="janela"><span class="rolo">${html}</span><span class="rolo copia" aria-hidden="true">${html}</span></span>`;
});

// Teste da hairline: escala de Norwood (vista de cima, frente para cima)
// f = recuo frontal (0–1), t = recuo das têmporas, c = raio da coroa (0–1), j = coroa unida à frente
const STAGES = [
  { n: 'I',   f: 0,   t: 0,   c: 0,   j: false, text: 'Linha frontal preservada, sem recuo importante.' },
  { n: 'II',  f: .05, t: .35, c: 0,   j: false, text: 'Leve recuo nas têmporas, as primeiras "entradas".' },
  { n: 'III', f: .1,  t: .6,  c: 0,   j: false, text: 'Entradas profundas e bem marcadas.' },
  { n: 'IV',  f: .25, t: .7,  c: .35, j: false, text: 'Entradas profundas e início de rarefação na coroa.' },
  { n: 'V',   f: .35, t: .8,  c: .5,  j: false, text: 'Frente e coroa maiores, ainda separadas por uma faixa de cabelo.' },
  { n: 'VI',  f: .5,  t: .9,  c: .6,  j: true,  text: 'Frente e coroa se unem; a faixa do meio desaparece.' },
  { n: 'VII', f: .6,  t: 1,   c: .7,  j: true,  text: 'Restam as laterais e a nuca.' },
];

function headSVG(s) {
  // cabeça: elipse 60x76 centrada em (40,44)
  const bald = [];
  const ft = 8 + s.f * 30;           // y da linha frontal no centro
  const tx = 14 + s.t * 10;          // profundidade das têmporas
  bald.push(`<path d="M12 22 Q${20 + s.t * 4} ${ft + tx * .9} 40 ${ft + 4} Q${60 - s.t * 4} ${ft + tx * .9} 68 22 Q60 6 40 6 Q20 6 12 22Z"/>`);
  if (s.c) bald.push(`<ellipse cx="40" cy="${s.j ? 50 : 56}" rx="${8 + s.c * 14}" ry="${8 + s.c * 16}"/>`);
  if (s.j) bald.push(`<rect x="${40 - (6 + s.c * 12)}" y="${ft}" width="${12 + s.c * 24}" height="${50 - ft}"/>`);
  return `<svg viewBox="0 0 80 90" aria-hidden="true" focusable="false">
    <defs><clipPath id="h${s.n}"><ellipse cx="40" cy="46" rx="30" ry="38"/></clipPath></defs>
    <ellipse cx="40" cy="46" rx="30" ry="38" fill="#3a332c"/>
    <g clip-path="url(#h${s.n})" fill="#d9c3a2">${bald.join('')}</g>
    <ellipse cx="40" cy="46" rx="30" ry="38" fill="none" stroke="currentColor" stroke-width="1"/>
    <path d="M36 6 L40 1 L44 6" fill="none" stroke="currentColor" stroke-width="1"/>
  </svg>`;
}

const wrap = document.querySelector('.stages');
const stageEl = document.querySelector('.result-stage');
const textEl = document.querySelector('.result-text');
if (wrap) {
  STAGES.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'stage';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.setAttribute('aria-label', `Norwood ${s.n}`);
    b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML = headSVG(s) + `<span>${s.n}</span>`;
    b.addEventListener('click', () => select(i));
    b.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); const k = (i + d + STAGES.length) % STAGES.length; select(k); wrap.children[k].focus(); }
    });
    wrap.appendChild(b);
  });
}
function select(i) {
  [...wrap.children].forEach((b, k) => {
    b.setAttribute('aria-checked', String(k === i));
    b.tabIndex = k === i ? 0 : -1;
  });
  const s = STAGES[i];
  stageEl.textContent = `Norwood ${s.n}`;
  textEl.textContent = `${s.text} Envie seu resultado e agende uma avaliação para entender a causa e as opções para o seu caso.`;
}

// Formulário de estudo: envio desativado
document.querySelector('.contact-card')?.addEventListener('submit', e => {
  e.preventDefault();
  e.currentTarget.querySelector('.form-msg').textContent = 'Prévia de estudo: o envio está desativado. Nada foi enviado.';
});

/* Regra anti-órfãs: une as duas últimas palavras de cada bloco de texto */
(() => {
  const sel = 'h1,h2,h3,h4,p,li,dd,dt,summary,figcaption,blockquote,label,.btn span,.wordmark-sub';
  document.querySelectorAll(sel).forEach((el) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null, n;
    while ((n = w.nextNode())) if (n.data.trim()) last = n;
    if (!last) return;
    const t = last.data.replace(/\s+$/, '');
    const i = t.lastIndexOf(' ');
    if (i > 0 && t.slice(i + 1).length < 16) last.data = t.slice(0, i) + '\u00A0' + t.slice(i + 1) + last.data.slice(t.length);
  });
})();

/* Comparador antes/depois: arrastar, toque e setas; abre até o meio ao entrar na tela */
document.querySelectorAll(".cmp").forEach((fig) => {
  const r = fig.querySelector(".cmp-range"), pl = fig.querySelector(".pill-l"), pr = fig.querySelector(".pill-r");
  let touched = false, t;
  const set = (v) => { fig.style.setProperty("--cut", v + "%"); r.value = v; r.setAttribute("aria-valuetext", v + "% antes, " + (100 - v) + "% depois"); pl.style.opacity = v > 16 ? 1 : 0; pr.style.opacity = v < 84 ? 1 : 0; fig.classList.add("is-moving"); clearTimeout(t); t = setTimeout(() => fig.classList.remove("is-moving"), 260); };
  r.addEventListener("input", () => { touched = true; set(+r.value); });
  set(50);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  set(100);
  const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const s = performance.now();
    const run = (n) => { if (touched) return; const k = Math.min(1, (n - s) / 1300); set(Math.round(100 - 50 * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run); }, { threshold: .6 });
  io.observe(fig);
});
