import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Car,
  CheckCircle2,
  DollarSign,
  MapPin,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import heroNight from '@/assets/urban-mobility-hero.jpg';
import heroLight from '@/assets/urban-mobility-light.jpg';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/common';
import { UrbanMapPreview } from '@/components/maps';
import { useTheme } from '@/hooks/useTheme';
import { useAppContext } from '@/context/AppContext';
import { getDashboardAnalytics } from '@/services/analyticsService';
import { CITY_ZONES, HYDERABAD_CENTER, MAP_DRIVER_PINS } from '@/data/mockDashboard';
import { formatCurrency } from '@/utils/formatters';

const KPI_ICONS = [Activity, Car, Users, Wallet, DollarSign, CheckCircle2];
const STATUS_TONE = {
  Completed: 'success',
  'In Progress': 'primary',
  Cancelled: 'danger',
};

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl border px-3 py-2 shadow-lg text-xs"
      style={{
        backgroundColor: 'var(--chart-tooltip-bg)',
        borderColor: 'var(--chart-tooltip-border)',
        color: 'var(--text-primary)',
      }}
    >
      <p className="mb-1 font-display font-bold">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
            {entry.name}
          </span>
          <span className="font-semibold tabular-nums">
            {entry.dataKey === 'revenue' ? formatCurrency(entry.value) : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function MainDashboardPage() {
  const { isDark } = useTheme();
  const { user, rides } = useAppContext();
  const [zoneFilter, setZoneFilter] = useState('All');

  const analytics = useMemo(() => getDashboardAnalytics(), []);

  const filteredZones = useMemo(() => {
    if (zoneFilter === 'All') return CITY_ZONES;
    return CITY_ZONES.filter((z) => z.demandLevel === zoneFilter);
  }, [zoneFilter]);

  const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-md)] min-h-[210px] flex items-center">
        <img
          src={isDark ? heroNight : heroLight}
          alt="Modern smart city urban mobility corridor"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'var(--hero-overlay)' }}
        />

        <div className="relative z-10 flex w-full flex-col justify-between gap-5 px-6 py-7 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              <Badge tone="cyan" dot>
                Operations Overview
              </Badge>
              <Badge tone="warning" size="xs">
                Demo Data Only
              </Badge>
            </div>
            <h1
              className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {greeting}, {user.name.split(' ')[0]}
            </h1>
            <p
              className="mt-1.5 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Here&apos;s your URBANFLOW AI mobility overview — ride demand curves, fleet
              availability, revenue trends, and zone pressure in one command view.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link to="/passenger/book">
              <Button leftIcon={<MapPin className="h-4 w-4" />}>Book a Ride</Button>
            </Link>
            <Link to="/analytics/demand">
              <Button
                variant="outline"
                leftIcon={<Sparkles className="h-4 w-4" />}
                className="bg-[var(--bg-surface)]/80 backdrop-blur-sm"
              >
                AI Intelligence
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Asymmetric Executive KPI Architecture */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Anchored Revenue Spotlight Card */}
        {(() => {
          const rev = analytics.kpis.find((k) => k.id === 'revenue') || analytics.kpis[3];
          const revSpark = rev.sparkline.map((v, i) => ({ i, v }));
          return (
            <Card
              variant="ai"
              className="panel-accent-top lg:col-span-5 xl:col-span-4 p-6 flex flex-col justify-between overflow-hidden relative"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-[60px] opacity-25"
                style={{ background: 'radial-gradient(circle, var(--accent-secondary), transparent 70%)' }}
              />
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    Gross Revenue · Demo
                  </span>
                  <p
                    className="mt-2 font-display text-3xl font-extrabold tracking-tight tabular-nums sm:text-[34px]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {rev.value}
                  </p>
                </div>
                <Badge tone="success" size="xs">
                  <ArrowUpRight className="h-3 w-3" /> {rev.delta}
                </Badge>
              </div>

              <div className="relative z-10 mt-4 h-16 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revSpark} margin={{ top: 2, right: 2, left: 2, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revHeroSpark" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="v" stroke="#22d3ee" strokeWidth={2.2} fill="url(#revHeroSpark)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="relative z-10 mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                <span style={{ color: 'var(--text-muted)' }}>Avg. Fare Category Mix</span>
                <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  ₹198.40 · 95.5% completed
                </strong>
              </div>
            </Card>
          );
        })()}

        {/* Secondary KPIs Grid */}
        <div className="lg:col-span-7 xl:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {analytics.kpis
            .filter((k) => k.id !== 'revenue')
            .map((kpi, idx) => {
              const Icon = KPI_ICONS[idx % KPI_ICONS.length];
              const sparkData = kpi.sparkline.map((v, i) => ({ i, v }));
              return (
                <Card key={kpi.id} interactive className="p-4 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="text-[11px] font-semibold leading-tight"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {kpi.label}
                    </span>
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: 'var(--accent-primary-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <p
                      className="font-display text-2xl font-extrabold tracking-tight tabular-nums"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {kpi.value}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-0.5 text-[11px] font-bold"
                        style={{ color: 'var(--status-success)' }}
                      >
                        <ArrowUpRight className="h-3 w-3" />
                        {kpi.delta}
                      </span>
                      <div className="h-7 w-16">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={sparkData}>
                            <Line
                              type="monotone"
                              dataKey="v"
                              stroke={idx % 2 === 0 ? 'var(--chart-series-1)' : 'var(--chart-series-2)'}
                              strokeWidth={2}
                              dot={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
        </div>
      </section>

      {/* Main Charts Row */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Ride Volume Trend</CardTitle>
              <CardDescription>Completed vs. requested rides (demo weekly curve)</CardDescription>
            </div>
            <Badge tone="cyan" size="xs">Demo</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.volumeTrend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashVolCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.32} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="dashVolRequested" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="requested" name="Requested" stroke="#06b6d4" strokeWidth={2} fill="url(#dashVolRequested)" />
                  <Area type="monotone" dataKey="completed" name="Completed" stroke="#3b82f6" strokeWidth={2.5} fill="url(#dashVolCompleted)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="xl:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>Hourly Demand vs. Supply</CardTitle>
              <CardDescription>Today&apos;s simulated demand pressure by hour</CardDescription>
            </div>
            <Badge tone="primary" size="xs">Today</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.hourlyDemand} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="demand" name="Demand" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="supply" name="Supply" fill="#3b82f6" radius={[6, 6, 0, 0]} opacity={0.75} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Geographic Map + Zone Demand + Recent Rides */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-5 flex flex-col">
          <CardHeader className="flex-col gap-3 sm:flex-row sm:items-center">
            <div>
              <CardTitle>Urban Activity Map</CardTitle>
              <CardDescription>Zone intensity overlays &amp; sample driver pins</CardDescription>
            </div>
            <div className="flex flex-wrap gap-1">
              {['All', 'Peak', 'High', 'Balanced'].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setZoneFilter(level)}
                  className={`rounded-md px-2 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
                    zoneFilter === level
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="flex-1 space-y-3">
            <UrbanMapPreview
              center={HYDERABAD_CENTER}
              zoom={11}
              zones={filteredZones}
              driverPins={MAP_DRIVER_PINS}
              height="260px"
            />
            <div className="flex flex-wrap items-center gap-3 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {[
                { label: 'Peak', color: '#f43f5e' },
                { label: 'High', color: '#f97316' },
                { label: 'Elevated', color: '#06b6d4' },
                { label: 'Balanced', color: '#14b8a6' },
              ].map((item) => (
                <span key={item.label} className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="xl:col-span-3">
          <CardHeader>
            <div>
              <CardTitle>Zone Demand</CardTitle>
              <CardDescription>Hourly sample rankings</CardDescription>
            </div>
            <Link
              to="/analytics/demand"
              className="text-[11px] font-semibold hover:underline"
              style={{ color: 'var(--accent-secondary)' }}
            >
              Details
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[var(--border-subtle)] p-0">
            {CITY_ZONES.slice(0, 5).map((zone) => (
              <div
                key={zone.id}
                className="flex items-center justify-between gap-2 px-5 py-3 hover:bg-[var(--bg-surface-subtle)]/50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                    {zone.name}
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {zone.multiplier.toFixed(2)}x rule multiplier
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {zone.demand.toLocaleString('en-IN')}
                  </p>
                  <span className="text-[10px] font-semibold" style={{ color: 'var(--status-success)' }}>
                    {zone.delta}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="xl:col-span-4">
          <CardHeader>
            <div>
              <CardTitle>Recent Rides</CardTitle>
              <CardDescription>Live updates from demo bookings</CardDescription>
            </div>
            <Link
              to="/admin/rides"
              className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline"
              style={{ color: 'var(--accent-secondary)' }}
            >
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[var(--border-subtle)] p-0">
            {rides.slice(0, 5).map((ride) => (
              <div
                key={ride.id}
                className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[var(--bg-surface-subtle)]/50 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                      {ride.id}
                    </span>
                    <Badge tone={STATUS_TONE[ride.status] || 'neutral'} size="xs">
                      {ride.status}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {ride.pickup} &rarr; {ride.destination}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {formatCurrency(ride.fare)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Bottom Summary Row: Status Donut + Driver Availability + Revenue */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <CardHeader>
            <div>
              <CardTitle>Ride Status Distribution</CardTitle>
              <CardDescription>Demo cumulative breakdown</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <div className="h-40 w-40 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.statusDistribution}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={44}
                    outerRadius={66}
                    paddingAngle={3}
                  >
                    {analytics.statusDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2.5 flex-1">
              {analytics.statusDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </span>
                  <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {item.value.toLocaleString('en-IN')}
                  </strong>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <div>
              <CardTitle>Driver Availability</CardTitle>
              <CardDescription>Simulated current fleet split</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {analytics.driverAvailability.map((row) => {
              const total = analytics.driverAvailability.reduce((s, r) => s + r.count, 0);
              const pct = Math.round((row.count / total) * 100);
              return (
                <div key={row.status} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: 'var(--text-secondary)' }}>{row.status}</span>
                    <span className="font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                      {row.count.toLocaleString('en-IN')} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-subtle)]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: row.color }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <div>
              <CardTitle>Weekly Revenue Trend</CardTitle>
              <CardDescription>Simulated fare gross volume</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.volumeTrend} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <XAxis dataKey="day" tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="revenue" name="Revenue" fill="#14b8a6" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </section>
    </motion.div>
  );
}
