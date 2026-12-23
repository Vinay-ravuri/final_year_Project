import {
  foundationHourlyDemand,
  foundationSampleKPIs,
  foundationZones,
} from '@/data/mockFoundation';

function simulateLatency(data, ms = 220) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data, source: 'mock', timestamp: new Date().toISOString() }), ms);
  });
}

export const mockService = {
  getFoundationSummary: () =>
    simulateLatency({
      kpis: foundationSampleKPIs,
      hourlyDemand: foundationHourlyDemand,
      zones: foundationZones,
    }),
};
