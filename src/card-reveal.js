const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const cardSelector = '.type-card, .case-card, .ui-text-card, .responsibility-card, .other-case, .case-phase, .ui-card';
const groupSelector = '.types-track, .case-grid, .home-skills-grid, .result-cards, .responsibility-list, .case-phases, .cases-list, .other-cases, .cards-grid, .text-cards-grid';
const carouselSelector = '.types-track, .case-phases';
const pending = new Set();
const running = new Set();
const cardAnimations = new WeakMap();
let observer;

function showImmediately() {
  observer?.disconnect();
  pending.forEach(card => card.classList.remove('card-reveal-pending'));
  pending.clear();
  running.forEach(animation => animation.cancel());
  running.clear();
}

function revealCards(cards, initial = false) {
  const groups = new Map();
  cards.forEach(card => {
    if (!pending.delete(card)) return;
    observer?.unobserve(card);
    const group = card.closest(groupSelector) || card.parentElement;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(card);
  });
  groups.forEach(group => {
    // Ordena por linha e coluna, inclusive em grids com cards de tamanhos diferentes.
    const ordered = group.map(card => ({card, rect: card.getBoundingClientRect()}))
      .sort((a, b) => Math.abs(a.rect.top - b.rect.top) < 8
        ? a.rect.left - b.rect.left : a.rect.top - b.rect.top);
    ordered.forEach(({card}, index) => {
      card.classList.remove('card-reveal-pending');
      if (motionPreference.matches || !card.animate) return;
      const animation = card.animate([
        {opacity: 0, transform: 'translateY(14px)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {
        duration: 525,
        delay: (initial ? 160 : 0) + index * 55,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'backwards'
      });
      cardAnimations.set(card, animation);
      running.add(animation);
      animation.finished.then(() => running.delete(animation), () => running.delete(animation));
    });
  });
}

function horizontallyVisible(card) {
  const track = card.closest(carouselSelector);
  if (!track) return true;
  const rect = card.getBoundingClientRect();
  const trackRect = track.getBoundingClientRect();
  const visibleWidth = Math.min(rect.right, trackRect.right, innerWidth) - Math.max(rect.left, trackRect.left, 0);
  return visibleWidth > 0;
}

function initCardReveal() {
  if (motionPreference.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  observer = new IntersectionObserver(entries => {
    revealCards(entries.filter(entry => entry.isIntersecting).map(entry => entry.target));
  }, {threshold: 0.08, rootMargin: '0px 0px -30px 0px'});

  const visible = [];
  document.querySelectorAll(cardSelector).forEach(card => {
    if (!card.getClientRects().length || !horizontallyVisible(card)) return;
    pending.add(card);
    const rect = card.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < innerHeight - 30 && rect.right > 0 && rect.left < innerWidth) {
      visible.push(card);
    } else {
      card.classList.add('card-reveal-pending');
      observer.observe(card);
    }
  });
  revealCards(visible, true);

  // Os filtros da página de Cases podem exibir cards que estavam ocultos na montagem.
  document.addEventListener('cases:filter', () => {
    const visible = [];
    document.querySelectorAll('.cases-list .other-case').forEach(card => {
      cardAnimations.get(card)?.cancel();
      cardAnimations.delete(card);
      observer.unobserve(card);
      pending.delete(card);
      card.classList.remove('card-reveal-pending');
      if (card.hidden || !card.getClientRects().length) return;

      pending.add(card);
      const rect = card.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight - 30 && rect.right > 0 && rect.left < innerWidth) {
        visible.push(card);
      } else {
        card.classList.add('card-reveal-pending');
        observer.observe(card);
      }
    });
    revealCards(visible);
  });

  // O foco nunca deve cair em um card ainda invisível.
  document.addEventListener('focusin', event => {
    for (let card = event.target; card instanceof Element; card = card.parentElement) {
      if (!pending.delete(card)) continue;
      observer.unobserve(card);
      card.classList.remove('card-reveal-pending');
    }
  });
  window.addEventListener('beforeprint', showImmediately);
  window.addEventListener('pageshow', event => { if (event.persisted) showImmediately(); });
  motionPreference.addEventListener('change', event => { if (event.matches) showImmediately(); });
}

const start = () => requestAnimationFrame(initCardReveal);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
else start();
