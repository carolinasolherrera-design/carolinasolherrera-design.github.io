import {siteHeader, enableHeader} from './components/site-header.js';
import {siteFooter} from './components/footer.js';
import {otherCaseCard} from './components/other-case-card.js';

const categories = ['TODOS','E-COMMERCE','EVENTOS','IMOBILIÁRIO','EDUCAÇÃO','MOBILIDADE','SAÚDE'];
const projects = [
  {title:'App de venda de roupa feminina', category:'E-COMMERCE', tag:'APP + WEB', color:'#cff85e', image:'/public/images/image-import-58.png', iconPath:'/public/images/ecommerce-badges/Z1UZW.svg'},
  {title:'Experiência digital para voluntariado', category:'EVENTOS', tag:'APP + WEB', color:'#d0c5ec', image:'/public/images/image-import-129.png', iconPath:'/public/images/volunteer-art/S77Dq3.svg'},
  {title:'Jornada de compra de alto padrão', category:'IMOBILIÁRIO', tag:'WEB', color:'#fbebb8', image:'/public/images/image-import-131.png', iconPath:'/public/images/property-art/r4a9QZ.svg'},
  {title:'Redesenho de jornada para executivos C-level', category:'EDUCAÇÃO', tag:'WEB', color:'#ff5c1a', image:'/public/images/image-import-278.png', iconPath:'/public/images/executive-art/ayy8V.svg', lightText:true},
  {title:'Ecossistema digital para gestão escolar', category:'EDUCAÇÃO', tag:'WEB', color:'#ff5c1a', image:'/public/images/image-import-226.png', iconPath:'/public/images/school-art/R6lum9.svg', lightText:true},
  {title:'Experiência digital para mobilidade com patinetes', category:'MOBILIDADE', tag:'APP', color:'#1a6bff', image:'/public/images/image-import-61.png', iconPath:'/public/images/scooter-art/ISB9Y.svg', lightText:true},
  {title:'Mapeamento de jornada em pesquisa clínica', category:'SAÚDE', tag:'PROCESSOS', color:'#bfe9df', image:'/public/images/image-import-281.png', iconPath:'/public/images/hospital-art/F93Qz.svg'}
];

document.querySelector('#app').innerHTML = `<div class="home-page cases-page">
  ${siteHeader()}
  <main>
    <div class="cases-surface">
    <section class="cases-panel" aria-labelledby="cases-heading">
      <div class="cases-heading"><h1 id="cases-heading">Cases</h1>
        <div class="case-filters" role="group" aria-label="Filtrar cases por área">
          ${categories.map(category=>`<button type="button" class="case-filter" data-category="${category}" aria-pressed="${category==='TODOS'}">${category}</button>`).join('')}
        </div>
      </div>
      <div class="cases-list">${projects.map((project,index)=>otherCaseCard({...project,index})).join('')}</div>
      <p class="visually-hidden" role="status" id="filter-status"></p>
    </section>
    ${siteFooter()}
    </div>
  </main>
  <dialog id="home-dialog"><div class="preview-content"><h2></h2><p></p><button type="button" class="home-pill" data-close>Fechar</button></div></dialog>
</div>`;

enableHeader();
const filters = [...document.querySelectorAll('.case-filter')];
const cards = [...document.querySelectorAll('.cases-list .other-case')];
const categorySlug = category => category.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function categoryFromUrl() {
  const slug = new URLSearchParams(window.location.search).get('categoria');
  return categories.find(category => categorySlug(category) === slug) || 'TODOS';
}
function applyCategory(selected) {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter.dataset.category === selected)));
  let count = 0;
  cards.forEach((card,index) => {
    const visible = selected === 'TODOS' || projects[index].category === selected;
    card.hidden = !visible;
    if (visible) count++;
  });
  document.querySelector('#filter-status').textContent = `${count} cases exibidos${selected !== 'TODOS' ? ' em ' + selected : ''}.`;
}
filters.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.category;
  const url = new URL(window.location.href);
  if (selected === 'TODOS') url.searchParams.delete('categoria');
  else url.searchParams.set('categoria', categorySlug(selected));
  if (url.href !== window.location.href) window.history.pushState({}, '', url);
  applyCategory(selected);
  document.dispatchEvent(new Event('cases:filter'));
}));
window.addEventListener('popstate', () => {
  applyCategory(categoryFromUrl());
  document.dispatchEvent(new Event('cases:filter'));
});
applyCategory(categoryFromUrl());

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
