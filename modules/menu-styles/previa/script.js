(() => {
  document.querySelectorAll('.mv').forEach(menu => {
    const links = [...menu.querySelectorAll('[data-mv-preview]')];
    const shots = [...menu.querySelectorAll('[data-mv-shot]')];
    const stage = menu.querySelector('.mv-stage');
    let generation = 0;
    const activate = index => {
      const current = ++generation, shot = shots[index];
      if (!shot || shot.classList.contains('is-active')) return;
      const img = shot.querySelector('img');
      const show = () => {
        if (current !== generation) return;
        links.forEach((link, i) => link.classList.toggle('is-active', i === index));
        shots.forEach((frame, i) => frame.classList.toggle('is-active', i === index));
        stage.href = links[index].href;
        stage.setAttribute('aria-label', `Abrir ${links[index].querySelector('.mv-t').textContent.trim()}`);
      };
      if (!img || (img.complete && img.naturalWidth)) { show(); return; }
      img.loading = 'eager';
      img.decode().then(show, show);
    };
    links.forEach((link, i) => {
      link.addEventListener('pointerenter', () => activate(i));
      link.addEventListener('focus', () => activate(i));
    });
    addEventListener('mn:open', () => activate(0));
  });
})();
