import { useMemo } from 'react';
import { Award, Info, MapPin, Star } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PageHeader,
} from '@/components/common';
import { MANAGED_DRIVERS } from '@/data/mockDrivers';
import { MATCHING_WEIGHTS } from '@/data/mockAI';
import { rankDriverCandidates } from '@/services/matchingService';

export function DriverMatchingPage() {
  const { ranked, nearestDriver, weightedBest } = useMemo(
    () => rankDriverCandidates(MANAGED_DRIVERS),
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Intelligent Driver Matching"
        subtitle="Multi-factor weighted scoring vs. simple nearest-driver dispatch comparison."
        breadcrumbs={[{ label: 'AI Intelligence', to: '/analytics/demand' }, { label: 'Driver Matching' }]}
        badge={<Badge tone="teal" dot>Weighted Ranking Formula — Not ML</Badge>}
      />

      <div className="flex items-start gap-3 rounded-xl border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)]/60 p-4 text-xs">
        <Info className="h-4 w-4 mt-0.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
        <p style={{ color: 'var(--text-primary)' }}>
          Driver ranking uses a transparent <strong>weighted scoring formula</strong> (higher
          normalized component scores = better match). It is <strong>not</strong> a trained ML
          classifier.
        </p>
      </div>

      {/* Weights Donut + Strategy Comparison */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>Matching Factors (Weights)</CardTitle>
              <CardDescription>Normalized score contributions totaling 100%</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="h-44 w-44 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MATCHING_WEIGHTS}
                    dataKey="weight"
                    nameKey="name"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={3}
                  >
                    {MATCHING_WEIGHTS.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--chart-tooltip-bg)',
                      borderColor: 'var(--chart-tooltip-border)',
                      color: 'var(--text-primary)',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full space-y-2.5 text-xs">
              {MATCHING_WEIGHTS.map((factor) => (
                <div key={factor.name} className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: factor.color }} />
                    {factor.name}
                  </span>
                  <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {factor.weight}%
                  </strong>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Selection Strategy Comparison</CardTitle>
              <CardDescription>Side-by-side winner using demo candidate pool</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {nearestDriver && (
              <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface-subtle)]/60 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
                    <MapPin className="h-3.5 w-3.5 text-blue-500" />
                    Nearest-Driver Only
                  </span>
                  <Badge tone="neutral" size="xs">Baseline</Badge>
                </div>
                <p className="font-display text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                  {nearestDriver.name} ({nearestDriver.id})
                </p>
                <div className="flex flex-wrap gap-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  <span>{nearestDriver.distanceKm} km</span>
                  <span>ETA {nearestDriver.etaMin} min</span>
                  <span className="text-amber-500">★ {nearestDriver.rating}</span>
                </div>
                <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Match Score: <strong className="tabular-nums">{nearestDriver.matchScore}</strong>
                </p>
              </div>
            )}

            {weightedBest && (
              <div className="rounded-xl border border-cyan-500/40 bg-[var(--accent-secondary-soft)]/50 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--accent-secondary)' }}>
                    <Award className="h-3.5 w-3.5" />
                    Weighted Match (Selected)
                  </span>
                  <Badge tone="success" size="xs">Best Score</Badge>
                </div>
                <p className="font-display text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                  {weightedBest.name} ({weightedBest.id})
                </p>
                <div className="flex flex-wrap gap-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  <span>{weightedBest.distanceKm} km</span>
                  <span>ETA {weightedBest.etaMin} min</span>
                  <span className="text-amber-500">★ {weightedBest.rating}</span>
                </div>
                <p className="text-[11px]" style={{ color: 'var(--text-primary)' }}>
                  Weighted Score:{' '}
                  <strong className="tabular-nums" style={{ color: 'var(--accent-secondary)' }}>{weightedBest.matchScore}</strong>
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Ranked Candidates Table */}
      <Card className="panel-accent-top">
        <CardHeader>
          <div>
            <CardTitle>Ranked Driver Candidates (Demo)</CardTitle>
            <CardDescription>Computed dynamically by matchingService.js (online drivers only)</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/60" style={{ color: 'var(--text-muted)' }}>
                <th className="px-5 py-3 font-semibold">Rank</th>
                <th className="px-5 py-3 font-semibold">Driver</th>
                <th className="px-5 py-3 font-semibold">Distance</th>
                <th className="px-5 py-3 font-semibold">ETA (Demo)</th>
                <th className="px-5 py-3 font-semibold">Rating</th>
                <th className="px-5 py-3 font-semibold">Acceptance</th>
                <th className="px-5 py-3 font-semibold">Availability</th>
                <th className="px-5 py-3 font-semibold text-right">Match Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {ranked.map((driver, idx) => (
                <tr key={driver.id} className="hover:bg-[var(--bg-surface-subtle)]/40 transition-colors">
                  <td className="px-5 py-3.5 font-extrabold tabular-nums" style={{ color: idx === 0 ? 'var(--accent-secondary)' : 'var(--text-muted)' }}>
                    #{idx + 1}
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-bold" style={{ color: 'var(--text-primary)' }}>{driver.name}</p>
                    <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{driver.id} · {driver.vehicle}</p>
                  </td>
                  <td className="px-5 py-3.5 tabular-nums">{driver.distanceKm} km</td>
                  <td className="px-5 py-3.5 tabular-nums">{driver.etaMin} min</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                      <Star className="h-3 w-3 fill-amber-400" /> {driver.rating}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 tabular-nums">{driver.acceptanceRate}%</td>
                  <td className="px-5 py-3.5">
                    <Badge tone={driver.availability === 'Online' ? 'success' : 'primary'} size="xs" dot>
                      {driver.availability}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right font-display text-sm font-extrabold tabular-nums" style={{ color: 'var(--accent-secondary)' }}>
                    {driver.matchScore.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
