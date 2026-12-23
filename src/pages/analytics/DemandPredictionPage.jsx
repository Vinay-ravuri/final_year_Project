import { useMemo, useState } from 'react';
import { Flame, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PageHeader,
  StatCard,
} from '@/components/common';
import { UrbanMapPreview } from '@/components/maps';
import { useTheme } from '@/hooks/useTheme';
import { CITY_ZONES, HYDERABAD_CENTER } from '@/data/mockDashboard';
import { getDemandOverview } from '@/services/demandService';

function getHeatColor(val) {
  if (val >= 90) return 'rgba(244, 63, 94, 0.85)';
  if (val >= 75) return 'rgba(249, 115, 22, 0.8)';
  if (val >= 55) return 'rgba(6, 182, 212, 0.72)';
  if (val >= 35) return 'rgba(59, 130, 246, 0.55)';
  return 'rgba(20, 184, 166, 0.35)';
}

export function DemandPredictionPage() {
  const { isDark } = useTheme();
  const [zoneId, setZoneId] = useState('all');
  const [horizon, setHorizon] = useState('6h');

  const data = useMemo(
    () => getDemandOverview({ zoneId, horizon }),
    [zoneId, horizon]
  );

  const totalPredicted = data.zones.reduce((sum, z) => sum + z.predictedDemand, 0);
  const peakCount = data.zones.filter((z) => z.demandLevel === 'Peak' || z.demandLevel === 'High').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ride Demand Prediction"
        subtitle="Zone-wise hourly forecasts, intensity heatmap, and peak corridor monitoring."
        breadcrumbs={[{ label: 'AI Intelligence', to: '/analytics/demand' }, { label: 'Demand Prediction' }]}
        badge={<Badge tone="cyan" dot>Demo Forecast Data</Badge>}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={zoneId}
              onChange={(e) => setZoneId(e.target.value)}
              aria-label="Filter by zone"
              className="h-9 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-xs font-semibold focus:border-[var(--accent-secondary)] focus:outline-none"
              style={{ color: 'var(--text-primary)' }}
            >
              <option value="all">All Zones</option>
              {CITY_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.id} — {z.name}
                </option>
              ))}
            </select>
            <select
              value={horizon}
              onChange={(e) => setHorizon(e.target.value)}
              aria-label="Forecast horizon"
              className="h-9 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-xs font-semibold focus:border-[var(--accent-secondary)] focus:outline-none"
              style={{ color: 'var(--text-primary)' }}
            >
              <option value="3h">Next 3 Hours</option>
              <option value="6h">Next 6 Hours</option>
              <option value="12h">Next 12 Hours</option>
            </select>
          </div>
        }
      />

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Predicted Total Demand (Demo)"
          value={totalPredicted.toLocaleString('en-IN')}
          delta="+11.4%"
          trend="up"
          helper={`Horizon: Next ${horizon}`}
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <StatCard
          label="Peak Zone"
          value={data.peakZone.name}
          helper={`${data.peakZone.predictedDemand.toLocaleString('en-IN')} sample rides`}
          icon={<Flame className="h-4 w-4" />}
        />
        <StatCard
          label="High/Peak Pressure Zones"
          value={`${peakCount} / ${data.zones.length}`}
          helper="Threshold ≥ elevated demand"
        />
        <StatCard
          label="Forecast Model State"
          value="Demo Mode"
          helper="Pending FastAPI ML inference"
        />
      </div>

      {/* Geospatial Map + Historical vs Predicted Chart */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-5 panel-accent-top" variant="ai">
          <CardHeader>
            <div>
              <CardTitle>Zone Intensity Map</CardTitle>
              <CardDescription>Click any zone circle for sample ratio &amp; multiplier</CardDescription>
            </div>
            <Badge tone="cyan" size="xs">OSM</Badge>
          </CardHeader>
          <CardContent>
            <UrbanMapPreview
              center={HYDERABAD_CENTER}
              zoom={11}
              zones={data.zones}
              height="300px"
            />
          </CardContent>
        </Card>

        <Card className="xl:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Historical vs. Predicted Demand (Sample)</CardTitle>
              <CardDescription>Placeholder comparison curve awaiting trained model output</CardDescription>
            </div>
            <Badge tone="warning" size="xs">Simulated Series</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.series} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="histGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                  <XAxis dataKey="time" tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--chart-tooltip-bg)',
                      borderColor: 'var(--chart-tooltip-border)',
                      color: 'var(--text-primary)',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                    labelStyle={{ color: 'var(--text-primary)', fontWeight: 700 }}
                    itemStyle={{ color: 'var(--text-secondary)' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="historical" name="Historical (Demo)" stroke="#3b82f6" strokeWidth={2} fill="url(#histGrad)" />
                  <Area type="monotone" dataKey="predicted" name="Predicted Placeholder" stroke="#22d3ee" strokeWidth={2.5} strokeDasharray="5 4" fill="url(#predGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone × Hour Heatmap Matrix */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Demand Intensity Heatmap (Demo Index 0–100)</CardTitle>
            <CardDescription>Visualizes rush-hour pressure concentration by corridor</CardDescription>
          </div>
          <div className="flex items-center gap-2 text-[10px]" style={{ color: 'var(--text-muted)' }}>
            <span>Low</span>
            <span className="h-2.5 w-16 rounded-full" style={{ background: 'linear-gradient(90deg, rgba(20,184,166,0.5), rgba(6,182,212,0.8), rgba(249,115,22,0.85), rgba(244,63,94,0.9))' }} />
            <span>Peak</span>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-separate border-spacing-1.5 text-xs">
            <thead>
              <tr style={{ color: 'var(--text-muted)' }}>
                <th className="text-left px-2 py-1 font-semibold">Zone</th>
                {['06 AM', '09 AM', '12 PM', '03 PM', '06 PM', '09 PM'].map((h) => (
                  <th key={h} className="text-center py-1 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.heatmap.map((row) => (
                <tr key={row.zone}>
                  <td className="px-2 py-2 font-bold whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                    {row.zone}
                  </td>
                  {['h6', 'h9', 'h12', 'h15', 'h18', 'h21'].map((col) => (
                    <td
                      key={col}
                      className="rounded-lg py-2.5 text-center font-bold tabular-nums transition-transform hover:scale-[1.03]"
                      style={{
                        backgroundColor: getHeatColor(row[col]),
                        color: row[col] < 55 && !isDark ? '#0f172a' : '#ffffff',
                      }}
                    >
                      {row[col]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Peak Zone Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.zones.slice(0, 3).map((zone) => (
          <Card key={zone.id} interactive className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                Zone {zone.id}
              </span>
              <Badge
                tone={zone.demandLevel === 'Peak' ? 'danger' : zone.demandLevel === 'High' ? 'warning' : 'cyan'}
                size="xs"
                dot
              >
                {zone.demandLevel}
              </Badge>
            </div>
            <h3 className="mt-2 font-display text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>
              {zone.name}
            </h3>
            <div className="mt-3 flex items-baseline justify-between">
              <div>
                <p className="font-display text-2xl font-extrabold tabular-nums" style={{ color: 'var(--accent-secondary)' }}>
                  {zone.predictedDemand.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Predicted rides (demo)</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {zone.multiplier.toFixed(2)}x
                </p>
                <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Rule multiplier</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
