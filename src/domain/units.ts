export interface NumericRange {
  readonly min: number;
  readonly max: number;
}

export const CIRCUIT_VALUE_RANGES = {
  resistanceOhms: {
    min: 1e-3,
    max: 1e9,
  },
  capacitanceFarads: {
    min: 1e-12,
    max: 1e3,
  },
  voltageVolts: {
    min: -1e6,
    max: 1e6,
  },
} as const satisfies Record<string, NumericRange>;

export function isFiniteAndWithinRange(
  value: number,
  range: NumericRange,
): boolean {
  return Number.isFinite(value) && value >= range.min && value <= range.max;
}