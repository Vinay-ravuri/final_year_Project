import { Car, Route, Users, Wallet } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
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
import { CITY_ZONES, RIDE_VOLUME_TREND } from '@/data/mockDashboard';
import { useAppContext } from '@/context/AppContext';
import { formatCurrency } from '@/utils/formatters';

export function AdminAnalyticsPage() {
  const { passengers, drivers, rides } = useAppContext();

  const totalRideFare = rides.reduce((sum, r) => sum + Number(r.fare || 0), 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Analytics"
        subtitle="Platform-wide passenger, driver, ride, and zone performance overview."
        breadcrumbs={[{ label: 'Admin Operations', to: '/admin/analytics' }, { label: 'Analytics' }]}
        badge={<Badge tone="cyan" dot>Demo Data</Badge>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Managed Passengers"
          value={String(passengers.length)}
          delta="+7.9%"
          trend="up"
          helper="Demo roster records"
          icon={<Users className="h-4 w-4" />}
        />
        <StatCard
          label="Registered Drivers"
          value={String(drivers.length)}
          delta="+5.1%"
          trend="up"
          helper={`${drivers.filter((d) => d.availability !== 'Offline').length} currently online`}
          icon={<Car className="h-4 w-4" />}
        />
        <StatCard
          label="Tracked Demo Rides"
          value={String(rides.length)}
          helper={`${rides.filter((r) => r.status === 'Completed').length} completed`}
          icon={<Route className="h-4 w-4" />}
        />
        <StatCard
          label="Demo Gross Volume"
          value={formatCurrency(totalRideFare)}
          delta="+11.2%"
          trend="up"
          helper="Sum of listed demo bookings"
          icon={<Wallet className="h-4 w-4" />}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Revenue &amp; Volume by Day (Demo)</CardTitle>
              <CardDescription>Aggregated sample platform revenue</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={RIDE_VOLUME_TREND} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: 'var(--chart-axis)', fontSize: 11 }} axisLine={false} tickLine={false} />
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
                  <Bar dataKey="completed" name="Completed Rides" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>Zone Activity Matrix</CardTitle>
              <CardDescription>Demand vs. available supply per corridor</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-[var(--border-subtle)] p-0">
            {CITY_ZONES.map((zone) => (
              <div key={zone.id} className="flex items-center justify-between px-5 py-3 text-xs">
                <div>
                  <p className="font-bold" style={{ color: 'var(--text-primary)' }}>{zone.name}</p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Supply: {zone.supply} · Demand: {zone.demand}
                  </p>
                </div>
                <Badge
                  tone={zone.demandLevel === 'Peak' ? 'danger' : zone.demandLevel === 'High' ? 'warning' : 'teal'}
                  size="xs"
                >
                  {zone.multiplier.toFixed(2)}x
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
