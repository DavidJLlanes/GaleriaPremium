(() => {
  const form = document.getElementById('menuForm'), frame = document.getElementById('mnPrev'); if (!form || !frame) return;
  const val = (n) => form.querySelector(`[name=${n}]:checked`)?.value || '';
  const syncOpts = () => form.querySelectorAll('[data-opts-kind]').forEach(c => { c.hidden = val('menu_' + c.dataset.optsKind) !== c.dataset.optsId; });
  let t = 0;
  form.addEventListener('change', () => {
    syncOpts();
    const q = new URLSearchParams({ menu_preview: 1, menu_open: 1, mi: val('menu_icon'), mr: val('menu_reveal'), ms: val('menu_style'), mv: val('menu_speed') });
    clearTimeout(t); t = setTimeout(() => { frame.src = '/?' + q; }, 120);
  });
  syncOpts();
})();
