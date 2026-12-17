{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const C = CONTEUDO, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const onda = '<svg class="onda" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50C35 10 65 10 100 50S165 90 200 50 265 10 300 50 365 90 400 50V100H0Z"/></svg>';

/* ---------- idioma ---------- */
let idioma = 'en';
try { if (localStorage.getItem('idioma') === 'pt') idioma = 'pt'; } catch {}
const tr = x => typeof x === 'object' ? x[idioma] : x;
const t = chave => tr(C.textos[chave]);

/* ---------- links ---------- */
const links = { linkedin: C.linkedin, github: C.github, whatsapp: 'https://wa.me/' + C.whatsapp };
$$('[data-link]').forEach(a => a.href = links[a.dataset.link]);
$('[data-email]').textContent = C.email;
$('[data-email]').href = 'mailto:' + C.email;

/* ---------- blocos do início (números contados do conteúdo) ---------- */
const blocos = [
  ['violeta', '#projetos', () => C.projetos.length, 'projetos', '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'],
  ['azul', '#sobre', () => C.ferramentas.length, 'ferramentas', '<path d="M4 7h8m6 0h2M4 17h2m6 0h8"/><circle cx="15" cy="7" r="3"/><circle cx="9" cy="17" r="3"/>'],
  ['rosa', '#trajetoria', () => C.trajetoria[0].ano, 'inicioTrajetoria', '<path d="M3 17c4 0 4-9 8-9s4 6 10 3"/><circle cx="11" cy="8" r="2"/>'],
  ['ardosia', '#contato', () => t('oi'), 'contato', '<path d="M12 3a9 9 0 1 1-4.5 16.8L3 21l1.2-4.5A9 9 0 0 1 12 3Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>']
];
const montarBlocos = () => $('#blocos').innerHTML = blocos.map(([cor, href, n, chave, i], k) =>
  `<div class="desliza"><div class="flutua" style="--n:${k}"><div class="rv" style="--d:${.15 + k * .1}s"><a class="bloco ${cor}" href="${href}">${onda}<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${i}</svg><b>${esc(n())}</b><span>${esc(t(chave))}</span></a></div></div></div>`).join('');

/* ---------- ilustrações dos projetos ---------- */
const v = (x, y, w, h, r, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" opacity="${o}"/>`;
const N = '#232b47';
const artes = {
  painel: `<rect x="10" y="10" width="380" height="210" rx="20" fill="${N}" opacity=".88"/>${v(30, 30, 90, 10, 5, .8)}${v(30, 56, 78, 46, 12, .12)}${v(118, 56, 78, 46, 12, .12)}${v(42, 68, 34, 8, 4, .8)}${v(130, 68, 42, 8, 4, .8)}${v(42, 84, 50, 6, 3, .3)}${v(130, 84, 40, 6, 3, .3)}
    ${[46, 70, 54, 92, 78, 116].map((h, i) => `<rect x="${222 + i * 26}" y="${200 - h}" width="15" height="${h}" rx="7" fill="${i === 5 ? '#ff8aa3' : '#8f8dff'}"/>`).join('')}
    <path d="M30 186C56 186 58 132 86 132S122 172 148 168 172 140 196 128" fill="none" stroke="#74d0ff" stroke-width="4" stroke-linecap="round"/><circle cx="196" cy="128" r="6" fill="#fff"/>`,
  fluxo: `<g fill="none" stroke="#74d0ff" stroke-width="3" stroke-linecap="round"><path d="M92 60C150 60 130 120 180 120M92 180C150 180 130 120 180 120M226 120H306"/></g>
    ${[[38, 33, '#8583ff', '<path d="M54 52h22M54 61h22M54 70h14"/>'], [38, 153, '#f06c88', '<ellipse cx="65" cy="172" rx="12" ry="5"/><path d="M53 172v16c0 6 24 6 24 0v-16"/>'], [174, 93, '#3d94f2', '<circle cx="201" cy="120" r="10"/><path d="M201 104v6m0 20v6m16-16h-6m-20 0h-6"/>'], [306, 93, '#fff', '<path d="m322 121 8 8 14-17" stroke="#5a50e8"/>']].map(([x, y, c, i]) => `<rect x="${x}" y="${y}" width="54" height="54" rx="18" fill="${c}"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${i}</g>`).join('')}`
};
const arte = p => p.imagem ? `<img src="${esc(p.imagem)}" alt="" loading="lazy">` : `<svg viewBox="0 0 400 240" aria-hidden="true">${artes[p.arte]}</svg>`;
const montarProjetos = () => $('#grade').innerHTML = C.projetos.map((p, i) =>
  `<article class="cartao rv" style="--d:${i * .1}s"><div class="arte ${esc(p.cor)}">${arte(p)}</div><div class="corpo"><h3>${esc(tr(p.titulo))}</h3><p>${esc(tr(p.resumo))}</p>${p.nota ? `<small>${esc(tr(p.nota))}</small>` : ''}<ul class="tags">${p.ferramentas.map(f => `<li>${esc(tr(f))}</li>`).join('')}</ul>${p.link
    ? `<a class="botao" href="${esc(p.link)}" target="_blank" rel="noopener" aria-label="${esc(tr(p.textoLink))}: ${esc(tr(p.titulo))}">${esc(tr(p.textoLink))}</a>`
    : `<div class="acoes"><span class="selo">${esc(t('privado'))}</span>${p.detalhes ? `<a class="botao" href="${esc(p.detalhes)}">${esc(tr(p.textoDetalhes))}</a>` : ''}</div>`}</div></article>`).join('');
const montarFerramentas = () => $('#lista').innerHTML = C.ferramentas.map(f => `<li><i class="${esc(f.cor)}" aria-hidden="true">${esc(tr(f.nome)[0])}</i><b>${esc(tr(f.nome))}</b><span>${esc(tr(f.uso))}</span></li>`).join('');

const traduzir = () => {
  document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
  document.title = t('tituloPagina');
  $('meta[name=description]').content = t('descricaoPagina');
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $$('[data-rotulo]').forEach(e => e.setAttribute('aria-label', t(e.dataset.rotulo)));
  $$('[data-idioma]').forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === idioma));
  montarBlocos(); montarProjetos(); montarFerramentas();
};
traduzir();
$('.idioma').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.dataset.idioma === idioma) return;
  idioma = b.dataset.idioma;
  try { localStorage.setItem('idioma', idioma); } catch {}
  traduzir();
  // O que foi remontado já aparece, sem repetir a animação de entrada.
  $$('#blocos .rv,#grade .rv').forEach(e => e.classList.add('visto'));
  clearTimeout(troca); marco.classList.remove('troca'); texto(); reservar();
};

