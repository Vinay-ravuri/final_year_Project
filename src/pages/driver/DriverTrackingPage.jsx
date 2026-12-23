import { CheckCircle2, MapPin, Navigation, Pause, Play, RotateCcw } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PageHeader,
} from '@/components/common';
import { UrbanMapPreview } from '@/components/maps';
import { SIMULATED_ROUTE_WAYPOINTS } from '@/data/mockDrivers';
import { useGpsSimulation } from '@/hooks/useGpsSimulation';

const TIMELINE_STEPS = [
  { id: 'assigned', label: 'Driver Assigned', threshold: 0 },
  { id: 'pickup', label: 'Passenger Picked Up', threshold: 15 },
  { id: 'trip', label: 'En Route to Destination', threshold: 50 },
  { id: 'dropoff', label: 'Trip Completed', threshold: 100 },
];

export function DriverTrackingPage() {
  const sim = useGpsSimulation(SIMULATED_ROUTE_WAYPOINTS, 1000);
  const pickupCoords = SIMULATED_ROUTE_WAYPOINTS[0];
  const destCoords = SIMULATED_ROUTE_WAYPOINTS[SIMULATED_ROUTE_WAYPOINTS.length - 1];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Live Ride Tracking (Simulated GPS)"
        subtitle="Frontend-only corridor simulation moving a driver marker across OpenStreetMap waypoints."
        breadcrumbs={[{ label: 'Driver', to: '/driver/dashboard' }, { label: 'Live Tracking' }]}
        badge={<Badge tone="warning" dot>Simulated GPS — Not Live Telemetry</Badge>}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {sim.isRunning ? (
              <Button variant="secondary" onClick={sim.stop} leftIcon={<Pause className="h-4 w-4" />}>
                Pause Simulation
              </Button>
            ) : (
              <Button onClick={sim.start} leftIcon={<Play className="h-4 w-4" />}>
                {sim.isCompleted ? 'Restart Simulation' : 'Start Simulation'}
              </Button>
            )}
            <Button variant="outline" onClick={sim.reset} leftIcon={<RotateCcw className="h-4 w-4" />}>
              Reset
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Large Map */}
        <Card className="xl:col-span-8 flex flex-col">
          <CardHeader>
            <div>
              <CardTitle>Corridor Tracking Map</CardTitle>
              <CardDescription>{sim.statusLabel}</CardDescription>
            </div>
            <Badge tone={sim.isRunning ? 'success' : sim.isCompleted ? 'teal' : 'neutral'} size="xs" dot>
              {sim.isRunning ? 'Simulating' : sim.isCompleted ? 'Arrived' : 'Paused'}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <UrbanMapPreview
              center={pickupCoords}
              zoom={13}
              pickup={{ coords: pickupCoords, label: 'Hitech City Cyber Towers' }}
              destination={{ coords: destCoords, label: 'Gachibowli Financial District' }}
              route={SIMULATED_ROUTE_WAYPOINTS}
              activeDriver={{
                coords: sim.currentCoords,
                label: 'Arjun Nair (Simulated)',
                progress: sim.progress,
              }}
              fitToRoute
              height="440px"
            />

            {/* Progress bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  Simulated Route Progress (Waypoint {sim.stepIndex + 1} / {sim.maxStep + 1})
                </span>
                <span className="font-bold tabular-nums" style={{ color: 'var(--accent-secondary)' }}>
                  {sim.progress}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface-subtle)]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${sim.progress}%`,
                    background: 'linear-gradient(90deg, #2563eb 0%, #06b6d4 100%)',
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ride Status Timeline + Floating Details */}
        <div className="xl:col-span-4 space-y-5">
          <Card variant="ai">
            <CardHeader>
              <div>
                <CardTitle>Trip Coordinates (Demo)</CardTitle>
                <CardDescription>Updated locally via React timer hook</CardDescription>
              </div>
              <Navigation className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/65 p-3 space-y-1.5 font-mono">
                <p style={{ color: 'var(--text-muted)' }}>DRIVER POSITION (SIM)</p>
                <p className="text-sm font-bold" style={{ color: 'var(--accent-secondary)' }}>
                  {sim.currentCoords[0].toFixed(4)}° N, {sim.currentCoords[1].toFixed(4)}° E
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 mt-0.5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>Pickup</p>
                    <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>Hitech City Cyber Towers</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 mt-0.5 text-rose-500 shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>Destination</p>
                    <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>Gachibowli Financial District</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Ride Status Timeline</CardTitle>
                <CardDescription>Progress milestones updated by simulation</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {TIMELINE_STEPS.map((step) => {
                const reached = sim.progress >= step.threshold;
                return (
                  <div key={step.id} className="flex items-center gap-3">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        reached
                          ? 'border-[var(--status-success)] bg-[var(--status-success-soft)] text-[var(--status-success)]'
                          : 'border-[var(--border-default)] bg-[var(--bg-surface-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1">
                      <p
                        className={`text-xs font-bold ${
                          reached ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        Threshold: {step.threshold}% route
                      </p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
