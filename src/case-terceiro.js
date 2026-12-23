import {otherCaseCard} from './components/other-case-card.js';
import {getCasePath} from './case-routes.js';
import {siteFooter} from './components/footer.js';
import {icon} from './components/ui.js';

const responsibilities = [
  ['Jornada e perfis','Desenhei a jornada do cliente e os perfis para orientar o processo comercial e a experiência digital.','l4izi'],
  ['Narrativa e proposta de valor','Estruturei os pilares do serviço e apoiei a construção de uma história que transmitisse autoridade e desejo.','Z86Ev'],
  ['Site e validação','Desenhei a experiência do site, conduzi testes de usabilidade e preparei o handoff para desenvolvimento em CMS.','FfZzw']
];
const phases = [
  ['Discovery · contexto e necessidades','Conversei com usuários, corretores e equipes internas para entender o produto, a operação comercial e as necessidades dos compradores.','j7NKi'],
  ['Jornada e perfis · proposta de valor','Desenhei a jornada de compra e os perfis de clientes, validando a fase inicial com stakeholders.','XnAYk'],
  ['Arquitetura e wireframes · estrutura do site','Organizei a informação e os caminhos de navegação para apoiar a narrativa e facilitar a compreensão do produto.','IlFsl'],
  ['Testes e alta fidelidade · refinamento da experiência','Testei os fluxos, refinei as interfaces e preparei a solução para implementação.','HZCnm'],
  ['Handoff · preparação para desenvolvimento','Documentei e entreguei as definições para desenvolvimento em CMS.','veG0D']
];
const results = [
  ['Operação mais estruturada','A jornada desenhada deu mais clareza aos canais, acompanhamentos e conversas de venda.','mg8FB'],
  ['Marketing e Comercial alinhados','Os times passaram a compartilhar uma compreensão do que caracteriza um lead qualificado e dos sinais sobre seu perfil.','b2brrf'],
  ['Leads mais qualificados','A experiência passou a apoiar uma abordagem comercial mais alinhada ao perfil e às necessidades dos compradores.','i7gF7d']
];
const badgeArt = id => `<img class="case-badge-art" src="/public/images/property-art/${id}.svg" alt="" width="36" height="36" />`;
const identity = '<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>';
const nav = [['HOME','/'],['CASES','/cases/'],['CONTATO','/contato/']];
const sectionIntro = (label,title) => `<div class="case-intro"><span class="case-kicker">${label}</span><h2>${title}</h2></div>`;
const contact = siteFooter();
const otherCases = [
  ['App de venda de roupa feminina','APP + WEB','#cff85e','image-import-90.jpg','dvu6d'],
  ['Redesenho de jornada para executivos C-level','WEB','#ff5c1a','image-import-278.png','fyLLC'],
  ['Experiência digital para voluntariado','APP + WEB','#d0c5ec','image-import-129.png','ZcIRM']
];

