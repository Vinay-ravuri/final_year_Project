import {
  ML_MODELS_PLACEHOLDER,
  PLANNED_EXPERIMENTS,
  PLANNED_FEATURES_SCHEMA,
} from '@/data/mockAI';
import {
  DASHBOARD_KPIS,
  DRIVER_AVAILABILITY_SUMMARY,
  HOURLY_DEMAND_TODAY,
  RIDE_STATUS_DISTRIBUTION,
  RIDE_VOLUME_TREND,
} from '@/data/mockDashboard';

export function getDashboardAnalytics() {
  return {
    kpis: DASHBOARD_KPIS,
    volumeTrend: RIDE_VOLUME_TREND,
    hourlyDemand: HOURLY_DEMAND_TODAY,
    statusDistribution: RIDE_STATUS_DISTRIBUTION,
    driverAvailability: DRIVER_AVAILABILITY_SUMMARY,
    source: 'mock-demo',
  };
}

export function getModelAnalyticsPlaceholders() {
  return {
    models: ML_MODELS_PLACEHOLDER,
    features: PLANNED_FEATURES_SCHEMA,
    experiments: PLANNED_EXPERIMENTS,
    trainingStatus: 'NOT_CONNECTED',
    note: 'Evaluation metrics (MAE, RMSE, R²) remain intentionally blank until real model training artifacts are connected via FastAPI.',
  };
}
