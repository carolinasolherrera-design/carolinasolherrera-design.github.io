// Mantém o atraso inicial dos textos do Hero usado nas entradas existentes.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function syncHeroText() {
  if (reducedMotion.matches) return;
  document.querySelectorAll(
    '.home-hero h1, .home-hero p, .case-hero h1, .case-hero .case-tag, ' +
    '.cases-heading h1, .contact-page-panel h1, .contact-page-panel p'
  ).forEach(element => {
    element.getAnimations().forEach(animation => {
      const timing = animation.effect?.getTiming();
      if (timing) animation.effect.updateTiming({delay: Number(timing.delay || 0) + 80});
    });
  });
}
const start = () => requestAnimationFrame(syncHeroText);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
else start();
