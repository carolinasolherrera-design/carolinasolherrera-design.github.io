import {siteHeader as renderSiteHeader} from './components/site-header.js';
import {getCasePath} from './case-routes.js';
import {siteFooter} from './components/footer.js';
import {icon, badge, illustration, button, textCard} from './components/ui.js';

const types = [
  ['E-commerce','APP + web','Liderança de produto em soluções integradas à Shopify.','#cff85e','01'],
  ['Eventos','app + web','Experiência de agendamento para os eventos da coroação do Rei Charles III.','#d0c5ec','02'],
  ['Educação','web','Design de plataformas educacionais em múltiplos canais.','#ff5c1a','03'],
  ['Imobiliário de luxo','web','Estratégia e design para a jornada de compra de alto padrão.','#fbebb8','04'],
  ['Saúde','mapeamento do processos','Mapeamento de jornada para projetos de pesquisa na área da saúde.','#bfe9df','05'],
  ['Mobilidade urbana','APP','Análise de mercado e discovery estratégico para novos produtos.','#1a6bff','06']
];
const typeDestinations = [
  '/projetos/app-de-moda-feminina/',
  '/projetos/plataforma-de-voluntariado/',
  '/cases/?categoria=educacao',
  '/projetos/jornada-de-compra-de-imovel-de-luxo/',
  '/projetos/pesquisa-hospitalar/',
  '/projetos/descoberta-de-passeios-de-patinete/'
];
const cases = [
  {title:'App de moda feminina',tag:'app + web',color:'#cff85e',image:'image-import-90.jpg',variant:'01'},
  {title:'Experiência digital para voluntariado',tag:'app + web',color:'#d0c5ec',image:'image-import-129.png',variant:'02'},
  {title:'Jornada de compra de alto padrão',tag:'web',color:'#fbebb8',image:'image-import-131.png',variant:'04'}
];
const experiences = [
  ['Fleye - Consultoria','Evoluí de Product Designer Júnior a líder de time, conduzindo projetos de ponta a ponta, atuando na gestão de pessoas e promovendo o alinhamento entre times multidisciplinares.\n\nEstruturei produtos do zero e liderei meu primeiro projeto internacional, acompanhando todas as etapas, do discovery à evolução contínua do produto.'],
  ['Kiddo - Consultoria','Atuo com clientes de grande porte e stakeholders com diferentes interesses, enfrentando desafios que exigem equilibrar necessidades dos usuários, viabilidade técnica e objetivos de negócio para gerar resultados sustentáveis no mercado.\n\nHoje lidero e sou responsável por projetos multiplataforma, apresentando e negociando soluções diretamente com gerentes e diretores.']
];
const skills = {
  soft:['Liderança','Facilitação de decisões','Pensamento crítico','Autonomia','Resolução de problemas complexos','Adaptabilidade','Storytelling','Colaboração multidisciplinar','Organização','Priorização'],
  hard:['UX Research','Product Discovery','UI Design','Prototipação avançada','Testes de usabilidade','HTML/CSS','Service Design','Benchmarking','Wireframing','Design Systems','Documentação para IA'],
  courses:['Graduação em Design Gráfico – UBA','Design System - Meiuca','Design estratégico de experiência do usuário – UBA','Pulso - Perestroika','Psicologia aplicada ao design e marketing – Rian Dutra']
};
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav = [['HOME','home'],['CASES','cases'],['CONTATO','contato']];
const arrow = (label, attr='') => `<button type="button" class="home-arrow" aria-label="${label}" ${attr}>${icon('arrow',24)}</button>`;
const linkButton = (label, href) => `<a class="home-pill" href="${href}">${label} ${icon('arrow',16)}</a>`;
const identity = `<div class="home-identity"><span>Caro Herrera</span><i></i><span>Product Designer</span></div>`;
const skillBadges = {
  'Soft Skills':'P3I5pF', 'Ferramentas':'qVRNR', 'Hard Skills':'z2urOq',
  'Idiomas':'pUp3j', 'Cursos e formações':'xHf0m'
};
const skillBadge = title => `/public/images/skill-badges/${skillBadges[title]}.svg`;
const listCard = (title,items,iconName) => textCard({type:'list',title,items,iconName,badgeAsset:skillBadge(title)});
const toolNames = ['Figma','Chat GPT','Claude','Clickup'];
const toolImages = [80,106,82,105];

