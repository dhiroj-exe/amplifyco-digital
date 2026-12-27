/**
 * Maps normalized scroll progress [0..1] into per-card entrance values [0..1]
 * with balanced reading dwell plateaus and smooth eased card travel.
 */
export function computeStagedCardProgress(
  progress: number,
  totalCards: number,
  initialHoldRatio = 0.09,
  endHoldRatio = 0.11,
  moveFraction = 0.62
): number[] {
  const result = new Array<number>(totalCards).fill(0);
  if (totalCards <= 0) return result;
  result[0] = 1;
  if (totalCards === 1) return result;

  const transitions = totalCards - 1;
  const usable = Math.max(0.01, 1 - initialHoldRatio - endHoldRatio);
  const segSpan = usable / transitions;

  for (let j = 1; j < totalCards; j++) {
    const segStart = initialHoldRatio + (j - 1) * segSpan;
    const moveEnd = segStart + segSpan * moveFraction;
    const raw = (progress - segStart) / Math.max(0.0001, moveEnd - segStart);
    const t = Math.min(1, Math.max(0, raw));
    // Smooth sine-in-out curve for lag-free motion followed by a calm reading delay
    result[j] = 0.5 - 0.5 * Math.cos(Math.PI * t);
  }

  return result;
}
