import { describe, it, expect } from 'vitest';
import {
  calculateProRataFactor,
  calculateRequiredVerifiable,
  calculateRequiredTotal,
} from '../prorata';
import { Settings } from '../types';

const baseSettings: Settings = {
  membershipStartDate: null,
  memberType: 'non-practising',
  nonVerifiableCap: 60,
  currentCycleStartYear: 2024,
};

describe('calculateProRataFactor', () => {
  it('returns 1.0 when year does not match membership start year', () => {
    expect(calculateProRataFactor('2024-06-15', 2025)).toBe(1.0);
    expect(calculateProRataFactor('2024-06-15', 2023)).toBe(1.0);
  });

  it('returns correct factor for January start (12/12)', () => {
    expect(calculateProRataFactor('2024-01-01', 2024)).toBe(1.0);
  });

  it('returns correct factor for July start (6/12)', () => {
    expect(calculateProRataFactor('2024-07-01', 2024)).toBe(0.5);
  });

  it('returns correct factor for October start (3/12)', () => {
    expect(calculateProRataFactor('2024-10-15', 2024)).toBe(0.25);
  });

  it('returns correct factor for December start (1/12)', () => {
    expect(calculateProRataFactor('2024-12-01', 2024)).toBeCloseTo(1 / 12);
  });

  it('returns correct factor for June start (7/12)', () => {
    expect(calculateProRataFactor('2024-06-01', 2024)).toBeCloseTo(7 / 12);
  });
});

describe('calculateRequiredVerifiable', () => {
  it('returns 20 when no membership start date is set', () => {
    expect(calculateRequiredVerifiable(2024, baseSettings)).toBe(20);
  });

  it('returns 20 for years after membership start year', () => {
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2024-06-15',
    };
    expect(calculateRequiredVerifiable(2025, settings)).toBe(20);
  });

  it('returns pro-rated value for membership start year (July -> ceil(20 * 6/12) = 10)', () => {
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2024-07-01',
    };
    expect(calculateRequiredVerifiable(2024, settings)).toBe(10);
  });

  it('returns pro-rated value rounded up (October -> ceil(20 * 3/12) = 5)', () => {
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2024-10-01',
    };
    expect(calculateRequiredVerifiable(2024, settings)).toBe(5);
  });

  it('returns ceil for fractional results (June -> ceil(20 * 7/12) = ceil(11.67) = 12)', () => {
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2024-06-01',
    };
    expect(calculateRequiredVerifiable(2024, settings)).toBe(12);
  });
});

describe('calculateRequiredTotal', () => {
  it('returns 120 when no membership start date is set', () => {
    expect(calculateRequiredTotal(2024, baseSettings)).toBe(120);
  });

  it('returns 120 when cycle start year differs from membership year', () => {
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2023-06-15',
    };
    expect(calculateRequiredTotal(2024, settings)).toBe(120);
  });

  it('returns pro-rated total for membership start year in cycle', () => {
    // July start: first year = (120/3) * 0.5 = 20, remaining = (120/3)*2 = 80 => ceil(100) = 100
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2024-07-01',
    };
    expect(calculateRequiredTotal(2024, settings)).toBe(100);
  });

  it('returns full 120 for January start', () => {
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2024-01-15',
    };
    expect(calculateRequiredTotal(2024, settings)).toBe(120);
  });

  it('handles October start correctly (3/12 factor)', () => {
    // factor = 3/12 = 0.25, firstYear = 40 * 0.25 = 10, remaining = 80 => ceil(90) = 90
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2024-10-01',
    };
    expect(calculateRequiredTotal(2024, settings)).toBe(90);
  });
});
