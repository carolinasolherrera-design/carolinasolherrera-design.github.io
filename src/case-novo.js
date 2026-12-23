import {otherCaseCard} from './components/other-case-card.js';
import {getCasePath} from './case-routes.js';
import {siteFooter} from './components/footer.js';
import {icon} from './components/ui.js';

const responsibilities = [
  ['Alinhamento e estratégia','Organizei necessidades de negócio e públicos em narrativas e jornadas digitais mais direcionadas.','mXwTA'],
  ['UX, interface e especificação','Desenhei as experiências e detalhei os requisitos para implementação usando a estrutura técnica existente.','lCqkO'],
  ['Gestão e evolução','Conduzi alinhamentos, handoff, testes e o faseamento de melhorias e novas áreas de conteúdo.','XEWuJ']
];
const phases = [
  ['Discovery e estratégia · 8 semanas','Com o time de design de serviço, organizamos os produtos, entendemos os públicos e estruturamos a narrativa para orientar as jornadas digitais.','ONWYh'],
  ['Desenho e especificação · 8 semanas','Desenhamos as experiências e validamos as soluções com stakeholders, conectando conteúdo, navegação e objetivos de conversão.','kX45O'],
  ['Alinhamento técnico · junto ao cliente','Detalhamos a implementação considerando o backend existente e alinhamos os requisitos com os times responsáveis pela tecnologia.','GfBZW'],
  ['Evolução e faseamento · projeto mais longo','Planejamos melhorias por etapas e incorporamos uma área de publicações e notícias à mesma URL do site.','bc1xs']
];
const results = [
  ['Mais clareza para navegar','Públicos encontram caminhos de aprendizado mais concretos, em vez de encarar todas as ofertas de uma só vez.','c1r7m8'],
  ['Identidade melhor traduzida','As equipes reconheceram nos sites uma representação mais fiel da proposta e do DNA institucional.','QPwMQ'],
  ['Base para conversão e evolução','A estrutura conecta descoberta e ofertas, com espaço para evoluir conteúdo e jornadas ao longo do tempo.','zUEYk']
];
const badgeArt = id => `<img class="case-badge-art" src="/public/images/executive-art/${id}.svg" alt="" width="36" height="36" />`;
const identity = '<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>';
const nav = [['HOME','/'],['CASES','/cases/'],['CONTATO','/contato/']];
const sectionIntro = (label,title) => `<div class="case-intro"><span class="case-kicker">${label}</span><h2>${title}</h2></div>`;
const contact = siteFooter();
const otherCases = [
  ['App de moda feminina','APP + WEB','#cff85e','image-import-90.jpg','cEKWo'],
  ['Experiência digital para voluntariado','APP + WEB','#d0c5ec','image-import-129.png','cnlRO'],
  ['Jornada de compra de alto padrão','WEB','#fbebb8','image-import-131.png','zNL0A']
];

document.querySelector('#case-app').innerHTML = `<div class="home-page case-page">
  <header class="site-header">${identity}<button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">${nav.map(([label,url],i)=>`<a href="${url}" ${i===1?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  </header>
  <main>
    <section class="case-hero-wrap">
      <div class="case-hero">
        <div class="case-hero-top"><span class="case-tag">WEB</span>${badgeArt('ayy8V')}</div>
        <h1>Ajudando executivos a encontrar seu próximo caminho de aprendizado</h1>
      </div>
      <span class="case-hero-image editorial-frame"><img src="/public/images/executive-gallery/r0lVf.png" alt="Site de cursos de formação exibido em um notebook" /></span>
    </section>
    <section class="case-brief case-inset">
      ${sectionIntro('BRIEFING','O site mostrava a operação, mas não guiava quem chegava')}
      <div class="brief-copy">
        <p>As páginas tinham uma linguagem muito interna, visual desatualizado e excesso de opções apresentadas de uma só vez.</p>
        <p>Para quem buscava um curso ou evento, era difícil entender o que fazia sentido para seu perfil e encontrar um próximo passo.</p>
        <p>O objetivo era transformar os sites em canais que comunicassem melhor a proposta de cada instituição e apoiassem a conversão.</p>
        <p>Em vez de exibir todo o catálogo numa única vitrine, organizamos as ofertas em jornadas mais claras, conectadas às necessidades dos diferentes públicos.</p>
      </div>
    </section>
    <section class="case-challenge">
      <div class="challenge-panel">
        ${sectionIntro('DESAFIOS','Tornar caminhos complexos de aprendizado mais fáceis de percorrer')}
        <p>Era preciso traduzir diferentes produtos, públicos e prioridades internas em uma experiência coerente.<br/><br/>O trabalho envolveu alinhar stakeholders de áreas e níveis variados, aproximar conteúdo e marketing dos objetivos de conversão e respeitar a estrutura técnica existente, incluindo um backend mantido pelo cliente.</p>
      </div>
      <span class="challenge-image editorial-frame"><img src="/public/images/image-import-200.png" alt="Telas da experiência digital para executivos" /></span>
    </section>
    <section class="case-responsibilities">
      ${sectionIntro('RESPONSABILIDADES','Conectei as prioridades internas às necessidades de quem navega')}
      <div class="responsibility-list">${responsibilities.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-timeline case-inset">
      <div class="timeline-heading">
        ${sectionIntro('CRONOGRAMA','Da organização das ofertas à evolução dos sites')}
        <div class="slider-controls">
          <button type="button" class="home-arrow" data-phase-slide="-1" aria-label="Etapas anteriores" aria-controls="phase-carousel">${icon('arrow',20)}</button>
          <button type="button" class="home-arrow" data-phase-slide="1" aria-label="Próximas etapas" aria-controls="phase-carousel">${icon('arrow',20)}</button>
        </div>
      </div>
      <div class="case-phases" id="phase-carousel" tabindex="0" role="region" aria-label="Etapas do cronograma">${phases.map(([title,copy,art])=>`<article class="case-phase"><div class="phase-track">${badgeArt(art)}</div><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-gallery" aria-label="Galeria do projeto">
      <span class="editorial-frame gallery-frame"><img src="/public/images/executive-gallery/Sizm7.png" alt="Profissionais reunidos em ambiente de trabalho" /></span>
      <span class="editorial-frame gallery-frame"><img src="/public/images/image-import-276.png" alt="Páginas de cursos e formação" /></span>
    </section>
    <section class="case-delivery">
      <div class="delivery-panel">
        <div class="delivery-top">
          ${sectionIntro('ENTREGA','A experiência passou a refletir melhor a instituição e orientar a descoberta')}
          <p>O novo site recebeu feedbacks positivos sobre o visual e a facilidade para encontrar informações.<br/><br/>As equipes internas também perceberam uma tradução mais clara da identidade e da proposta institucional no ambiente digital.</p>
        </div>
        <div class="result-cards">${results.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
      </div>
    </section>
    <section class="other-cases">
      <h2>Outros cases</h2>
      ${otherCases.map(([title,tag,color,img,art],i)=>otherCaseCard({title,tag,color,image:`/public/images/${img}`,iconPath:`/public/images/executive-art/${art}.svg`,index:i,lightText:color==='#ff5c1a'})).join('')}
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
