export const demoUser = {
  id: 'usr-demo-01',
  name: 'Vinay Kulkarni',
  email: 'vinay@urbanflow.demo',
  role: 'Platform Architect',
  city: 'Bengaluru Metro',
  avatarUrl: null,
};

export const demoNotifications = [
  {
    id: 'ntf-1',
    title: 'Theme System Initialized',
    description: 'Both Light and Dark design tokens are synced with localStorage persistence.',
    time: 'Just now',
    category: 'system',
    read: false,
  },
  {
    id: 'ntf-2',
    title: 'High Demand Zone (Demo)',
    description: 'Central Tech Corridor shows elevated sample demand ratio (1.42x).',
    time: '8 min ago',
    category: 'ai',
    read: false,
  },
  {
    id: 'ntf-3',
    title: 'FastAPI Adapter Ready',
    description: 'Service layer is decoupled for upcoming backend integration.',
    time: '24 min ago',
    category: 'info',
    read: true,
  },
];

export const foundationSampleKPIs = [
  {
    id: 'kpi-rides',
    label: 'Daily Rides (Demo)',
    value: '14,820',
    delta: '+12.4%',
    trend: 'up',
    helper: 'Simulated baseline vs. prior day',
  },
  {
    id: 'kpi-drivers',
    label: 'Active Fleet (Demo)',
    value: '1,248',
    delta: '+6.1%',
    trend: 'up',
    helper: 'Online drivers across 8 zones',
  },
  {
    id: 'kpi-surge',
    label: 'Avg. Price Index',
    value: '1.18x',
    delta: '-0.04x',
    trend: 'down',
    helper: 'Rule-based sample multiplier',
  },
  {
    id: 'kpi-eta',
    label: 'Mean Dispatch ETA',
    value: '3.6 min',
    delta: '-9.2%',
    trend: 'up',
    helper: 'Simulated weighted match',
  },
];

export const foundationHourlyDemand = [
  { hour: '06:00', rides: 420, baseline: 380 },
  { hour: '08:00', rides: 980, baseline: 890 },
  { hour: '10:00', rides: 860, baseline: 820 },
  { hour: '12:00', rides: 740, baseline: 760 },
  { hour: '14:00', rides: 690, baseline: 710 },
  { hour: '16:00', rides: 890, baseline: 840 },
  { hour: '18:00', rides: 1240, baseline: 1120 },
  { hour: '20:00', rides: 1090, baseline: 1010 },
  { hour: '22:00', rides: 680, baseline: 650 },
];

export const foundationMapCenter = [12.9716, 77.5946];

export const foundationZones = [
  {
    id: 'zone-cbd',
    name: 'Central Business District',
    coords: [12.9716, 77.5946],
    demandLevel: 'High',
    demoRides: 342,
    radius: 750,
    multiplier: '1.35x',
  },
  {
    id: 'zone-ind',
    name: 'Indiranagar Corridor',
    coords: [12.9784, 77.6408],
    demandLevel: 'Elevated',
    demoRides: 268,
    radius: 650,
    multiplier: '1.22x',
  },
  {
    id: 'zone-krm',
    name: 'Koramangala Tech Hub',
    coords: [12.9352, 77.6245],
    demandLevel: 'Peak',
    demoRides: 410,
    radius: 820,
    multiplier: '1.48x',
  },
  {
    id: 'zone-jyn',
    name: 'Jayanagar South',
    coords: [12.925, 77.5938],
    demandLevel: 'Balanced',
    demoRides: 164,
    radius: 600,
    multiplier: '1.00x',
  },
];

export const foundationRoadmap = [
  {
    phase: 'Phase 1',
    title: 'Foundation & Design System',
    status: 'completed',
    description: 'Vite, Tailwind v4, theme engine, app shell, UI primitives, and API/mock architecture.',
  },
  {
    phase: 'Phase 2',
    title: 'Landing & Authentication',
    status: 'next',
    description: 'Public URBANFLOW AI landing showcase, cinematic hero, login & registration flows.',
  },
  {
    phase: 'Phase 3',
    title: 'Main AI Dashboard',
    status: 'planned',
    description: 'KPI cards, demand/revenue charts, recent activity feed, and zone preview widgets.',
  },
  {
    phase: 'Phase 4–5',
    title: 'Passenger & Driver Modules',
    status: 'planned',
    description: 'Interactive ride booking, vehicle selection, driver console, and simulated GPS tracking.',
  },
  {
    phase: 'Phase 6–7',
    title: 'AI Center, Admin & Polish',
    status: 'planned',
    description: 'Demand prediction, pricing calculator, driver matching, ML placeholders, and QA.',
  },
];
