/**
 * Centralized FastAPI endpoint map (unused while VITE_USE_MOCK_DATA=true).
 */
export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    me: '/auth/me',
  },
  rides: {
    estimate: '/rides/estimate',
    book: '/rides/book',
    history: '/rides/history',
    detail: (rideId) => `/rides/${rideId}`,
  },
  driver: {
    status: '/driver/status',
    requests: '/driver/requests',
    accept: (rideId) => `/driver/requests/${rideId}/accept`,
    location: '/driver/location',
  },
  ai: {
    demandForecast: '/ai/demand/forecast',
    demandHeatmap: '/ai/demand/heatmap',
    pricingQuote: '/ai/pricing/calculate',
    driverMatch: '/ai/matching/rank',
    modelMetrics: '/ai/models/metrics',
  },
  admin: {
    overview: '/admin/overview',
    zones: '/admin/zones',
  },
};