document.querySelector('#app').innerHTML = `
<div class="home-page" id="home">
  ${renderSiteHeader({active:'HOME', home:true})}
  <main>
    <section class="home-hero" aria-labelledby="hero-title">
      <div class="hero-copy"><h1 id="hero-title"><span>Design de </span><span class="hero-emphasis">produtos digitais,</span><span> do conceito à entrega</span></h1>
      <p>Formada em Design pela Universidade de Buenos Aires, atuo há 5 anos criando e evoluindo produtos digitais ao lado de diferentes clientes e perfis de usuários.</p></div>
      <span class="hero-portrait editorial-frame"><img src="/public/images/home-portrait.png" alt="Retrato de Caro Herrera" /></span>
    </section>
    <section class="types-section home-section" id="tipos">
      <div class="section-title"><h2>Tipos de <span>projeto</span></h2><div class="slider-controls">
        ${arrow('Projetos anteriores','data-slide="-1"')}${arrow('Próximos projetos','data-slide="1"')}
      </div></div>
      <div class="types-track" tabindex="0" aria-label="Tipos de projeto">
        ${types.map(([title,tag,desc,color,art],i)=>`<article class="home-project-card type-card" data-type-card="${i}" style="--card-color:${color};--card-ink:${[2,5].includes(i)?'#fbfbfb':'#3a3c38'}">
          <div class="project-card-content"><div class="project-card-top"><span class="type-tag">${esc(tag.toUpperCase())}</span>${illustration(art)}</div>
          <div class="project-card-copy"><h3><a class="home-card-title" href="${typeDestinations[i]}">${esc(title)}</a></h3><p>${esc(desc)}</p></div></div>
          <a class="home-arrow" href="${typeDestinations[i]}" aria-label="Ver ${esc(title)}">${icon('arrow',24)}</a>
        </article>`).join('')}
      </div>
    </section>
    <section class="vision-panel" id="visao">
      <div class="panel-title"><h2>Minha <span>visão</span></h2>${linkButton('Ver projetos','/cases/')}</div>
      <div class="panel-copy"><p>Ao longo da minha trajetória, trabalhei com clientes de diferentes setores e portes, enfrentando desafios variados e aprendendo a identificar oportunidades em cada contexto.</p>
      <p>Vejo meu papel como o de uma tradutora: transformar necessidades reais em soluções digitais. Meu foco é trazer uma visão sistêmica para resolver problemas complexos por meio de produtos claros e eficientes.</p></div>
    </section>
    <section class="cases-section home-section" id="cases">
      <div class="section-title"><h2>Cases</h2></div>
      <div class="case-grid">
        ${cases.map((item,i)=>`<article class="home-project-card case-card case-${i}" data-case-card="${i}" style="--card-color:${item.color}">
          <div class="project-card-content"><div class="project-card-top"><span class="type-tag">${esc(item.tag.toUpperCase())}</span><span class="ui-illustration"><img src="/public/images/case-art/${['BBpCK','z8dhB','Dkj7v'][i]}.svg" alt="" width="40" height="40" /></span></div>
          <div class="project-card-copy"><h3><a class="home-card-title" href="${getCasePath(item.title)}">${esc(item.title)}</a></h3></div></div>
          <div class="case-image"><img src="/public/images/${item.image}" alt="" /><a class="home-arrow" href="${getCasePath(item.title)}" aria-label="Ver ${esc(item.title)}">${icon('arrow',24)}</a></div>
        </article>`).join('')}
      </div>
      <div class="cases-link"><a class="home-pill" href="/cases/">Ver todos ${icon('arrow',16)}</a></div>
    </section>
    <section class="experience-panel" id="experiencia">
      <h2>Minhas <span>experiências</span></h2>
      <div class="experience-list">${experiences.map(([title,copy],i)=>`<article class="experience-item"><div class="experience-title"><h3>${esc(title)}</h3><span class="ui-badge theme-light">${['2021 - 2024','2024 - hoje'][i]}</span></div><p>${esc(copy)}</p></article>`).join('')}</div>
    </section>
    <section class="skills-section home-section" id="habilidades">
      <div class="section-title"><h2>Habilidades e conhecimentos</h2></div>
      <div class="home-skills-grid">
        ${listCard('Soft Skills',skills.soft,'people')}
        <article class="ui-text-card"><div class="text-card-header"><h3>Ferramentas</h3>${`<img class="skill-badge" src="${skillBadge('Ferramentas')}" alt="" width="36" height="36" />`}</div>
          <div class="tool-items">${toolNames.map((name,i)=>`<span><img src="/public/images/image-import-${toolImages[i]}.png" alt="" />${name}</span>`).join('')}</div>
        </article>
        ${listCard('Hard Skills',skills.hard,'sliders')}
        ${textCard({type:'language',title:'Idiomas',iconName:'translate',badgeAsset:skillBadge('Idiomas'),items:['Espanhol - Nativo','Português - Fluente','Inglês - Intermediário avançado (B2)']})}
        <div class="courses-card">${listCard('Cursos e formações',skills.courses,'graduation')}</div>
      </div>
    </section>
    ${siteFooter()}
  </main>
</div>
<dialog id="home-dialog"><div class="preview-content"><h2></h2><p></p><button type="button" class="home-pill" data-close>Fechar</button></div></dialog>`;

