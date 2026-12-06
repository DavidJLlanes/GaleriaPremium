(() => {
  const panel = document.getElementById('mnPanel');
  if (!panel?.classList.contains('rv-libro')) return;

  const sheet = panel.querySelector('.mnp-sheet');
  const svg = panel.querySelector('.mnp-book-fold');
  const shadow = svg.querySelector('.mnp-book-shadow');
  const flap = svg.querySelector('.mnp-book-flap');
  const edge = svg.querySelector('.mnp-book-edge');
  const crease = svg.querySelector('.mnp-book-crease');
  const sheen = svg.querySelector('.mnp-book-sheen');
  const light = svg.querySelector('#mn-paper-light');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = { suave: 1350, normal: 900, rapida: 430 };
  const speed = Object.keys(duration).find(value => panel.classList.contains(`mn-speed-${value}`)) || 'normal';
  let progress = 0;
  let animation = 0;

  const clip = (polygon, width, distance) => {
    const result = [];
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i], b = polygon[(i + 1) % polygon.length];
      const sideA = a.x - a.y - width + distance;
      const sideB = b.x - b.y - width + distance;
      if (sideA >= 0) result.push(a);
      if ((sideA < 0 && sideB > 0) || (sideA > 0 && sideB < 0)) {
        const t = sideA / (sideA - sideB);
        result.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    }
    return result;
  };

  const path = points => points.length < 3 ? '' :
    `M ${points.map(point => `${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' L ')} Z`;

  function draw(value) {
    progress = value;
    const width = innerWidth, height = innerHeight;
    const distance = value * (width + height + 4);
    sheet.style.clipPath = `polygon(calc(100% - ${distance}px) 0,100% 0,100% ${distance}px)`;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    if (value <= 0 || value >= 1 || reduceMotion.matches) {
      shadow.setAttribute('d', ''); flap.setAttribute('d', '');
      edge.setAttribute('d', ''); crease.setAttribute('d', ''); sheen.setAttribute('d', '');
      return;
    }

    const peeled = clip([{ x:0,y:0 },{ x:width,y:0 },{ x:width,y:height },{ x:0,y:height }],width,distance);
    const reflected = peeled.map(point => ({ x: point.y + width - distance, y: point.x - width + distance }));
    const shape = path(reflected);
    shadow.setAttribute('d', shape);
    flap.setAttribute('d', shape);

    const ends = peeled.filter(point => Math.abs(point.x - point.y - width + distance) < 1);
    if (ends.length < 2) {
      edge.setAttribute('d', ''); crease.setAttribute('d', ''); sheen.setAttribute('d', '');
      return;
    }
    const a = ends[0], b = ends[1];
    const arch = Math.sin(Math.PI * value) * Math.min(42, distance * .12);
    const midX = (a.x + b.x) / 2 + arch / Math.SQRT2;
    const midY = (a.y + b.y) / 2 - arch / Math.SQRT2;
    const line = `M ${a.x} ${a.y} Q ${midX} ${midY} ${b.x} ${b.y}`;
    edge.setAttribute('d', line); crease.setAttribute('d', line);
    sheen.setAttribute('d', `M ${a.x - 12} ${a.y + 12} Q ${midX - 12} ${midY + 12} ${b.x - 12} ${b.y + 12}`);
    const mid = { x:(a.x+b.x)/2, y:(a.y+b.y)/2 };
    const depth = Math.min(220, distance * .55);
    light.setAttribute('x1', mid.x + 12); light.setAttribute('y1', mid.y - 12);
    light.setAttribute('x2', mid.x - depth / Math.SQRT2);
    light.setAttribute('y2', mid.y + depth / Math.SQRT2);
  }

  function animate(to) {
    cancelAnimationFrame(animation);
    if (reduceMotion.matches) { draw(to); return; }
    const from = progress;
    const started = performance.now();
    const milliseconds = duration[speed] * Math.max(.25, Math.abs(to - from));
    function frame(now) {
      const t = Math.min(1, (now - started) / milliseconds);
      const eased = 1 - Math.pow(1 - t, 3.5);
      draw(from + (to - from) * eased);
      if (t < 1) animation = requestAnimationFrame(frame);
    }
    animation = requestAnimationFrame(frame);
  }

  draw(0);
  addEventListener('mn:open', () => animate(1));
  addEventListener('mn:close', () => animate(0));
  addEventListener('resize', () => draw(progress), { passive: true });
})();
