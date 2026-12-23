const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const paths = {
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external: '<path d="M7 17 17 7M8 7h9v9"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
  check: '<path d="m4 12 5 5L20 6"/>'
};

const libraryIcons = {cube:'L8uDuh', chat:'zPdEs', map:'F0KM7', wand:'GKdwd', target:'sUPKS', people:'nRUHx', toolbox:'CWIt8', sliders:'Z13tUa', translate:'U0RD0', graduation:'ZT6wV'};

export function icon(name = 'cube', size = 20) {
  if (libraryIcons[name]) return `<span aria-hidden="true" class="library-icon" style="--icon-url:url('/public/icons/${libraryIcons[name]}.svg');width:${size}px;height:${size}px"></span>`;
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.cube}</svg>`;
}

export function button({label = 'Button text', size = 'md', iconName = 'cube', content = 'text', disabled = false} = {}) {
  return `<button type="button" class="ui-button size-${size} ${content === 'icon' ? 'icon-only' : ''}" ${disabled ? 'disabled' : ''} ${content === 'icon' ? `aria-label="${escapeHTML(label)}"` : ''}>${content === 'text' ? icon(iconName, {sm:16,md:20,lg:24}[size]) + escapeHTML(label) + icon(iconName, {sm:16,md:20,lg:24}[size]) : icon(iconName, {sm:16,md:20,lg:24}[size])}</button>`;
}

export function badge({label = 'badge', theme = 'light', content = 'text', iconName = 'cube'} = {}) {
  return `<span class="ui-badge theme-${theme} ${content === 'icon' ? 'badge-icon' : ''}" ${content === 'icon' ? `aria-label="${escapeHTML(label)}" role="img"` : ''}>${content === 'text' ? escapeHTML(label) + icon(iconName,16) : icon(iconName,20)}</span>`;
}

export function tag({label = 'Tag', theme = 'light', selected = false} = {}) {
  return `<button type="button" class="ui-tag theme-${theme}" aria-pressed="${selected}">${escapeHTML(label)}${icon('cube',16)}</button>`;
}

export function tabs(items, active = 0) {
  return `<div class="ui-tabs" role="tablist">${items.map((item,i) => `<button type="button" role="tab" aria-selected="${i === active}" tabindex="${i === active ? 0 : -1}" class="ui-tab">${escapeHTML(item)}</button>`).join('')}</div>`;
}

export function divider(vertical = false) {
  return `<span class="ui-divider ${vertical ? 'vertical' : ''}" role="separator" aria-orientation="${vertical ? 'vertical' : 'horizontal'}"></span>`;
}

export function illustration(variant = '01', size = 'md') {
  const valid = ['01','02','03','04','05','06'].includes(variant) ? variant : '01';
  return `<span class="ui-illustration size-${size}"><img src="/public/images/illustration-${valid}.svg" alt="Ilustração ${valid}" /></span>`;
}

export function header({theme = 'light', active = 0, name = 'Caro Herrera', role = 'Product Designer'} = {}) {
  return `<header class="ui-header theme-${theme}"><div class="header-identity"><span>${escapeHTML(name)}</span>${divider(true)}<span>${escapeHTML(role)}</span></div>${tabs(['HOME','CASES','CONTATO'],active)}</header>`;
}

export function card({theme = 'light', orientation = 'vertical', media = false, title = 'Título', description = 'Descrição', label = 'badge', image = '/public/images/card-reference.png'} = {}) {
  return `<article class="ui-card theme-${theme} ${orientation}"><div class="card-content"><div class="card-top">${badge({label,theme})}${illustration('01','md')}</div><div class="card-copy"><h3><button type="button" class="card-title-action">${escapeHTML(title)}</button></h3><p>${escapeHTML(description)}</p></div></div>${media ? `<div class="card-media" ${image ? `style="background-image:url('${escapeHTML(image)}')"` : ''}>${button({content:'icon',label:'Abrir projeto',iconName:'arrow'})}</div>` : ''}</article>`;
}

export function textCard({type = 'text', title = 'Title', description = 'Descrição', items = [], iconName = 'cube', badgeAsset = ''} = {}) {
  let body;
  if (type === 'text') body = `<p>${escapeHTML(description)}</p>`;
  else if (type === 'image') {
    const logos = {'Figma':'figma','Pen.dev':'pen','FigJam':'figjam'};
    body = `<div class="tool-items">${items.map(item=>`<span>${logos[item] ? `<img src="/public/logos/${logos[item]}.svg" alt="" />` : ''}${escapeHTML(item)}</span>`).join('')}</div>`;
  } else if (type === 'language') {
    const flags = {'Português':'br','Inglês':'us','Espanhol':'ar'};
    body = `<div class="card-items language-items">${items.map(item=>`<span>${flags[item.split(" - ")[0]] ? `<img src="/public/logos/${flags[item.split(" - ")[0]]}.svg" alt="" />` : ''}${escapeHTML(item)}</span>`).join('')}</div>`;
  }
  else body = `<div class="card-items">${items.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</div>`;
  return `<article class="ui-text-card"><div class="text-card-header"><h3>${escapeHTML(title)}</h3>${badgeAsset ? `<img class="skill-badge" src="${escapeHTML(badgeAsset)}" alt="" width="36" height="36" />` : badge({content:'icon',label:'Ícone',iconName})}</div>${body}</article>`;
}

export function timelineItem({title, description, iconName = 'cube', highlight = 'Destaque', accent = '#bde5dd'} = {}) {
  return `<article class="ui-timeline"><div class="timeline-track"><span class="timeline-icon">${icon(iconName,20)}</span></div><div class="timeline-content"><h3>${escapeHTML(title)}</h3><p>${escapeHTML(description)}</p>${highlight ? `<div class="timeline-highlight" style="--highlight:${escapeHTML(accent)}">${escapeHTML(highlight)}</div>` : ''}</div></article>`;
}

export function timeline(items) {
  return `<div class="timeline-list">${items.map(timelineItem).join('')}</div>`;
}
