/**
 * Weighted driver matching formula (NOT a trained ML model).
 * Higher normalized component scores represent better matches:
 *   score = 0.40 * distanceScore + 0.30 * etaScore + 0.20 * ratingScore + 0.10 * acceptanceScore
 */
export const DEFAULT_WEIGHTS = {
  distance: 0.4,
  eta: 0.3,
  rating: 0.2,
  acceptance: 0.1,
};

export function rankDriverCandidates(drivers = [], weights = DEFAULT_WEIGHTS) {
  const available = drivers.filter((d) => d.availability !== 'Offline');
  if (available.length === 0) {
    return { ranked: [], nearestDriver: null, weightedBest: null };
  }

  const maxDist = Math.max(...available.map((d) => d.distanceKm), 1);
  const maxEta = Math.max(...available.map((d) => d.etaMin), 1);

  const scored = available.map((driver) => {
    const distanceScore = 1 - Math.min(driver.distanceKm / (maxDist + 1), 1);
    const etaScore = 1 - Math.min(driver.etaMin / (maxEta + 2), 1);
    const ratingScore = Math.min(driver.rating / 5, 1);
    const acceptanceScore = Math.min(driver.acceptanceRate / 100, 1);

    const matchScore = Number(
      (
        weights.distance * distanceScore +
        weights.eta * etaScore +
        weights.rating * ratingScore +
        weights.acceptance * acceptanceScore
      ).toFixed(2)
    );

    return {
      ...driver,
      scores: {
        distanceScore: Number(distanceScore.toFixed(2)),
        etaScore: Number(etaScore.toFixed(2)),
        ratingScore: Number(ratingScore.toFixed(2)),
        acceptanceScore: Number(acceptanceScore.toFixed(2)),
      },
      matchScore,
    };
  });

  const ranked = [...scored].sort((a, b) => b.matchScore - a.matchScore);
  const nearestDriver = [...scored].sort((a, b) => a.distanceKm - b.distanceKm)[0];

  return {
    ranked,
    nearestDriver,
    weightedBest: ranked[0],
  };
}
