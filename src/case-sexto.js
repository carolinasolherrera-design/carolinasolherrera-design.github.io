import {otherCaseCard} from './components/other-case-card.js';
import {getCasePath} from './case-routes.js';
import {siteFooter} from './components/footer.js';
import {icon} from './components/ui.js';

const responsibilities = [
  ['Interface do app','Apoiei o desenho das telas e a evolução da experiência visual.','XdyYm'],
  ['Oportunidades de experiência','Contribuí com ideias para conectar os passeios a atrações e possíveis parcerias locais.','G7viW'],
  ['Apresentação para stakeholders','Ajudei a organizar e apresentar a proposta de interface às pessoas envolvidas no projeto.','d2TmS']
];
const phases = [
  ['Experiência existente','O app antigo tinha problemas de usabilidade e performance. A atualização se tornou importante para a expansão do serviço.','XdyYm'],
  ['Interface do app','Apoiei o desenho das telas e a evolução da experiência visual.','d2TmS'],
  ['Oportunidades locais','Contribuí com ideias para conectar os passeios a atrações e possíveis parcerias locais.','G7viW']
];
const results = [
  ['Interface renovada','O redesign fez parte da atualização do app e da preparação do serviço para uma nova fase.','X4uFe'],
  ['Novas possibilidades para os passeios','A conexão com atrações locais abriu espaço para pensar em parcerias além do aluguel de patinetes.','p6pJiF'],
  ['Aprendizado sobre contexto','Aprendi como entender onde e como as pessoas usam um produto ajuda a criar experiências mais adequadas à realidade.','O2KAf']
];
const badgeArt = id => `<img class="case-badge-art" src="/public/images/scooter-art/${id}.svg" alt="" width="36" height="36" />`;
const identity = '<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>';
const nav = [['HOME','/'],['CASES','/cases/'],['CONTATO','/contato/']];
const sectionIntro = (label,title) => `<div class="case-intro"><span class="case-kicker">${label}</span><h2>${title}</h2></div>`;
const contact = siteFooter();
const otherCases = [
  ['Jornada de compra de alto padrão','WEB','#fbebb8','image-import-131.png','wSKm4'],
  ['App de venda de roupa feminina','APP + WEB','#cff85e','image-import-90.jpg','JERaE'],
  ['Redesenho de jornada para executivos C-level','WEB','#ff5c1a','image-import-278.png','b5dRJE']
];

document.querySelector('#case-app').innerHTML = `<div class="home-page case-page">
  <header class="site-header">${identity}<button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">${nav.map(([label,url],i)=>`<a href="${url}" ${i===1?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  </header>
  <main>
    <section class="case-hero-wrap">
      <div class="case-hero">
        <div class="case-hero-top"><span class="case-tag">APP</span>${badgeArt('ISB9Y')}</div>
        <h1>Deixando os passeios de patinete mais fáceis de descobrir e aproveitar</h1>
      </div>
      <span class="case-hero-image editorial-frame"><img src="/public/images/scooter-gallery/q2GFGi.png" alt="Aplicativo de patinetes em um celular" /></span>
    </section>
    <section class="case-brief case-inset">
      ${sectionIntro('BRIEFING','Um app confuso dificultava o acesso ao serviço')}
      <div class="brief-copy">
        <p>O app antigo tinha problemas de usabilidade e performance. Com a chegada de concorrentes com experiências digitais melhores, atualizar o aplicativo se tornou importante para a expansão do serviço.</p>
        <p>O projeto buscava redesenhar a experiência e identificar oportunidades para conectar o aluguel de patinetes a passeios e atrações locais.</p>
      </div>
    </section>
    <section class="case-challenge">
      <div class="challenge-panel">
        ${sectionIntro('DESAFIOS','Melhorar a experiência sem perder o contexto da cidade')}
        <p>Era importante tornar o aluguel mais fácil de acessar e explorar como os passeios poderiam se conectar às atrações locais.</p>
      </div>
      <span class="challenge-image editorial-frame"><img src="/public/images/scooter-gallery/l1WNGw.png" alt="Telas da experiência de aluguel de patinetes" /></span>
    </section>
    <section class="case-responsibilities">
      ${sectionIntro('RESPONSABILIDADES','Melhorar a experiência sem perder o contexto da cidade')}
      <div class="responsibility-list">${responsibilities.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-timeline case-inset">
      <div class="timeline-heading">
        ${sectionIntro('ETAPAS','Da experiência existente às oportunidades locais')}
        <div class="slider-controls">
          <button type="button" class="home-arrow" data-phase-slide="-1" aria-label="Etapas anteriores" aria-controls="phase-carousel">${icon('arrow',20)}</button>
          <button type="button" class="home-arrow" data-phase-slide="1" aria-label="Próximas etapas" aria-controls="phase-carousel">${icon('arrow',20)}</button>
        </div>
      </div>
      <div class="case-phases" id="phase-carousel" tabindex="0" role="region" aria-label="Etapas do cronograma">${phases.map(([title,copy,art])=>`<article class="case-phase"><div class="phase-track">${badgeArt(art)}</div><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-gallery" aria-label="Galeria do projeto">
      <span class="editorial-frame gallery-frame"><img src="/public/images/scooter-gallery/XjTmV.png" alt="Detalhes da experiência de patinetes" /></span>
      <span class="editorial-frame gallery-frame"><img src="/public/images/scooter-gallery/W0cSBv.png" alt="Telas do aplicativo de patinetes" /></span>
    </section>
    <section class="case-delivery">
      <div class="delivery-panel">
        <div class="delivery-top">
          ${sectionIntro('ENTREGA','O contexto de uso orientou as oportunidades do produto')}
          <p>O projeto avançou com uma proposta de interface renovada e com a exploração de parcerias entre os passeios e atrações locais.<br/><br/>Para mim, foi o primeiro contato prático com o desenvolvimento de produtos digitais.</p>
        </div>
        <div class="result-cards">${results.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
      </div>
    </section>
    <section class="other-cases">
      <h2>Outros cases</h2>
      ${otherCases.map(([title,tag,color,img,art],i)=>otherCaseCard({title,tag,color,image:`/public/images/${img}`,iconPath:`/public/images/scooter-art/${art}.svg`,index:i,lightText:color==='#ff5c1a'})).join('')}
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
