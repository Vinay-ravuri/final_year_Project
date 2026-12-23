import { useMemo, useState } from 'react';
import { Route, Search } from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  PageHeader,
} from '@/components/common';
import { useAppContext } from '@/context/AppContext';
import { formatCurrency } from '@/utils/formatters';

const STATUS_TONE = {
  Completed: 'success',
  'In Progress': 'primary',
  Cancelled: 'danger',
};

export function RideManagementPage() {
  const { rides } = useAppContext();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rides.filter((r) => {
      const okStatus = statusFilter === 'All' || r.status === statusFilter;
      const okQuery =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.passenger.toLowerCase().includes(q) ||
        r.driver.toLowerCase().includes(q) ||
        r.pickup.toLowerCase().includes(q) ||
        r.destination.toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [rides, query, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ride Management"
        subtitle="Centralized operational log of all demo bookings, routes, drivers, and fares."
        breadcrumbs={[{ label: 'Admin Operations', to: '/admin/analytics' }, { label: 'Rides' }]}
        badge={<Badge tone="cyan">Live Demo State</Badge>}
      />

      <Card>
        <CardHeader className="flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Route className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
            <CardTitle>All Rides ({filtered.length})</CardTitle>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ID, passenger, route..."
                className="h-8.5 w-56 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] pl-8 pr-3 text-xs focus:border-[var(--accent-primary)] focus:outline-none"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
            {['All', 'Completed', 'In Progress', 'Cancelled'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="p-6">
              <EmptyState title="No rides match filters" description="Try clearing the search query or status filter." />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/60" style={{ color: 'var(--text-muted)' }}>
                    <th className="px-5 py-3 font-semibold">Booking ID</th>
                    <th className="px-5 py-3 font-semibold">Passenger</th>
                    <th className="px-5 py-3 font-semibold">Driver</th>
                    <th className="px-5 py-3 font-semibold">Route</th>
                    <th className="px-5 py-3 font-semibold">Fare</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {filtered.map((ride) => (
                    <tr key={ride.id} className="hover:bg-[var(--bg-surface-subtle)]/40 transition-colors">
                      <td className="px-5 py-3.5 font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                        {ride.id}
                      </td>
                      <td className="px-5 py-3.5 font-medium">{ride.passenger}</td>
                      <td className="px-5 py-3.5" style={{ color: 'var(--text-secondary)' }}>{ride.driver}</td>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold">{ride.pickup}</p>
                        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>&rarr; {ride.destination}</p>
                      </td>
                      <td className="px-5 py-3.5 font-bold tabular-nums">{formatCurrency(ride.fare)}</td>
                      <td className="px-5 py-3.5">
                        <Badge tone={STATUS_TONE[ride.status] || 'neutral'} size="xs" dot>{ride.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
