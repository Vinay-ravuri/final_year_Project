import { useMemo, useState } from 'react';
import { Car, Search, Star } from 'lucide-react';
import {
  Avatar,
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

export function DriverManagementPage() {
  const { drivers, updateDriverStatus } = useAppContext();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return drivers.filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q) ||
        d.vehicle.toLowerCase().includes(q)
    );
  }, [drivers, query]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Driver Management"
        subtitle="Inspect driver ratings, availability, completed trips, and demo earnings."
        breadcrumbs={[{ label: 'Admin Operations', to: '/admin/analytics' }, { label: 'Drivers' }]}
        badge={<Badge tone="cyan">Demo Fleet</Badge>}
      />

      <Card>
        <CardHeader className="flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Car className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
            <CardTitle>Fleet Drivers ({filtered.length})</CardTitle>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search driver, ID, vehicle..."
              className="h-8.5 w-56 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] pl-8 pr-3 text-xs focus:border-[var(--accent-primary)] focus:outline-none"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="p-6">
              <EmptyState title="No drivers found" description="Try another search term." />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/60" style={{ color: 'var(--text-muted)' }}>
                    <th className="px-5 py-3 font-semibold">Driver</th>
                    <th className="px-5 py-3 font-semibold">Rating</th>
                    <th className="px-5 py-3 font-semibold">Availability</th>
                    <th className="px-5 py-3 font-semibold">Completed</th>
                    <th className="px-5 py-3 font-semibold">Earnings (Demo)</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {filtered.map((d) => (
                    <tr key={d.id} className="hover:bg-[var(--bg-surface-subtle)]/40 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={d.name} size="sm" />
                          <div>
                            <p className="font-bold" style={{ color: 'var(--text-primary)' }}>{d.name}</p>
                            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{d.id} · {d.vehicle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-1 font-bold text-amber-500">
                          <Star className="h-3.5 w-3.5 fill-amber-400" /> {d.rating}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge tone={d.availability === 'Online' ? 'success' : d.availability === 'Offline' ? 'neutral' : 'primary'} size="xs" dot>
                          {d.availability}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 font-bold tabular-nums">{d.completedRides}</td>
                      <td className="px-5 py-3.5 font-bold tabular-nums">{formatCurrency(d.earnings)}</td>
                      <td className="px-5 py-3.5">
                        <Badge tone={d.status === 'Active' ? 'success' : 'warning'} size="xs">{d.status}</Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => updateDriverStatus(d.id, d.status === 'Active' ? 'Inactive' : 'Active')}
                        >
                          {d.status === 'Active' ? 'Deactivate' : 'Activate'}
                        </Button>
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
