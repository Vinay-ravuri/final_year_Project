import { CITY_ZONES } from '@/data/mockDashboard';
import { DEMAND_FORECAST_SERIES, DEMAND_HEATMAP_MATRIX } from '@/data/mockAI';

export function getDemandOverview({ zoneId = 'all', horizon = '6h' } = {}) {
  const zones =
    zoneId === 'all' ? CITY_ZONES : CITY_ZONES.filter((zone) => zone.id === zoneId);

  const horizonFactor = horizon === '3h' ? 0.94 : horizon === '12h' ? 1.08 : 1;

  const series = DEMAND_FORECAST_SERIES.map((point) => ({
    ...point,
    predicted: Math.round(point.predicted * horizonFactor),
  }));

  return {
    zones,
    series,
    heatmap: DEMAND_HEATMAP_MATRIX,
    peakZone: [...CITY_ZONES].sort((a, b) => b.predictedDemand - a.predictedDemand)[0],
    source: 'mock-demo',
  };
}
