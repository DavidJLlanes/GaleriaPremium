/* Orden estable en rejillas y listas: la tarjeta permanece en su sitio durante el gesto.
   Una copia sigue al puntero y el DOM se actualiza una sola vez al soltar. */
(() => {
  const lists = [...document.querySelectorAll('[data-sortable]')];
  if (!lists.length) return;
  let drag = null;
  const items = l => [...l.children].filter(c => c.dataset.id !== undefined);
  const ids = l => items(l).map(r => r.dataset.id).join(',');

  document.addEventListener('click', e => {
    if (e.target.closest('.srt-handle')) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  document.addEventListener('dragstart', e => { if (drag) e.preventDefault(); });

  const position = e => {
    if (!drag) return;
    const { ghost, offsetX, offsetY, list, row } = drag;
    ghost.style.left = `${e.clientX - offsetX}px`;
    ghost.style.top = `${e.clientY - offsetY}px`;
    const others = items(list).filter(r => r !== row);
    const singleColumn = others.length < 2 || others.every(r => Math.abs(r.getBoundingClientRect().left - others[0].getBoundingClientRect().left) < 4);
    let idx = others.length;
    for (let i = 0; i < others.length; i++) {
      const b = others[i].getBoundingClientRect();
      if (singleColumn ? e.clientY < b.top + b.height / 2 : (e.clientY < b.top || (e.clientY <= b.bottom && e.clientX < b.left + b.width / 2))) { idx = i; break; }
    }
    idx = Math.max(idx, others.filter(r => r.hasAttribute('data-fixed')).length);
    drag.target = others[idx] || null;
    list.querySelectorAll('.srt-target').forEach(r => r.classList.remove('srt-target'));
    drag.target?.classList.add('srt-target');
    if (e.clientY < 65) scrollBy(0, -12);
    else if (e.clientY > innerHeight - 65) scrollBy(0, 12);
  };

  const end = async e => {
    if (!drag || (e && e.pointerId !== drag.pid)) return;
    const { list, row, handle, ghost, before, target, pid } = drag;
    drag = null;
    handle.removeEventListener('pointermove', position);
    handle.removeEventListener('pointerup', end);
    handle.removeEventListener('pointercancel', cancel);
    handle.removeEventListener('lostpointercapture', cancel);
    if (handle.hasPointerCapture(pid)) handle.releasePointerCapture(pid);
    ghost.remove();
    row.classList.remove('srt-source'); list.classList.remove('is-sorting');
    list.querySelectorAll('.srt-target').forEach(r => r.classList.remove('srt-target'));
    list.insertBefore(row, target);
    const now = ids(list);
    if (now === before) return;
    list.dispatchEvent(new CustomEvent('sortable:end', { bubbles: true, detail: { ids: now.split(',') } }));
    if (!list.dataset.reorderUrl || !window.Admin) return;
    list.dataset.saving = '1';
    try { await Admin.post(list.dataset.reorderUrl, { ids: now }); Admin.toast('Orden guardado'); }
    catch (err) {
      const originals = before.split(',');
      const byId = new Map(items(list).map(r => [r.dataset.id, r]));
      originals.forEach(id => list.append(byId.get(id)));
      Admin.toast(err.message, 'error');
    } finally { delete list.dataset.saving; }
  };
  const cancel = e => {
    if (!drag || (e && e.pointerId !== drag.pid)) return;
    const { list, row, handle, ghost } = drag;
    drag = null;
    handle.removeEventListener('pointermove', position);
    handle.removeEventListener('pointerup', end);
    handle.removeEventListener('pointercancel', cancel);
    handle.removeEventListener('lostpointercapture', cancel);
    ghost.remove(); row.classList.remove('srt-source'); list.classList.remove('is-sorting');
    list.querySelectorAll('.srt-target').forEach(r => r.classList.remove('srt-target'));
  };
  lists.forEach(list => list.addEventListener('pointerdown', e => {
    const handle = e.target.closest('.srt-handle');
    if (!handle || drag || list.dataset.saving || !list.contains(handle)) return;
    const row = handle.closest('[data-id]');
    if (!row || row.hasAttribute('data-fixed')) return;
    e.preventDefault();
    const b = row.getBoundingClientRect();
    const ghost = row.cloneNode(true);
    ghost.removeAttribute('id'); ghost.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
    ghost.setAttribute('aria-hidden', 'true'); ghost.classList.add('srt-ghost');
    Object.assign(ghost.style, { position: 'fixed', width: `${b.width}px`, height: `${b.height}px`, margin: '0', zIndex: '1000', pointerEvents: 'none', transform: 'none', transition: 'none' });
    document.body.append(ghost);
    drag = { list, row, handle, ghost, before: ids(list), offsetX: e.clientX - b.left, offsetY: e.clientY - b.top, pid: e.pointerId, target: row.nextElementSibling };
    row.classList.add('srt-source'); list.classList.add('is-sorting');
    handle.setPointerCapture(e.pointerId);
    handle.addEventListener('pointermove', position);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', cancel);
    handle.addEventListener('lostpointercapture', cancel);
    position(e);
  }));
})();
