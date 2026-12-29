/* Clip esquemático de Legal Chile Gemma: solo describe el pipeline del caso de estudio, sin métricas. */
function gemmaScene(stage, { cl, io, div }) {
  const STEP = 3, total = STEP * 4;
  const names = ['Fuentes', 'Dataset', 'LoRA / QLoRA', 'Evaluación'];
  const mono = '"JetBrains Mono","Noto Sans Mono",ui-monospace,monospace';
  const abs = (x, y, w, h, css = {}, parent = stage) => div('', { position: 'absolute', left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', ...css }, parent);
  const text = (s, x, y, size, css = {}, parent = stage) => { const d = abs(x, y, 0, 0, { fontSize: size + 'px', whiteSpace: 'nowrap', width: 'auto', height: 'auto', ...css }, parent); d.textContent = s; return d; };
  stage.style.background = '#06070c';
  const groups = names.map(() => abs(0, 0, 1600, 760));
  const heads = ['Normas chilenas públicas', 'Texto legal en ejemplos', 'Se entrena solo el adaptador', 'Modelo base frente al ajustado'];
  heads.forEach((h, i) => text(h, 100, 90, 64, { fontWeight: 800, letterSpacing: '-.04em' }, groups[i]));

  // 1 · documentos que se dividen en fragmentos
  const docs = [0, 1, 2].map((i) => {
    const d = abs(100, 250 + i * 160, 420, 130, { borderRadius: '14px', background: '#efeeea', color: '#0c0c0e' }, groups[0]);
    text(['Leyes', 'Códigos', 'Material legislativo'][i], 26, 20, 28, { fontWeight: 700 }, d);
    [0, 1].forEach((k) => abs(26, 72 + k * 22, 330 - k * 90, 8, { background: 'rgba(0,0,0,.18)', borderRadius: '4px' }, d));
    return d;
  });
  const frags = Array.from({ length: 18 }, (_, i) => abs(0, 0, 200, 62, { borderRadius: '10px', background: ['#1b3b6f', '#24508f', '#17305a'][i % 3], border: '1px solid #4f83c9' }, groups[0]));
  frags.forEach((f, i) => { abs(18, 20, 120 - (i % 3) * 20, 7, { background: '#bcd4f5', borderRadius: '4px' }, f); abs(18, 36, 160 - (i % 4) * 22, 7, { background: 'rgba(188,212,245,.45)', borderRadius: '4px' }, f); });
  text('Fragmentos citables', 800, 205, 24, { color: '#a9b4c6' }, groups[0]); text('BCN / Ley Chile', 100, 205, 24, { color: '#a9b4c6' }, groups[0]);

  // 2 · líneas JSONL que se escriben
  const panel = abs(100, 220, 1400, 480, { borderRadius: '18px', background: '#0e131d', border: '1px solid #26324a' }, groups[1]);
  text('dataset.jsonl', 36, 26, 24, { fontFamily: mono, color: '#8fa3c2' }, panel);
  const rows = ['{ "instruccion": "…", "contexto": "…", "respuesta": "…" }', '{ "norma": "…", "articulo": "…", "fuente": "…" }', '{ "instruccion": "…", "contexto": "…", "respuesta": "…" }', '{ "norma": "…", "articulo": "…", "fuente": "…" }', '{ "instruccion": "…", "contexto": "…", "respuesta": "…" }']
    .map((s, i) => { const r = text(s, 36, 100 + i * 70, 32, { fontFamily: mono, color: i % 2 ? '#9cc2ff' : '#f2f4f8', overflow: 'hidden' }, panel); return r; });

  // 3 · matriz congelada + dos matrices de bajo rango
  const grid = (x, y, c, r, size, color) => Array.from({ length: c * r }, (_, i) => abs(x + (i % c) * size, y + Math.floor(i / c) * size, size - 5, size - 5, { background: color, borderRadius: '4px' }, groups[2]));
  grid(100, 260, 14, 11, 38, '#1d2636');
  text('Gemma: pesos congelados', 100, 205, 24, { color: '#a9b4c6' }, groups[2]); text('+', 690, 400, 90, { fontWeight: 700, color: '#8fa3c2' }, groups[2]);
  const A = grid(810, 260, 2, 11, 38, '#f2a53b'), B = grid(930, 412, 14, 2, 38, '#f2a53b');
  text('Adaptador entrenable', 810, 205, 24, { color: '#f7c77e' }, groups[2]);

  // 4 · la misma consulta en ambos modelos
  const q = abs(100, 220, 1400, 96, { borderRadius: '16px', background: '#efeeea', color: '#0c0c0e' }, groups[3]); text('La misma consulta legal, con contexto recuperado', 32, 28, 30, { fontWeight: 700 }, q);
  const cols = ['Gemma base', 'Gemma + adaptador'].map((n, i) => {
    const c = abs(100 + i * 715, 350, 685, 350, { borderRadius: '18px', background: '#0e131d', border: `2px solid ${i ? '#f2a53b' : '#33415c'}` }, groups[3]);
    text(n, 32, 28, 30, { fontWeight: 700 }, c);
    const ls = [0, 1, 2, 3].map((k) => ({ w: [600, 540, 580, 380][(k + i) % 4], el: abs(32, 100 + k * 36, 0, 12, { background: '#5d6c86', borderRadius: '6px' }, c) }));
    const cite = text('Cita a la fuente', 32, 268, 24, { padding: '10px 18px', borderRadius: '10px', background: '#17305a', color: '#cfe1fb' }, c);
    return { ls, cite };
  });

  const steps = names.map((n, i) => { const s = abs(100 + i * 355, 790, 335, 60); const bar = abs(0, 0, 335, 5, { background: '#232b3a', borderRadius: '3px' }, s); const fill = abs(0, 0, 0, 5, { background: '#f2a53b', borderRadius: '3px' }, bar); const l = text(n, 0, 20, 24, {}, s); return { fill, l }; });
  const p = (t, from, d) => io(cl((t - from) / d));
  return { total, seek(t) {
    const now = Math.min(3, Math.floor(t / STEP));
    groups.forEach((g, i) => { const l = t - i * STEP, inn = i === 0 && t < STEP ? 1 : cl(l / .3), out = cl((STEP - l) / .3); g.style.opacity = l < 0 || l > STEP ? 0 : Math.min(inn, out); });
    steps.forEach((s, i) => { s.fill.style.width = 335 * cl((t - i * STEP) / STEP) + 'px'; s.l.style.color = i === now ? '#fff' : '#8290a8'; });
    frags.forEach((f, i) => { const k = p(t, .3 + i * .07, .9), src = i % 3, x = 800 + (i % 3) * 235, y = 250 + Math.floor(i / 3) * 78; f.style.transform = `translate(${300 + (x - 300) * k}px,${285 + src * 160 + (y - 285 - src * 160) * k}px)`; f.style.opacity = cl(k * 5); });
    docs.forEach((d, i) => { d.style.transform = `translateX(${-10 * Math.sin(Math.PI * p(t, .2 + i * .15, 1))}px)`; });
    const t2 = t - STEP; rows.forEach((r, i) => { r.style.clipPath = `inset(0 ${100 - 100 * cl((t2 - .2 - i * .4) / .6)}% 0 0)`; });
    const t3 = t - 2 * STEP; [...A, ...B].forEach((c, i) => { const a = p(t3, .3 + (i % 28) * .025, .5); c.style.opacity = a * (.62 + .38 * Math.sin(t3 * 5 - i * .45)); });
    const t4 = t - 3 * STEP; cols.forEach((c) => { c.ls.forEach((l, k) => { l.el.style.width = l.w * p(t4, .4 + k * .28, .5) + 'px'; }); c.cite.style.opacity = p(t4, 1.7, .35); });
  } };
}
