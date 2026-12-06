/* Menú de galerías: abrir/cerrar, Esc, clic fuera, bloqueo de scroll, foco y accesibilidad. */
(() => {
  const btn = document.getElementById('mnBtn'), panel = document.getElementById('mnPanel'); if (!btn || !panel) return;
  const root = document.documentElement, items = () => [...panel.querySelectorAll('a[href]')];
  const book = panel.classList.contains('rv-libro');
  const updateFold = () => {
    if (book) panel.style.setProperty('--mn-peel-full', Math.ceil(innerWidth + innerHeight + 4) + 'px');
  };
  let open = false;
  const place = () => {
    const header = btn.closest('.hdr');
    if (header) panel.style.setProperty('--mn-pop-top', Math.ceil(header.getBoundingClientRect().bottom + 8) + 'px');
  };
  const set = (on) => {
    if (on === open) return; open = on;
    if (on) { place(); updateFold(); }
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? 'Cerrar menú' : 'Abrir menú de galerías y pases');
    panel.classList.toggle('is-open', on); root.classList.toggle('mn-lock', on);
    dispatchEvent(new Event(on ? 'mn:open' : 'mn:close'));
    if (on) { panel.removeAttribute('inert'); setTimeout(() => { const a = items()[0]; if (a && open) a.focus({ preventScroll: true }); }, 350); }
    else { panel.setAttribute('inert', ''); if (panel.contains(document.activeElement)) btn.focus({ preventScroll: true }); }
  };
  btn.addEventListener('click', () => set(!open));
  addEventListener('resize', () => { updateFold(); if (open) place(); }, { passive: true });
  updateFold();
  btn.closest('.hdr')?.addEventListener('transitionend', () => { if (open) place(); });
  panel.addEventListener('click', (e) => {
    if (e.target.closest('[data-mn-close]')) { set(false); return; }
    const link = e.target.closest('a[href]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin) return;
    e.preventDefault();
    const samePage = destination.pathname === location.pathname;
    const id = samePage && destination.hash ? decodeURIComponent(destination.hash.slice(1)) : '';
    const section = id ? document.getElementById(id) : null;
    set(false);
    if (!section) { location.assign(destination.href); return; }
    history.pushState(null, '', destination.pathname + destination.hash);
    const header = btn.closest('.hdr');
    const offset = (header?.getBoundingClientRect().bottom || 0) + 16;
    const top = Math.max(0, section.getBoundingClientRect().top + scrollY - offset);
    const navigation = new CustomEvent('ss:navigate', { detail: { top }, cancelable: true });
    dispatchEvent(navigation);
    if (!navigation.defaultPrevented) {
      scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  });
  addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') { set(false); return; }
    if (e.key !== 'Tab') return;
    const f = [btn, ...items()], i = f.indexOf(document.activeElement);       // el foco da la vuelta entre el botón y los ítems
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  });
  addEventListener('pageshow', (e) => { if (e.persisted) set(false); });
  if (/[?&]menu_open=1/.test(location.search)) setTimeout(() => set(true), 500);   // vista previa del panel de administración
})();
