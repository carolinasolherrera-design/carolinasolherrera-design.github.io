import {otherCaseCard} from './components/other-case-card.js';
import {getCasePath} from './case-routes.js';
import {siteFooter} from './components/footer.js';
import {icon} from './components/ui.js';

const responsibilities = [
  ['Pesquisa e diagnóstico','Conversei com áreas e pesquisadores para entender etapas, necessidades e pontos de atrito.','ajVrD'],
  ['Jornada e priorização','Mapeei os processos e organizei os problemas por oportunidade de melhoria e valor.','T7faS'],
  ['Recomendações e alinhamento','Validei propostas com as áreas, explorei possíveis parceiros de tecnologia e apresentei as recomendações finais.','qhCbj']
];
const phases = [
  ['Entrevistas e benchmark · entendimento do contexto','Conversei com pesquisadores e equipes do hospital e busquei referências para compreender oportunidades de melhoria.','M3XsuL'],
  ['Mapeamento · jornada e processos','Desenhei o caminho dos projetos e identifiquei pontos de atrito antes, durante e depois da aprovação.','J4YXq'],
  ['Validação e priorização · foco no valor','Revisei os problemas com as áreas envolvidas e priorizei melhorias considerando impacto e viabilidade.','CKatn'],
  ['Recomendações · próximos passos','Propus melhorias para processos e sistema, investiguei possíveis parceiros de tecnologia e apresentei os resultados.','Q5PZUB']
];
const results = [
  ['Oportunidades mapeadas','As recomendações cobriram tanto processos de trabalho quanto melhorias no sistema interno.','baIQZ'],
  ['Áreas envolvidas','As equipes participaram da análise dos problemas e da construção das propostas.','W8L9S'],
  ['Tecnologia a serviço da jornada','O trabalho abriu espaço para considerar soluções tecnológicas mais alinhadas às necessidades dos pesquisadores.','u1eoQZ']
];
const badgeArt = id => `<img class="case-badge-art" src="/public/images/hospital-art/${id}.svg" alt="" width="36" height="36" />`;
const identity = '<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>';
const nav = [['HOME','/'],['CASES','/cases/'],['CONTATO','/contato/']];
const sectionIntro = (label,title) => `<div class="case-intro"><span class="case-kicker">${label}</span><h2>${title}</h2></div>`;
const contact = siteFooter();
const otherCases = [
  ['Redesenho de jornada para executivos C-level','WEB','#ff5c1a','image-import-278.png','pdQJd'],
  ['App de venda de roupa feminina','APP + WEB','#cff85e','image-import-90.jpg','aMK42'],
  ['Jornada de compra de alto padrão','WEB','#fbebb8','image-import-131.png','k0Nuf']
];

document.querySelector('#case-app').innerHTML = `<div class="home-page case-page">
  <header class="site-header">${identity}<button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">${nav.map(([label,url],i)=>`<a href="${url}" ${i===1?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  </header>
  <main>
    <section class="case-hero-wrap">
      <div class="case-hero">
        <div class="case-hero-top"><span class="case-tag">PROCESSOS</span>${badgeArt('F93Qz')}</div>
        <h1>Facilitando a realização de pesquisas dentro do hospital</h1>
      </div>
      <span class="case-hero-image editorial-frame"><img src="/public/images/hospital-gallery/XjsDr.png" alt="Equipe discutindo o contexto do projeto no hospital" /></span>
    </section>
    <section class="case-brief case-inset">
      ${sectionIntro('BRIEFING','Aprovar uma pesquisa era burocrático; acompanhá-la, pouco estruturado')}
      <div class="brief-copy">
        <p>Qualquer grupo autorizado podia querer realizar uma pesquisa no hospital, mas o processo de aprovação era longo e burocrático.</p>
        <p>Depois da aprovação, havia pouca regulação e prestação de contas. O sistema interno de gestão de projetos era pouco usado e, em alguns pontos, dificultava o trabalho.</p>
        <p>O objetivo foi entender a jornada completa e recomendar melhorias dentro e fora do sistema. Era preciso facilitar a experiência dos pesquisadores e ajudar as áreas do hospital a acompanhar os projetos com mais clareza.</p>
      </div>
    </section>
    <section class="case-challenge">
      <div class="challenge-panel">
        ${sectionIntro('DESAFIOS','Melhorar a experiência em um ambiente com muitos processos e dependências')}
        <p>A jornada envolvia várias áreas, cada uma com seus próprios processos.<br/><br/>As notificações do sistema não deixavam claro quando alguém precisava agir, e o fluxo de revisão gerava idas e voltas. Como a fila de tecnologia era extensa, as melhorias precisavam ser bem priorizadas.</p>
      </div>
      <span class="challenge-image editorial-frame"><img src="/public/images/hospital-gallery/MaqxN.png" alt="Quadro de diagnóstico e oportunidades de melhoria" /></span>
    </section>
    <section class="case-responsibilities">
      ${sectionIntro('RESPONSABILIDADES','Conduzi o diagnóstico e as propostas de melhoria')}
      <div class="responsibility-list">${responsibilities.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-timeline case-inset">
      <div class="timeline-heading">
        ${sectionIntro('CRONOGRAMA','O que foi feito')}
        <div class="slider-controls">
          <button type="button" class="home-arrow" data-phase-slide="-1" aria-label="Etapas anteriores" aria-controls="phase-carousel">${icon('arrow',20)}</button>
          <button type="button" class="home-arrow" data-phase-slide="1" aria-label="Próximas etapas" aria-controls="phase-carousel">${icon('arrow',20)}</button>
        </div>
      </div>
      <div class="case-phases" id="phase-carousel" tabindex="0" role="region" aria-label="Etapas do cronograma">${phases.map(([title,copy,art])=>`<article class="case-phase"><div class="phase-track">${badgeArt(art)}</div><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-gallery" aria-label="Galeria do projeto">
      <span class="editorial-frame gallery-frame"><img src="/public/images/hospital-gallery/diagnostico-esquerda.png" alt="Detalhe do quadro de diagnóstico" /></span>
      <span class="editorial-frame gallery-frame"><img src="/public/images/hospital-gallery/diagnostico-direita.png" alt="Detalhe das oportunidades mapeadas" /></span>
    </section>
    <section class="case-delivery">
      <div class="delivery-panel">
        <div class="delivery-top">
          ${sectionIntro('ENTREGA','As áreas passaram a construir juntas uma visão de melhoria')}
          <p>O projeto resultou em uma matriz esforço-impacto de oportunidades dentro e fora do sistema.<br/><br/>Ao envolver as áreas no diagnóstico e na discussão das mudanças, também ajudou a ampliar a abertura para usar tecnologia na melhoria da experiência de pesquisa.</p>
        </div>
        <div class="result-cards">${results.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
      </div>
    </section>
    <section class="other-cases">
      <h2>Outros cases</h2>
      ${otherCases.map(([title,tag,color,img,art],i)=>otherCaseCard({title,tag,color,image:`/public/images/${img}`,iconPath:`/public/images/hospital-art/${art}.svg`,index:i,lightText:color==='#ff5c1a'})).join('')}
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
