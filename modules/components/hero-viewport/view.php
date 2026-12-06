<?php /* Se calcula antes de pintar el hero para que la portada no dé un salto al cargarse. */ ?>
<script>
(() => {
  const root = document.documentElement;
  const mobile = () => matchMedia('(max-width:700px), (max-height:500px) and (pointer:coarse)').matches;
  const installed = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
  const update = () => {
    if (!mobile() || !installed()) {
      root.style.removeProperty('--home-hero-height');
      root.style.removeProperty('--home-hero-extra');
      return;
    }
    const visible = window.innerHeight;
    const full = screen.height;
    const gap = full - visible;
    // WebKit puede dejar una franja del sistema fuera del viewport de una PWA.
    // Solo se compensa una diferencia pequeña; nunca se usa la altura física en Safari.
    const extra = gap > 0 && gap < visible * .2 ? gap : 0;
    root.style.setProperty('--home-hero-height', (visible + extra) + 'px');
    root.style.setProperty('--home-hero-extra', extra + 'px');
  };
  update();
  addEventListener('resize', update, { passive: true });
  addEventListener('pageshow', update);
  addEventListener('orientationchange', () => setTimeout(update, 250));
})();
</script>
