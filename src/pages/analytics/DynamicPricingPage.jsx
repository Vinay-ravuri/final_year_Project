import { useMemo, useState } from 'react';
import { Calculator, Info, ShieldAlert, Zap } from 'lucide-react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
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
  Input,
  PageHeader,
} from '@/components/common';
import { PRICING_TREND_SERIES } from '@/data/mockAI';
import { calculateDynamicFare, MAX_SURGE_MULTIPLIER } from '@/services/pricingService';
import { formatCurrency } from '@/utils/formatters';

export function DynamicPricingPage() {
  const [inputs, setInputs] = useState({
    baseFare: 50,
    distanceKm: 12.4,
    durationMin: 28,
    predictedDemand: 1850,
    availableDrivers: 620,
  });

  const result = useMemo(
    () =>
      calculateDynamicFare({
        baseFare: inputs.baseFare,
        distanceKm: inputs.distanceKm,
        durationMin: inputs.durationMin,
        predictedDemand: inputs.predictedDemand,
        availableDrivers: inputs.availableDrivers,
      }),
    [inputs]
  );

  const handleChange = (key) => (e) => {
    setInputs((prev) => ({ ...prev, [key]: Number(e.target.value) || 0 }));
  };

  const capPct = Math.min(Math.round((result.surgeMultiplier / MAX_SURGE_MULTIPLIER) * 100), 100);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dynamic Pricing Engine"
        subtitle="Deterministic, supply-sensitive fare calculation bounded by a hard surge cap."
        breadcrumbs={[{ label: 'AI Intelligence', to: '/analytics/demand' }, { label: 'Dynamic Pricing' }]}
        badge={<Badge tone="teal" dot>Rule-Based Formula — Not ML</Badge>}
      />

      {/* Honesty distinction note */}
      <div className="flex items-start gap-3 rounded-xl border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)]/60 p-4 text-xs">
        <Info className="h-4 w-4 mt-0.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
        <p style={{ color: 'var(--text-primary)' }}>
          <strong>Important Architectural Distinction:</strong> Dynamic pricing in URBANFLOW AI
          uses a <strong>deterministic mathematical formula</strong> driven by demand-to-supply
          ratios — it is <strong>not</strong> a trained machine-learning model.
        </p>
      </div>

      {/* Live ratio KPI strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="p-4">
          <p className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Predicted Demand (D)</p>
          <p className="mt-1 font-display text-2xl font-extrabold tabular-nums" style={{ color: 'var(--text-primary)' }}>
            {result.predictedDemand.toLocaleString('en-IN')}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Available Drivers (S)</p>
          <p className="mt-1 font-display text-2xl font-extrabold tabular-nums" style={{ color: 'var(--text-primary)' }}>
            {result.availableDrivers.toLocaleString('en-IN')}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Demand / Supply Ratio (R)</p>
          <p
            className="mt-1 font-display text-2xl font-extrabold tabular-nums"
            style={{ color: 'var(--accent-secondary)' }}
          >
            {result.demandSupplyRatio}
          </p>
        </Card>
        <Card className="p-4" variant="ai">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Surge Multiplier (m)</p>
            {result.capped && <Badge tone="danger" size="xs">Capped</Badge>}
          </div>
          <p
            className="mt-1 font-display text-2xl font-extrabold tabular-nums"
            style={{ color: 'var(--status-warning)' }}
          >
            {result.surgeMultiplier}x
          </p>
        </Card>
      </div>

      {/* Interactive Calculator + Breakdown */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Interactive Fare Calculator</CardTitle>
              <CardDescription>Adjust inputs to inspect deterministic multiplier response</CardDescription>
            </div>
            <Calculator className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Base Fare (₹)"
              type="number"
              min="0"
              value={inputs.baseFare}
              onChange={handleChange('baseFare')}
            />
            <Input
              label="Distance (km)"
              type="number"
              step="0.1"
              min="0"
              value={inputs.distanceKm}
              onChange={handleChange('distanceKm')}
            />
            <Input
              label="Duration (min)"
              type="number"
              min="0"
              value={inputs.durationMin}
              onChange={handleChange('durationMin')}
            />
            <Input
              label="Predicted Demand (D)"
              type="number"
              min="0"
              value={inputs.predictedDemand}
              onChange={handleChange('predictedDemand')}
            />
            <Input
              label="Available Drivers (S)"
              type="number"
              min="1"
              value={inputs.availableDrivers}
              onChange={handleChange('availableDrivers')}
              containerClassName="sm:col-span-2"
            />

            {/* Formula box */}
            <div className="sm:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/75 p-4 font-mono text-[11px] space-y-1.5">
              <p className="font-sans text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Deterministic Pricing Rule
              </p>
              <p style={{ color: 'var(--accent-secondary)' }}>R = D / S = {result.demandSupplyRatio}</p>
              <p style={{ color: 'var(--text-primary)' }}>
                m = min(2.0, 1 + 0.35 &times; max(R &minus; 1, 0)) = <strong>{result.surgeMultiplier}x</strong>
              </p>
              <p style={{ color: 'var(--text-secondary)' }}>
                Fare = (Base + Distance &times; ₹12 + Time &times; ₹2) &times; m
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="xl:col-span-6 flex flex-col justify-between panel-accent-top" variant="ai">
          <CardHeader>
            <div>
              <CardTitle>Fare Breakdown &amp; Surge Cap</CardTitle>
              <CardDescription>Live calculation output (simulated demo values)</CardDescription>
            </div>
            <Zap className="h-4 w-4" style={{ color: 'var(--status-warning)' }} />
          </CardHeader>
          <CardContent className="space-y-3 text-xs flex-1">
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>Base Fare</span>
              <span className="font-semibold tabular-nums">{formatCurrency(result.baseFare)}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>Distance Charge ({inputs.distanceKm} km &times; ₹12)</span>
              <span className="font-semibold tabular-nums">{formatCurrency(result.distanceCharge)}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>Time Charge ({inputs.durationMin} min &times; ₹2)</span>
              <span className="font-semibold tabular-nums">{formatCurrency(result.timeCharge)}</span>
            </div>
            <div className="flex justify-between border-t border-[var(--border-subtle)] pt-2">
              <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
              <span className="font-bold tabular-nums">{formatCurrency(result.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>Surge Adjustment ({result.surgeMultiplier}x)</span>
              <span className="font-bold tabular-nums" style={{ color: 'var(--status-warning)' }}>+{formatCurrency(result.surgeAmount)}</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-[var(--border-subtle)] pt-3">
              <span className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                Estimated Final Fare
              </span>
              <span className="font-display text-2xl font-extrabold tabular-nums" style={{ color: 'var(--accent-secondary)' }}>
                {formatCurrency(result.finalFare)}
              </span>
            </div>

            {/* Max cap bar */}
            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/70 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  <ShieldAlert className="h-3.5 w-3.5" style={{ color: 'var(--status-warning)' }} />
                  Maximum Multiplier Cap
                </span>
                <span className="font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {result.surgeMultiplier}x / {MAX_SURGE_MULTIPLIER.toFixed(1)}x
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${capPct}%`,
                    backgroundColor: result.capped ? '#f43f5e' : '#06b6d4',
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pricing Trend Chart */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Pricing Trend &amp; Demand–Supply Balance (Demo)</CardTitle>
            <CardDescription>Multiplier rises smoothly as demand diverges above active supply</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={PRICING_TREND_SERIES} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="hour" tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" domain={[1, 2.1]} tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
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
                <Bar yAxisId="left" dataKey="demand" name="Demand" fill="#3b82f6" radius={[5, 5, 0, 0]} />
                <Bar yAxisId="left" dataKey="supply" name="Supply" fill="#14b8a6" radius={[5, 5, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="multiplier" name="Surge Multiplier (x)" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
