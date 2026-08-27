import { describe, expect, it } from 'vitest';
import {
  CIRCUIT_VALUE_RANGES,
  isFiniteAndWithinRange,
} from './units';

describe('isFiniteAndWithinRange', () => {
  it('accepts values at both inclusive boundaries', () => {
    const range = CIRCUIT_VALUE_RANGES.resistanceOhms;

    expect(isFiniteAndWithinRange(range.min, range)).toBe(true);
    expect(isFiniteAndWithinRange(range.max, range)).toBe(true);
  });

  it('rejects values outside the supported range', () => {
    const range = CIRCUIT_VALUE_RANGES.capacitanceFarads;

    expect(isFiniteAndWithinRange(range.min / 10, range)).toBe(false);
    expect(isFiniteAndWithinRange(range.max * 10, range)).toBe(false);
  });

  it('rejects non-finite values', () => {
    const range = CIRCUIT_VALUE_RANGES.voltageVolts;

    expect(isFiniteAndWithinRange(Number.NaN, range)).toBe(false);
    expect(isFiniteAndWithinRange(Number.POSITIVE_INFINITY, range)).toBe(false);
    expect(isFiniteAndWithinRange(Number.NEGATIVE_INFINITY, range)).toBe(false);
  });

  it('allows positive, negative, and zero source voltages', () => {
    const range = CIRCUIT_VALUE_RANGES.voltageVolts;

    expect(isFiniteAndWithinRange(-12, range)).toBe(true);
    expect(isFiniteAndWithinRange(0, range)).toBe(true);
    expect(isFiniteAndWithinRange(12, range)).toBe(true);
  });
});