import { useMemo, useState } from 'react';
import { History, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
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

export function PassengerHistoryPage() {
  const { rides } = useAppContext();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    return rides.filter((ride) => {
      const matchesStatus = statusFilter === 'All' || ride.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        ride.id.toLowerCase().includes(q) ||
        ride.pickup.toLowerCase().includes(q) ||
        ride.destination.toLowerCase().includes(q) ||
        ride.vehicle.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [rides, query, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ride History"
        subtitle="Review past bookings, newly created demo rides, vehicles, and fares."
        breadcrumbs={[{ label: 'Passenger', to: '/passenger/book' }, { label: 'Ride History' }]}
        actions={
          <Link to="/passenger/book">
            <Button leftIcon={<MapPin className="h-4 w-4" />}>Book New Ride</Button>
          </Link>
        }
      />

      <Card>
        <CardHeader className="flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
            <CardTitle>Bookings ({filtered.length})</CardTitle>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ID, location, vehicle..."
                className="h-8.5 w-52 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] pl-8 pr-3 text-xs focus:border-[var(--accent-primary)] focus:outline-none"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
            {['All', 'Completed', 'In Progress', 'Cancelled'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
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
              <EmptyState
                title="No matching rides found"
                description="Try clearing your search filter or book a new demo ride."
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/60" style={{ color: 'var(--text-muted)' }}>
                    <th className="px-5 py-3 font-semibold">Booking ID</th>
                    <th className="px-5 py-3 font-semibold">Route</th>
                    <th className="px-5 py-3 font-semibold">Vehicle</th>
                    <th className="px-5 py-3 font-semibold">Date &amp; Time</th>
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
                      <td className="px-5 py-3.5">
                        <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {ride.pickup}
                        </p>
                        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          &rarr; {ride.destination} ({ride.distanceKm} km)
                        </p>
                      </td>
                      <td className="px-5 py-3.5" style={{ color: 'var(--text-secondary)' }}>
                        {ride.vehicle}
                      </td>
                      <td className="px-5 py-3.5 tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                        {ride.date} · {ride.time}
                      </td>
                      <td className="px-5 py-3.5 font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                        {formatCurrency(ride.fare)}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge tone={STATUS_TONE[ride.status] || 'neutral'} size="xs" dot>
                          {ride.status}
                        </Badge>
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
