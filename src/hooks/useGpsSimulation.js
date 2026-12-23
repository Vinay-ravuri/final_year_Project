import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Local frontend GPS route simulation hook (NOT live GPS / backend telemetry).
 */
export function useGpsSimulation(waypoints = [], intervalMs = 1100) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  const maxStep = Math.max(waypoints.length - 1, 0);
  const progress = maxStep === 0 ? 0 : Math.round((stepIndex / maxStep) * 100);
  const currentCoords = waypoints[stepIndex] || waypoints[0] || [17.4504, 78.3808];
  const isCompleted = maxStep > 0 && stepIndex >= maxStep;

  const statusLabel = isCompleted
    ? 'Arrived at Destination (Simulated)'
    : stepIndex === 0 && !isRunning
      ? 'Ready at Pickup Corridor'
      : stepIndex < Math.ceil(maxStep * 0.35)
        ? 'Picked Up · En Route (Simulated)'
        : 'On Active Trip (Simulated)';

  const stop = useCallback(() => {
    setIsRunning(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (maxStep === 0) return;
    if (stepIndex >= maxStep) {
      setStepIndex(0);
    }
    setIsRunning(true);
  }, [maxStep, stepIndex]);

  const reset = useCallback(() => {
    stop();
    setStepIndex(0);
  }, [stop]);

  useEffect(() => {
    if (!isRunning) return;
    timerRef.current = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= maxStep) {
          stop();
          return maxStep;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning, maxStep, intervalMs, stop]);

  return {
    stepIndex,
    maxStep,
    progress,
    currentCoords,
    isRunning,
    isCompleted,
    statusLabel,
    start,
    stop,
    reset,
  };
}
