import { TEAM, ZONES, PANELS, ITEM_BY_ID, SDGS, LINKS } from '../content.js';
import { colorFor, ZONE_COLORS } from '../interaction/hotspots.js';

const esc = (s) => s; // content is authored HTML; keep as-is

export function teamBlock() {
  const teams = TEAM.teams
    .map((t) => {
      const members = t.members.length
        ? `<ul class="members">${t.members.map((m) => `<li><b>${m.name}</b><small>${m.faculty}</small></li>`).join('')}</ul>`
        : '<p class="soon">Team details coming soon</p>';
      return `<div class="team-card" style="--c:${ZONE_COLORS[t.code] || '#888'}">
        <div class="team-code">${t.code}</div>
        <div class="team-name">${t.name.startsWith('TODO') ? 'Project title coming soon' : t.name}</div>
        <div class="manager"><span>Manager</span>${t.manager || 'To be added'}</div>
        ${members}
      </div>`;
    })
    .join('');
  return `
    <div class="team-grid">${teams}</div>
    <div class="partner-row">
      <div><span class="lbl">Project partner</span><strong>${TEAM.partner.organization}</strong></div>
      <div><span class="lbl">Site</span>${TEAM.partner.site}</div>
      <div><span class="lbl">Program</span>${TEAM.course}</div>
      <div><span class="lbl">Advisors</span>${TEAM.advisors.join('<br/>')}</div>
    </div>`;
}

export function tocBlock(interactive = true) {
  const link = (p, label, item) =>
    interactive
      ? `<a href="#${p.id}" data-goto="${p.id}"${item ? ` data-item="${item}"` : ''}>${label}</a>`
      : `<a href="#${item ? `tv-${item}` : `tvp-${p.id}`}">${label}</a>`;
  return `<ol class="toc">${ZONES.map((z, zi) => {
    const panels = PANELS.filter((p) => p.zone === z.id);
    const inner =
      z.id === 'projects'
        ? panels
            .map((p) => `<li>${link(p, `<span class="dot" style="background:${colorFor(p)}"></span>${p.title}<em>Items 9–11</em>`)}</li>`)
            .join('')
        : panels
            .flatMap((p) => p.items.map((id) => ITEM_BY_ID[id]).map((it) => `<li>${link(p, `<span class="dot" style="background:${colorFor(p)}"></span>${it.rubric}. ${it.title}`, it.id)}</li>`))
            .join('');
    return `<li><div class="toc-zone"><span class="toc-n">${zi + 1}</span>${z.label}<small>${z.blurb}</small></div><ul>${inner}</ul></li>`;
  }).join('')}</ol>`;
}

function sdgBlock() {
  return `<div class="sdg-grid">${SDGS.map(
    (s) => `<a class="sdg" href="${s.url}" target="_blank" rel="noopener" style="--c:${s.color}">
      <b>${s.n}</b><span>${s.name}</span><small>${s.teams}</small></a>`
  ).join('')}</div>`;
}

function compareBlock(c) {
  return `<div class="table-wrap"><table class="compare"><thead><tr>${c.cols.map((x) => `<th>${x}</th>`).join('')}</tr></thead>
    <tbody>${c.rows.map((r) => `<tr>${r.map((x, i) => (i ? `<td>${x}</td>` : `<th>${x}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function cssBlock(css) {
  const col = (k, title, color, icon) =>
    `<div class="css-col" style="--c:${color}"><div class="css-h"><span class="lamp"></span>${icon} ${title}</div><ul>${css[k]
      .map((x) => `<li>${x}</li>`)
      .join('')}</ul></div>`;
  return `<div class="css-grid">${col('continue', 'Continue', '#2fe07a', '')}${col('start', 'Start', '#ffb020', '')}${col('stop', 'Stop', '#ff3b30', '')}</div>`;
}

function statsBlock(stats, note) {
  return `<div class="stats-grid">${stats.map((x) => `<div class="stat"><b>${x.value}</b><span>${x.label}</span></div>`).join('')}</div>${
    note ? `<p class="stats-note">${note}</p>` : ''
  }`;
}

function timelineBlock(items) {
  return `<ol class="timeline">${items.map((t) => `<li><b>${t.when}</b><span>${t.what}</span></li>`).join('')}</ol>`;
}

function sortifyBlock(interactive) {
  if (!interactive) return `<p><a class="btn" href="${LINKS.sortify}" target="_blank" rel="noopener">▶ Play Sortify</a></p>`;
  return `<div class="embed">
    <div class="embed-bar"><span>Sortify: live game</span><a href="${LINKS.sortify}" target="_blank" rel="noopener">Open in new tab ↗</a></div>
    <iframe src="${LINKS.sortify}" title="Sortify game by Team B14" loading="lazy"></iframe>
  </div>`;
}

function sectionBlock(s, h, interactive) {
  let out = '';
  if (s.h) out += `<h3>${s.h}</h3>`;
  if (s.body) out += s.body.map((p) => `<p>${esc(p)}</p>`).join('');
  if (s.bullets) out += `<ul>${s.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;
  if (s.css) out += cssBlock(s.css);
  if (h.special === 'sdg' && s.h && s.h.startsWith('Impact')) out += sdgBlock();
  if (h.special === 'compare' && s.h === 'Comparisons & contrasts') out += compareBlock(h.compare);
  return out;
}

/** Full HTML for one hotspot. interactive=false for the text/print view. */
export function renderEntry(h, interactive = true) {
  let html = '';
  if (h.special === 'title') {
    html += `<p class="lead">${TEAM.portfolioSubtitle}</p>${teamBlock()}`;
  }
  if (h.special === 'toc') html += tocBlock(interactive);
  if (h.special === 'timeline') html += timelineBlock(h.timeline);
  if (h.special === 'stats') html += statsBlock(h.stats, h.statsNote);
  if (h.media) {
    html += h.media
      .map((m) => `<figure><img src="${m.src}" alt="${m.caption}" loading="lazy"/><figcaption>${m.caption}</figcaption></figure>`)
      .join('');
  }
  for (const s of h.sections) html += sectionBlock(s, h, interactive);
  if (h.special === 'sortify') html += sortifyBlock(interactive);
  if (h.links?.length) {
    html += `<div class="links"><h4>Open-access links</h4>${h.links
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`)
      .join('')}</div>`;
  }
  return html;
}

/** Full HTML for one panel: a jump bar, then each rubric item in order. */
export function renderPanel(p, interactive = true) {
  const items = p.items.map((id) => ITEM_BY_ID[id]);
  const prefix = interactive ? 'pi' : 'tv';
  let html = '';
  if (interactive && items.length > 1) {
    html += `<nav class="jump">${items.map((it) => `<button data-jump="${prefix}-${it.id}">${it.rubric}. ${it.title}</button>`).join('')}</nav>`;
  }
  for (const it of items) {
    html += `<section class="item" id="${prefix}-${it.id}">
      <div class="item-h"><span class="num" style="background:${colorFor(p)}">${it.rubric}</span>${it.title}</div>
      ${renderEntry(it, interactive)}</section>`;
  }
  return html;
}

export function headerFor(p) {
  return { kicker: p.kicker, title: p.title, color: colorFor(p), object: p.object };
}
