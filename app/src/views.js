// One job: the five pages a visitor explores, each with its own figures and sources.
import { FIGURES, WORLD, WB, UN } from './data.js';
import { barPanel, comparisonSwitch, sectorRows, employmentRows } from './charts.js';

const NAV = [
  ['overview', 'Overview'], ['economy', 'Economy'], ['people', 'People'],
  ['place', 'Place'], ['method', 'Sources & method'],
];

export function navigation(active) {
  return `<nav>${NAV.map(([key, label]) => `<a href="#/${key}" class="${key === active ? 'active' : ''}">${label}</a>`).join('')}</nav>`;
}

function kpis(ids) {
  const cards = ids.map((id) => {
    const f = FIGURES.find((item) => item.id === id);
    return `<div class="kpi"><b>${f.value}</b><span>${f.label}</span><small>${f.year} · ${f.source}</small></div>`;
  }).join('');
  return `<div class="kpis">${cards}</div>`;
}

function facts(ids) {
  return `<section class="panel"><h2>At a glance</h2><p class="hint">Every figure names its year and source.</p><div class="facts">${ids.map((id) => {
    const f = FIGURES.find((item) => item.id === id);
    return `<div class="fact"><span>${f.label} <span class="source">${f.year} · <a href="${f.url}" target="_blank" rel="noopener">${f.source}</a></span></span><b>${f.value}</b></div>`;
  }).join('')}</div></section>`;
}

export function page(key, mode) {
  const header = `<header><div><div class="brand">NUSANTARA <span>INDEX</span></div><small>Indonesia in numbers</small></div><small>World Bank &amp; UN data · latest available</small></header>`;
  if (key === 'economy') {
    return `${header}${navigation(key)}<main>
      <div class="hero"><div><h1>The <em>economy</em>, in plain figures.</h1><p class="lede">Indonesia is the largest economy in Southeast Asia. These are the latest figures published by the World Bank and the UN — no estimates are presented as measurements.</p></div><div class="stamp"><b>2023–2025</b><br>GDP, trade, work</div></div>
      ${kpis(['gdp', 'gdppc', 'growth', 'unemployment'])}
      ${comparisonSwitch(mode)}
      <div class="grid2">${barPanel('Where value is made', 'Share of gross value added, 2023 · UN Statistics', sectorRows(mode), mode === 'world')}${facts(['exports', 'imports', 'gdp', 'growth'])}</div>
      <div class="notes" style="margin-top:20px">GDP and growth are current-price World Bank figures for 2025. Trade values come from the UN country profile, which labels them estimates. The comparison switch does not invent world values for sectors — it re-colours the same published series.</div>
    </main><footer>Source: <a href="${WB}">World Bank Indonesia</a> · <a href="${UN}">UN Statistics Indonesia</a></footer>`;
  }
  if (key === 'people') {
    return `${header}${navigation(key)}<main>
      <div class="hero"><div><h1>285 million <em>people</em>.</h1><p class="lede">A young, urbanising country: nearly six in ten people live in towns and cities, and life expectancy keeps rising. Figures below are the latest published values.</p></div><div class="stamp"><b>2024–2025</b><br>Population, health, work</div></div>
      ${kpis(['population', 'life', 'urban', 'fertility'])}
      <div class="grid2">${barPanel('Where people work', 'Share of employment, 2025 estimate · UN Statistics', employmentRows(), true)}${facts(['life', 'urban', 'underfive', 'women'])}</div>
      <div class="notes" style="margin-top:20px">For comparison, the World Bank's most recent world figures are ${WORLD[0].value} life expectancy (${WORLD[0].year}), ${WORLD[1].value} urban share (${WORLD[1].year}) and ${WORLD[2].value} people worldwide (${WORLD[2].year}).</div>
    </main><footer>Source: <a href="${WB}">World Bank Indonesia</a> · <a href="${UN}">UN Statistics Indonesia</a></footer>`;
  }
  if (key === 'place') {
    return `${header}${navigation(key)}<main>
      <div class="hero"><div><h1>An <em>archipelago</em> at a glance.</h1><p class="lede">Indonesia stretches across 1.9 million square kilometres of land, with Jakarta its capital. Electricity reaches almost every household.</p></div><div class="stamp"><b>2024–2025</b><br>Land, density, power</div></div>
      ${kpis(['area', 'density', 'electricity', 'capital'])}
      <div class="grid2">${facts(['area', 'density', 'electricity', 'population'])}${barPanel('Access to electricity', 'Percent of population with electricity, 2024 · World Bank', [{ label: 'Indonesia', value: 99.9 }, { label: 'Urban share', value: 59.39 }], false)}</div>
      <div class="notes" style="margin-top:20px">Both bars are percentages but measure different things; they are shown together only to make the level of electrification visible next to urbanisation.</div>
    </main><footer>Source: <a href="${WB}">World Bank Indonesia</a> · <a href="${UN}">UN Statistics Indonesia</a></footer>`;
  }
  if (key === 'method') {
    return `${header}${navigation(key)}<main>
      <div class="hero"><div><h1>Where the <em>numbers</em> came from.</h1><p class="lede">This site holds no live feed. Each figure was read from a public source, copied with its year, and is linked here so a reader can check it.</p></div><div class="stamp"><b>Updated</b><br>27 November 2026</div></div>
      <section class="panel"><h2>All figures, with source and year</h2><p class="hint">Click a source to open the publisher's page.</p><div class="notes">${FIGURES.map((f) => `<div>${f.label}: <b>${f.value}</b> (${f.year}) — <a href="${f.url}" target="_blank" rel="noopener">${f.source}</a></div>`).join('')}</div></section>
      <div class="notes" style="margin-top:20px"><div>This is an original static site built for the make.fun national statistics bounty. It uses no framework, no network request and no tracking.</div><div>Estimates and projections are labelled as such. Where a source gives a rounded value, this site keeps the source's rounding rather than implying extra precision.</div></div>
    </main><footer>Sources: <a href="${WB}">World Bank</a> · <a href="${UN}">UN Statistics</a></footer>`;
  }
  return `${header}${navigation('overview')}<main>
    <div class="hero"><div><h1>Indonesia, <em>in numbers</em>.</h1><p class="lede">One country, five pages, and only published figures: population, GDP, health, cities and the sources behind every number. Pick a page above to explore.</p></div><div class="stamp"><b>Latest release</b><br>World Bank 2025 · UN 2025<br>Updated 27 Nov 2026</div></div>
    ${kpis(['population', 'gdp', 'life', 'electricity'])}
    <div class="grid2">${barPanel('The economy by sector', 'Share of gross value added, 2023 · UN Statistics', sectorRows('idn'), false)}${facts(['population', 'urban', 'growth', 'underfive'])}</div>
    <div class="notes" style="margin-top:20px"><div>Population: 285,721,236 people in 2025 (World Bank). GDP: $1.45 trillion current prices in 2025 (World Bank).</div><div>Life expectancy: 71.3 years in 2024 (World Bank Data360). Electricity: 99.9% of people in 2024 (World Bank).</div></div>
  </main><footer><a href="${WB}">World Bank Indonesia</a> · <a href="${UN}">UN Statistics Indonesia</a></footer>`;
}
