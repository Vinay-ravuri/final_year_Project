import { useEffect } from 'react';
import {
  Circle,
  CircleMarker,
  MapContainer,
  Polyline,
  Popup,
  TileLayer,
  useMap,
} from 'react-leaflet';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/utils/cn';

const LEVEL_COLORS = {
  Peak: '#f43f5e',
  High: '#f97316',
  Elevated: '#06b6d4',
  Balanced: '#14b8a6',
};

function MapViewUpdater({ center, bounds }) {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [map]);

  useEffect(() => {
    if (bounds && bounds.length >= 2) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
    } else if (center) {
      map.setView(center, map.getZoom());
    }
  }, [bounds, center, map]);

  return null;
}

export function UrbanMapPreview({
  center = [17.4435, 78.389],
  zoom = 12,
  zones = [],
  driverPins = [],
  pickup = null,
  destination = null,
  route = [],
  activeDriver = null,
  className,
  height = '280px',
  fitToRoute = false,
}) {
  const { isDark } = useTheme();

  const tileUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

  const bounds =
    fitToRoute && pickup && destination
      ? [pickup.coords, destination.coords]
      : null;

  return (
    <div
      className={cn(
        'urbanflow-map relative overflow-hidden rounded-xl border border-[var(--border-subtle)]',
        className
      )}
      style={{ height }}
    >
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          key={isDark ? 'dark-tiles' : 'light-tiles'}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO'
          url={tileUrl}
        />

        <MapViewUpdater
          center={bounds ? null : fitToRoute ? center : null}
          bounds={bounds}
        />

        {/* Zone intensity circles */}
        {zones.map((zone) => {
          const color = LEVEL_COLORS[zone.demandLevel] || '#3b82f6';
          return (
            <Circle
              key={zone.id}
              center={zone.coords}
              radius={zone.radius || 900}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: isDark ? 0.28 : 0.22,
                weight: 1.6,
              }}
            >
              <Popup>
                <div className="space-y-1 text-xs">
                  <p className="font-bold">{zone.name}</p>
                  <p>
                    Demand (Demo): <strong>{zone.demandLevel}</strong>
                  </p>
                  <p>
                    Sample Demand: <strong>{zone.demand ?? zone.demoRides}</strong>
                  </p>
                  <p>
                    Rule Multiplier:{' '}
                    <strong>
                      {typeof zone.multiplier === 'number'
                        ? `${zone.multiplier.toFixed(2)}x`
                        : zone.multiplier}
                    </strong>
                  </p>
                </div>
              </Popup>
            </Circle>
          );
        })}

        {/* Route polyline */}
        {route.length >= 2 && (
          <Polyline
            positions={route}
            pathOptions={{
              color: isDark ? '#22d3ee' : '#2563eb',
              weight: 4.5,
              opacity: 0.9,
              dashArray: activeDriver ? undefined : '8 6',
            }}
          />
        )}

        {/* Static fleet driver pins */}
        {driverPins.map((pin) => (
          <CircleMarker
            key={pin.id}
            center={pin.coords}
            radius={6}
            pathOptions={{
              color: '#ffffff',
              weight: 2,
              fillColor:
                pin.status === 'Available'
                  ? '#10b981'
                  : pin.status === 'En Route'
                    ? '#06b6d4'
                    : '#3b82f6',
              fillOpacity: 1,
            }}
          >
            <Popup>
              <div className="text-xs space-y-0.5">
                <p className="font-bold">{pin.name} ({pin.id})</p>
                <p>Status (Demo): <strong>{pin.status}</strong></p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Pickup marker */}
        {pickup && (
          <CircleMarker
            center={pickup.coords}
            radius={9}
            pathOptions={{
              color: '#ffffff',
              weight: 3,
              fillColor: '#10b981',
              fillOpacity: 1,
            }}
          >
            <Popup>
              <div className="text-xs">
                <p className="font-bold text-emerald-600">Pickup</p>
                <p>{pickup.label || pickup.name}</p>
              </div>
            </Popup>
          </CircleMarker>
        )}

        {/* Destination marker */}
        {destination && (
          <CircleMarker
            center={destination.coords}
            radius={9}
            pathOptions={{
              color: '#ffffff',
              weight: 3,
              fillColor: '#f43f5e',
              fillOpacity: 1,
            }}
          >
            <Popup>
              <div className="text-xs">
                <p className="font-bold text-rose-600">Destination</p>
                <p>{destination.label || destination.name}</p>
              </div>
            </Popup>
          </CircleMarker>
        )}

        {/* Active simulated GPS driver marker */}
        {activeDriver && (
          <CircleMarker
            center={activeDriver.coords}
            radius={10}
            pathOptions={{
              color: '#06b6d4',
              weight: 4,
              fillColor: '#0f172a',
              fillOpacity: 1,
            }}
          >
            <Popup>
              <div className="text-xs space-y-0.5">
                <p className="font-bold">{activeDriver.label || 'Simulated Driver'}</p>
                <p>Progress: <strong>{activeDriver.progress ?? 0}%</strong></p>
                <p className="text-[10px] opacity-75">Simulated GPS — not live telemetry</p>
              </div>
            </Popup>
          </CircleMarker>
        )}
      </MapContainer>
    </div>
  );
}
