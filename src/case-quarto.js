import {otherCaseCard} from './components/other-case-card.js';
import {getCasePath} from './case-routes.js';
import {siteFooter} from './components/footer.js';
import {icon} from './components/ui.js';

const responsibilities = [
  ['Regras e jornadas','Estruturei regras de negócio, estados e casos específicos para as jornadas do portal.','joxiL'],
  ['Interface e consistência','Desenhei grande parte das interfaces e orientei designers na aplicação da solução.','TFguP'],
  ['Validação de usabilidade','Planejei e conduzi testes para identificar problemas e aprimorar os fluxos.','S57SUB']
];
const phases = [
  ['Discovery · necessidades e contexto','Conversei com stakeholders e investiguei os processos para entender as necessidades das famílias e da escola.','yYECH'],
  ['Conceito · primeiros desenhos e testes','Explorei alternativas para as jornadas e interfaces, testando a usabilidade das propostas.','AHDlV'],
  ['Especificação técnica · regras e exceções','Detalhei jornadas, estados e casos específicos, incluindo as regras das atividades e a prevenção de conflitos de horário.','M17XdN'],
  ['Desenvolvimento · apoio à implementação','Acompanhei a implementação, esclarecendo dúvidas e apoiando o time na tradução das especificações para o sistema.','b7KdnT']
];
const results = [
  ['Matrículas digitais','O processo, antes manual na escola, passou a ser gerido pelo portal.','mNvR6'],
  ['Atividades em um só lugar','Famílias podem consultar e gerir online as atividades dos filhos, com horários organizados conforme as regras de cada oferta.','lmDtY'],
  ['Dados para evoluir','Informações sobre interesses e desempenho escolar ajudam a orientar a próxima fase pedagógica do sistema.','o3TmAK']
];
const badgeArt = id => `<img class="case-badge-art" src="/public/images/school-art/${id}.svg" alt="" width="36" height="36" />`;
const identity = '<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>';
const nav = [['HOME','/'],['CASES','/cases/'],['CONTATO','/contato/']];
const sectionIntro = (label,title) => `<div class="case-intro"><span class="case-kicker">${label}</span><h2>${title}</h2></div>`;
const contact = siteFooter();
const otherCases = [
  ['Redesenho de jornada para executivos C-level','WEB','#ff5c1a','image-import-278.png','NXKFA'],
  ['App de venda de roupa feminina','APP + WEB','#cff85e','image-import-90.jpg','CLVXf'],
  ['Jornada de compra de alto padrão','WEB','#fbebb8','image-import-131.png','TjYXQ']
];

document.querySelector('#case-app').innerHTML = `<div class="home-page case-page">
  <header class="site-header">${identity}<button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">${nav.map(([label,url],i)=>`<a href="${url}" ${i===1?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  </header>
  <main>
    <section class="case-hero-wrap">
      <div class="case-hero">
        <div class="case-hero-top"><span class="case-tag">WEB</span>${badgeArt('R6lum9')}</div>
        <h1>Levando matrículas e atividades escolares para o digital</h1>
      </div>
      <span class="case-hero-image editorial-frame"><img src="/public/images/school-gallery/E6uTb.png" alt="Portal escolar exibido em um notebook" /></span>
    </section>
    <section class="case-brief case-inset">
      ${sectionIntro('BRIEFING','Processos em papel consumiam tempo e dificultavam a gestão')}
      <div class="brief-copy">
        <p>Matrículas e atividades extracurriculares eram organizadas manualmente na escola. O uso de papel aumentava o trabalho operacional e abria espaço para erros; para famílias com mais de um filho, acompanhar e gerir cada atividade também era mais difícil.</p>
        <p>O projeto criou um portal para digitalizar essas jornadas, incluindo um marketplace de atividades. A solução precisava atender famílias, administração escolar e parceiros, além de lidar com regras específicas e limitações de um sistema legado.</p>
      </div>
    </section>
    <section class="case-challenge">
      <div class="challenge-panel">
        ${sectionIntro('DESAFIOS','Digitalizar regras complexas sem perder de vista a rotina escolar')}
        <p>Cada atividade tinha regras próprias, e era necessário organizar uma grade sem sobreposição de horários. Também foi preciso entender os limites técnicos do sistema existente e transformar processos presenciais em jornadas digitais claras para diferentes perfis.</p>
      </div>
      <span class="challenge-image editorial-frame"><img src="/public/images/school-gallery/W77hQ.png" alt="Telas do portal de matrículas e atividades escolares" /></span>
    </section>
    <section class="case-responsibilities">
      ${sectionIntro('RESPONSABILIDADES','Liderei o processo de design, da descoberta à especificação')}
      <div class="responsibility-list">${responsibilities.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-timeline case-inset">
      <div class="timeline-heading">
        ${sectionIntro('CRONOGRAMA','Da descoberta ao acompanhamento do desenvolvimento')}
        <div class="slider-controls">
          <button type="button" class="home-arrow" data-phase-slide="-1" aria-label="Etapas anteriores" aria-controls="phase-carousel">${icon('arrow',20)}</button>
          <button type="button" class="home-arrow" data-phase-slide="1" aria-label="Próximas etapas" aria-controls="phase-carousel">${icon('arrow',20)}</button>
        </div>
      </div>
      <div class="case-phases" id="phase-carousel" tabindex="0" role="region" aria-label="Etapas do cronograma">${phases.map(([title,copy,art])=>`<article class="case-phase"><div class="phase-track">${badgeArt(art)}</div><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-gallery" aria-label="Galeria do projeto">
      <span class="editorial-frame gallery-frame"><img src="/public/images/school-gallery/J5esJ.png" alt="Detalhes da experiência escolar" /></span>
      <span class="editorial-frame gallery-frame"><img src="/public/images/school-gallery/Q0b8p.png" alt="Páginas do portal escolar" /></span>
    </section>
    <section class="case-delivery">
      <div class="delivery-panel">
        <div class="delivery-top">
          ${sectionIntro('ENTREGA','O marketplace virou uma base para novas decisões pedagógicas')}
          <p>O portal levou matrículas e atividades extracurriculares para jornadas digitais e facilitou a gestão das atividades de diferentes filhos pela mesma família.<br/><br/>O projeto também mostrou como dados de uso podem abrir novas possibilidades: as informações do marketplace estão apoiando uma nova fase pedagógica.</p>
        </div>
        <div class="result-cards">${results.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
      </div>
    </section>
    <section class="other-cases">
      <h2>Outros cases</h2>
      ${otherCases.map(([title,tag,color,img,art],i)=>otherCaseCard({title,tag,color,image:`/public/images/${img}`,iconPath:`/public/images/school-art/${art}.svg`,index:i,lightText:color==='#ff5c1a'})).join('')}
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