/* ---------- entrada ao rolar ---------- */
const olho = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visto'); olho.unobserve(e.target); }
}), { threshold: .12 });
$$('.rv,.curva').forEach(e => olho.observe(e));

/* ---------- menu: três molas formam a borda ---------- */
const menu = $('#menu'), vidro = $('.vidro'), borda = $('.borda path'), abrir = $('#abrir');
const molas = [[70, 15], [46, 12.5], [30, 10.5]].map(([k, c]) => ({ x: -80, v: 0, k, c }));
let aberto = false, quadro = 0, antes = 0;
$$('.itens>*').forEach((e, i) => e.style.setProperty('--i', i));
const alvos = () => {
  if (!aberto) return [-80, -80, -80];
  const w = innerWidth; return w < 700 ? [w * .8, w * .94, w * .66] : [w * .56, w * .66, w * .4];
};
const passo = t => {
  const dt = Math.max(0, Math.min((t - antes) / 1000, .1)), a = alvos(); antes = t;
  let parado = true;
  molas.forEach((m, i) => {
    if (calmo) { m.x = a[i]; m.v = 0; return; }
    for (let j = 0; j < 8; j++) { m.v += ((a[i] - m.x) * m.k - m.v * m.c) * dt / 8; m.x += m.v * dt / 8; }
    if (Math.abs(a[i] - m.x) > .3 || Math.abs(m.v) > 2) parado = false; else m.x = a[i];
  });
  const h = innerHeight, [p, q, r] = molas.map(m => m.x);
  const c = `${p} 0C${q} ${h * .2} ${q} ${h * .42} ${(q + r) / 2} ${h * .62}S${r} ${h * .86} ${r} ${h}`;
  vidro.style.clipPath = `path("M0 0L${c}L0 ${h}Z")`; borda.setAttribute('d', 'M' + c);
  if (parado) { quadro = 0; if (!aberto) menu.classList.remove('vivo'); } else quadro = requestAnimationFrame(passo);
};
const mover = () => { if (!quadro) { antes = performance.now(); quadro = requestAnimationFrame(passo); } };
const alternar = s => {
  if (s === aberto) return;
  aberto = s; menu.inert = !s; $('main').inert = $('.topo').inert = s; abrir.setAttribute('aria-expanded', s);
  if (s) menu.classList.add('vivo');
  menu.classList.toggle('aberto', s); (s ? $('#fechar') : abrir).focus({ preventScroll: true }); mover();
};
abrir.onclick = () => alternar(true);
menu.addEventListener('click', e => { if (!e.target.closest('.itens') || e.target.closest('a,button')) alternar(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') alternar(false); });
addEventListener('resize', () => { if (aberto) mover(); });
// No desktop os links ficam no topo: fecha o menu se a janela crescer.
matchMedia('(min-width:821px)').addEventListener('change', e => { if (e.matches) alternar(false); });

/* ---------- trajetória ---------- */
const T = C.trajetoria, curva = $('.curva'), tela = $('svg', curva), ponto = $('.ponto'), marco = $('.marco'), anos = $('.anos');
let L = 0, A = 0, margem = 0, ativo = T.some(t => t.atual) ? T.findIndex(t => t.atual) : T.length - 1, pos = ativo, anda = 0, troca;
const px = i => margem + (L - 2 * margem) * i / Math.max(T.length - 1, 1);
const nivel = i => i < 0 ? 45 : i >= T.length ? 60 : T[i].altura;
const py = i => { const b = Math.floor(i), u = (1 - Math.cos(Math.PI * (i - b))) / 2; return A * (.94 - .8 * (nivel(b) + (nivel(b + 1) - nivel(b)) * u) / 100); };
const por = () => ponto.setAttribute('transform', `translate(${px(pos)} ${py(pos)})`);
// Reserva a altura do maior texto, para a curva não pular ao trocar de ano.
const reservar = () => {
  const h = $('h3', marco), p = $('p', marco);
  marco.style.minHeight = '';
  const alturas = T.map(t => { h.textContent = tr(t.titulo); p.textContent = tr(t.texto); return marco.offsetHeight; });
  texto();
  marco.style.minHeight = Math.max(...alturas) + 'px';
};
const desenhar = () => {
  L = tela.clientWidth; A = tela.clientHeight; margem = Math.max(L * .05, 40, L / 2 - 600);
  const um = (L - 2 * margem) / Math.max(T.length - 1, 1), pts = [];
  for (let x = -4; x <= L + 4; x += 4) pts.push(`${x} ${py((x - margem) / um).toFixed(1)}`);
  const d = 'M' + pts.join('L');
  $('.linha').setAttribute('d', d); $('.area').setAttribute('d', `${d}V${A}H-4Z`);
  $$('button', anos).forEach((b, i) => b.style.left = px(i) + 'px'); por();
};
const texto = () => { $('small', marco).textContent = tr(T[ativo].periodo); $('h3', marco).textContent = tr(T[ativo].titulo); $('p', marco).textContent = tr(T[ativo].texto); };
const deslizar = () => {
  const d = ativo - pos; pos = calmo || Math.abs(d) < .002 ? ativo : pos + d * .07; por();
  anda = pos === ativo ? 0 : requestAnimationFrame(deslizar);
};
const escolher = i => {
  if (i === ativo) return; ativo = i;
  $$('button', anos).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  marco.classList.add('troca'); clearTimeout(troca);
  troca = setTimeout(() => { texto(); marco.classList.remove('troca'); }, calmo ? 0 : 300);
  if (!anda) anda = requestAnimationFrame(deslizar);
};
anos.innerHTML = T.map((t, i) => `<button data-i="${i}" aria-pressed="${i === ativo}">${esc(t.ano)}</button>`).join('');
anos.onclick = e => { const b = e.target.closest('button'); if (b) escolher(+b.dataset.i); };
const apontar = e => escolher(Math.max(0, Math.min(T.length - 1, Math.round((e.clientX - margem) / (px(1) - px(0) || 1)))));
tela.addEventListener('pointermove', apontar); tela.addEventListener('pointerdown', apontar);
texto();
const medir = new ResizeObserver(() => { reservar(); desenhar(); }); medir.observe(tela);
document.fonts?.ready.then(reservar);

/* ---------- blocos acompanham o cursor, devagar ---------- */
if (!calmo && matchMedia('(hover:hover)').matches) {
  let ax = 0, ay = 0, x = 0, y = 0, r = 0;
  const seguir = () => {
    x += (ax - x) * .045; y += (ay - y) * .045;
    $$('.desliza').forEach((e, i) => { const f = [16, 26, 22, 12][i]; e.style.transform = `translate(${x * f}px,${y * f}px)`; });
    r = Math.abs(ax - x) + Math.abs(ay - y) > .002 ? requestAnimationFrame(seguir) : 0;
  };
  $('.heroi').addEventListener('pointermove', e => { ax = e.clientX / innerWidth - .5; ay = e.clientY / innerHeight - .5; if (!r) r = requestAnimationFrame(seguir); });
}

/* ---------- demonstração do agente: simulação local, sem rede ---------- */
const demo = $('#demo'), estado = $('.ag-estado', demo), validar = $('#validar'), recomecar = $('#recomecar');
// data-t no estado faz a troca de idioma funcionar em qualquer fase.
const fase = (chave, fim) => {
  if (chave) { estado.dataset.t = chave; estado.textContent = t(chave); } else { delete estado.dataset.t; estado.textContent = ''; }
  estado.classList.toggle('carregando', chave === 'agValidando');
  validar.setAttribute('aria-disabled', chave === 'agValidando');
  demo.classList.toggle('fim', fim);
  $$('.ag-resultado', demo).forEach(e => e.hidden = !fim);
  validar.hidden = fim; recomecar.hidden = !fim;
};
validar.onclick = () => {
  if (validar.getAttribute('aria-disabled') === 'true') return;
  fase('agValidando', false);
  setTimeout(() => {
    const focado = document.activeElement === validar;
    fase('agResumo', true); if (focado) recomecar.focus({ preventScroll: true });
  }, 1000);
};
recomecar.onclick = () => { fase('', false); validar.focus({ preventScroll: true }); };

/* ---------- copiar e-mail ---------- */
$('#copiar').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(C.email); b.textContent = t('copiado'); }
  catch { getSelection().selectAllChildren($('[data-email]')); b.textContent = t('selecionado'); }
  setTimeout(() => b.textContent = t('copiar'), 2200);
};
}