document.querySelector('#case-app').innerHTML = `<div class="home-page case-page">
  <header class="site-header">${identity}<button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">${nav.map(([label,url],i)=>`<a href="${url}" ${i===1?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  </header>
  <main>
    <section class="case-hero-wrap">
      <div class="case-hero">
        <div class="case-hero-top"><span class="case-tag">WEB</span>${badgeArt('r4a9QZ')}</div>
        <h1>Tornando a compra de um imóvel de luxo mais clara e envolvente</h1>
      </div>
      <span class="case-hero-image editorial-frame"><img src="/public/images/property-gallery/p0jc8I.png" alt="Site imobiliário exibido em um notebook" /></span>
    </section>
    <section class="case-brief case-inset">
      ${sectionIntro('BRIEFING','Uma venda complexa dependia demais de quem a conduzia')}
      <div class="brief-copy">
        <p>As vendas estavam em baixa, os vendedores nem sempre tinham preparo suficiente e o site era complexo, sem contar uma história clara sobre o produto. A experiência dependia muito da atuação individual de quem vendia, com pouco apoio de um processo estruturado.</p>
        <p>O objetivo foi redesenhar a jornada de compra — dos canais e acompanhamentos ao discurso e aos perfis de compradores — e criar um site que transmitisse autoridade e desejo, apoiando melhor a conversa comercial.</p>
      </div>
    </section>
    <section class="case-challenge">
      <div class="challenge-panel">
        ${sectionIntro('DESAFIOS','Transformar o posicionamento de luxo em uma experiência de compra coerente')}
        <p>Era preciso traduzir uma oferta residencial ligada à hotelaria de alto luxo em uma narrativa clara e consistente.<br/><br/>O trabalho conectou serviço e canais digitais, considerando as necessidades dos compradores, a rotina dos corretores e as expectativas dos stakeholders.</p>
      </div>
      <span class="challenge-image editorial-frame"><img src="/public/images/property-gallery/q3PJpZ.png" alt="Telas da experiência digital imobiliária" /></span>
    </section>
    <section class="case-responsibilities">
      ${sectionIntro('RESPONSABILIDADES','Conectei a jornada de serviço à experiência digital')}
      <div class="responsibility-list">${responsibilities.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-timeline case-inset">
      <div class="timeline-heading">
        ${sectionIntro('CRONOGRAMA','Primeiro estruturamos a experiência de compra, depois o site')}
        <div class="slider-controls">
          <button type="button" class="home-arrow" data-phase-slide="-1" aria-label="Etapas anteriores" aria-controls="phase-carousel">${icon('arrow',20)}</button>
          <button type="button" class="home-arrow" data-phase-slide="1" aria-label="Próximas etapas" aria-controls="phase-carousel">${icon('arrow',20)}</button>
        </div>
      </div>
      <div class="case-phases" id="phase-carousel" tabindex="0" role="region" aria-label="Etapas do cronograma">${phases.map(([title,copy,art])=>`<article class="case-phase"><div class="phase-track">${badgeArt(art)}</div><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-gallery" aria-label="Galeria do projeto">
      <span class="editorial-frame gallery-frame"><img src="/public/images/property-gallery/VOR2p.png" alt="Detalhes da experiência imobiliária" /></span>
      <span class="editorial-frame gallery-frame"><img src="/public/images/property-gallery/JGRGO.png" alt="Páginas do site imobiliário" /></span>
    </section>
    <section class="case-delivery">
      <div class="delivery-panel">
        <div class="delivery-top">
          ${sectionIntro('ENTREGA','Uma narrativa mais clara apoiou a operação comercial e os leads')}
          <p>O trabalho ajudou a organizar a operação comercial e a criar um entendimento mais compartilhado sobre o produto.<br/><br/>Também aproximou Marketing e Comercial em torno de uma definição comum de lead qualificado, com sinais para reconhecer o perfil provável de cada pessoa interessada.</p>
        </div>
        <div class="result-cards">${results.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
      </div>
    </section>
    <section class="other-cases">
      <h2>Outros cases</h2>
      ${otherCases.map(([title,tag,color,img,art],i)=>otherCaseCard({title,tag,color,image:`/public/images/${img}`,iconPath:`/public/images/property-art/${art}.svg`,index:i,lightText:color==='#ff5c1a'})).join('')}
      <a class="home-pill" href="/cases/">Voltar aos cases ${icon('arrow',16)}</a>
    </section>
    ${contact}
  </main>
</div>
<dialog id="home-dialog"><div class="preview-content"><h2></h2><p></p><button type="button" class="home-pill" data-close>Fechar</button></div></dialog>`;
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click',()=>{
  const open=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(open));
  document.querySelector('.site-nav').classList.toggle('is-open',open);
});

const phaseCarousel = document.querySelector('#phase-carousel');
const phaseControls = [...document.querySelectorAll('[data-phase-slide]')];
function updatePhaseControls() {
  phaseControls[0].disabled = phaseCarousel.scrollLeft <= 1;
  phaseControls[1].disabled = phaseCarousel.scrollLeft + phaseCarousel.clientWidth >= phaseCarousel.scrollWidth - 1;
}
phaseControls.forEach(control => control.addEventListener('click', () => {
  const card = phaseCarousel.querySelector('.case-phase');
  const gap = parseFloat(getComputedStyle(phaseCarousel).columnGap) || 0;
  phaseCarousel.scrollBy({
    left: Number(control.dataset.phaseSlide) * (card.getBoundingClientRect().width + gap),
    behavior: 'instant'
  });
}));
phaseCarousel.addEventListener('scroll', updatePhaseControls, {passive:true});
window.addEventListener('resize', updatePhaseControls);
updatePhaseControls();

const contactDialog = document.querySelector('#home-dialog');
document.addEventListener('click', event => {
  const otherCase = event.target.closest('[data-other-case]');
  if (otherCase) {
    const [title] = otherCases[Number(otherCase.dataset.otherCase)];
    if (!event.target.closest('a')) {
      const href = getCasePath(title);
      if (href) window.location.href = href;
    }
  }
  const channel = event.target.closest('[data-contact]');
  if (channel) {
    contactDialog.querySelector('h2').textContent = channel.dataset.contact;
    contactDialog.querySelector('p').textContent = 'O endereço de contato será configurado aqui.';
    contactDialog.showModal();
  }
  if (event.target.closest('[data-close]')) contactDialog.close();
});
