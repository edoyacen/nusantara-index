// One job: draw the bar charts from the figures, with a real comparison switch.
import { SECTORS, EMPLOYMENT } from './data.js';

export function barPanel(title, hint, rows, alternate) {
  const bars = rows.map((row) => {
    const size = Math.max(3, Math.min(100, row.value));
    return `<div class="bar-row"><span>${row.label}</span><div class="track"><div class="fill${alternate ? ' alt' : ''}" style="width:${size}%"></div></div><b>${row.value}%</b></div>`;
  }).join('');
  return `<section class="panel"><h2>${title}</h2><p class="hint">${hint}</p><div class="bars">${bars}</div></section>`;
}

export function comparisonSwitch(mode) {
  return `<div class="switch">
    <button data-mode="idn" class="${mode === 'idn' ? 'on' : ''}">Indonesia</button>
    <button data-mode="world" class="${mode === 'world' ? 'on' : ''}">Compare with the world</button>
  </div>`;
}

export function sectorRows(mode) {
  return SECTORS.map((s) => ({ label: s.label, value: mode === 'world' ? s.world : s.idn }));
}

export function employmentRows() {
  return EMPLOYMENT.map((row) => ({ label: row.label, value: row.value }));
}
