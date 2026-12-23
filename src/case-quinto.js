import {otherCaseCard} from './components/other-case-card.js';
import {getCasePath} from './case-routes.js';
import {siteFooter} from './components/footer.js';
import {icon} from './components/ui.js';

const responsibilities = [
  ['Discovery e prioridades','Facilitei o entendimento do briefing e ajudei a definir o que era essencial para a primeira versão.','pIbas'],
  ['Fluxos e identidade visual','Desenhei e validei as jornadas principais e apliquei a nova identidade à experiência.','i3dS3K'],
  ['Especificação e evolução','Alinhei regras com o time técnico, acompanhei o desenvolvimento e contribuí para priorizar versões seguintes.','fjavU']
];
const phases = [
  ['Discovery, desenho e especificação · 1 semana','Realizamos um workshop com stakeholders para entender as prioridades, desenhamos os fluxos principais e validamos a proposta para a primeira versão.','YQZw8'],
  ['Alinhamento técnico · 1 semana','Com o time de desenvolvimento, detalhamos as regras necessárias para viabilizar o lançamento e organizamos o escopo.','qYRCT'],
  ['Desenvolvimento · cerca de 1 mês','Acompanhei a construção, esclarecendo dúvidas do time. Priorizamos as jornadas essenciais de busca e inscrição em eventos e gestão das oportunidades.','CuIoF'],
  ['Testes e evolução · após o lançamento','Apoiei testes e planejamento de novas versões, priorizando melhorias pelo valor que poderiam trazer a voluntários e organizações.','q0sZ1']
];
const results = [
  ['Lançamento na data prevista','A primeira versão ficou pronta para apoiar a iniciativa na data da coroação, dentro de um cronograma curto.','zB2eu'],
  ['Participação sem grandes atritos','Durante a coroação, não houve problemas relevantes relatados na experiência de participação.','WvVWS'],
  ['Milhões com maior interesse em voluntariar','Após a iniciativa, milhões de pessoas disseram estar mais propensas a se voluntariar.','iky6K']
];
const badgeArt = id => `<img class="case-badge-art" src="/public/images/volunteer-art/${id}.svg" alt="" width="36" height="36" />`;
const identity = '<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>';
const nav = [['HOME','/'],['CASES','/cases/'],['CONTATO','/contato/']];
const sectionIntro = (label,title) => `<div class="case-intro"><span class="case-kicker">${label}</span><h2>${title}</h2></div>`;
const contact = siteFooter();
const otherCases = [
  ['App de venda de roupa feminina','APP + WEB','#cff85e','image-import-90.jpg','v5rqv'],
  ['Jornada de compra de alto padrão','WEB','#fbebb8','image-import-131.png','ggdxC'],
  ['Redesenho de jornada para executivos C-level','WEB','#ff5c1a','image-import-278.png','liFIr']
];

document.querySelector('#case-app').innerHTML = `<div class="home-page case-page">
  <header class="site-header">${identity}<button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">${nav.map(([label,url],i)=>`<a href="${url}" ${i===1?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  </header>
  <main>
    <section class="case-hero-wrap">
      <div class="case-hero">
        <div class="case-hero-top"><span class="case-tag">APP</span>${badgeArt('S77Dq3')}</div>
        <h1>Tornando o voluntariado mais fácil de encontrar e organizar</h1>
      </div>
      <span class="case-hero-image editorial-frame"><img src="/public/images/volunteer-gallery/N83Jv.png" alt="Aplicativo de voluntariado em um celular" /></span>
    </section>
    <section class="case-brief case-inset">
      ${sectionIntro('BRIEFING','Desenho de experiência para conectar pessoas a oportunidades de voluntariado em uma iniciativa do Reino Unido')}
      <div class="brief-copy">
        <p>Uma plataforma de voluntariado firmou parceria com uma iniciativa do governo britânico e precisava lançar um produto para aproximar voluntários e organizações.</p>
        <p>O app deveria ajudar as pessoas a encontrar e agendar participação em eventos, enquanto as organizações precisavam gerir essas oportunidades.</p>
        <p>O objetivo era lançar uma primeira versão funcional na data da coroação do Rei Charles III. O prazo curto exigia definir prioridades com rapidez e criar uma base que pudesse evoluir após o lançamento.</p>
      </div>
    </section>
    <section class="case-challenge">
      <div class="challenge-panel">
        ${sectionIntro('DESAFIOS','Tornar a participação simples em um contexto novo e com pouco tempo')}
        <p>O projeto reuniu muitos stakeholders, acontecia em um contexto cultural diferente e tinha um cronograma apertado.<br/><br/>O desafio foi entender as regras e necessidades, alinhar decisões em inglês e concentrar a primeira versão nas jornadas essenciais de voluntários e organizações.</p>
      </div>
      <span class="challenge-image editorial-frame"><img src="/public/images/volunteer-gallery/I5hL29.png" alt="Telas da experiência de voluntariado" /></span>
    </section>
    <section class="case-responsibilities">
      ${sectionIntro('RESPONSABILIDADES','Conduzi o alinhamento entre negócio, design e tecnologia')}
      <div class="responsibility-list">${responsibilities.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-timeline case-inset">
      <div class="timeline-heading">
        ${sectionIntro('CRONOGRAMA','Em duas semanas, alinhamos o essencial para o lançamento')}
        <div class="slider-controls">
          <button type="button" class="home-arrow" data-phase-slide="-1" aria-label="Etapas anteriores" aria-controls="phase-carousel">${icon('arrow',20)}</button>
          <button type="button" class="home-arrow" data-phase-slide="1" aria-label="Próximas etapas" aria-controls="phase-carousel">${icon('arrow',20)}</button>
        </div>
      </div>
      <div class="case-phases" id="phase-carousel" tabindex="0" role="region" aria-label="Etapas do cronograma">${phases.map(([title,copy,art])=>`<article class="case-phase"><div class="phase-track">${badgeArt(art)}</div><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-gallery" aria-label="Galeria do projeto">
      <span class="editorial-frame gallery-frame"><img src="/public/images/volunteer-gallery/Iv01X.png" alt="Detalhes da experiência de voluntariado" /></span>
      <span class="editorial-frame gallery-frame"><img src="/public/images/volunteer-gallery/XWHH7.png" alt="Telas do aplicativo de voluntariado" /></span>
    </section>
    <section class="case-delivery">
      <div class="delivery-panel">
        <div class="delivery-top">
          ${sectionIntro('ENTREGA','O lançamento reforçou o valor de priorizar com clareza')}
          <p>Com muitos stakeholders, um prazo apertado e um contexto cultural diferente, aprendi a alinhar decisões com rapidez e a separar o indispensável do que poderia evoluir depois. No dia da coroação, a operação aconteceu sem grandes atritos; depois, a iniciativa também contribuiu para aumentar o interesse pelo voluntariado.</p>
        </div>
        <div class="result-cards">${results.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
      </div>
    </section>
    <section class="other-cases">
      <h2>Outros cases</h2>
      ${otherCases.map(([title,tag,color,img,art],i)=>otherCaseCard({title,tag,color,image:`/public/images/${img}`,iconPath:`/public/images/volunteer-art/${art}.svg`,index:i,lightText:color==='#ff5c1a'})).join('')}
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
