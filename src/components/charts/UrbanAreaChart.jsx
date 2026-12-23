import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="rounded-xl border px-3.5 py-2.5 shadow-lg text-xs"
      style={{
        backgroundColor: 'var(--chart-tooltip-bg)',
        borderColor: 'var(--chart-tooltip-border)',
        color: 'var(--text-primary)',
      }}
    >
      <p className="mb-1.5 font-display font-bold">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-semibold tabular-nums">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function UrbanAreaChart({
  data = [],
  xKey = 'hour',
  primaryKey = 'rides',
  primaryName = 'Sample Demand',
  secondaryKey = 'baseline',
  secondaryName = 'Baseline',
  height = 240,
}) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="urbanflowPrimaryGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-series-1)" stopOpacity={0.32} />
              <stop offset="95%" stopColor="var(--chart-series-1)" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="urbanflowSecondaryGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-series-2)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="var(--chart-series-2)" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
          <XAxis
            dataKey={xKey}
            tick={{ fill: 'var(--chart-axis)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--chart-axis)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          {secondaryKey && (
            <Area
              type="monotone"
              dataKey={secondaryKey}
              name={secondaryName}
              stroke="var(--chart-series-2)"
              strokeWidth={1.75}
              strokeDasharray="4 4"
              fill="url(#urbanflowSecondaryGrad)"
            />
          )}
          <Area
            type="monotone"
            dataKey={primaryKey}
            name={primaryName}
            stroke="var(--chart-series-1)"
            strokeWidth={2.25}
            fill="url(#urbanflowPrimaryGrad)"
            activeDot={{ r: 5, strokeWidth: 2, stroke: 'var(--bg-surface)' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
