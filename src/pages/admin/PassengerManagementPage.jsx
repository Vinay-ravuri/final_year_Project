import { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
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

const STATUS_TONE = {
  Active: 'success',
  Inactive: 'warning',
  Blocked: 'danger',
};

export function PassengerManagementPage() {
  const { passengers, updatePassengerStatus } = useAppContext();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return passengers.filter((p) => {
      const okStatus = statusFilter === 'All' || p.status === statusFilter;
      const okQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [passengers, query, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Passenger Management"
        subtitle="View, search, filter, and moderate registered demo passenger accounts."
        breadcrumbs={[{ label: 'Admin Operations', to: '/admin/analytics' }, { label: 'Passengers' }]}
        badge={<Badge tone="cyan">Demo Directory</Badge>}
      />

      <Card>
        <CardHeader className="flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
            <CardTitle>Passengers ({filtered.length})</CardTitle>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, email, ID..."
                className="h-8.5 w-52 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] pl-8 pr-3 text-xs focus:border-[var(--accent-primary)] focus:outline-none"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
            {['All', 'Active', 'Inactive', 'Blocked'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer ${
                  statusFilter === tab
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="p-6">
              <EmptyState title="No passengers match filters" description="Try broadening your search criteria." />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/60" style={{ color: 'var(--text-muted)' }}>
                    <th className="px-5 py-3 font-semibold">Passenger</th>
                    <th className="px-5 py-3 font-semibold">Contact</th>
                    <th className="px-5 py-3 font-semibold">Total Rides</th>
                    <th className="px-5 py-3 font-semibold">Total Spent</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold text-right">Demo Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-[var(--bg-surface-subtle)]/40 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={p.name} size="sm" />
                          <div>
                            <p className="font-bold" style={{ color: 'var(--text-primary)' }}>{p.name}</p>
                            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{p.id} · {p.preferredZone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <p style={{ color: 'var(--text-primary)' }}>{p.email}</p>
                        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{p.phone}</p>
                      </td>
                      <td className="px-5 py-3.5 font-bold tabular-nums">{p.totalRides}</td>
                      <td className="px-5 py-3.5 font-bold tabular-nums">{formatCurrency(p.totalSpent)}</td>
                      <td className="px-5 py-3.5">
                        <Badge tone={STATUS_TONE[p.status] || 'neutral'} size="xs" dot>{p.status}</Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() =>
                            updatePassengerStatus(p.id, p.status === 'Blocked' ? 'Active' : 'Blocked')
                          }
                        >
                          {p.status === 'Blocked' ? 'Unblock' : 'Block'}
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
