export const DEFAULT_SERIE_ID = 'main';

export const NOVEL_SERIES = [
  { id: 'main', name: 'Main' },
  { id: 'progressive', name: 'Progressive' },
  { id: 'side', name: 'Side Stories' },
  { id: 'ggo', name: 'Gun Gale Online' },
  { id: 'clover', name: "Clover's Regret" },
  { id: 'anthology', name: 'Anthology' },
  { id: 'gourmet', name: 'Gourmet Seekers' },
  { id: 'mystery', name: 'Mystery Labyrinth' },
  { id: 'gambler', name: 'Gamblers Honor' },
];

export const SERIE_IDS = NOVEL_SERIES.map((serie) => serie.id);

export function getSerieLabel(serieId) {
  const found = NOVEL_SERIES.find((serie) => serie.id === serieId);
  return found ? found.name : serieId || '';
}
