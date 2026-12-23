export const MAX_SURGE_MULTIPLIER = 2.0;
export const MIN_SURGE_MULTIPLIER = 1.0;

/**
 * Deterministic rule-based dynamic pricing engine (NOT a trained ML model).
 * Formula:
 *   ratio = predictedDemand / max(availableDrivers, 1)
 *   multiplier = clamp(1 + 0.35 * max(ratio - 1, 0), 1.0, 2.0)
 *   subtotal = baseFare + (distanceKm * perKmRate) + (durationMin * perMinRate)
 *   finalFare = subtotal * multiplier
 */
export function calculateDynamicFare({
  baseFare = 50,
  distanceKm = 12.4,
  perKmRate = 12,
  durationMin = 28,
  perMinRate = 2,
  predictedDemand = 1850,
  availableDrivers = 620,
}) {
  const safeDrivers = Math.max(Number(availableDrivers) || 1, 1);
  const safeDemand = Math.max(Number(predictedDemand) || 0, 0);
  const ratio = Number((safeDemand / safeDrivers).toFixed(2));

  const rawMultiplier = 1 + 0.35 * Math.max(ratio - 1, 0);
  const surgeMultiplier = Number(
    Math.min(MAX_SURGE_MULTIPLIER, Math.max(MIN_SURGE_MULTIPLIER, rawMultiplier)).toFixed(2)
  );
  const capped = rawMultiplier >= MAX_SURGE_MULTIPLIER;

  const distanceCharge = Number((Number(distanceKm) * Number(perKmRate)).toFixed(2));
  const timeCharge = Number((Number(durationMin) * Number(perMinRate)).toFixed(2));
  const subtotal = Number((Number(baseFare) + distanceCharge + timeCharge).toFixed(2));
  const finalFare = Number((subtotal * surgeMultiplier).toFixed(2));
  const surgeAmount = Number((finalFare - subtotal).toFixed(2));

  return {
    baseFare: Number(baseFare),
    distanceCharge,
    timeCharge,
    subtotal,
    predictedDemand: safeDemand,
    availableDrivers: safeDrivers,
    demandSupplyRatio: ratio,
    surgeMultiplier,
    surgeAmount,
    finalFare,
    capped,
    maxCap: MAX_SURGE_MULTIPLIER,
  };
}

/**
 * Computes deterministic Haversine distance (km) scaled slightly for road curvature.
 */
export function estimateRouteMetrics(pickupCoords, destinationCoords) {
  if (!pickupCoords || !destinationCoords) {
    return { distanceKm: 10.4, durationMin: 24 };
  }
  const toRad = (deg) => (deg * Math.PI) / 180;
  const [lat1, lon1] = pickupCoords;
  const [lat2, lon2] = destinationCoords;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const roadDistance = Math.max(2.2, Number((R * c * 1.28).toFixed(1)));
  const durationMin = Math.max(8, Math.round(roadDistance * 2.4 + 4));
  return { distanceKm: roadDistance, durationMin };
}
