const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const waiting = new Set();
const running = new Set();
let observer;
let sectionObserver;

function reveal(element) {
  if (!waiting.has(element)) return;
  waiting.delete(element);
  observer?.unobserve(element);
  sectionObserver?.unobserve(element);
  element.classList.remove('text-reveal-pending');
  if (reducedMotion.matches) return;
  const animation = element.animate([
    {opacity: 0, transform: 'translateY(10px)'},
    {opacity: 1, transform: 'translateY(0)'}
  ], {
    duration: 550,
    delay: element._textRevealDelay || 0,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    fill: 'backwards'
  });
  running.add(animation);
  animation.finished.then(() => running.delete(animation), () => running.delete(animation));
}

function showAll() {
  observer?.disconnect();
  sectionObserver?.disconnect();
  waiting.forEach(element => element.classList.remove('text-reveal-pending'));
  waiting.clear();
  running.forEach(animation => animation.cancel());
  running.clear();
}

function init() {
  if (reducedMotion.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, {threshold: 0.05});

  // Os títulos da Home entram quando já estão na área útil da tela.
  sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, {threshold: 0.05, rootMargin: '0px 0px -12% 0px'});

  const selector = [
    'h1', 'h2', 'h3', 'h4', 'p', 'label',
    '.case-kicker', '.case-tag', '.type-tag', '.ui-badge', '.hero-tag',
    '.case-filter', '.home-pill'
  ].join(', ');
  const groups = new WeakMap();
  document.querySelectorAll(selector).forEach(element => {
    if (element.closest('header, .site-header, dialog, [hidden], .visually-hidden, .sr-only')) return;
    const homeSectionTitle = element.matches(
      '.types-section .section-title h2, .vision-panel h2, .cases-section .section-title h2, .skills-section .section-title h2, .experience-panel h2'
    );
    if ((!homeSectionTitle && element.parentElement.closest(selector)) || !element.textContent.trim()) return;
    if (!element.getClientRects().length) return;
    const group = homeSectionTitle ? element : element.closest(
      '.hero-copy, .case-hero, .case-intro, .section-title, .project-card-content, .other-case-copy, .responsibility-card, .ui-text-card, .experience-item, .contact-copy, .panel-copy, .site-nav, .home-identity'
    ) || element.parentElement;
    const index = groups.get(group) || 0;
    groups.set(group, index + 1);
    element._textRevealDelay = Math.min(index, 2) * 60;
    waiting.add(element);
    const rect = element.getBoundingClientRect();
    if (rect.top < innerHeight && rect.bottom > 0 && rect.left < innerWidth && rect.right > 0) {
      reveal(element);
    } else {
      element.classList.add('text-reveal-pending');
      (homeSectionTitle ? sectionObserver : observer).observe(element);
    }
  });

  document.addEventListener('focusin', event => {
    for (let element = event.target; element instanceof Element; element = element.parentElement) {
      if (!waiting.has(element)) continue;
      waiting.delete(element);
      observer.unobserve(element);
      sectionObserver.unobserve(element);
      element.classList.remove('text-reveal-pending');
    }
  });
  window.addEventListener('beforeprint', showAll, {once: true});
}

// Aguarda a montagem da página e a primeira atualização do layout.
const start = () => requestAnimationFrame(init);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
else start();
reducedMotion.addEventListener('change', event => { if (event.matches) showAll(); });
window.addEventListener('pageshow', event => { if (event.persisted) showAll(); });
