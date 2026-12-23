import {icon} from './ui.js';
import {getCasePath} from '../case-routes.js';

const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function otherCaseCard({title, tag, color, image, iconPath, index = 0, lightText = false}) {
  const href = getCasePath(title);
  return `<article class="other-case${lightText ? ' other-case-light' : ''}" data-other-case="${index}" style="--other-color:${color}">
    <div class="other-case-copy">
      <div class="other-case-top"><span class="case-tag">${escapeHTML(tag)}</span><img class="other-case-icon" src="${escapeHTML(iconPath)}" alt="" width="40" height="40" /></div>
      <h3><a class="case-title-link" href="${href}">${escapeHTML(title)}</a></h3>
    </div>
    <div class="other-case-media"><img class="other-case-image" src="${escapeHTML(image)}" alt="" loading="lazy" />
      <a class="home-arrow" href="${href}" aria-label="Ver ${escapeHTML(title)}">${icon('arrow',20)}</a>
    </div>
  </article>`;
}
