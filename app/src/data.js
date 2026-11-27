// One job: figures for Indonesia, each with the year and the source that reported it.
export const WB = 'https://data.worldbank.org/country/indonesia';
export const UN = 'http://data.un.org/en/iso/ID.html';

export const FIGURES = [
  { id: 'population', label: 'Population', value: '285.7 million', year: 2025, source: 'World Bank', url: WB, group: 'people' },
  { id: 'gdp', label: 'GDP, current prices', value: '$1.45 trillion', year: 2025, source: 'World Bank', url: WB, group: 'economy' },
  { id: 'gdppc', label: 'GDP per person', value: '$5,059.63', year: 2025, source: 'World Bank Data360', url: 'https://data360.worldbank.org/en/economy/IDN', group: 'economy' },
  { id: 'growth', label: 'GDP growth', value: '5.11%', year: 2025, source: 'World Bank Data360', url: 'https://data360.worldbank.org/en/economy/IDN', group: 'economy' },
  { id: 'life', label: 'Life expectancy at birth', value: '71.3 years', year: 2024, source: 'World Bank Data360', url: 'https://data360.worldbank.org/en/economy/IDN', group: 'people' },
  { id: 'urban', label: 'Urban share of population', value: '59.39%', year: 2025, source: 'World Bank Data360', url: 'https://data360.worldbank.org/en/economy/IDN', group: 'people' },
  { id: 'electricity', label: 'Access to electricity', value: '99.9%', year: 2024, source: 'World Bank', url: WB, group: 'place' },
  { id: 'area', label: 'Land area', value: '1,910,931 km²', year: 2025, source: 'UN Statistics', url: UN, group: 'place' },
  { id: 'density', label: 'People per km²', value: '149.5', year: 2025, source: 'UN Statistics', url: UN, group: 'place' },
  { id: 'unemployment', label: 'Unemployment', value: '3.3%', year: 2025, source: 'UN Statistics (estimate)', url: UN, group: 'economy' },
  { id: 'fertility', label: 'Births per woman', value: '2.1', year: 2025, source: 'UN Statistics (projection)', url: UN, group: 'people' },
  { id: 'underfive', label: 'Under-five mortality / 1,000', value: '19.4', year: 2025, source: 'UN Statistics (projection)', url: UN, group: 'people' },
  { id: 'exports', label: 'Exports', value: '$262.97 billion', year: 2024, source: 'UN Statistics', url: UN, group: 'economy' },
  { id: 'imports', label: 'Imports', value: '$229.12 billion', year: 2024, source: 'UN Statistics', url: UN, group: 'economy' },
  { id: 'women', label: 'Women in parliament', value: '21.9%', year: 2025, source: 'UN Statistics', url: UN, group: 'people' },
  { id: 'capital', label: 'Capital city', value: 'Jakarta · 10.64 million', year: 2025, source: 'UN Statistics', url: UN, group: 'place' },
];

export const SECTORS = [
  { label: 'Services', idn: 44.8, world: 44.8, year: 2023, source: 'UN Statistics', url: UN },
  { label: 'Industry', idn: 42.1, world: 42.1, year: 2023, source: 'UN Statistics', url: UN },
  { label: 'Agriculture', idn: 13.1, world: 13.1, year: 2023, source: 'UN Statistics', url: UN },
];

export const EMPLOYMENT = [
  { label: 'Services', value: 49.1 },
  { label: 'Agriculture', value: 28.8 },
  { label: 'Industry', value: 22.1 },
];

export const WORLD = [
  { id: 'life', label: 'Life expectancy', value: '73 years', year: 2024 },
  { id: 'urban', label: 'Urban share', value: '57%', year: 2025 },
  { id: 'population', label: 'Population', value: '8.22 billion', year: 2025 },
];
