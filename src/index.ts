/**
 * Estimates a one-repetition maximum using Wathen's formula.
 *
 * @param weight The weight lifted.
 * @param reps The number of repetitions performed with `weight`.
 * @returns The estimated one-repetition maximum.
 *
 * @example
 * ```ts
 * wathen(100, 10);
 * // => 134.74669948168537
 * ```
 */
export function wathen(weight: number, reps: number): number {
  return (100 * weight) / (48.8 + 53.8 * Math.exp(-0.075 * reps));
}
