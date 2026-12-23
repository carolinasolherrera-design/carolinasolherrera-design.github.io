const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const waiting = new Set();
const animations = new Set();
let observer;

function showAll() {
  observer?.disconnect();
  waiting.forEach(frame => frame.classList.remove('editorial-frame-pending'));
  waiting.clear();
  animations.forEach(animation => animation.cancel());
  animations.clear();
}

function init() {
  if (reducedMotion.matches || !Element.prototype.animate) return;

  const frames = [...document.querySelectorAll(
    '.home-hero .editorial-frame, .case-hero-wrap .editorial-frame, ' +
    '.case-challenge .editorial-frame, .case-gallery .editorial-frame'
  )].filter(frame => !frame.closest(
    '.home-project-card, .other-case, .ui-card, .ui-text-card, .responsibility-card, .case-phase, a, button'
  ));
  const states = new Map();

  function reveal(frame) {
    const state = states.get(frame);
    if (!state || !state.visible || !state.loaded) return;
    states.delete(frame);
    observer?.unobserve(frame);
    waiting.delete(frame);
    frame.classList.remove('editorial-frame-pending');
    if (reducedMotion.matches || !state.image.naturalWidth) return;
    const animation = frame.animate([
      {opacity: 0, transform: 'translateY(28px)'},
      {opacity: 1, transform: 'translateY(0)'}
    ], {
      duration: 800,
      delay: state.hero ? 140 : 0,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'backwards'
    });
    animations.add(animation);
    animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const state = states.get(entry.target);
        if (state && entry.isIntersecting) {
          state.visible = true;
          reveal(entry.target);
        }
      });
    }, {threshold: 0.08, rootMargin: '0px 0px -30px 0px'});
  }

  frames.forEach(frame => {
    const image = frame.querySelector(':scope > img');
    if (!image || !frame.getClientRects().length) return;
    const rect = frame.getBoundingClientRect();
    const visible = !observer || (rect.bottom > 0 && rect.top < innerHeight - 30 &&
      rect.right > 0 && rect.left < innerWidth);
    const state = {
      image, visible,
      hero: visible && !!frame.closest('.home-hero, .case-hero-wrap'),
      loaded: image.complete && image.naturalWidth > 0
    };
    states.set(frame, state);
    waiting.add(frame);
    frame.classList.add('editorial-frame-pending');
    const loaded = () => {
      state.loaded = true;
      reveal(frame);
    };
    const failed = () => {
      states.delete(frame);
      waiting.delete(frame);
      observer?.unobserve(frame);
      frame.classList.remove('editorial-frame-pending');
    };
    if (!state.loaded) {
      if (image.complete) { failed(); return; }
      image.addEventListener('load', loaded, {once: true});
      image.addEventListener('error', failed, {once: true});
    }
    if (!visible) observer.observe(frame);
    reveal(frame);
  });

  window.addEventListener('beforeprint', showAll);
  window.addEventListener('pageshow', event => { if (event.persisted) showAll(); });
  reducedMotion.addEventListener('change', event => { if (event.matches) showAll(); });
}

const start = () => init();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
else start();
