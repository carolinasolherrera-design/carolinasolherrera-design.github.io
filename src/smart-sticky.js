function initSmartSticky() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let anchor = Math.max(0, window.scrollY);
  let framePending = false;
  const tolerance = 8;

  function update() {
    const y = Math.max(0, window.scrollY);
    const menuOpen = header.querySelector('.menu-toggle')?.getAttribute('aria-expanded') === 'true';
    const focused = header.matches(':has(:focus-visible)');
    header.classList.toggle('is-scrolled', y > 10);

    if (y <= 80 || menuOpen || focused) {
      header.classList.remove('is-hidden');
      anchor = y;
    } else if (Math.abs(y - anchor) >= tolerance) {
      header.classList.toggle('is-hidden', y > anchor);
      anchor = y;
    }
    framePending = false;
  }

  window.addEventListener('scroll', () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(update);
  }, {passive: true});
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  header.addEventListener('click', () => {
    if (header.querySelector('.menu-toggle')?.getAttribute('aria-expanded') === 'true') {
      header.classList.remove('is-hidden');
    }
  });
  window.addEventListener('pageshow', () => {
    header.classList.remove('is-hidden');
    anchor = Math.max(0, window.scrollY);
    update();
  });
  update();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSmartSticky, {once: true});
else initSmartSticky();
