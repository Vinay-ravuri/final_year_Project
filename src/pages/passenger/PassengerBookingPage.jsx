import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  CheckCircle2,
  MapPin,
  Navigation,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Modal,
  PageHeader,
} from '@/components/common';
import { UrbanMapPreview } from '@/components/maps';
import { DEMO_LOCATIONS, SAVED_PLACES, VEHICLE_CATEGORIES } from '@/data/mockRides';
import { calculateDynamicFare, estimateRouteMetrics } from '@/services/pricingService';
import { useAppContext } from '@/context/AppContext';
import { formatCurrency } from '@/utils/formatters';

export function PassengerBookingPage() {
  const { addDemoRide, activeBooking, user } = useAppContext();
  const [pickupId, setPickupId] = useState(DEMO_LOCATIONS[0].id);
  const [destId, setDestId] = useState(DEMO_LOCATIONS[1].id);
  const [selectedVehicleId, setSelectedVehicleId] = useState('sedan');
  const [confirmation, setConfirmation] = useState(null);

  const pickup = DEMO_LOCATIONS.find((l) => l.id === pickupId) || DEMO_LOCATIONS[0];
  const destination = DEMO_LOCATIONS.find((l) => l.id === destId) || DEMO_LOCATIONS[1];
  const vehicle = VEHICLE_CATEGORIES.find((v) => v.id === selectedVehicleId) || VEHICLE_CATEGORIES[1];

  const routeMetrics = useMemo(
    () => estimateRouteMetrics(pickup.coords, destination.coords),
    [pickup, destination]
  );

  const fareEstimate = useMemo(() => {
    const demandRatio = Math.max(pickup.demandMultiplier, destination.demandMultiplier);
    const simulatedDemand = Math.round(demandRatio * 650);
    return calculateDynamicFare({
      baseFare: vehicle.baseFare,
      distanceKm: routeMetrics.distanceKm,
      perKmRate: vehicle.perKm,
      durationMin: routeMetrics.durationMin,
      perMinRate: vehicle.perMin,
      predictedDemand: simulatedDemand,
      availableDrivers: 500,
    });
  }, [pickup, destination, vehicle, routeMetrics]);

  const sameLocation = pickupId === destId;

  const swapLocations = () => {
    setPickupId(destId);
    setDestId(pickupId);
  };

  const handleConfirmBooking = () => {
    if (sameLocation) return;
    const newRide = {
      id: `UF-${Math.floor(12500 + Math.random() * 8000)}`,
      passenger: user.name,
      driver: 'Arjun Nair (Assigned Demo)',
      pickup: pickup.name,
      destination: destination.name,
      vehicle: vehicle.name,
      distanceKm: routeMetrics.distanceKm,
      fare: fareEstimate.finalFare,
      date: new Date().toISOString().slice(0, 10),
      time: new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit' }).format(
        new Date()
      ),
      status: 'In Progress',
    };
    addDemoRide(newRide);
    setConfirmation(newRide);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Book a Ride"
        subtitle="Select pickup & destination, compare vehicle categories, and inspect the simulated fare breakdown."
        breadcrumbs={[{ label: 'Passenger', to: '/passenger/book' }, { label: 'Book a Ride' }]}
        badge={<Badge tone="cyan" dot>Simulated Fare Estimate</Badge>}
        actions={
          <Link to="/passenger/history">
            <Button variant="outline" size="sm">View Ride History</Button>
          </Link>
        }
      />

      {activeBooking && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--status-success)]/30 bg-[var(--status-success-soft)]/60 px-4 py-3 text-xs">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--status-success)' }} />
            <span style={{ color: 'var(--text-primary)' }}>
              Active demo booking <strong>{activeBooking.id}</strong>: {activeBooking.pickup} &rarr;{' '}
              {activeBooking.destination} ({activeBooking.vehicle} · {formatCurrency(activeBooking.fare)})
            </span>
          </div>
          <Link to="/driver/tracking" className="font-bold underline" style={{ color: 'var(--accent-primary)' }}>
            Open Tracking Sim
          </Link>
        </div>
      )}

      {/* Split-screen Booking Layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left panel: Inputs + Vehicle Selection + Fare Breakdown */}
        <div className="xl:col-span-5 space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Route Selection</CardTitle>
                <CardDescription>Choose from local demo corridors</CardDescription>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={swapLocations}
                aria-label="Swap pickup and destination"
                title="Swap locations"
              >
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Pickup Location
                </label>
                <select
                  value={pickupId}
                  onChange={(e) => setPickupId(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] px-3 text-sm focus:border-[var(--accent-primary)] focus:outline-none"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {DEMO_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} ({loc.area})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  Destination
                </label>
                <select
                  value={destId}
                  onChange={(e) => setDestId(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] px-3 text-sm focus:border-[var(--accent-primary)] focus:outline-none"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {DEMO_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} ({loc.area})
                    </option>
                  ))}
                </select>
              </div>

              {sameLocation && (
                <p className="text-xs font-medium" style={{ color: 'var(--status-danger)' }}>
                  Please choose a different destination from your pickup location.
                </p>
              )}

              {/* Saved locations quick chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                  Saved:
                </span>
                {SAVED_PLACES.map((place) => (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => setDestId(place.locationId)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface-subtle)] px-2.5 py-1 text-[11px] font-semibold transition-colors hover:border-[var(--accent-secondary)] cursor-pointer"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <MapPin className="h-3 w-3" style={{ color: 'var(--accent-secondary)' }} />
                    {place.label}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Categories */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Choose a Vehicle</CardTitle>
                <CardDescription>Selecting updates fare calculation live</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {VEHICLE_CATEGORIES.map((item) => {
                const selected = item.id === selectedVehicleId;
                const est = calculateDynamicFare({
                  baseFare: item.baseFare,
                  distanceKm: routeMetrics.distanceKm,
                  perKmRate: item.perKm,
                  durationMin: routeMetrics.durationMin,
                  perMinRate: item.perMin,
                  predictedDemand: Math.round(
                    Math.max(pickup.demandMultiplier, destination.demandMultiplier) * 650
                  ),
                  availableDrivers: 500,
                });

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedVehicleId(item.id)}
                    className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      selected
                        ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)]/50 ring-2 ring-[var(--accent-secondary-soft)] shadow-md'
                        : 'border-[var(--border-default)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:shadow-sm'
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060c19]">
                      <img
                        src={item.image}
                        alt={`${item.name} vehicle category`}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040812]/65 via-transparent to-transparent" />
                      {selected && (
                        <span
                          className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full text-white shadow-sm"
                          style={{ backgroundColor: 'var(--accent-secondary)' }}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                      )}
                      <span className="absolute bottom-2 left-2.5 rounded-md bg-[#040812]/72 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm tabular-nums">
                        {item.etaMinutes} min · {item.capacity} seats
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-2 p-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                          {item.name}
                        </p>
                        <p className="truncate text-[10px]" style={{ color: 'var(--text-muted)' }}>
                          {item.tagline}
                        </p>
                      </div>
                      <span
                        className="font-display text-sm font-extrabold tabular-nums shrink-0"
                        style={{ color: selected ? 'var(--accent-secondary)' : 'var(--text-primary)' }}
                      >
                        {formatCurrency(est.finalFare)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Deterministic Fare Breakdown */}
          <Card variant="ai">
            <CardHeader>
              <div>
                <CardTitle>Fare Breakdown</CardTitle>
                <CardDescription>Deterministic rule-based demo estimate (not ML)</CardDescription>
              </div>
              <Badge tone={fareEstimate.surgeMultiplier > 1.2 ? 'warning' : 'teal'} size="xs">
                {fareEstimate.surgeMultiplier}x Demand
              </Badge>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>Base Fare ({vehicle.name})</span>
                <span className="font-semibold tabular-nums">{formatCurrency(fareEstimate.baseFare)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>
                  Distance ({routeMetrics.distanceKm} km &times; ₹{vehicle.perKm})
                </span>
                <span className="font-semibold tabular-nums">{formatCurrency(fareEstimate.distanceCharge)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>
                  Time ({routeMetrics.durationMin} min &times; ₹{vehicle.perMin})
                </span>
                <span className="font-semibold tabular-nums">{formatCurrency(fareEstimate.timeCharge)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>
                  Demand Adjustment ({fareEstimate.surgeMultiplier}x)
                </span>
                <span className="font-semibold tabular-nums text-amber-500">
                  +{formatCurrency(fareEstimate.surgeAmount)}
                </span>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-2.5 flex items-baseline justify-between">
                <span className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  Estimated Fare
                </span>
                <span className="font-display text-xl font-extrabold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {formatCurrency(fareEstimate.finalFare)}
                </span>
              </div>

              <Button
                className="w-full mt-3"
                size="lg"
                disabled={sameLocation}
                onClick={handleConfirmBooking}
                rightIcon={<Navigation className="h-4 w-4" />}
              >
                Confirm Demo Booking
              </Button>
              <p className="text-center text-[10px]" style={{ color: 'var(--text-muted)' }}>
                No payment is processed. Booking is stored locally in demo state.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right panel: Large Interactive Route Map */}
        <div className="xl:col-span-7 flex flex-col gap-4">
          <Card className="flex-1 flex flex-col overflow-hidden">
            <CardHeader>
              <div>
                <CardTitle>Interactive Route Preview</CardTitle>
                <CardDescription>OpenStreetMap route between pickup and destination</CardDescription>
              </div>
              <Badge tone="teal" size="xs" dot>Leaflet + OSM</Badge>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
              <UrbanMapPreview
                pickup={{ coords: pickup.coords, label: pickup.name }}
                destination={{ coords: destination.coords, label: destination.name }}
                route={[pickup.coords, destination.coords]}
                fitToRoute
                height="460px"
              />

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/65 p-3.5 text-center">
                  <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    Est. Distance
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {routeMetrics.distanceKm} km
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/65 p-3.5 text-center">
                  <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    Est. Duration
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {routeMetrics.durationMin} min
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/65 p-3.5 text-center">
                  <p className="text-[11px] font-medium inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Zap className="h-3 w-3" style={{ color: 'var(--accent-secondary)' }} /> Demand Index
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold tabular-nums" style={{ color: 'var(--accent-secondary)' }}>
                    {fareEstimate.surgeMultiplier}x
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        open={Boolean(confirmation)}
        onClose={() => setConfirmation(null)}
        title="Ride Booked Successfully (Demo)"
        description="Added to local Ride History & Admin Ride Management."
        footer={
          <>
            <Link to="/passenger/history" onClick={() => setConfirmation(null)}>
              <Button variant="outline">View History</Button>
            </Link>
            <Link to="/driver/tracking" onClick={() => setConfirmation(null)}>
              <Button>Open Tracking Simulation</Button>
            </Link>
          </>
        }
      >
        {confirmation && (
          <div className="space-y-4">
            <div className="flex flex-col items-center text-center py-2">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--status-success-soft)] text-[var(--status-success)]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="font-display text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                Booking ID: {confirmation.id}
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Simulated driver assignment &amp; fare estimate
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/60 p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>Pickup</span>
                <strong style={{ color: 'var(--text-primary)' }}>{confirmation.pickup}</strong>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>Destination</span>
                <strong style={{ color: 'var(--text-primary)' }}>{confirmation.destination}</strong>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>Vehicle</span>
                <strong style={{ color: 'var(--text-primary)' }}>{confirmation.vehicle}</strong>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>Assigned Driver</span>
                <strong style={{ color: 'var(--text-primary)' }}>{confirmation.driver}</strong>
              </div>
              <div className="flex justify-between border-t border-[var(--border-subtle)] pt-2">
                <span style={{ color: 'var(--text-muted)' }}>Estimated Fare</span>
                <strong className="text-sm tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {formatCurrency(confirmation.fare)}
                </strong>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              <ShieldCheck className="h-4 w-4 text-teal-500 shrink-0" />
              Frontend-only demo booking — no real ride dispatched or payment charged.
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
