export function siteFooter({page = false} = {}) {
  const identity = '<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>';
  const channels = [
    ['LinkedIn','sXuvO','https://www.linkedin.com/in/carolina-sol-herrera-6ab592191/'],
    ['E-mail','qmuMB','mailto:carolina.sol.herrera@gmail.com'],
    ['Whatsapp','zrmer','https://api.whatsapp.com/send?phone=5596974001861']
  ];
  const heading = page ? '<h1>Vamos <span>conversar?</span></h1>' : '<h2>Vamos <span>conversar?</span></h2>';
  return `<footer class="contact-panel${page ? ' contact-page-panel' : ''}" id="contato">
    <img class="contact-decoration" src="/public/images/home-decoration.svg" alt="" />
    <div class="contact-copy">${heading}<p>Tem alguma oportunidade que combine com o meu perfil ou só quer bater um papo sobre produto?<br/><br/>É só chamar!</p></div>
    <div class="contact-bottom">${identity}<div class="contact-actions">${channels.map(([label,id,href])=>`<a class="home-pill" href="${href}" ${href.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${label} <span class="contact-icon" aria-hidden="true" style="--contact-icon:url('/public/icons/${id}.svg')"></span></a>`).join('')}</div></div>
  </footer>`;
}
