/* Menú «Hoja de libro»: el menú está bajo una hoja cuya esquina superior derecha se dobla hacia dentro.
   La línea de pliegue avanza en diagonal: lo que queda al descubierto (el menú) es el triángulo de la esquina, y el papel doblado
   —reflejo de ese triángulo sobre el pliegue— se ve por su reverso, ligeramente levantado, con su sombra proyectada sobre la web.
   Al final el papel se desliza fuera de la pantalla. Todo sale de una sola cifra (progreso 0‥1). Sin librerías. */
(() => {
  const panel = document.getElementById('mnPanel');
  if (!panel?.classList.contains('rv-libro')) return;

  const sheet = panel.querySelector('.mnp-sheet'), svg = panel.querySelector('.mnp-book-fold');
  if (!sheet || !svg) return;
  const $ = s => svg.querySelector(s);
  const under = $('.mnp-bk-under'), shadow = $('.mnp-bk-shadow'), paper = $('.mnp-bk-paper'), crease = $('.mnp-bk-crease');
  const gPaper = svg.querySelector('#mn-bk-paper'), gUnder = svg.querySelector('#mn-bk-under');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const DUR = { suave: 1900, normal: 1250, rapida: 650 };
  const speed = Object.keys(DUR).find(v => panel.classList.contains(`mn-speed-${v}`)) || 'normal';
  const S = Math.SQRT1_2;
  const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const lerp = (a, b, t) => a + (b - a) * t;
  let progress = 0, raf = 0;

  const clear = () => { [under, shadow, paper, crease].forEach(p => p.setAttribute('d', '')); svg.style.opacity = 0; };
  const grad = (g, m, n, s0, s1) => { g.setAttribute('x1', m.x + n.x * s0); g.setAttribute('y1', m.y + n.y * s0); g.setAttribute('x2', m.x + n.x * s1); g.setAttribute('y2', m.y + n.y * s1); };
  const poly = pts => pts.length ? 'M ' + pts.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ') + ' Z' : '';

  /* Parte del rectángulo de la pantalla que cae del lado de la esquina de la línea x - y = c (Sutherland–Hodgman). */
  const corner = (W, H, c) => {
    const rect = [{ x: 0, y: 0 }, { x: W, y: 0 }, { x: W, y: H }, { x: 0, y: H }], out = [];
    for (let i = 0; i < 4; i++) {
      const a = rect[i], b = rect[(i + 1) % 4], fa = a.x - a.y - c, fb = b.x - b.y - c;
      if (fa >= 0) out.push(a);
      if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) { const t = fa / (fa - fb); out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }); }
    }
    return out;
  };

  function draw(v) {
    progress = v;
    const W = innerWidth, H = innerHeight, d = v * (W + H + 4), c = W - d;
    sheet.style.clipPath = `polygon(calc(100% - ${d}px) 0,100% 0,100% ${d}px)`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    if (v <= 0 || v >= 1 || reduce.matches) return clear();

    const R = corner(W, H, c);                                       // lo ya desplegado (el menú)
    const onFold = R.filter(p => Math.abs(p.x - p.y - c) < .5);      // los dos extremos de la línea de pliegue
    if (R.length < 3 || onFold.length < 2) return clear();
    const a = onFold[0], b = onFold[onFold.length - 1];
    const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, n = { x: S, y: -S };

    /* Reverso del papel: el triángulo reflejado sobre el pliegue y algo levantado (k < 1 = ángulo del doblez). */
    const k = lerp(1, .42, smooth(0, .55, v));
    const flap = R.map(p => {
      const q = { x: p.y + c, y: p.x - c };                         // reflejo respecto a x - y = c
      const s = (q.x - q.y - c) * S;                                  // distancia con signo al pliegue (≤ 0)
      return { x: q.x - n.x * s * (1 - k), y: q.y - n.y * s * (1 - k) };
    });
    const far = Math.max(...flap.map(q => -((q.x - q.y - c) * S)), 4);

    svg.style.opacity = 1 - smooth(.86, .99, v);                      // al final el papel se desvanece mientras sale
    paper.setAttribute('d', poly(flap)); grad(gPaper, m, n, 0, -far);
    shadow.setAttribute('d', poly(flap)); shadow.setAttribute('transform', `translate(${(-7 * k).toFixed(1)} ${(11 * k).toFixed(1)})`);
    crease.setAttribute('d', `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);

    /* Sombra del pliegue sobre el menú recién descubierto. */
    const u = { x: S, y: S }, T = 4000, w = Math.min(120, 40 + d * .08);
    const P = (s, t) => `${(m.x + n.x * s + u.x * t).toFixed(1)} ${(m.y + n.y * s + u.y * t).toFixed(1)}`;
    under.setAttribute('d', `M ${P(0, -T)} L ${P(0, T)} L ${P(w, T)} L ${P(w, -T)} Z`); grad(gUnder, m, n, 0, w);
  }

  function animate(to) {
    cancelAnimationFrame(raf);
    if (reduce.matches) return draw(to);
    const from = progress, t0 = performance.now(), ms = DUR[speed] * Math.max(.3, Math.abs(to - from));
    const ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    const frame = now => { const t = Math.min(1, (now - t0) / ms); draw(from + (to - from) * ease(t)); if (t < 1) raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
  }

  draw(0);
  addEventListener('mn:open', () => animate(1));
  addEventListener('mn:close', () => animate(0));
  addEventListener('resize', () => draw(progress), { passive: true });
})();
