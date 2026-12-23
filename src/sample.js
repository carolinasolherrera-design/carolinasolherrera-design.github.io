import {button, badge, tag, tabs, divider, illustration, header, card, textCard, timeline, icon} from './components/ui.js';

const typography = [
  ['H1',60,300],['H2',52,300],['H3',40,300],['H4',32,300],['H5',32,300],
  ['Sh1',52,400],['Sh2',40,400],['Sh3',32,400],['Sh4',24,400],['Sh5',20,400],
  ['b1',20,400],['b2',18,400],['b3',16,400],['b4',14,400],
  ['overline 1',16,400],['overline 2',14,400],['overline 3',12,400]
];
const section = (title, subtitle, content) => `<section class="sample-section"><div class="section-heading"><h2>${title}</h2><p>${subtitle}</p></div>${content}</section>`;
const wrap = content => `<div class="sample-row">${content}</div>`;
const app = document.querySelector('#app');
app.innerHTML = `<div class="sample-page">
  <div class="page-intro"><span class="eyebrow">PORTFOLIO / DESIGN SYSTEM</span><h1>Biblioteca de componentes</h1><p>Explore as variantes e teste os estados do layout.</p></div>
  <div class="theme-control"><span>Fundo da amostra</span><button type="button" data-background="light" aria-pressed="true">Claro</button><button type="button" data-background="dark" aria-pressed="false">Escuro</button></div>
  ${section('Tipografia','Work Sans · estilos do documento',`<div class="type-grid">${typography.map(([name,size,weight],i)=>`<div class="type-sample"><span class="sample-caption">${name} · ${size}px · ${weight}</span><div style="font-size:${size}px;font-weight:${weight};line-height:${i<10?1.2:1.5};letter-spacing:-.02em">Work Sans</div></div>`).join('')}</div>`)}
  ${section('Button','Tamanhos, conteúdo e estados',wrap(['sm','md','lg'].map(size=>`<div class="sample-group"><span class="sample-caption">${size}</span>${button({size})}${button({size,content:'icon',label:'Ícone'})}${button({size,disabled:true,label:'Disabled'})}</div>`).join(''))+wrap(`<span class="sample-caption">Hover</span><div class="forced-hover">${button()}</div>`))}
  ${section('Badge','Texto e ícone · temas claro e escuro', ['light','dark'].map(theme=>wrap(`<div class="theme-surface theme-${theme}"><span class="sample-caption">${theme}</span>${badge({theme})}${badge({theme,content:'icon'})}</div>`)).join(''))}
  ${section('Tag','Seleção interativa', ['light','dark'].map(theme=>wrap(`<div class="theme-surface theme-${theme}">${tag({theme,label:'Design'})}${tag({theme,label:'Produto',selected:true})}</div>`)).join(''))}
  ${section('Tab','Selecione uma aba para testar',tabs(['TAB 01','TAB 02','TAB 03']))}
  ${section('Divider','Orientações horizontal e vertical',`<div class="divider-demo">${divider()}<div class="divider-vertical">${divider(true)}</div></div>`)}
  ${section('Illustration','Variações de forma e tamanho',wrap(['01','02','03','04','05','06'].map(v=>`<div class="sample-group"><span class="sample-caption">${v}</span>${illustration(v)}${illustration(v,'lg')}</div>`).join('')))}
  ${section('Header','Navegação e página ativa', ['light','dark'].map(theme=>`<div class="header-demo theme-surface theme-${theme}">${header({theme,active:0})}</div>`).join(''))}
  ${section('Card','Orientação, tema e mídia',`<div class="cards-grid">${['light','dark'].flatMap(theme=>['vertical','horizontal'].flatMap(orientation=>[false,true].map(media=>`<div class="card-example"><span class="sample-caption">${theme} / ${orientation} / mídia ${media?'on':'off'}</span>${card({theme,orientation,media,title:'Título do projeto',description:'Descrição do projeto e contexto do trabalho.'})}</div>`))).join('')}</div>`)}
  ${section('Card text','Conteúdo de texto, lista, ferramentas e idiomas',`<div class="text-cards-grid">${[
    textCard({type:'text',title:'Sobre',description:'Uma breve descrição do perfil profissional.'}),
    textCard({type:'list',title:'Habilidades',items:['Pesquisa','Estratégia','Prototipação']}),
    textCard({type:'image',title:'Ferramentas',items:['Figma','Pen.dev','FigJam']}),
    textCard({type:'language',title:'Idiomas',items:['Português','Inglês','Espanhol']})
  ].join('')}</div>`)}
  ${section('Timeline','Etapas conectadas com destaque configurável',timeline([
    {title:'Entrevistas e benchmark · entendimento do contexto',description:'Conversei com pesquisadores e equipes do hospital e busquei referências para compreender oportunidades de melhoria.',iconName:'chat',accent:'#bde5dd'},
    {title:'Mapeamento · jornada e processos',description:'Desenhei o caminho dos projetos e identifiquei pontos de atrito antes, durante e depois da aprovação.',iconName:'map',accent:'#bde5dd'},
    {title:'Validação e priorização · foco no valor',description:'Revisei os problemas com as áreas envolvidas e priorizei melhorias considerando impacto e viabilidade.',iconName:'wand',accent:'#bde5dd'},
    {title:'Recomendações · próximos passos',description:'Propus melhorias para processos e sistemas e apresentei os resultados.',iconName:'target',accent:'#bde5dd'}
  ]) + `<div class="accent-control"><label>Cor de destaque <input type="color" id="timeline-accent" value="#bde5dd"></label></div>`)}
  ${section('Icons','Ícones exportados da biblioteca do Pen.dev',wrap(['cube','chat','map','wand','target','arrow','external','check'].map(name=>`<div class="sample-group">${icon(name,24)}<span class="sample-caption">${name}</span></div>`).join('')))}
</div><dialog id="card-preview"><div class="preview-content"><h2></h2><p></p><button type="button" class="ui-button size-md" data-close>Fechar</button></div></dialog>`;

