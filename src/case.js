import {otherCaseCard} from './components/other-case-card.js';
import {getCasePath} from './case-routes.js';
import {siteFooter} from './components/footer.js';
import {icon, timeline, card} from './components/ui.js';

const responsibilities = [
  ['Liderança de design','Liderei o projeto, conectando regras de negócio, experiência no app e necessidades operacionais. Trabalhei para transformar uma lógica complexa de ecommerce e fidelidade em uma experiência clara e gerenciável.','nKwj5'],
  ['Especificação funcional','Estruturei requisitos de assinatura e fidelidade para diferentes níveis e perfis de clientes.','i5PUF'],
  ['Tradução para interface','Traduzi as regras em fluxos que aproveitassem os recursos da Shopify e aproximassem compra e benefícios.','TpyHW'],
  ['Gestão e evolução','Defini junto com o cliente as necessidades do admin e app para conseguir lançamentos escalonados.','D7aITx']
];
const phases = [
  ['Discovery · conexão com visão do cliente','Entrevistei clientes de diferentes níveis e pessoas da equipe. A análise revelou um ciclo semanal de compra que ajudou a orientar a estratégia e os benefícios.','chat','Destaque'],
  ['Conceito · validação com stakeholders','Propus mudanças para a identidade visual nos canais digitais, apresentei o conceito aos diretores e conduzi ajustes até a aprovação.','map','Destaque'],
  ['Fluxos e especificação','Mapeei possibilidades da Shopify, desenhei os fluxos e alinhei as regras com clientes e times técnicos.','wand','Priorizamos o essencial: transações e entrega de valor dos benefícios.'],
  ['Desenvolvimento','Acompanhei a construção com os times de desenvolvimento. Após essa etapa, participei dos testes manuais e aprendi a operar a Shopify para verificar a experiência.','cube','Destaque'],
  ['Testes e melhorias · após o lançamento','Analisei os resultados com o cliente e o SAC. Percebemos que algumas clientes precisavam de mais clareza em certos fluxos e ajustamos a experiência.','target','Destaque']
];
const results = [
  ['Operação integrada','Site e app passaram a operar com os mesmos dados, apoiando uma gestão mais coesa.','OodxF'],
  ['Mais valor percebido','Os níveis intermediários de fidelidade ganharam uma proposta de valor mais forte.','otw36'],
  ['Gestão mais flexível','A operação passou a permitir campanhas consideradas a partir do comportamento das clientes.','Nkv4z']
];
const badgeArt = id => `<img class="case-badge-art" src="/public/images/ecommerce-badges/${id}.svg" alt="" width="36" height="36" />`;
const identity = '<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>';
const nav = [['HOME','/'],['CASES','/cases/'],['CONTATO','/contato/']];
const sectionIntro = (label,title) => `<div class="case-intro"><span class="case-kicker">${label}</span><h2>${title}</h2></div>`;
const contact = siteFooter();
const otherCases = [
  ['Experiência digital para voluntariado','APP + WEB','#d0c5ec','image-import-129.png'],
  ['Jornada de compra de alto padrão','WEB','#fbebb8','image-import-131.png'],
  ['Redesenho de jornada para executivos C-level','WEB','#ff5c1a','image-import-200.png']
];

