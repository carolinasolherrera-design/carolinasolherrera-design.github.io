import {siteHeader, enableHeader} from './components/site-header.js';
import {siteFooter} from './components/footer.js';

document.querySelector('#app').innerHTML = `<div class="home-page contact-page">
  <img class="contact-page-decoration" src="/public/images/home-decoration.svg" alt="" />
  ${siteHeader({active:'CONTATO'})}
  <main>${siteFooter({page:true})}</main>
  <dialog id="home-dialog"><div class="preview-content"><h2></h2><p></p><button type="button" class="home-pill" data-close>Fechar</button></div></dialog>
</div>`;

enableHeader();
const dialog = document.querySelector('#home-dialog');
document.addEventListener('click', event => {
  const channel = event.target.closest('[data-contact]');
  if (channel) {
    dialog.querySelector('h2').textContent = channel.dataset.contact;
    dialog.querySelector('p').textContent = 'O endereço de contato será configurado aqui.';
    dialog.showModal();
  }
  if (event.target.closest('[data-close]')) dialog.close();
});