document.addEventListener('click', event => {
  const card = event.target.closest('.ui-card');
  if (card) {
    const dialog = document.querySelector('#card-preview');
    dialog.querySelector('h2').textContent = card.querySelector('h3').textContent;
    dialog.querySelector('p').textContent = card.querySelector('.card-copy p').textContent;
    dialog.showModal();
    return;
  }
  const target = event.target.closest('button');
  if (!target) return;
  if (target.hasAttribute('data-close')) document.querySelector('#card-preview').close();
  if (target.dataset.background) {
    document.body.dataset.background = target.dataset.background;
    document.querySelectorAll('[data-background]').forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
  }
  if (target.matches('.ui-tag')) target.setAttribute('aria-pressed',String(target.getAttribute('aria-pressed')!=='true'));
  if (target.matches('.ui-tab')) selectTab(target);
});
function selectTab(target) {
  target.parentElement.querySelectorAll('.ui-tab').forEach(tab=>{
    tab.setAttribute('aria-selected',String(tab===target));
    tab.tabIndex = tab===target ? 0 : -1;
  });
}
document.addEventListener('keydown', event=>{
  if (!event.target.matches('.ui-tab') || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
  event.preventDefault();
  const list = [...event.target.parentElement.querySelectorAll('.ui-tab')];
  const i = list.indexOf(event.target);
  const next = event.key==='Home'?0:event.key==='End'?list.length-1:(i+(event.key==='ArrowRight'?1:-1)+list.length)%list.length;
  selectTab(list[next]);
  list[next].focus();
});

document.addEventListener('input', event => {
  if (event.target.id === 'timeline-accent') {
    document.querySelectorAll('.timeline-highlight').forEach(el=>el.style.setProperty('--highlight',event.target.value));
  }
});
