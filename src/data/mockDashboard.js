// Clearly labelled demo data for URBANFLOW AI — NOT real operational metrics.

export const DASHBOARD_KPIS = [
  {
    id: 'total-rides',
    label: 'Total Rides',
    value: '12,543',
    delta: '+8.4%',
    trend: 'up',
    helper: 'Demo 30-day cumulative',
    sparkline: [42, 48, 45, 56, 52, 64, 71],
  },
  {
    id: 'active-drivers',
    label: 'Active Drivers',
    value: '3,268',
    delta: '+5.1%',
    trend: 'up',
    helper: 'Simulated online fleet',
    sparkline: [58, 60, 59, 62, 64, 63, 68],
  },
  {
    id: 'passengers',
    label: 'Registered Passengers',
    value: '48,902',
    delta: '+7.9%',
    trend: 'up',
    helper: 'Demo user base',
    sparkline: [30, 34, 38, 41, 46, 51, 56],
  },
  {
    id: 'revenue',
    label: 'Total Revenue',
    value: '₹24,76,320',
    delta: '+11.2%',
    trend: 'up',
    helper: 'Sample gross fare volume',
    sparkline: [35, 42, 40, 51, 58, 62, 74],
  },
  {
    id: 'avg-fare',
    label: 'Average Fare',
    value: '₹198.40',
    delta: '+3.5%',
    trend: 'up',
    helper: 'Across all categories',
    sparkline: [182, 188, 186, 192, 194, 196, 198],
  },
  {
    id: 'completed-rides',
    label: 'Completed Rides',
    value: '11,982',
    delta: '+8.1%',
    trend: 'up',
    helper: '95.5% demo completion rate',
    sparkline: [40, 46, 44, 53, 50, 61, 68],
  },
];

export const RIDE_VOLUME_TREND = [
  { day: 'Mon', completed: 3120, requested: 3420, revenue: 618000 },
  { day: 'Tue', completed: 3480, requested: 3790, revenue: 690000 },
  { day: 'Wed', completed: 3890, requested: 4210, revenue: 772000 },
  { day: 'Thu', completed: 4620, requested: 4980, revenue: 916000 },
  { day: 'Fri', completed: 5140, requested: 5560, revenue: 1019000 },
  { day: 'Sat', completed: 6280, requested: 6720, revenue: 1246000 },
  { day: 'Sun', completed: 6940, requested: 7380, revenue: 1378000 },
];

export const HOURLY_DEMAND_TODAY = [
  { hour: '06 AM', demand: 420, supply: 480 },
  { hour: '09 AM', demand: 1080, supply: 890 },
  { hour: '12 PM', demand: 760, supply: 820 },
  { hour: '03 PM', demand: 940, supply: 870 },
  { hour: '06 PM', demand: 1420, supply: 1020 },
  { hour: '09 PM', demand: 1580, supply: 1120 },
];

export const RIDE_STATUS_DISTRIBUTION = [
  { name: 'Completed', value: 11982, color: '#10b981' },
  { name: 'In Progress', value: 284, color: '#3b82f6' },
  { name: 'Cancelled', value: 277, color: '#f43f5e' },
];

export const DRIVER_AVAILABILITY_SUMMARY = [
  { status: 'On Active Trip', count: 1420, color: '#3b82f6' },
  { status: 'Available Online', count: 1188, color: '#14b8a6' },
  { status: 'En Route Pickup', count: 660, color: '#06b6d4' },
  { status: 'Offline', count: 842, color: '#64748b' },
];

export const CITY_ZONES = [
  {
    id: 'Z1',
    name: 'Kukatpally Hub',
    coords: [17.4948, 78.3996],
    demand: 1920,
    supply: 640,
    predictedDemand: 2160,
    delta: '+18%',
    demandLevel: 'Peak',
    radius: 1350,
    multiplier: 1.65,
  },
  {
    id: 'Z2',
    name: 'Hitech City',
    coords: [17.4435, 78.3772],
    demand: 1702,
    supply: 710,
    predictedDemand: 1890,
    delta: '+15%',
    demandLevel: 'High',
    radius: 1200,
    multiplier: 1.49,
  },
  {
    id: 'Z3',
    name: 'Gachibowli',
    coords: [17.4401, 78.3489],
    demand: 1431,
    supply: 720,
    predictedDemand: 1540,
    delta: '+12%',
    demandLevel: 'High',
    radius: 1100,
    multiplier: 1.35,
  },
  {
    id: 'Z4',
    name: 'Madhapur',
    coords: [17.4483, 78.3915],
    demand: 1128,
    supply: 690,
    predictedDemand: 1240,
    delta: '+9%',
    demandLevel: 'Elevated',
    radius: 1000,
    multiplier: 1.22,
  },
  {
    id: 'Z5',
    name: 'Banjara Hills',
    coords: [17.4126, 78.4482],
    demand: 986,
    supply: 860,
    predictedDemand: 1010,
    delta: '+7%',
    demandLevel: 'Balanced',
    radius: 950,
    multiplier: 1.05,
  },
  {
    id: 'Z6',
    name: 'Jubilee Hills',
    coords: [17.4319, 78.4071],
    demand: 814,
    supply: 840,
    predictedDemand: 860,
    delta: '+4%',
    demandLevel: 'Balanced',
    radius: 900,
    multiplier: 1.0,
  },
];

export const MAP_DRIVER_PINS = [
  { id: 'DRV-101', name: 'Arjun N.', coords: [17.452, 78.382], status: 'Available' },
  { id: 'DRV-102', name: 'Suresh K.', coords: [17.438, 78.362], status: 'On Trip' },
  { id: 'DRV-103', name: 'Praveen R.', coords: [17.482, 78.408], status: 'Available' },
  { id: 'DRV-104', name: 'Imran S.', coords: [17.418, 78.436], status: 'En Route' },
  { id: 'DRV-105', name: 'Kiran M.', coords: [17.434, 78.402], status: 'Available' },
];

export const HYDERABAD_CENTER = [17.4435, 78.389];
