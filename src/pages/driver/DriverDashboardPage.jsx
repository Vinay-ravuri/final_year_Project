import { useState } from 'react';
import {
  Car,
  Check,
  MapPin,
  Navigation,
  Power,
  Route,
  Star,
  Wallet,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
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
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  PageHeader,
  StatCard,
} from '@/components/common';
import {
  DRIVER_PROFILE,
  DRIVER_WEEKLY_EARNINGS,
  INCOMING_RIDE_REQUESTS,
} from '@/data/mockDrivers';
import { useAppContext } from '@/context/AppContext';
import { formatCurrency } from '@/utils/formatters';

export function DriverDashboardPage() {
  const { driverOnline, setDriverOnline, addNotification } = useAppContext();
  const [requests, setRequests] = useState(INCOMING_RIDE_REQUESTS);
  const [activeTrip, setActiveTrip] = useState(INCOMING_RIDE_REQUESTS[0]);

  const handleAccept = (req) => {
    setActiveTrip({ ...req, status: 'accepted' });
    setRequests((prev) => prev.filter((item) => item.id !== req.id));
    addNotification(
      `Ride Request Accepted (${req.id})`,
      `Heading to ${req.pickup} for ${req.passenger}.`,
      'info'
    );
  };

  const handleReject = (id) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
  };

  const restoreRequests = () => {
    setRequests(INCOMING_RIDE_REQUESTS);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Driver Console"
        subtitle="Manage online availability, incoming ride requests, active trips, and earnings."
        breadcrumbs={[{ label: 'Driver', to: '/driver/dashboard' }, { label: 'Driver Console' }]}
        actions={
          <button
            type="button"
            onClick={() => setDriverOnline(!driverOnline)}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-bold transition-all cursor-pointer ${
              driverOnline
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-500'
                : 'border-[var(--border-default)] bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            <Power className="h-3.5 w-3.5" />
            {driverOnline ? 'Online · Accepting Rides' : 'Offline'}
          </button>
        }
      />

      {/* Driver Profile Summary Card */}
      <Card className="panel-accent-top overflow-hidden">
        <CardContent className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={DRIVER_PROFILE.name} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                  {DRIVER_PROFILE.name}
                </h2>
                <Badge tone={driverOnline ? 'success' : 'neutral'} size="xs" dot>
                  {driverOnline ? 'Online' : 'Offline'}
                </Badge>
              </div>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {DRIVER_PROFILE.vehicle} · ID: {DRIVER_PROFILE.id}
              </p>
              <div className="mt-1.5 flex items-center gap-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1 text-amber-500">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  {DRIVER_PROFILE.rating} ({DRIVER_PROFILE.totalReviews} reviews)
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  Acceptance: {DRIVER_PROFILE.acceptanceRate}%
                </span>
              </div>
            </div>
          </div>

          <Link to="/driver/tracking">
            <Button leftIcon={<Navigation className="h-4 w-4" />}>
              Open Live Tracking (Sim)
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Driver KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Today's Earnings (Demo)"
          value={formatCurrency(DRIVER_PROFILE.todayEarnings)}
          delta="+12%"
          trend="up"
          helper="Sample net trip fares"
          icon={<Wallet className="h-4 w-4" />}
        />
        <StatCard
          label="Completed Trips"
          value={String(DRIVER_PROFILE.completedTrips)}
          delta="+3"
          trend="up"
          helper="Today's shift count"
          icon={<Car className="h-4 w-4" />}
        />
        <StatCard
          label="Distance Driven"
          value={`${DRIVER_PROFILE.totalDistanceKm} km`}
          delta="+8.4%"
          trend="up"
          helper="Across active corridors"
          icon={<Route className="h-4 w-4" />}
        />
        <StatCard
          label="Driver Rating"
          value={`${DRIVER_PROFILE.rating} ★`}
          helper={`${DRIVER_PROFILE.totalReviews} demo trips rated`}
          icon={<Star className="h-4 w-4" />}
        />
      </div>

      {/* Incoming Requests + Active Trip */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Incoming Ride Requests ({requests.length})</CardTitle>
              <CardDescription>Accept or reject simulated dispatch offers</CardDescription>
            </div>
            {requests.length === 0 && (
              <Button variant="outline" size="xs" onClick={restoreRequests}>
                Reload Demo Requests
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-3">
            {!driverOnline ? (
              <EmptyState
                title="You are currently offline"
                description="Switch your availability toggle to Online to view incoming ride requests."
                action={<Button size="sm" onClick={() => setDriverOnline(true)}>Go Online</Button>}
              />
            ) : requests.length === 0 ? (
              <EmptyState
                title="No pending requests"
                description="Reload sample requests above to keep testing accept and reject flows."
              />
            ) : (
              requests.map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface-subtle)]/50 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={req.passenger} size="sm" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                            {req.passenger}
                          </span>
                          <Badge tone="cyan" size="xs">{req.vehicleType}</Badge>
                          <span className="text-[11px] font-semibold text-amber-500">
                            ★ {req.rating}
                          </span>
                        </div>
                        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {req.distanceToPickupKm} km away · {req.tripDistanceKm} km trip
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-lg font-extrabold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                      {formatCurrency(req.estimatedFare)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
                    <div className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                      <MapPin className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span className="truncate">{req.pickup}</span>
                    </div>
                    <div className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                      <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                      <span className="truncate">{req.destination}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      leftIcon={<X className="h-3.5 w-3.5" />}
                      onClick={() => handleReject(req.id)}
                    >
                      Reject
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      leftIcon={<Check className="h-3.5 w-3.5" />}
                      onClick={() => handleAccept(req)}
                    >
                      Accept Ride
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Active Trip Card + Earnings Chart */}
        <div className="xl:col-span-5 space-y-5">
          <Card variant="ai">
            <CardHeader>
              <div>
                <CardTitle>Active Trip Summary</CardTitle>
                <CardDescription>Currently assigned demo ride</CardDescription>
              </div>
              <Badge tone="success" size="xs" dot>In Progress</Badge>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Avatar name={activeTrip.passenger} size="sm" />
                  <div>
                    <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {activeTrip.passenger}
                    </p>
                    <p style={{ color: 'var(--text-muted)' }}>Request {activeTrip.id}</p>
                  </div>
                </div>
                <span className="font-display text-lg font-extrabold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {formatCurrency(activeTrip.estimatedFare)}
                </span>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/60 p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{activeTrip.pickup}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  <span>{activeTrip.destination}</span>
                </div>
              </div>

              <Link to="/driver/tracking" className="block">
                <Button className="w-full" leftIcon={<Navigation className="h-4 w-4" />}>
                  Launch Simulated GPS Map
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Weekly Earnings (Demo)</CardTitle>
                <CardDescription>Sample daily payout breakdown</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DRIVER_WEEKLY_EARNINGS} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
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
                    <Bar dataKey="earnings" name="Earnings (₹)" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
