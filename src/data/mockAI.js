// Demo series for Demand Prediction & Pricing visualizations.
// ML model evaluation metrics are STRICTLY left null / pending until real training runs.

export const DEMAND_FORECAST_SERIES = [
  { time: '06 AM', historical: 420, predicted: 445 },
  { time: '09 AM', historical: 1080, predicted: 1150 },
  { time: '12 PM', historical: 760, predicted: 740 },
  { time: '03 PM', historical: 910, predicted: 960 },
  { time: '06 PM', historical: 1420, predicted: 1510 },
  { time: '09 PM', historical: 1580, predicted: 1490 },
  { time: '11 PM', historical: 780, predicted: 740 },
];

export const PRICING_TREND_SERIES = [
  { hour: '08 AM', demand: 920, supply: 740, multiplier: 1.09 },
  { hour: '10 AM', demand: 1080, supply: 780, multiplier: 1.13 },
  { hour: '12 PM', demand: 760, supply: 820, multiplier: 1.0 },
  { hour: '02 PM', demand: 840, supply: 800, multiplier: 1.02 },
  { hour: '04 PM', demand: 1180, supply: 750, multiplier: 1.2 },
  { hour: '06 PM', demand: 1620, supply: 710, multiplier: 1.45 },
  { hour: '08 PM', demand: 1850, supply: 620, multiplier: 1.69 },
  { hour: '10 PM', demand: 1240, supply: 720, multiplier: 1.25 },
];

export const DEMAND_HEATMAP_MATRIX = [
  { zone: 'Kukatpally', h6: 35, h9: 86, h12: 52, h15: 64, h18: 94, h21: 98 },
  { zone: 'Hitech City', h6: 28, h9: 92, h12: 58, h15: 72, h18: 96, h21: 79 },
  { zone: 'Gachibowli', h6: 24, h9: 78, h12: 49, h15: 66, h18: 88, h21: 74 },
  { zone: 'Madhapur', h6: 22, h9: 70, h12: 46, h15: 55, h18: 77, h21: 68 },
  { zone: 'Banjara Hills', h6: 18, h9: 54, h12: 44, h15: 48, h18: 66, h21: 72 },
  { zone: 'Jubilee Hills', h6: 15, h9: 48, h12: 40, h15: 42, h18: 59, h21: 63 },
];

export const ML_MODELS_PLACEHOLDER = [
  {
    id: 'linear-regression',
    name: 'Linear Regression',
    type: 'Baseline Regressor',
    status: 'Awaiting Training',
    mae: null,
    rmse: null,
    r2: null,
    notes: 'Baseline interpretable model for hourly zone demand forecasting.',
  },
  {
    id: 'random-forest',
    name: 'Random Forest Regressor',
    type: 'Bagging Ensemble',
    status: 'Awaiting Training',
    mae: null,
    rmse: null,
    r2: null,
    notes: 'Captures nonlinear interactions across time, zone, and weather features.',
  },
  {
    id: 'xgboost',
    name: 'XGBoost Regressor',
    type: 'Gradient Boosting',
    status: 'Awaiting Training',
    mae: null,
    rmse: null,
    r2: null,
    notes: 'Candidate primary forecasting model pending final cross-validation.',
  },
];

export const PLANNED_FEATURES_SCHEMA = [
  { name: 'Historical Lag Demand (t-1h, t-24h)', category: 'Temporal', description: 'Past hourly zone request counts' },
  { name: 'Hour of Day & Cyclical Encoding', category: 'Temporal', description: 'Sin/cos time features for rush peaks' },
  { name: 'Day of Week & Weekend Flag', category: 'Calendar', description: 'Weekday commute vs. weekend leisure' },
  { name: 'Zone Type / Land Use Class', category: 'Spatial', description: 'IT corridor, transit hub, residential' },
  { name: 'Weather & Rain Indicator', category: 'External', description: 'Planned exogenous weather feed' },
  { name: 'Active Special Events Flag', category: 'External', description: 'Concerts, matches, and festivals' },
];

export const PLANNED_EXPERIMENTS = [
  {
    id: 'exp-1',
    title: 'Forecasting Model Comparison',
    objective: 'Compare Linear Regression, Random Forest, and XGBoost on identical train/test splits using MAE, RMSE, and R².',
    status: 'Pending Dataset Run',
  },
  {
    id: 'exp-2',
    title: 'Demand-Aware vs. Fixed Pricing',
    objective: 'Evaluate revenue stability and supply-demand balance under capped rule-based surge pricing vs. flat fares.',
    status: 'Designed',
  },
  {
    id: 'exp-3',
    title: 'Nearest-Driver vs. Weighted Matching',
    objective: 'Quantify mean ETA, pickup distance, and driver rating quality across dispatch ranking strategies.',
    status: 'Simulation Ready',
  },
  {
    id: 'exp-4',
    title: 'Prediction Error Impact on Pricing',
    objective: 'Measure sensitivity of rule-based multipliers when predicted demand drifts from actual demand by ±10–25%.',
    status: 'Planned',
  },
];

export const MATCHING_WEIGHTS = [
  { name: 'Distance (Closer)', weight: 40, color: '#3b82f6' },
  { name: 'ETA (Faster)', weight: 30, color: '#06b6d4' },
  { name: 'Driver Rating', weight: 20, color: '#14b8a6' },
  { name: 'Acceptance Rate', weight: 10, color: '#8b5cf6' },
];
