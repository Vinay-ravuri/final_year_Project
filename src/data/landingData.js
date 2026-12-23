import {
  Activity,
  Cpu,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';

export const LANDING_NAV_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Intelligence', href: '#intelligence' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Preview', href: '#live-preview' },
  { label: 'Tech Stack', href: '#tech-stack' },
];

export const HERO_FLOATING_STATS = [
  { label: 'Demand Zones Modeled', value: '8 Zones', helper: 'Demo city grid' },
  { label: 'Dispatch Latency Target', value: '< 4 min', helper: 'Weighted scoring' },
  { label: 'Forecast Models Planned', value: '3 Models', helper: 'LR · RF · XGBoost' },
  { label: 'Interface Themes', value: 'Light / Dark', helper: 'Live token sync' },
];

export const PLATFORM_FEATURES = [
  {
    id: 'demand',
    icon: TrendingUp,
    title: 'Demand Forecasting',
    description:
      'Anticipate zone-level ride spikes before congestion builds using hourly historical and predicted demand curves.',
  },
  {
    id: 'pricing',
    icon: Zap,
    title: 'Dynamic Pricing Engine',
    description:
      'Transparent, deterministic surge multipliers bounded by safety caps based on real demand-to-supply ratios.',
  },
  {
    id: 'matching',
    icon: MapPin,
    title: 'Weighted Driver Matching',
    description:
      'Compare nearest-driver dispatch against multi-factor scoring using ETA, distance, and driver rating.',
  },
  {
    id: 'analytics',
    icon: Activity,
    title: 'Live Fleet Analytics',
    description:
      'Unified executive visibility into ride volume, fleet utilization, zone pressure, and revenue trends.',
  },
  {
    id: 'ml',
    icon: Cpu,
    title: 'Model Evaluation Ready',
    description:
      'Structured dashboards prepared for Linear Regression, Random Forest, and XGBoost MAE, RMSE, and R² metrics.',
  },
  {
    id: 'architecture',
    icon: ShieldCheck,
    title: 'FastAPI-Ready Architecture',
    description:
      'Clean separation between React UI, mock simulation data, and modular REST endpoints for smooth backend integration.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Ingest Zone & Ride Context',
    description:
      'Pickup corridors, hourly demand baselines, active drivers, and historical city mobility signals flow into a unified zone grid.',
  },
  {
    step: '02',
    title: 'Predict, Price & Match',
    description:
      'Demand forecasts feed deterministic dynamic pricing bounds while weighted scoring ranks the most suitable available drivers.',
  },
  {
    step: '03',
    title: 'Dispatch & Monitor',
    description:
      'Passengers get transparent fare quotes, drivers manage live trips on OpenStreetMap, and admins monitor platform balance.',
  },
];

export const TECH_STACK_ITEMS = [
  { name: 'React 19', role: 'Frontend UI' },
  { name: 'Vite 6', role: 'Build Engine' },
  { name: 'Tailwind v4', role: 'Design Tokens' },
  { name: 'Framer Motion', role: 'Choreography' },
  { name: 'Recharts', role: 'Analytics Viz' },
  { name: 'OpenStreetMap', role: 'Geospatial Maps' },
  { name: 'FastAPI', role: 'Planned Backend' },
  { name: 'XGBoost', role: 'Planned ML' },
];