document.querySelector('#case-app').innerHTML = `<div class="home-page case-page">
  <header class="site-header">${identity}<button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Navegação principal">${nav.map(([label,url],i)=>`<a href="${url}" ${i===1?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
  </header>
  <main>
    <section class="case-hero-wrap">
      <div class="case-hero">
        <div class="case-hero-top"><span class="case-tag">APP + WEB</span>${badgeArt('Z1UZW')}</div>
        <h1>Um novo canal para comprar e se relacionar com a marca</h1>
      </div>
      <span class="case-hero-image editorial-frame"><img src="/public/images/image-import-90.jpg" alt="Cliente usando o app de moda no celular" /></span>
    </section>
    <section class="case-brief case-inset">
      ${sectionIntro('OBJETIVO','Reunir ecommerce, assinatura e benefícios em um app conectado à Shopify, com uma gestão mais flexível para o negócio.')}
    </section>
    <section class="case-challenge">
      <div class="challenge-panel">
        ${sectionIntro('DESAFIOS','Uma experiência fragmentada precisava acompanhar a evolução da marca')}
        <p>A experiência digital estava dividida: as compras aconteciam no site, enquanto a gestão de assinaturas ficava em outro app. A comunicação já não acompanhava a evolução da marca, e era preciso fortalecer o clube sem reduzir o valor percebido por clientes fiéis.<br/><br/>O objetivo era tornar o app um canal relevante de receita, incluindo uma nova fonte de receita por assinatura. Para as clientes, a proposta era aproximá-las da marca e facilitar o acesso a benefícios que fizessem sentido para diferentes níveis de fidelidade.</p>
      </div>
      <span class="challenge-image editorial-frame"><img src="/public/images/image-import-58.png" alt="Telas do aplicativo e experiência da marca" /></span>
    </section>
    <section class="case-responsibilities">
      ${sectionIntro('RESPONSABILIDADES','Conectar regras complexas a uma experiência simples de operar')}
      <div class="responsibility-list">${responsibilities.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
    </section>
    <section class="case-timeline case-inset">
      <div class="timeline-heading">
        ${sectionIntro('CRONOGRAMA','Organização do trabalho em etapas, da descoberta às melhorias')}
        <div class="slider-controls">
          <button type="button" class="home-arrow" data-phase-slide="-1" aria-label="Etapas anteriores" aria-controls="phase-carousel">${icon('arrow',20)}</button>
          <button type="button" class="home-arrow" data-phase-slide="1" aria-label="Próximas etapas" aria-controls="phase-carousel">${icon('arrow',20)}</button>
        </div>
      </div>
      <div class="case-phases" id="phase-carousel" tabindex="0" role="region" aria-label="Etapas do cronograma">${phases.map(([title,copy,iconName,highlight],i)=>`<article class="case-phase"><div class="phase-track">${i === 0 ? '<img class="case-badge-art phase-search" src="/public/icons/search.svg" alt="" width="36" height="36" />' : badgeArt(['Uc8St','MK0QO','b3OgO','F4zZw'][i - 1])}</div><h3>${title}</h3><p>${copy}</p>${highlight && highlight !== 'Destaque' ? `<div class="phase-highlight">${highlight}</div>` : ''}</article>`).join('')}</div>
    </section>
    <section class="case-gallery" aria-label="Galeria do projeto">
      <span class="editorial-frame gallery-frame"><img src="/public/images/image-import-104.png" alt="Experiência presencial da marca" /></span>
      <span class="editorial-frame gallery-frame"><img src="/public/images/image-import-154.png" alt="Conceito visual da experiência digital" /></span>
    </section>
    <section class="case-delivery">
      <div class="delivery-panel">
        <div class="delivery-top">
          ${sectionIntro('ENTREGA','Mais clareza e flexibilidade fortaleceram a relação com as clientes')}
          <p>O projeto mostrou que fidelidade depende de tornar o valor dos benefícios compreensível e relevante para cada perfil. Também ampliou meu entendimento sobre Shopify, comportamento de compra e priorização de versões.</p>
        </div>
        <div class="result-cards">${results.map(([title,copy,art])=>`<article class="responsibility-card"><div class="text-card-header"><h3>${title}</h3>${badgeArt(art)}</div><p>${copy}</p></article>`).join('')}</div>
      </div>
    </section>
    <section class="other-cases">
      <h2>Outros cases</h2>
      ${otherCases.map(([title,tag,color,img,art],i)=>otherCaseCard({title,tag,color,image:`/public/images/${img}`,iconPath:`/public/images/other-case-art/${['GN9FA','DQufp','xneOh'][i]}.svg`,index:i,lightText:color==='#ff5c1a'})).join('')}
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