const track = document.querySelector('.types-track');
function updateSlider() {
  document.querySelector('[data-slide="-1"]').disabled = track.scrollLeft <= 1;
  document.querySelector('[data-slide="1"]').disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
}
track.addEventListener('scroll',updateSlider,{passive:true});
window.addEventListener('resize',updateSlider);
updateSlider();
const dialog = document.querySelector('#home-dialog');
function preview(title,copy) {
  dialog.querySelector('h2').textContent=title;
  dialog.querySelector('p').textContent=copy;
  dialog.showModal();
}
document.addEventListener('click',event=>{
  const slide=event.target.closest('[data-slide]');
  if(slide) {
    const card=track.querySelector('.type-card');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({left:Number(slide.dataset.slide)*(card.getBoundingClientRect().width+gap),behavior:'instant'});
  }
  const type=event.target.closest('[data-type-card]');
  if(type && !event.target.closest('a')) window.location.href=typeDestinations[Number(type.dataset.typeCard)];
  const item=event.target.closest('[data-case], [data-case-card]');
  if(item && !event.target.closest('a')) {
    const data=cases[Number(item.dataset.case ?? item.dataset.caseCard)];
    const href=getCasePath(data.title);
    if(href) window.location.href=href;
  }
  const contact=event.target.closest('[data-contact]');
  if(contact) preview(contact.dataset.contact,'O endereço de contato será configurado aqui.');
  if(event.target.closest('[data-close]')) dialog.close();
  const menu=event.target.closest('.menu-toggle');
  if(menu) {
    const open=menu.getAttribute('aria-expanded')!=='true';
    menu.setAttribute('aria-expanded',String(open));
    document.querySelector('.site-nav').classList.toggle('is-open',open);
  }
  const link=event.target.closest('.site-nav a');
  if(link) {
    document.querySelectorAll('.site-nav a').forEach(a=>a.removeAttribute('aria-current'));
    link.setAttribute('aria-current','page');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
    document.querySelector('.site-nav').classList.remove('is-open');
  }
});

