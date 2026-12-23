export function siteHeader({active = 'CASES', home = false, dark = false} = {}) {
  const links = [['HOME',home ? '#home' : '/'],['CASES','/cases/'],['CONTATO','/contato/']];
  return `<header class="site-header${dark ? ' site-header-dark' : ''}">
    <div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>
    <button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">${links.map(([label,href])=>`<a href="${href}" ${label===active?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  </header>`;
}

export function enableHeader() {
  const header = document.querySelector('.site-header');
  const toggle = header.querySelector('.menu-toggle');
  const nav = header.querySelector('.site-nav');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
}
